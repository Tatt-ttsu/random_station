import React from 'react';
import { Star, MapPin, Clock, DollarSign, ExternalLink } from 'lucide-react';
import { Restaurant } from '../types';

interface RestaurantListProps {
  restaurants: Restaurant[];
  selectedRestaurant: Restaurant | null;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

const RestaurantList: React.FC<RestaurantListProps> = ({ 
  restaurants, 
  selectedRestaurant,
  onSelectRestaurant
}) => {
  if (restaurants.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <p className="text-gray-600">お店が見つかりませんでした。検索条件を変更してお試しください。</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">おすすめのお店 ({restaurants.length}件)</h2>
      
      <div className="space-y-4">
        {restaurants.map(restaurant => (
          <div 
            key={restaurant.id}
            className={`border rounded-lg overflow-hidden hover:shadow-md transition duration-300 cursor-pointer ${
              selectedRestaurant?.id === restaurant.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => onSelectRestaurant(restaurant)}
          >
            <div className="flex flex-col sm:flex-row">
              <div className="sm:w-1/3 h-48 sm:h-auto">
                <img 
                  src={restaurant.imageUrl} 
                  alt={restaurant.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:w-2/3">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-gray-800">{restaurant.name}</h3>
                  <div className="flex items-center bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                    <Star size={12} className="mr-1" />
                    {restaurant.rating}
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mt-1">{restaurant.category}</p>
                
                <div className="mt-3 space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin size={14} className="mr-2 text-gray-400" />
                    <span>{restaurant.address}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock size={14} className="mr-2 text-gray-400" />
                    <span>{restaurant.openTime}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign size={14} className="mr-2 text-gray-400" />
                    <span>{restaurant.budget}</span>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-between items-center">
                  <div className="text-sm text-blue-600">
                    {restaurant.distance ? `駅から約${(restaurant.distance * 1000).toFixed(0)}m` : '距離不明'}
                  </div>
                  <a 
                    href={restaurant.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    詳細を見る
                    <ExternalLink size={12} className="ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantList;