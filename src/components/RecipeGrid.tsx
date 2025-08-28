import React from 'react';
import { Recipe } from '../types/recipe';
import RecipeCard from './RecipeCard';

interface RecipeGridProps {
  recipes: Recipe[];
  loading: boolean;
  error: string | null;
  onViewDetails: (recipe: Recipe) => void;
}

const RecipeGrid: React.FC<RecipeGridProps> = ({ recipes, loading, error, onViewDetails }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="card">
            <div className="skeleton h-48 w-full mb-4"></div>
            <div className="p-4 space-y-3">
              <div className="skeleton h-6 w-3/4"></div>
              <div className="flex justify-between">
                <div className="skeleton h-4 w-1/3"></div>
                <div className="skeleton h-4 w-1/3"></div>
              </div>
              <div className="skeleton h-10 w-full"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">😵</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Something went wrong</h3>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  if (!recipes.length) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🍽️</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No recipes found</h3>
        <p className="text-gray-600">Try searching with different ingredients or browse by category</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.idMeal}
          recipe={recipe}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
};

export default RecipeGrid;