import React, { useState, useEffect } from 'react';
import { X, Clock, Users, ChefHat, ExternalLink, ArrowLeft } from 'lucide-react';
import { Recipe } from '../types/recipe';
import { recipeApi } from '../services/recipeApi';

interface RecipeDetailsProps {
  recipeId: string;
  onClose: () => void;
  onBack: () => void;
}

const RecipeDetails: React.FC<RecipeDetailsProps> = ({ recipeId, onClose, onBack }) => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecipeDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await recipeApi.getRecipeDetails(recipeId);
        if (response.meals && response.meals[0]) {
          setRecipe(response.meals[0]);
        } else {
          setError('Recipe not found');
        }
      } catch (err) {
        setError('Failed to load recipe details');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipeDetails();
  }, [recipeId]);

  const getIngredients = (recipe: Recipe): Array<{ingredient: string, measure: string}> => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: measure ? measure.trim() : ''
        });
      }
    }
    return ingredients;
  };

  const formatInstructions = (instructions: string): string[] => {
    return instructions
      .split(/\r?\n/)
      .filter(step => step.trim())
      .map(step => step.replace(/^\d+\.\s*/, '').trim())
      .filter(step => step.length > 0);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto"></div>
          <p className="text-center mt-4 text-gray-600">Loading recipe...</p>
        </div>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Oops!</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button onClick={onClose} className="btn-primary">
            Close
          </button>
        </div>
      </div>
    );
  }

  const ingredients = getIngredients(recipe);
  const instructions = formatInstructions(recipe.strInstructions);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Results
          </button>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* Recipe Header */}
          <div className="relative">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-64 sm:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">{recipe.strMeal}</h1>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <ChefHat className="w-4 h-4" />
                  {recipe.strCategory}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {recipe.strArea} Cuisine
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-8">
            {/* Tags */}
            {recipe.strTags && (
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Tags</h2>
                <div className="flex flex-wrap gap-2">
                  {recipe.strTags.split(',').map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm"
                    >
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Ingredients */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Ingredients</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ingredients.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                  >
                    <span className="font-medium text-gray-800">{item.ingredient}</span>
                    <span className="text-gray-600">{item.measure}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructions */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Instructions</h2>
              <div className="space-y-4">
                {instructions.map((instruction, index) => (
                  <div
                    key={index}
                    className="flex gap-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <span className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      {index + 1}
                    </span>
                    <p className="text-gray-700 leading-relaxed">{instruction}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* YouTube Link */}
            {recipe.strYoutube && (
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Video Tutorial</h2>
                <a
                  href={recipe.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-medium transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                  Watch on YouTube
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;