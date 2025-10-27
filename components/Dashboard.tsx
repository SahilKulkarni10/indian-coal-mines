
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend as RechartsLegend, ResponsiveContainer } from 'recharts';
import type { AnalyticsData, FilterOptions } from '../types';
import { DEFAULT_CONFIDENCE_THRESHOLD } from '../constants';

interface DashboardProps {
  analytics: AnalyticsData | null;
  filters: FilterOptions;
  onFilterChange: (newFilters: Partial<FilterOptions>) => void;
  visibleLayers: {
    existing: boolean;
    predictedSurface: boolean;
    predictedUnderground: boolean;
  };
  onLayerToggle: (layer: keyof DashboardProps['visibleLayers']) => void;
  states: string[];
  isLoading: boolean;
  filteredMineCount: number;
  filteredZoneCount: number;
}

const StatCard: React.FC<{ title: string, value: string | number, description: string }> = ({ title, value, description }) => (
  <div className="bg-gray-700/50 p-4 rounded-lg shadow-md">
    <h3 className="text-sm font-medium text-gray-400">{title}</h3>
    <p className="text-2xl font-bold text-cyan-400">{value}</p>
    <p className="text-xs text-gray-500">{description}</p>
  </div>
);

const SkeletonLoader: React.FC = () => (
  <div className="animate-pulse">
    <div className="h-20 bg-gray-700 rounded-lg mb-4"></div>
    <div className="h-8 bg-gray-700 rounded-lg w-3/4 mb-6"></div>
    <div className="h-10 bg-gray-700 rounded-lg mb-4"></div>
    <div className="h-10 bg-gray-700 rounded-lg mb-6"></div>
    <div className="h-8 bg-gray-700 rounded-lg w-1/2 mb-4"></div>
    <div className="h-48 bg-gray-700 rounded-lg"></div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ 
  analytics, filters, onFilterChange, visibleLayers, onLayerToggle, states, isLoading, filteredMineCount, filteredZoneCount 
}) => {

  if (isLoading) {
    return <div className="p-2"><SkeletonLoader /></div>;
  }

  if (!analytics) {
    return <div className="text-center text-red-400 p-4">Failed to load analytics data.</div>;
  }
  
  const layerToggles = [
    { id: 'existing', label: 'Existing Mines' },
    { id: 'predictedSurface', label: 'Predicted Surface Zones' },
    { id: 'predictedUnderground', label: 'Predicted Underground Zones' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white border-b-2 border-cyan-500 pb-2">Analytics Dashboard</h2>

      <div className="grid grid-cols-2 gap-4">
        <StatCard title="Filtered Mines" value={filteredMineCount} description="Known coal mines in view" />
        <StatCard title="Filtered Zones" value={filteredZoneCount} description="AI-predicted zones in view" />
        <StatCard title="Overlap" value={`${analytics.overlapStatistics.percentageOverlap}%`} description="Predicted zones with known mines" />
        <StatCard title="Avg. Thermal Anomaly" value={`${analytics.avgThermalAnomaly.toFixed(2)}°C`} description="In predicted zones" />
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3">Filters &amp; Layers</h3>
          <div className="space-y-4 bg-gray-900/50 p-4 rounded-lg">
            <div>
              <label htmlFor="state-filter" className="block text-sm font-medium text-gray-300 mb-1">State / Union Territory</label>
              <select
                id="state-filter"
                value={filters.state}
                onChange={(e) => onFilterChange({ state: e.target.value })}
                className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500 text-white"
              >
                {states.map(state => <option key={state} value={state}>{state}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="confidence-slider" className="block text-sm font-medium text-gray-300">
                Confidence Threshold: <span className="font-bold text-cyan-400">{(filters.confidence * 100).toFixed(0)}%</span>
              </label>
              <input
                id="confidence-slider"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={filters.confidence}
                onChange={(e) => onFilterChange({ confidence: parseFloat(e.target.value) })}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>
             <div className="pt-2">
               <h4 className="text-sm font-medium text-gray-300 mb-2">Map Layers</h4>
               <div className="space-y-2">
                 {layerToggles.map(layer => (
                    <label key={layer.id} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={visibleLayers[layer.id as keyof typeof visibleLayers]}
                        onChange={() => onLayerToggle(layer.id as keyof typeof visibleLayers)}
                        className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-cyan-600 focus:ring-cyan-500"
                      />
                      <span className="text-gray-300 text-sm">{layer.label}</span>
                    </label>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">State-wise Distribution</h3>
        <div className="w-full h-64 bg-gray-900/50 p-2 rounded-lg">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.stateDistribution} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis dataKey="state" tick={{ fontSize: 10 }} angle={-20} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} 
                    labelStyle={{ color: '#E2E8F0' }}
                />
                <RechartsLegend wrapperStyle={{fontSize: "12px", paddingTop: "10px"}}/>
                <Bar dataKey="known" fill="#4299E1" name="Known Mines" />
                <Bar dataKey="predicted" fill="#F56565" name="Predicted Zones" />
            </BarChart>
            </ResponsiveContainer>
        </div>
      </div>

       <div>
        <h3 className="text-lg font-semibold mb-3">Confidence Distribution</h3>
        <div className="w-full h-64 bg-gray-900/50 p-2 rounded-lg">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.confidenceHistogram} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis dataKey="confidence" tickFormatter={(val) => `${val * 100}%`} tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} 
                    labelStyle={{ color: '#E2E8F0' }}
                    formatter={(value, name, props) => [`${value} zones`, `Confidence`]}
                    labelFormatter={(label) => `>${label*100}% Confidence`}
                />
                <RechartsLegend wrapperStyle={{fontSize: "12px"}}/>
                <Bar dataKey="count" fill="#8B5CF6" name="Predicted Zones" />
            </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
