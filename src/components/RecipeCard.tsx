import React from 'react';
import { MapPin, Tag, Eye } from 'lucide-react';
import { Recipe } from '../types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
  onViewDetails: (recipe: Recipe) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onViewDetails }) => {
  return (
    <div className="card group cursor-pointer" onClick={() => onViewDetails(recipe)}>
      <div className="relative overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors duration-200">
          {recipe.strMeal}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <Tag className="w-4 h-4" />
            <span>{recipe.strCategory}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{recipe.strArea}</span>
          </div>
        </div>

        {recipe.strTags && (
          <div className="flex flex-wrap gap-1 mb-3">
            {recipe.strTags.split(',').slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full"
              >
                {tag.trim()}
              </span>
            ))}
          </div>
        )}
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(recipe);
          }}
          className="w-full btn-primary text-sm py-2"
        >
          View Recipe
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;