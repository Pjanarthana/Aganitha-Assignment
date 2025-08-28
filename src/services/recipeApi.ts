const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const recipeApi = {
  // Search by ingredient
  searchByIngredient: async (ingredient: string) => {
    const response = await fetch(`${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`);
    if (!response.ok) throw new Error('Failed to fetch recipes');
    return response.json();
  },

  // Search by category
  searchByCategory: async (category: string) => {
    const response = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
    if (!response.ok) throw new Error('Failed to fetch recipes');
    return response.json();
  },

  // Search by area/cuisine
  searchByArea: async (area: string) => {
    const response = await fetch(`${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`);
    if (!response.ok) throw new Error('Failed to fetch recipes');
    return response.json();
  },

  // Get recipe details by ID
  getRecipeDetails: async (id: string) => {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    if (!response.ok) throw new Error('Failed to fetch recipe details');
    return response.json();
  },

  // Get all categories
  getCategories: async () => {
    const response = await fetch(`${BASE_URL}/categories.php`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
  },

  // Get all areas/cuisines
  getAreas: async () => {
    const response = await fetch(`${BASE_URL}/list.php?a=list`);
    if (!response.ok) throw new Error('Failed to fetch areas');
    return response.json();
  },

  // Search recipes by name
  searchByName: async (name: string) => {
    const response = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(name)}`);
    if (!response.ok) throw new Error('Failed to search recipes');
    return response.json();
  },

  // Get random recipe
  getRandomRecipe: async () => {
    const response = await fetch(`${BASE_URL}/random.php`);
    if (!response.ok) throw new Error('Failed to fetch random recipe');
    return response.json();
  }
};