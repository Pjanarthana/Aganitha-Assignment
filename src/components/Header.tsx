import React from 'react';
import { ChefHat, Sparkles } from 'lucide-react';

interface HeaderProps {
  onGetRandomRecipe: () => void;
  loading: boolean;
}

const Header: React.FC<HeaderProps> = ({ onGetRandomRecipe, loading }) => {
  return (
    <header className="text-center mb-12">
      <div className="flex items-center justify-center gap-3 mb-4">
        <ChefHat className="w-12 h-12 text-emerald-500" />
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800">
          Recipe<span className="text-emerald-500">Finder</span>
        </h1>
      </div>
      <p className="text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
        Discover delicious recipes based on ingredients you have at home. 
        Perfect for busy professionals who want to cook amazing meals!
      </p>
      <button
        onClick={onGetRandomRecipe}
        disabled={loading}
        className="btn-secondary inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Sparkles className="w-5 h-5" />
        {loading ? 'Getting Recipe...' : 'Surprise Me!'}
      </button>
    </header>
  );
};

export default Header;