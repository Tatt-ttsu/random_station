import { Station, Location } from '../types';

interface StationData {
  name: string;
  line: string;
  latitude: number;
  longitude: number;
}

let stationList: StationData[] | null = null;

// CSVからデータを読み込む関数
const loadStationData = async (): Promise<StationData[]> => {
  if (stationList) return stationList;

  try {
    const response = await fetch('/data/stations_with_lines.csv');
    const csvText = await response.text();
    
    const stations: StationData[] = csvText
      .split('\n')
      .filter(line => line.trim()) // 空行を除外
      .map(line => {
        // カンマで分割（駅名,緯度,経度,路線名）
        const [name, lat, lon, line_name] = line.split(',').map(s => s.trim());
        return {
          name,
          line: line_name,
          latitude: parseFloat(lat),
          longitude: parseFloat(lon)
        };
      })
      .filter(station => 
        !isNaN(station.latitude) && 
        !isNaN(station.longitude) && 
        station.name && 
        station.line
      ); // 不正なデータを除外

    stationList = stations;
    return stations;
  } catch (error) {
    console.error('Error loading station data:', error);
    throw error;
  }
};

export const fetchNearbyStations = async (location: Location, radius: number): Promise<Station[]> => {
  try {
    const stations = await loadStationData();
    
    // 指定された位置から各駅までの距離を計算し、
    // 指定された半径内の駅のみをフィルタリング
    const nearbyStations = stations
      .map(station => ({
        id: `${station.line}-${station.name}`,
        name: station.name,
        line: station.line,
        latitude: station.latitude,
        longitude: station.longitude,
        distance: calculateDistance(
          location.latitude,
          location.longitude,
          station.latitude,
          station.longitude
        )
      }))
      .filter(station => station.distance <= radius);

    // 結果をランダムにシャッフル
    return shuffleArray(nearbyStations);
  } catch (error) {
    console.error('Error fetching nearby stations:', error);
    throw error;
  }
};

// Fisher-Yatesシャッフルアルゴリズム
const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const getRandomStation = (stations: Station[]): Station | null => {
  if (stations.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * stations.length);
  return stations[randomIndex];
};

// Haversine formula to calculate distance between two points on Earth
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Radius of the Earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const distance = R * c; // Distance in km
  return distance;
};

const deg2rad = (deg: number): number => {
  return deg * (Math.PI/180);
};
