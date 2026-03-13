import axios from 'axios';
import { Restaurant, Location } from '../types';

const HOTPEPPER_API_KEY = import.meta.env.VITE_HOTPEPPER_API_KEY;
const HOTPEPPER_API_URL = 'https://webservice.recruit.co.jp/hotpepper/gourmet/v1/';

export const fetchRestaurantsNearStation = async (
  location: Location, 
  radius: number = 1, 
  category: string = ''
): Promise<Restaurant[]> => {
  try {
    // 実際のホットペッパーAPIを呼び出す場合は以下のようにします
    // const response = await axios.get(HOTPEPPER_API_URL, {
    //   params: {
    //     key: HOTPEPPER_API_KEY,
    //     lat: location.latitude,
    //     lng: location.longitude,
    //     range: convertKmToRange(radius), // ホットペッパーAPIの範囲パラメータに変換
    //     genre: convertCategoryToGenre(category), // カテゴリをホットペッパーのジャンルコードに変換
    //     count: 20,
    //     format: 'json'
    //   }
    // });
    
    // return response.data.results.shop.map((shop: any) => ({
    //   id: shop.id,
    //   name: shop.name,
    //   category: shop.genre.name,
    //   address: shop.address,
    //   openTime: shop.open,
    //   budget: shop.budget.name,
    //   rating: parseFloat(shop.rating) || 3.0,
    //   latitude: parseFloat(shop.lat),
    //   longitude: parseFloat(shop.lng),
    //   imageUrl: shop.photo.pc.l,
    //   url: shop.urls.pc,
    //   distance: calculateDistance(location.latitude, location.longitude, parseFloat(shop.lat), parseFloat(shop.lng))
    // }));

    console.log('Searching for restaurants near', location, 'within', radius, 'km', 'category:', category);
    
    // Mock data for restaurants
    const mockRestaurants: Restaurant[] = [
      {
        id: '1',
        name: '居酒屋 和楽',
        category: '居酒屋',
        address: '東京都渋谷区道玄坂1-1-1',
        openTime: '17:00～23:30',
        budget: '3000円～4000円',
        rating: 3.8,
        latitude: location.latitude + 0.001,
        longitude: location.longitude + 0.002,
        imageUrl: 'https://images.unsplash.com/photo-1554358018-d7745723c3fc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        url: 'https://example.com/restaurant1'
      },
      {
        id: '2',
        name: 'ラーメン 一番',
        category: 'ラーメン',
        address: '東京都渋谷区神南2-2-2',
        openTime: '11:00～翌2:00',
        budget: '1000円～1500円',
        rating: 4.2,
        latitude: location.latitude - 0.001,
        longitude: location.longitude + 0.001,
        imageUrl: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        url: 'https://example.com/restaurant2'
      },
      {
        id: '3',
        name: 'カフェ ブルー',
        category: 'カフェ',
        address: '東京都渋谷区宇田川町3-3-3',
        openTime: '10:00～22:00',
        budget: '1500円～2500円',
        rating: 4.0,
        latitude: location.latitude + 0.002,
        longitude: location.longitude - 0.001,
        imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        url: 'https://example.com/restaurant3'
      },
      {
        id: '4',
        name: '焼肉 極上',
        category: '焼肉',
        address: '東京都渋谷区桜丘町4-4-4',
        openTime: '17:00～23:00',
        budget: '5000円～7000円',
        rating: 4.5,
        latitude: location.latitude - 0.002,
        longitude: location.longitude - 0.002,
        imageUrl: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        url: 'https://example.com/restaurant4'
      },
      {
        id: '5',
        name: '寿司 海鮮',
        category: '寿司',
        address: '東京都渋谷区円山町5-5-5',
        openTime: '11:30～22:00',
        budget: '3000円～5000円',
        rating: 4.3,
        latitude: location.latitude + 0.0015,
        longitude: location.longitude + 0.0015,
        imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        url: 'https://example.com/restaurant5'
      }
    ];

    // Filter by category if provided
    let filteredRestaurants = mockRestaurants;
    if (category) {
      filteredRestaurants = mockRestaurants.filter(r => r.category === category);
    }

    // Calculate distance from the station
    const restaurantsWithDistance = filteredRestaurants.map(restaurant => {
      const distance = calculateDistance(
        location.latitude,
        location.longitude,
        restaurant.latitude,
        restaurant.longitude
      );
      return { ...restaurant, distance };
    }).filter(restaurant => (restaurant.distance || 0) <= radius);

    // Sort by distance
    return restaurantsWithDistance.sort((a, b) => (a.distance || 0) - (b.distance || 0));
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    throw error;
  }
};

// ホットペッパーAPIの範囲パラメータに変換する関数
// 1: 300m, 2: 500m, 3: 1000m, 4: 2000m, 5: 3000m
const convertKmToRange = (km: number): number => {
  if (km <= 0.3) return 1;
  if (km <= 0.5) return 2;
  if (km <= 1) return 3;
  if (km <= 2) return 4;
  return 5; // 3km以上は全て5
};

// カテゴリをホットペッパーのジャンルコードに変換する関数
const convertCategoryToGenre = (category: string): string => {
  const genreMap: {[key: string]: string} = {
    '居酒屋': 'G001',
    'ラーメン': 'G013',
    'カフェ': 'G014',
    '焼肉': 'G008',
    '寿司': 'G002'
  };
  
  return genreMap[category] || '';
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