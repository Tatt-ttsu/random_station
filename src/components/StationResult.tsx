import React from 'react';
import { Train, MapPin } from 'lucide-react';
import { Station } from '../types';

interface StationResultProps {
  station: Station | null;
  onFindRestaurants: () => void;
  isLoading: boolean;
}

const StationResult: React.FC<StationResultProps> = ({ station, onFindRestaurants, isLoading }) => {
  if (!station) return null;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center">
            <Train size={24} className="mr-2 text-blue-600" />
            {station.name}
          </h2>
          <p className="text-gray-600 mt-1">{station.line}</p>
        </div>
        <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium flex items-center">
          <MapPin size={14} className="mr-1" />
          {station.distance ? `約${station.distance.toFixed(1)}km` : '距離不明'}
        </div>
      </div>
      
      <div className="border-t border-gray-200 pt-4">
        <button
          onClick={onFindRestaurants}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded transition duration-300 flex items-center justify-center"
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
            '周辺のお店を探す'
          )}
        </button>
      </div>
    </div>
  );
};

export default StationResult;