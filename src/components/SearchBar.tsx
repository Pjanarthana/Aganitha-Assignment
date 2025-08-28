import React, { useState } from 'react';
import { Search, ChefHat } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string, type: 'ingredient' | 'name') => void;
  loading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, loading }) => {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<'ingredient' | 'name'>('ingredient');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim(), searchType);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchType === 'ingredient' ? "Enter ingredients (e.g., chicken, tomato)" : "Enter recipe name"}
              className="input-field pl-10"
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
          >
            <ChefHat className="w-5 h-5" />
            {loading ? 'Searching...' : 'Find Recipes'}
          </button>
        </div>
        
        <div className="flex gap-4 justify-center">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="searchType"
              value="ingredient"
              checked={searchType === 'ingredient'}
              onChange={(e) => setSearchType(e.target.value as 'ingredient')}
              className="text-emerald-500 focus:ring-emerald-500"
            />
            <span className="text-gray-700 font-medium">By Ingredients</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="searchType"
              value="name"
              checked={searchType === 'name'}
              onChange={(e) => setSearchType(e.target.value as 'name')}
              className="text-emerald-500 focus:ring-emerald-500"
            />
            <span className="text-gray-700 font-medium">By Recipe Name</span>
          </label>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;