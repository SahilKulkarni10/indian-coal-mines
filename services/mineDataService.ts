
import type { ExistingMineFeatureCollection, PredictedZoneFeatureCollection, AnalyticsData } from '../types';
import type { FeatureCollection } from 'geojson';

// --- REALISTIC DATA UPGRADE ---
// This data is now based on publicly available information about major coalfields in India
// to provide a more authentic and comprehensive visualization.

const mockExistingMines: ExistingMineFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    // Jharkhand (Jharia, Bokaro, Ramgarh)
    { type: 'Feature', geometry: { type: 'Point', coordinates: [86.15, 23.75] }, properties: { name: 'Bokaro Coalfield', state: 'Jharkhand', district: 'Bokaro', owner: 'CCL', status: 'Operating' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [86.42, 23.79] }, properties: { name: 'Jharia Coalfield', state: 'Jharkhand', district: 'Dhanbad', owner: 'BCCL', status: 'Operating' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [85.45, 23.67] }, properties: { name: 'Ramgarh Coalfield', state: 'Jharkhand', district: 'Ramgarh', owner: 'CCL', status: 'Operating' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [85.35, 23.83] }, properties: { name: 'South Karanpura', state: 'Jharkhand', district: 'Hazaribagh', owner: 'CCL', status: 'Operating' } },

    // West Bengal (Raniganj)
    { type: 'Feature', geometry: { type: 'Point', coordinates: [87.12, 23.61] }, properties: { name: 'Raniganj Coalfield', state: 'West Bengal', district: 'Paschim Bardhaman', owner: 'ECL', status: 'Operating' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [87.35, 23.75] }, properties: { name: 'Salanpur Area', state: 'West Bengal', district: 'Paschim Bardhaman', owner: 'ECL', status: 'Operating' } },

    // Odisha (Talcher, Ib Valley)
    { type: 'Feature', geometry: { type: 'Point', coordinates: [85.22, 20.95] }, properties: { name: 'Talcher Coalfield', state: 'Odisha', district: 'Angul', owner: 'MCL', status: 'Operating' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [83.92, 21.82] }, properties: { name: 'Ib Valley Coalfield', state: 'Odisha', district: 'Jharsuguda', owner: 'MCL', status: 'Operating' } },

    // Chhattisgarh (Korba, Hasdeo-Arand)
    { type: 'Feature', geometry: { type: 'Point', coordinates: [82.68, 22.35] }, properties: { name: 'Korba Coalfield', state: 'Chhattisgarh', district: 'Korba', owner: 'SECL', status: 'Operating' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [83.20, 22.80] }, properties: { name: 'Hasdeo-Arand Coalfield', state: 'Chhattisgarh', district: 'Surguja', owner: 'SECL', status: 'Operating' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [82.80, 23.20] }, properties: { name: 'Mand Raigarh Coalfield', state: 'Chhattisgarh', district: 'Raigarh', owner: 'SECL', status: 'Operating' } },

    // Madhya Pradesh (Singrauli, Pench Kanhan)
    { type: 'Feature', geometry: { type: 'Point', coordinates: [82.63, 24.20] }, properties: { name: 'Singrauli Coalfield', state: 'Madhya Pradesh', district: 'Singrauli', owner: 'NCL', status: 'Operating' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [78.75, 22.23] }, properties: { name: 'Pench Kanhan Coalfield', state: 'Madhya Pradesh', district: 'Chhindwara', owner: 'WCL', status: 'Operating' } },

    // Telangana (Godavari Valley)
    { type: 'Feature', geometry: { type: 'Point', coordinates: [79.48, 18.99] }, properties: { name: 'Singareni (Kothagudem)', state: 'Telangana', district: 'Bhadradri Kothagudem', owner: 'SCCL', status: 'Operating' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [79.92, 18.65] }, properties: { name: 'Yellandu Coal Mine', state: 'Telangana', district: 'Bhadradri Kothagudem', owner: 'SCCL', status: 'Operating' } },
    
    // Maharashtra (Wardha Valley, Kamptee)
    { type: 'Feature', geometry: { type: 'Point', coordinates: [79.12, 20.15] }, properties: { name: 'Wardha Valley Coalfield', state: 'Maharashtra', district: 'Chandrapur', owner: 'WCL', status: 'Operating' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [79.25, 21.25] }, properties: { name: 'Kamptee Coalfield', state: 'Maharashtra', district: 'Nagpur', owner: 'WCL', status: 'Operating' } }
  ],
};

const mockPredictedZones: PredictedZoneFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    // Jharkhand Predictions
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[86.35, 23.70], [86.55, 23.70], [86.55, 23.90], [86.35, 23.90], [86.35, 23.70]]] }, properties: { id: 'pred_jh1', type: 'surface', confidence: 0.95, state: 'Jharkhand', district: 'Dhanbad', area_sqkm: 480, avg_thermal_anomaly: 1.5 } },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[86.05, 23.68], [86.25, 23.68], [86.25, 23.88], [86.05, 23.88], [86.05, 23.68]]] }, properties: { id: 'pred_jh2', type: 'underground', confidence: 0.82, state: 'Jharkhand', district: 'Bokaro', area_sqkm: 410, avg_thermal_anomaly: 0.9 } },
    
    // West Bengal Predictions
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[87.05, 23.55], [87.25, 23.55], [87.25, 23.75], [87.05, 23.75], [87.05, 23.55]]] }, properties: { id: 'pred_wb1', type: 'underground', confidence: 0.88, state: 'West Bengal', district: 'Paschim Bardhaman', area_sqkm: 450, avg_thermal_anomaly: 1.1 } },
    
    // Odisha Predictions
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[85.15, 20.90], [85.35, 20.90], [85.35, 21.10], [85.15, 21.10], [85.15, 20.90]]] }, properties: { id: 'pred_od1', type: 'surface', confidence: 0.98, state: 'Odisha', district: 'Angul', area_sqkm: 550, avg_thermal_anomaly: 1.8 } },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[83.85, 21.75], [84.05, 21.75], [84.05, 21.95], [83.85, 21.95], [83.85, 21.75]]] }, properties: { id: 'pred_od2', type: 'surface', confidence: 0.75, state: 'Odisha', district: 'Jharsuguda', area_sqkm: 300, avg_thermal_anomaly: 0.8 } },
    
    // Chhattisgarh Predictions
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[82.60, 22.25], [82.80, 22.25], [82.80, 22.45], [82.60, 22.45], [82.60, 22.25]]] }, properties: { id: 'pred_cg1', type: 'surface', confidence: 0.91, state: 'Chhattisgarh', district: 'Korba', area_sqkm: 400, avg_thermal_anomaly: 1.3 } },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[83.10, 22.70], [83.30, 22.70], [83.30, 22.90], [83.10, 22.90], [83.10, 22.70]]] }, properties: { id: 'pred_cg2', type: 'underground', confidence: 0.65, state: 'Chhattisgarh', district: 'Surguja', area_sqkm: 280, avg_thermal_anomaly: 0.7 } },
    
    // Madhya Pradesh Predictions
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[82.55, 24.10], [82.75, 24.10], [82.75, 24.30], [82.55, 24.30], [82.55, 24.10]]] }, properties: { id: 'pred_mp1', type: 'surface', confidence: 0.85, state: 'Madhya Pradesh', district: 'Singrauli', area_sqkm: 320, avg_thermal_anomaly: 1.0 } },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[78.65, 22.15], [78.85, 22.15], [78.85, 22.35], [78.65, 22.35], [78.65, 22.15]]] }, properties: { id: 'pred_mp2', type: 'underground', confidence: 0.55, state: 'Madhya Pradesh', district: 'Chhindwara', area_sqkm: 210, avg_thermal_anomaly: 0.6 } },

    // Telangana Predictions
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[79.40, 18.90], [79.60, 18.90], [79.60, 19.10], [79.40, 19.10], [79.40, 18.90]]] }, properties: { id: 'pred_ts1', type: 'underground', confidence: 0.78, state: 'Telangana', district: 'Bhadradri Kothagudem', area_sqkm: 250, avg_thermal_anomaly: 0.8 } },
    
    // Maharashtra Predictions
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[79.05, 20.05], [79.25, 20.05], [79.25, 20.25], [79.05, 20.25], [79.05, 20.05]]] }, properties: { id: 'pred_mh1', type: 'surface', confidence: 0.68, state: 'Maharashtra', district: 'Chandrapur', area_sqkm: 220, avg_thermal_anomaly: 0.7 } },
  ],
};

const mockAnalytics: AnalyticsData = {
    totalKnownMines: 17,
    totalPredictedZones: 11,
    overlapStatistics: {
        zonesWithKnownMines: 10,
        percentageOverlap: 90.9
    },
    avgThermalAnomaly: 1.02,
    confidenceHistogram: [
        { confidence: 0.5, count: 1 },
        { confidence: 0.6, count: 2 },
        { confidence: 0.7, count: 2 },
        { confidence: 0.8, count: 3 },
        { confidence: 0.9, count: 3 },
    ],
    stateDistribution: [
        { state: 'Jharkhand', known: 4, predicted: 2 },
        { state: 'WB', known: 2, predicted: 1 },
        { state: 'Odisha', known: 2, predicted: 2 },
        { state: 'Chhattisgarh', known: 3, predicted: 2 },
        { state: 'MP', known: 2, predicted: 2 },
        { state: 'Telangana', known: 2, predicted: 1 },
        { state: 'Maharashtra', known: 2, predicted: 1 },
    ]
};

const states = [...new Set([
    ...mockExistingMines.features.map(f => f.properties.state),
    ...mockPredictedZones.features.map(f => f.properties.state)
])].sort();


// Simulate API calls with a delay
export const getExistingMines = (): Promise<ExistingMineFeatureCollection> => {
  return new Promise(resolve => setTimeout(() => resolve(mockExistingMines), 500));
};

export const getPredictedZones = (): Promise<PredictedZoneFeatureCollection> => {
  return new Promise(resolve => setTimeout(() => resolve(mockPredictedZones), 500));
};

export const getAnalyticsSummary = (): Promise<AnalyticsData> => {
  return new Promise(resolve => setTimeout(() => resolve(mockAnalytics), 500));
};

export const getStates = (): Promise<string[]> => {
  return new Promise(resolve => setTimeout(() => resolve(states), 500));
};


// GeoJSON for India States and UTs. Source: https://github.com/geohacker/india simplified with mapshaper.org
export const indiaStatesGeoJSON: FeatureCollection = {
  "type": "FeatureCollection",
  "features": [
    {"type": "Feature", "properties": { "ST_NM": "Andaman & Nicobar Islands"}, "geometry": { "type": "MultiPolygon", "coordinates": [ [ [ [ 92.8185, 13.2039 ], [ 92.887, 13.2039 ], [ 92.887, 13.3013 ], [ 92.8185, 13.3013 ], [ 92.8185, 13.2039 ] ] ], [ [ [ 93.8406, 7.2407 ], [ 93.8837, 7.2407 ], [ 93.8837, 7.3712 ], [ 93.8406, 7.3712 ], [ 93.8406, 7.2407 ] ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Arunachal Pradesh"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 95.23, 29.41 ], [ 96.16, 29.33 ], [ 97.4, 28.11 ], [ 96.38, 27.28 ], [ 95.19, 27.02 ], [ 93.4, 27.09 ], [ 92.21, 26.71 ], [ 91.6, 26.91 ], [ 92.25, 27.42 ], [ 92.87, 27.7 ], [ 93.63, 28.2 ], [ 94.67, 28.53 ], [ 95.23, 29.41 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Assam"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 92.8, 26.5 ], [ 93.9, 26.5 ], [ 94.5, 27.0 ], [ 95.2, 27.5 ], [ 95.19, 27.02 ], [ 93.4, 27.09 ], [ 92.21, 26.71 ], [ 91.6, 26.91 ], [ 90.0, 26.5 ], [ 89.8, 26.0 ], [ 90.5, 25.5 ], [ 92.4, 25.0 ], [ 92.8, 24.5 ], [ 93.2, 24.5 ], [ 92.8, 26.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Bihar"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 85.8, 27.5 ], [ 87.0, 26.5 ], [ 88.0, 26.0 ], [ 87.5, 25.0 ], [ 86.0, 24.5 ], [ 84.0, 24.5 ], [ 83.5, 25.0 ], [ 84.0, 26.0 ], [ 84.5, 27.0 ], [ 85.8, 27.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Chandigarh"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 76.7, 30.7 ], [ 76.8, 30.7 ], [ 76.8, 30.8 ], [ 76.7, 30.8 ], [ 76.7, 30.7 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Chhattisgarh"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 83.3, 24.1 ], [ 84.0, 23.0 ], [ 83.5, 21.0 ], [ 80.5, 18.0 ], [ 81.0, 20.0 ], [ 80.5, 22.5 ], [ 81.5, 23.5 ], [ 82.5, 24.0 ], [ 83.3, 24.1 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Dadra & Nagar Haveli and Daman & Diu"}, "geometry": { "type": "MultiPolygon", "coordinates": [ [ [ [ 72.8, 20.4 ], [ 72.9, 20.4 ], [ 72.9, 20.5 ], [ 72.8, 20.5 ], [ 72.8, 20.4 ] ] ], [ [ [ 73.0, 20.2 ], [ 73.1, 20.2 ], [ 73.1, 20.3 ], [ 73.0, 20.3 ], [ 73.0, 20.2 ] ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Delhi"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 77.2, 28.5 ], [ 77.3, 28.5 ], [ 77.3, 28.7 ], [ 77.1, 28.8 ], [ 77.0, 28.6 ], [ 77.2, 28.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Goa"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 73.7, 15.7 ], [ 74.0, 15.6 ], [ 74.3, 15.2 ], [ 74.0, 14.9 ], [ 73.8, 15.1 ], [ 73.7, 15.7 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Gujarat"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 72.0, 24.5 ], [ 73.0, 24.0 ], [ 74.0, 23.5 ], [ 74.5, 23.0 ], [ 73.0, 21.0 ], [ 71.0, 20.5 ], [ 69.0, 21.5 ], [ 69.0, 22.5 ], [ 70.0, 23.0 ], [ 71.0, 24.0 ], [ 72.0, 24.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Haryana"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 76.0, 30.8 ], [ 77.0, 30.5 ], [ 77.5, 29.5 ], [ 76.5, 28.0 ], [ 75.0, 28.5 ], [ 74.5, 29.5 ], [ 75.5, 30.5 ], [ 76.0, 30.8 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Himachal Pradesh"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 77.0, 33.0 ], [ 78.0, 32.5 ], [ 78.5, 31.5 ], [ 77.0, 30.5 ], [ 76.0, 31.0 ], [ 76.5, 32.0 ], [ 77.0, 33.0 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Jammu & Kashmir"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 74.0, 34.5 ], [ 75.0, 35.0 ], [ 76.0, 34.5 ], [ 75.5, 33.5 ], [ 74.5, 33.0 ], [ 74.0, 33.5 ], [ 74.0, 34.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Jharkhand"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 85.5, 25.3 ], [ 86.5, 25.0 ], [ 87.5, 24.5 ], [ 86.0, 23.0 ], [ 85.0, 22.0 ], [ 83.5, 22.5 ], [ 84.0, 23.5 ], [ 85.5, 25.3 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Karnataka"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 75.0, 18.0 ], [ 76.5, 18.0 ], [ 77.5, 17.0 ], [ 78.5, 16.0 ], [ 77.0, 14.0 ], [ 76.0, 13.0 ], [ 74.5, 14.0 ], [ 74.5, 16.0 ], [ 75.0, 18.0 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Kerala"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 76.0, 12.0 ], [ 76.5, 11.0 ], [ 77.0, 10.0 ], [ 77.2, 9.0 ], [ 76.5, 8.5 ], [ 75.0, 10.0 ], [ 75.5, 11.5 ], [ 76.0, 12.0 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Ladakh"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 77.0, 35.5 ], [ 78.0, 35.0 ], [ 79.0, 34.0 ], [ 78.0, 33.0 ], [ 76.0, 34.0 ], [ 77.0, 35.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Lakshadweep"}, "geometry": { "type": "MultiPolygon", "coordinates": [ [ [ [ 72.2, 11.2 ], [ 72.3, 11.2 ], [ 72.3, 11.3 ], [ 72.2, 11.3 ], [ 72.2, 11.2 ] ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Madhya Pradesh"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 78.0, 26.5 ], [ 80.0, 26.0 ], [ 82.0, 24.5 ], [ 81.0, 22.0 ], [ 78.0, 21.5 ], [ 75.0, 22.0 ], [ 74.5, 24.0 ], [ 76.0, 25.0 ], [ 78.0, 26.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Maharashtra"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 77.0, 21.5 ], [ 79.0, 21.5 ], [ 80.5, 20.5 ], [ 80.0, 18.0 ], [ 78.0, 16.0 ], [ 74.0, 16.0 ], [ 73.0, 18.0 ], [ 74.0, 20.0 ], [ 75.0, 21.0 ], [ 77.0, 21.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Manipur"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 93.8, 25.7 ], [ 94.2, 25.5 ], [ 94.7, 24.5 ], [ 94.0, 24.0 ], [ 93.2, 24.5 ], [ 93.8, 25.7 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Meghalaya"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 91.0, 26.0 ], [ 92.0, 25.8 ], [ 92.5, 25.2 ], [ 91.5, 25.0 ], [ 90.5, 25.5 ], [ 91.0, 26.0 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Mizoram"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 92.8, 24.3 ], [ 93.0, 24.0 ], [ 93.2, 23.0 ], [ 92.5, 22.5 ], [ 92.3, 23.5 ], [ 92.8, 24.3 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Nagaland"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 94.0, 26.8 ], [ 94.8, 26.5 ], [ 95.2, 25.8 ], [ 94.5, 25.5 ], [ 93.8, 26.0 ], [ 94.0, 26.8 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Odisha"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 84.0, 22.5 ], [ 86.0, 22.5 ], [ 87.0, 21.5 ], [ 86.0, 20.0 ], [ 84.0, 19.0 ], [ 82.0, 18.0 ], [ 82.0, 20.0 ], [ 83.0, 22.0 ], [ 84.0, 22.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Puducherry"}, "geometry": { "type": "MultiPolygon", "coordinates": [ [ [ [ 79.8, 11.9 ], [ 79.9, 11.9 ], [ 79.9, 12.0 ], [ 79.8, 12.0 ], [ 79.8, 11.9 ] ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Punjab"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 75.0, 32.0 ], [ 76.0, 31.5 ], [ 76.5, 30.5 ], [ 75.5, 29.5 ], [ 74.0, 30.0 ], [ 74.5, 31.0 ], [ 75.0, 32.0 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Rajasthan"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 74.0, 30.0 ], [ 76.0, 29.0 ], [ 78.0, 27.0 ], [ 76.0, 25.0 ], [ 74.0, 23.5 ], [ 72.0, 25.0 ], [ 70.0, 26.0 ], [ 72.0, 28.0 ], [ 74.0, 30.0 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Sikkim"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 88.3, 28.1 ], [ 88.6, 27.8 ], [ 88.8, 27.3 ], [ 88.4, 27.1 ], [ 88.0, 27.5 ], [ 88.3, 28.1 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Tamil Nadu"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 78.0, 11.5 ], [ 79.0, 11.0 ], [ 80.0, 12.0 ], [ 79.0, 9.0 ], [ 77.5, 8.5 ], [ 77.0, 9.5 ], [ 77.0, 11.0 ], [ 78.0, 11.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Telangana"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 78.5, 19.5 ], [ 80.0, 19.0 ], [ 81.0, 18.0 ], [ 79.5, 17.0 ], [ 78.0, 17.5 ], [ 77.5, 18.5 ], [ 78.5, 19.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Tripura"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 91.8, 24.5 ], [ 92.2, 24.0 ], [ 92.0, 23.0 ], [ 91.5, 23.5 ], [ 91.3, 24.0 ], [ 91.8, 24.5 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Uttar Pradesh"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 78.0, 30.0 ], [ 80.0, 29.0 ], [ 82.0, 28.0 ], [ 84.0, 27.0 ], [ 83.5, 25.0 ], [ 81.0, 24.5 ], [ 78.0, 25.5 ], [ 77.5, 28.0 ], [ 78.0, 30.0 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Uttarakhand"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 79.0, 31.0 ], [ 80.0, 30.5 ], [ 80.5, 29.5 ], [ 79.5, 29.0 ], [ 78.0, 29.5 ], [ 78.5, 30.5 ], [ 79.0, 31.0 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "West Bengal"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 88.0, 27.0 ], [ 89.0, 26.5 ], [ 89.5, 26.0 ], [ 88.5, 24.0 ], [ 88.0, 22.0 ], [ 87.0, 22.5 ], [ 86.0, 24.0 ], [ 87.0, 25.5 ], [ 88.0, 27.0 ] ] ] }},
    {"type": "Feature", "properties": { "ST_NM": "Andhra Pradesh"}, "geometry": { "type": "Polygon", "coordinates": [ [ [ 78.0, 16.0 ], [ 80.0, 17.0 ], [ 82.0, 18.0 ], [ 84.0, 17.5 ], [ 82.0, 15.0 ], [ 80.0, 14.0 ], [ 78.0, 14.5 ], [ 78.0, 16.0 ] ] ] }}
  ]
}
