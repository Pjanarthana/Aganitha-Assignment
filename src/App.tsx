import React, { useState, useEffect } from 'react';
import { Recipe } from './types/recipe';
import { recipeApi } from './services/recipeApi';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import RecipeGrid from './components/RecipeGrid';
import RecipeDetails from './components/RecipeDetails';

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleSearch = async (query: string, type: 'ingredient' | 'name') => {
    setLoading(true);
    setError(null);
    setSearchQuery(query);

    try {
      let response;
      if (type === 'ingredient') {
        response = await recipeApi.searchByIngredient(query);
      } else {
        response = await recipeApi.searchByName(query);
      }

      if (response.meals) {
        setRecipes(response.meals);
      } else {
        setRecipes([]);
      }
    } catch (err) {
      setError('Failed to fetch recipes. Please try again.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategorySelect = async (category: string) => {
    setLoading(true);
    setError(null);
    setSearchQuery(`Category: ${category}`);

    try {
      const response = await recipeApi.searchByCategory(category);
      if (response.meals) {
        setRecipes(response.meals);
      } else {
        setRecipes([]);
      }
    } catch (err) {
      setError('Failed to fetch recipes. Please try again.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAreaSelect = async (area: string) => {
    setLoading(true);
    setError(null);
    setSearchQuery(`Cuisine: ${area}`);

    try {
      const response = await recipeApi.searchByArea(area);
      if (response.meals) {
        setRecipes(response.meals);
      } else {
        setRecipes([]);
      }
    } catch (err) {
      setError('Failed to fetch recipes. Please try again.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleGetRandomRecipe = async () => {
    setLoading(true);
    setError(null);
    setSearchQuery('Random Recipe');

    try {
      const response = await recipeApi.getRandomRecipe();
      if (response.meals) {
        setRecipes([response.meals[0]]);
      } else {
        setRecipes([]);
      }
    } catch (err) {
      setError('Failed to fetch random recipe. Please try again.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (recipe: Recipe) => {
    setSelectedRecipeId(recipe.idMeal);
  };

  const handleCloseDetails = () => {
    setSelectedRecipeId(null);
  };

  const handleBackToResults = () => {
    setSelectedRecipeId(null);
  };

  // Load some default recipes on initial load
  useEffect(() => {
    handleSearch('chicken', 'ingredient');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <Header onGetRandomRecipe={handleGetRandomRecipe} loading={loading} />
        
        <div className="space-y-8">
          <SearchBar onSearch={handleSearch} loading={loading} />
          
          <CategoryFilter
            onCategorySelect={handleCategorySelect}
            onAreaSelect={handleAreaSelect}
            loading={loading}
          />

          {searchQuery && !loading && (
            <div className="text-center">
              <p className="text-gray-600">
                {recipes.length > 0
                  ? `Found ${recipes.length} recipe${recipes.length === 1 ? '' : 's'} for "${searchQuery}"`
                  : `No recipes found for "${searchQuery}"`
                }
              </p>
            </div>
          )}

          <RecipeGrid
            recipes={recipes}
            loading={loading}
            error={error}
            onViewDetails={handleViewDetails}
          />
        </div>
      </div>

      {selectedRecipeId && (
        <RecipeDetails
          recipeId={selectedRecipeId}
          onClose={handleCloseDetails}
          onBack={handleBackToResults}
        />
      )}
    </div>
  );
}

export default App;