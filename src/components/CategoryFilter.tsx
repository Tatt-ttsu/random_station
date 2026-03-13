import React from 'react';
import { Filter } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: '', name: 'すべて' },
    { id: '居酒屋', name: '居酒屋' },
    { id: 'ラーメン', name: 'ラーメン' },
    { id: 'カフェ', name: 'カフェ' },
    { id: '焼肉', name: '焼肉' },
    { id: '寿司', name: '寿司' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex items-center mb-3">
        <Filter size={16} className="mr-2 text-gray-600" />
        <h3 className="text-sm font-medium text-gray-700">カテゴリーで絞り込み</h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category.id}
            className={`px-3 py-1 rounded-full text-sm ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            onClick={() => onCategoryChange(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;