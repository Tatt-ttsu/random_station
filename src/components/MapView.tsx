import React, { useRef, useEffect } from 'react';
import Map, { Marker, NavigationControl, Popup } from 'react-map-gl';
import { MapPin, Train, Utensils } from 'lucide-react';
import { Station, Restaurant } from '../types';

import 'mapbox-gl/dist/mapbox-gl.css';

interface MapViewProps {
  station: Station | null;
  restaurants: Restaurant[];
  selectedRestaurant: Restaurant | null;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

const MapView: React.FC<MapViewProps> = ({ 
  station, 
  restaurants, 
  selectedRestaurant,
  onSelectRestaurant
}) => {
  const mapRef = useRef(null);
  const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

  useEffect(() => {
    if (selectedRestaurant && mapRef.current) {
      // Zoom to selected restaurant
      // This would be implemented with the actual map library methods
    }
  }, [selectedRestaurant]);

  if (!station) return null;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">地図</h2>
      
      <div className="h-[400px] rounded-lg overflow-hidden">
        <Map
          ref={mapRef}
          initialViewState={{
            latitude: station.latitude,
            longitude: station.longitude,
            zoom: 14
          }}
          style={{ width: '100%', height: '100%' }}
          mapStyle="mapbox://styles/mapbox/streets-v11"
          mapboxAccessToken={MAPBOX_TOKEN}
        >
          <NavigationControl position="top-right" />
          
          {/* Station Marker */}
          <Marker
            latitude={station.latitude}
            longitude={station.longitude}
            anchor="bottom"
          >
            <div className="flex flex-col items-center">
              <div className="bg-blue-600 p-2 rounded-full text-white">
                <Train size={16} />
              </div>
              <div className="bg-white px-2 py-1 rounded text-xs font-semibold shadow-md mt-1">
                {station.name}
              </div>
            </div>
          </Marker>
          
          {/* Restaurant Markers */}
          {restaurants.map(restaurant => (
            <Marker
              key={restaurant.id}
              latitude={restaurant.latitude}
              longitude={restaurant.longitude}
              anchor="bottom"
              onClick={(e) => {
                e.originalEvent.stopPropagation();
                onSelectRestaurant(restaurant);
              }}
            >
              <div className="flex flex-col items-center">
                <div className={`p-2 rounded-full text-white ${
                  selectedRestaurant?.id === restaurant.id 
                    ? 'bg-red-600 animate-pulse' 
                    : 'bg-orange-500'
                }`}>
                  <Utensils size={16} />
                </div>
              </div>
            </Marker>
          ))}
          
          {/* Popup for selected restaurant */}
          {selectedRestaurant && (
            <Popup
              latitude={selectedRestaurant.latitude}
              longitude={selectedRestaurant.longitude}
              anchor="top"
              closeButton={true}
              closeOnClick={false}
              onClose={() => onSelectRestaurant(selectedRestaurant)}
            >
              <div className="p-2 max-w-[200px]">
                <h3 className="font-semibold text-sm">{selectedRestaurant.name}</h3>
                <p className="text-xs text-gray-600">{selectedRestaurant.category}</p>
                <div className="mt-2 text-xs">
                  <div className="flex items-center">
                    <MapPin size={12} className="mr-1 text-gray-500" />
                    <span>駅から{(selectedRestaurant.distance || 0) * 1000}m</span>
                  </div>
                </div>
                <a 
                  href={selectedRestaurant.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-xs text-blue-600 hover:text-blue-800 block"
                >
                  詳細を見る
                </a>
              </div>
            </Popup>
          )}
        </Map>
      </div>
    </div>
  );
};

export default MapView;