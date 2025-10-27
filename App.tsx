import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Header from './components/Header';
import MapComponent from './components/MapComponent';
import Dashboard from './components/Dashboard';
import Chatbot from './components/Chatbot';
import { getExistingMines, getPredictedZones, getAnalyticsSummary, getStates } from './services/mineDataService';
import type { AnalyticsData, ExistingMineFeatureCollection, PredictedZoneFeatureCollection, FilterOptions, AiAction } from './types';
import { DEFAULT_CONFIDENCE_THRESHOLD } from './constants';

const App: React.FC = () => {
  const [existingMines, setExistingMines] = useState<ExistingMineFeatureCollection | null>(null);
  const [predictedZones, setPredictedZones] = useState<PredictedZoneFeatureCollection | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [states, setStates] = useState<string[]>([]);
  
  const [filters, setFilters] = useState<FilterOptions>({
    state: 'All',
    confidence: DEFAULT_CONFIDENCE_THRESHOLD,
  });

  const [visibleLayers, setVisibleLayers] = useState({
    existing: true,
    predictedSurface: true,
    predictedUnderground: true,
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [minesData, zonesData, analyticsData, statesData] = await Promise.all([
          getExistingMines(),
          getPredictedZones(),
          getAnalyticsSummary(),
          getStates()
        ]);
        setExistingMines(minesData);
        setPredictedZones(zonesData);
        setAnalytics(analyticsData);
        setStates(['All', ...statesData]);
      } catch (error) {
        console.error("Failed to fetch mine data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);
  
  const handleAiAction = useCallback((action: AiAction) => {
    if (action.name === 'setMapFilters') {
      const { state, confidence, mineType } = action.args;

      if (state) {
        // Check if the state exists in our list of states
        const validState = states.find(s => s.toLowerCase() === state.toLowerCase());
        setFilters(prev => ({ ...prev, state: validState || 'All' }));
      }
      if (confidence) {
        setFilters(prev => ({ ...prev, confidence: Math.max(0, Math.min(1, confidence)) }));
      }
      if (mineType) {
        const type = mineType.toLowerCase();
        setVisibleLayers({
          existing: type === 'all' || type === 'existing',
          predictedSurface: type === 'all' || type === 'surface' || type === 'predicted',
          predictedUnderground: type === 'all' || type === 'underground' || type === 'predicted'
        });
      }
    }
  }, [states]);

  const handleFilterChange = useCallback((newFilters: Partial<FilterOptions>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  const handleLayerToggle = useCallback((layer: keyof typeof visibleLayers) => {
    setVisibleLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  }, []);
  
  const filteredPredictedZones = useMemo((): PredictedZoneFeatureCollection | null => {
    if (!predictedZones) return null;

    const features = predictedZones.features.filter(feature => {
      const stateMatch = filters.state === 'All' || feature.properties.state === filters.state;
      const confidenceMatch = feature.properties.confidence >= filters.confidence;
      return stateMatch && confidenceMatch;
    });

    return { ...predictedZones, features };
  }, [predictedZones, filters]);

  const filteredExistingMines = useMemo((): ExistingMineFeatureCollection | null => {
    if (!existingMines) return null;
    
    if (filters.state === 'All') return existingMines;
    
    const features = existingMines.features.filter(feature => feature.properties.state === filters.state);

    return { ...existingMines, features };
  }, [existingMines, filters.state]);


  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="flex flex-1 overflow-hidden">
        <div className="flex-1 relative">
          <MapComponent 
            existingMines={filteredExistingMines}
            predictedZones={filteredPredictedZones}
            visibleLayers={visibleLayers}
            filters={filters}
          />
        </div>
        <aside className="w-full lg:w-1/3 xl:w-1/4 bg-gray-800/80 backdrop-blur-sm p-4 overflow-y-auto shadow-2xl border-l border-gray-700">
          <Dashboard 
            analytics={analytics}
            filters={filters}
            onFilterChange={handleFilterChange}
            visibleLayers={visibleLayers}
            onLayerToggle={handleLayerToggle}
            states={states}
            isLoading={isLoading}
            filteredMineCount={filteredExistingMines?.features.length ?? 0}
            filteredZoneCount={filteredPredictedZones?.features.length ?? 0}
          />
        </aside>
      </main>
      <Chatbot onAiAction={handleAiAction} />
    </div>
  );
};

export default App;