import React, { useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import { Location } from '../types';

interface LocationFormProps {
  userLocation: Location | null;
  onSearch: (location: Location, radius: number) => void;
  isLoading: boolean;
}

const LocationForm: React.FC<LocationFormProps> = ({ userLocation, onSearch, isLoading }) => {
  const [customLocation, setCustomLocation] = useState<string>('');
  const [radius, setRadius] = useState<number>(3);
  const [useCurrentLocation, setUseCurrentLocation] = useState<boolean>(true);
  const [geocodeError, setGeocodeError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeocodeError(null);
    
    if (useCurrentLocation && userLocation) {
      onSearch(userLocation, radius);
    } else if (!useCurrentLocation && customLocation.trim()) {
      try {
        // 実際のアプリケーションでは、ここで駅名から位置情報を取得するAPIを呼び出します
        // 例: Google Maps Geocoding API
        // const response = await axios.get('https://maps.googleapis.com/maps/api/geocode/json', {
        //   params: {
        //     address: customLocation + '駅,日本',
        //     key: 'YOUR_GOOGLE_MAPS_API_KEY'
        //   }
        // });
        
        // if (response.data.results.length > 0) {
        //   const location = response.data.results[0].geometry.location;
        //   onSearch({ 
        //     latitude: location.lat, 
        //     longitude: location.lng 
        //   }, radius);
        // } else {
        //   setGeocodeError('指定された駅が見つかりませんでした。');
        // }

        // モックデータを使用
        console.log('Geocoding station name:', customLocation);
        
        // 駅名に基づいて位置情報を返す簡易的なモック
        const mockLocations: {[key: string]: Location} = {
          '渋谷': { latitude: 35.658034, longitude: 139.701636 },
          '新宿': { latitude: 35.690921, longitude: 139.700258 },
          '東京': { latitude: 35.681236, longitude: 139.767125 },
          '池袋': { latitude: 35.729757, longitude: 139.711426 },
          '品川': { latitude: 35.628751, longitude: 139.738967 }
        };
        
        // 入力された駅名から位置情報を検索
        const stationKey = Object.keys(mockLocations).find(
          key => customLocation.includes(key)
        );
        
        if (stationKey) {
          onSearch(mockLocations[stationKey], radius);
        } else {
          // デフォルトとして東京駅を使用
          onSearch({ latitude: 35.681236, longitude: 139.767125 }, radius);
        }
      } catch (error) {
        console.error('Error geocoding station name:', error);
        setGeocodeError('駅名の位置情報取得中にエラーが発生しました。');
      }
    } else {
      setGeocodeError('駅名を入力してください。');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
        <MapPin size={20} className="mr-2 text-blue-600" />
        位置情報設定
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <div className="flex items-center mb-2">
            <input
              type="radio"
              id="useCurrentLocation"
              name="locationType"
              className="mr-2"
              checked={useCurrentLocation}
              onChange={() => setUseCurrentLocation(true)}
            />
            <label htmlFor="useCurrentLocation" className="text-gray-700">
              現在地を使用
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              type="radio"
              id="useCustomLocation"
              name="locationType"
              className="mr-2"
              checked={!useCurrentLocation}
              onChange={() => setUseCurrentLocation(false)}
            />
            <label htmlFor="useCustomLocation" className="text-gray-700">
              駅名を指定
            </label>
          </div>
        </div>
        
        {!useCurrentLocation && (
          <div className="mb-4">
            <input
              type="text"
              value={customLocation}
              onChange={(e) => setCustomLocation(e.target.value)}
              placeholder="駅名を入力（例：渋谷駅）"
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {geocodeError && (
              <p className="text-red-500 text-xs mt-1">{geocodeError}</p>
            )}
          </div>
        )}
        
        <div className="mb-4">
          <label htmlFor="radius" className="block text-gray-700 mb-1">
            検索範囲 (km)
          </label>
          <input
            type="range"
            id="radius"
            min="1"
            max="10"
            step="1"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>1km</span>
            <span>{radius}km</span>
            <span>10km</span>
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-300 flex items-center justify-center"
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              検索中...
            </span>
          ) : (
            <span className="flex items-center">
              <Search size={18} className="mr-2" />
              ランダム駅を検索
            </span>
          )}
        </button>
      </form>
    </div>
  );
};

export default LocationForm;