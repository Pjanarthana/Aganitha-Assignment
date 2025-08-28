import React, { useState, useEffect } from 'react';
import { Filter } from 'lucide-react';
import { recipeApi } from '../services/recipeApi';
import { Category } from '../types/recipe';

interface CategoryFilterProps {
  onCategorySelect: (category: string) => void;
  onAreaSelect: (area: string) => void;
  loading: boolean;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  onCategorySelect,
  onAreaSelect,
  loading
}) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const [categoriesData, areasData] = await Promise.all([
          recipeApi.getCategories(),
          recipeApi.getAreas()
        ]);
        
        if (categoriesData.meals) {
          setCategories(categoriesData.meals);
        }
        
        if (areasData.meals) {
          setAreas(areasData.meals.map((area: any) => area.strArea));
        }
      } catch (error) {
        console.error('Error fetching filters:', error);
      }
    };

    fetchFilters();
  }, []);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSelectedArea(''); // Reset area when category changes
    onCategorySelect(category);
  };

  const handleAreaChange = (area: string) => {
    setSelectedArea(area);
    setSelectedCategory(''); // Reset category when area changes
    onAreaSelect(area);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="btn-secondary mb-4 flex items-center gap-2 mx-auto"
      >
        <Filter className="w-4 h-4" />
        {showFilters ? 'Hide Filters' : 'Show Filters'}
      </button>

      {showFilters && (
        <div className="bg-white rounded-xl shadow-md p-6 space-y-6">
          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Browse by Category</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {categories.map((category) => (
                <button
                  key={category.idCategory}
                  onClick={() => handleCategoryChange(category.strCategory)}
                  disabled={loading}
                  className={`p-3 rounded-lg border transition-all duration-200 text-sm font-medium ${
                    selectedCategory === category.strCategory
                      ? 'bg-emerald-500 text-white border-emerald-500'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {category.strCategory}
                </button>
              ))}
            </div>
          </div>

          {/* Areas/Cuisines */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Browse by Cuisine</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {areas.slice(0, 18).map((area) => (
                <button
                  key={area}
                  onClick={() => handleAreaChange(area)}
                  disabled={loading}
                  className={`p-3 rounded-lg border transition-all duration-200 text-sm font-medium ${
                    selectedArea === area
                      ? 'bg-orange-500 text-white border-orange-500'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryFilter;