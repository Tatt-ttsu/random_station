import React from 'react';
import { MapPin, Utensils } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MapPin size={24} className="text-yellow-300" />
          <h1 className="text-xl font-bold">ランダム駅グルメ</h1>
        </div>
        <div className="flex items-center space-x-1">
          <Utensils size={18} className="text-yellow-300" />
          <span className="text-sm">美味しい発見</span>
        </div>
      </div>
    </header>
  );
};

export default Header;