# RecipeFinder

A modern React application for discovering and exploring recipes using TheMealDB API. Search for recipes by ingredients, browse by categories or cuisines, and get detailed cooking instructions with video tutorials.

## Features

- **Search by Ingredients**: Find recipes based on what you have in your kitchen
- **Search by Recipe Name**: Look for specific dishes
- **Category Browsing**: Explore recipes by food categories (Beef, Chicken, Dessert, etc.)
- **Cuisine Filtering**: Discover dishes from different countries and regions
- **Random Recipe Generator**: Get surprise recipe suggestions
- **Detailed Recipe View**: Complete ingredients list, step-by-step instructions, and video tutorials
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Loading States**: Smooth user experience with skeleton loading animations

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** (optional) - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **TheMealDB API** - Recipe data source

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd recipe-finder
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Integration

This application uses [TheMealDB API](https://www.themealdb.com/api.php), a free recipe database that provides:

- Recipe search by ingredient, name, category, or area
- Detailed recipe information including ingredients and instructions
- Recipe categories and cuisine areas
- Random recipe suggestions
- YouTube video links for cooking tutorials

### API Endpoints Used

- `filter.php?i={ingredient}` - Search by ingredient
- `filter.php?c={category}` - Search by category
- `filter.php?a={area}` - Search by area/cuisine
- `search.php?s={name}` - Search by recipe name
- `lookup.php?i={id}` - Get recipe details
- `categories.php` - Get all categories
- `list.php?a=list` - Get all areas/cuisines
- `random.php` - Get random recipe

## Key Features Implementation

### Search Functionality
- Dual search modes: by ingredients or recipe name
- Real-time search with loading states
- Error handling for failed requests

### Recipe Discovery
- Category-based browsing with visual category buttons
- Cuisine-specific filtering for international dishes
- Random recipe generator for inspiration

### Recipe Details
- Modal overlay with complete recipe information
- Ingredient list with measurements
- Step-by-step numbered instructions
- YouTube video integration
- Recipe tags and metadata

### User Experience
- Skeleton loading animations
- Responsive grid layout
- Hover effects and smooth transitions
- Mobile-optimized interface
- Error states with helpful messages

## Styling

The application uses Tailwind CSS with custom component classes defined in `index.css`:

- `.card` - Standard card styling with hover effects
- `.btn-primary` - Primary button styling (emerald theme)
- `.btn-secondary` - Secondary button styling
- `.input-field` - Form input styling
- `.skeleton` - Loading animation styling

## TypeScript Support

The project includes both JavaScript and TypeScript versions of all components. The TypeScript version provides:

- Type safety for API responses
- Interface definitions for recipes and categories
- Proper typing for component props and state
- Better development experience with autocomplete

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- ES6+ features required

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [TheMealDB](https://www.themealdb.com/) for providing the free recipe API
- [Lucide](https://lucide.dev/) for the beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
