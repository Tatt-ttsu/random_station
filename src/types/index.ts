export interface Station {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  line: string;
  distance?: number;
}

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  address: string;
  openTime: string;
  budget: string;
  rating: number;
  latitude: number;
  longitude: number;
  imageUrl: string;
  url: string;
  distance?: number;
}

export interface Location {
  latitude: number;
  longitude: number;
}

export interface SearchParams {
  location: Location;
  radius: number;
  category: string;
}