import React, { useState, useEffect } from 'react';
import { useGeolocation } from './hooks/useGeolocation';
import { fetchNearbyStations, getRandomStation } from './api/stationApi';
import { fetchRestaurantsNearStation } from './api/restaurantApi';
import { Station, Restaurant, Location } from './types';
import { Dices, MapPin, Utensils, Loader2, ChevronRight, X, Train } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LocationForm from './components/LocationForm';
import CategoryFilter from './components/CategoryFilter';
import RestaurantList from './components/RestaurantList';
import MapView from './components/MapView';

function App() {
  const { location: userLocation, error: locationError } = useGeolocation();
  
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [isSelecting, setIsSelecting] = useState<boolean>(false);
  const [currentLine, setCurrentLine] = useState<string>('');
  const [currentStation, setCurrentStation] = useState<string>('');
  
  const [error, setError] = useState<string | null>(null);
  const [isLoadingStations, setIsLoadingStations] = useState<boolean>(false);
  const [isLoadingRestaurants, setIsLoadingRestaurants] = useState<boolean>(false);

  // APIキーの確認
  useEffect(() => {
    const hotpepperKey = import.meta.env.VITE_HOTPEPPER_API_KEY;
    const mapboxToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;
    
    if (hotpepperKey === 'your_hotpepper_api_key') {
      console.warn('ホットペッパーAPIキーが設定されていません。.envファイルを確認してください。');
    }
    
    if (mapboxToken === 'your_mapbox_access_token') {
      console.warn('MapboxアクセストークンがAPIキーが設定されていません。.envファイルを確認してください。');
    }
  }, []);

  // Filter restaurants when category changes
  useEffect(() => {
    if (selectedStation && restaurants.length > 0) {
      handleFindRestaurants();
    }
  }, [selectedCategory]);

  const simulateRandomSelection = async (stations: Station[]) => {
    setIsSelecting(true);
    
    // 路線ごとに駅をグループ化
    const stationsByLine = stations.reduce((acc, station) => {
      const line = station.line || 'その他';
      if (!acc[line]) {
        acc[line] = [];
      }
      acc[line].push(station);
      return acc;
    }, {} as Record<string, Station[]>);

    // 路線名の配列を取得
    const lines = Object.keys(stationsByLine);
    
    // ランダムに路線を選択
    const selectedLine = lines[Math.floor(Math.random() * lines.length)];
    
    // 選択された路線から駅をランダムに選択
    const stationsInSelectedLine = stationsByLine[selectedLine];
    const finalStation = stationsInSelectedLine[Math.floor(Math.random() * stationsInSelectedLine.length)];

    if (!finalStation) {
      setIsSelecting(false);
      return;
    }

    // Step 1: 路線名のアニメーション（10回）
    for (let i = 0; i < 10; i++) {
      const randomLine = lines[Math.floor(Math.random() * lines.length)];
      setCurrentLine(randomLine);
      setCurrentStation('---');
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    // 最終的な路線名を表示
    setCurrentLine(finalStation.line || '');
    await new Promise(resolve => setTimeout(resolve, 500));

    // Step 2: 駅名のアニメーション（15回）
    for (let i = 0; i < 15; i++) {
      const randomStation = stationsInSelectedLine[Math.floor(Math.random() * stationsInSelectedLine.length)].name;
      setCurrentStation(randomStation);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // 最終的な駅名を表示
    setCurrentStation(finalStation.name);
    await new Promise(resolve => setTimeout(resolve, 500));
    setSelectedStation(finalStation);
    
    setIsSelecting(false);
  };

  const handleSearch = async (location: Location, radius: number) => {
    setError(null);
    setIsLoadingStations(true);
    setSelectedStation(null);
    setRestaurants([]);
    setSelectedRestaurant(null);
    setCurrentLine('');
    setCurrentStation('');
    
    try {
      const nearbyStations = await fetchNearbyStations(location, radius);
      
      if (nearbyStations.length === 0) {
        setError('指定された範囲内に駅が見つかりませんでした。検索範囲を広げてお試しください。');
      } else {
        await simulateRandomSelection(nearbyStations);
      }
    } catch (err) {
      setError('駅情報の取得中にエラーが発生しました。しばらくしてからお試しください。');
      console.error(err);
    } finally {
      setIsLoadingStations(false);
    }
  };

  const handleFindRestaurants = async () => {
    if (!selectedStation) return;
    
    setError(null);
    setIsLoadingRestaurants(true);
    setRestaurants([]);
    setSelectedRestaurant(null);
    
    try {
      const nearbyRestaurants = await fetchRestaurantsNearStation(
        {
          latitude: selectedStation.latitude,
          longitude: selectedStation.longitude
        },
        1, // 1km radius around the station
        selectedCategory
      );
      
      if (nearbyRestaurants.length === 0) {
        setError('選択された駅の周辺にお店が見つかりませんでした。別の駅を試すか、カテゴリーを変更してください。');
      } else {
        setRestaurants(nearbyRestaurants);
        setSelectedRestaurant(nearbyRestaurants[0]);
      }
    } catch (err) {
      setError('お店情報の取得中にエラーが発生しました。しばらくしてからお試しください。');
      console.error(err);
    } finally {
      setIsLoadingRestaurants(false);
    }
  };

  const handleSelectRestaurant = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Dices className="w-8 h-8 text-indigo-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                ランダム駅グルメ
              </h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* エラーメッセージ */}
        <AnimatePresence>
          {(locationError || error) && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6"
            >
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <X className="h-5 w-5 text-red-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">
                      {locationError || error}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 左サイドバー */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 mb-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="w-5 h-5 text-indigo-600" />
                <h2 className="text-lg font-semibold text-gray-800">位置情報設定</h2>
              </div>
              <LocationForm 
                userLocation={userLocation} 
                onSearch={handleSearch}
                isLoading={isLoadingStations}
              />
            </motion.div>

            {(isSelecting || selectedStation) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg p-6 mb-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Train className="w-5 h-5 text-indigo-600" />
                    <h2 className="text-lg font-semibold text-gray-800">駅を選択中...</h2>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {/* 路線名のアニメーション */}
                  <motion.div
                    animate={{ scale: isSelecting ? [1, 1.05, 1] : 1 }}
                    transition={{ duration: 0.3, repeat: isSelecting ? Infinity : 0 }}
                    className="bg-gray-50 p-4 rounded-lg"
                  >
                    <p className="text-sm text-gray-500">路線</p>
                    <p className="text-xl font-bold text-gray-800">{currentLine || '---'}</p>
                  </motion.div>

                  {/* 駅名のアニメーション */}
                  <motion.div
                    animate={{ scale: isSelecting ? [1, 1.05, 1] : 1 }}
                    transition={{ duration: 0.3, repeat: isSelecting ? Infinity : 0 }}
                    className="bg-gray-50 p-4 rounded-lg"
                  >
                    <p className="text-sm text-gray-500">駅名</p>
                    <p className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      {currentStation || '---'}
                    </p>
                  </motion.div>
                </div>

                {selectedStation && !isSelecting && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleFindRestaurants}
                    disabled={isLoadingRestaurants}
                    className="w-full mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center justify-center space-x-2 hover:bg-indigo-700 transition-colors disabled:opacity-50"
                  >
                    {isLoadingRestaurants ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span>この駅のお店を探す</span>
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>
                )}
              </motion.div>
            )}

            {restaurants.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex items-center space-x-2 mb-4">
                  <Utensils className="w-5 h-5 text-indigo-600" />
                  <h2 className="text-lg font-semibold text-gray-800">カテゴリーフィルター</h2>
                </div>
                <CategoryFilter 
                  selectedCategory={selectedCategory}
                  onCategoryChange={handleCategoryChange}
                />
              </motion.div>
            )}
          </div>

          {/* メインコンテンツ */}
          <div className="lg:col-span-8">
            {restaurants.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <MapView 
                    station={selectedStation}
                    restaurants={restaurants}
                    selectedRestaurant={selectedRestaurant}
                    onSelectRestaurant={handleSelectRestaurant}
                  />
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <RestaurantList 
                    restaurants={restaurants}
                    selectedRestaurant={selectedRestaurant}
                    onSelectRestaurant={handleSelectRestaurant}
                  />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-12 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-gray-600 text-sm">
            © 2025 ランダム駅グルメ - 美味しい発見をお手伝い
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
