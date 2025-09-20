# MovieRama React 🎬

A modern, React-based movie catalog application that allows users to discover movies, search through an extensive database, and explore detailed information about their favorite films. Built with React and Ant Design for a polished, component-driven user experience.

## Overview

MovieRama React is a single-page application built with React and Ant Design that provides an intuitive interface for browsing movies. This is a modernized version of the original vanilla JavaScript MovieRama, leveraging React's component architecture and Ant Design's comprehensive UI library. The application uses The Movie Database (TMDb) API to deliver real-time movie data including current theater releases, search capabilities, and comprehensive movie details.

## Features

### 🎭 In Theaters
- Browse movies currently playing in theaters
- Infinite scrolling for seamless browsing experience
- Modern card-based layout using Ant Design components
- Display essential movie information:
  - Movie poster with lazy loading
  - Title and release year
  - Genre classification
  - User ratings with visual indicators
  - Plot overview

### 🔍 Movie Search
- Real-time search functionality with Ant Design search components
- Search across extensive movie database including past and upcoming releases
- Infinite scrolling through search results
- Instant results with debounced input
- Advanced search filters and sorting options

### 📖 Movie Details
- Modal-based movie details using Ant Design's Modal component
- Detailed movie information including:
  - Video trailers (when available)
  - User reviews with pagination
  - Similar movie recommendations
  - Cast and crew information
- Smooth animations and transitions

### 🎨 Modern UI/UX
- Responsive design with Ant Design's grid system
- Dark/light theme support
- Loading states with Ant Design spinners
- Toast notifications for user feedback
- Accessible components following WCAG guidelines

## Technical Implementation

### Core Technologies
- **React 19.1.1** - Modern React with latest features
- **Ant Design** - Enterprise-class UI library
- **JavaScript (ES6+)** - Modern JavaScript features and hooks
- **TMDb API** - The Movie Database REST API for movie data
- **React Testing Library** - Comprehensive testing utilities

### React Features Used
- Functional components with hooks
- Context API for state management
- Custom hooks for API interactions
- React.memo for performance optimization
- Suspense and lazy loading for code splitting

### Ant Design Components
- Layout components (Header, Content, Footer)
- Data display (Card, List, Avatar, Rate, Tag)
- Navigation (Menu, Pagination, BackTop)
- Data entry (Input, Select, AutoComplete)
- Feedback (Modal, Message, Notification, Spin)
- General (Button, Icon, Typography)

### Performance Features
- Component-level code splitting
- Infinite scrolling with virtual scrolling
- Optimized re-renders with React.memo and useMemo
- Lazy loading of images and components
- Efficient API request management with caching
- Smooth animations using Ant Design's built-in transitions

### API Endpoints Used
- `/movie/now_playing` - Current theater releases
- `/genre/movie/list` - Movie genre classifications
- `/search/movie` - Movie search functionality
- `/movie/{movie_id}` - Detailed movie information
- `/movie/{movie_id}/videos` - Movie trailers and videos
- `/movie/{movie_id}/reviews` - User reviews
- `/movie/{movie_id}/similar` - Similar movie recommendations
- `/movie/{movie_id}/credits` - Cast and crew information

## Getting Started

### Prerequisites
- Node.js (16.0 or higher)
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for API requests

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dennisvoutos/movierama-react.git
   cd movierama-react
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm start
   # or
   yarn start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the application in your browser

### Configuration

The application uses The Movie Database (TMDb) API. You'll need to configure your API key:

1. Create a `.env.local` file in the root directory
2. Add your TMDb API key:
   ```
   REACT_APP_TMDB_API_KEY=your_api_key_here
   REACT_APP_TMDB_BASE_URL=https://api.themoviedb.org/3
   REACT_APP_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/w500
   ```

To get an API key:
1. Sign up at [TMDb](https://www.themoviedb.org/signup)
2. Go to Settings > API
3. Request an API key for developer use

## Project Structure

```
movierama-react/
├── public/
│   ├── index.html          # Main HTML template
│   ├── favicon.ico         # Application favicon
│   ├── manifest.json       # PWA manifest
│   └── robots.txt          # Search engine directives
├── src/
│   ├── components/         # Reusable React components
│   │   ├── common/         # Shared UI components
│   │   │   ├── Header.js   # Application header
│   │   │   ├── Footer.js   # Application footer
│   │   │   ├── Loading.js  # Loading spinner component
│   │   │   └── ErrorBoundary.js # Error boundary wrapper
│   │   ├── movie/          # Movie-specific components
│   │   │   ├── MovieCard.js    # Individual movie card
│   │   │   ├── MovieGrid.js    # Grid layout for movies
│   │   │   ├── MovieDetails.js # Detailed movie modal
│   │   │   ├── MovieSearch.js  # Search component
│   │   │   └── MovieFilters.js # Filter controls
│   │   └── layout/         # Layout components
│   │       ├── AppLayout.js    # Main application layout
│   │       └── PageLayout.js   # Page-level layout wrapper
│   ├── hooks/              # Custom React hooks
│   │   ├── useMovies.js    # Movie data fetching hook
│   │   ├── useSearch.js    # Search functionality hook
│   │   ├── useInfiniteScroll.js # Infinite scrolling hook
│   │   └── useLocalStorage.js   # Local storage hook
│   ├── services/           # API and external services
│   │   ├── tmdb.js         # TMDb API integration
│   │   ├── api.js          # Base API configuration
│   │   └── cache.js        # Caching utilities
│   ├── utils/              # Utility functions
│   │   ├── constants.js    # Application constants
│   │   ├── helpers.js      # General helper functions
│   │   ├── formatters.js   # Data formatting utilities
│   │   └── validators.js   # Input validation functions
│   ├── styles/             # Global styles and themes
│   │   ├── antd-theme.js   # Ant Design theme customization
│   │   ├── global.css      # Global CSS styles
│   │   └── variables.css   # CSS custom properties
│   ├── contexts/           # React contexts
│   │   ├── MovieContext.js # Movie state context
│   │   ├── ThemeContext.js # Theme management context
│   │   └── UserContext.js  # User preferences context
│   ├── App.js              # Main App component
│   ├── App.css             # App-specific styles
│   ├── App.test.js         # App component tests
│   ├── index.js            # Application entry point
│   ├── index.css           # Base styles
│   ├── reportWebVitals.js  # Performance monitoring
│   └── setupTests.js       # Test configuration
├── package.json            # Project dependencies and scripts
├── README.md              # Project documentation
└── .env.local             # Environment variables (create this)
```

## Usage

### Browsing Movies
- The homepage displays current theater releases in a responsive grid
- Scroll down to automatically load more movies with infinite scrolling
- Each movie card shows essential information with hover effects
- Use the theme toggle to switch between dark and light modes

### Searching for Movies
- Use the search bar in the header to find specific movies
- Search results appear in real-time as you type
- Apply filters for genre, release year, and rating
- Sort results by popularity, rating, or release date

### Viewing Movie Details
- Click on any movie card to open the detailed modal
- Navigate between sections: Overview, Videos, Reviews, Similar Movies
- Watch trailers directly in the modal
- Read user reviews with pagination
- Discover similar movies and add them to your watchlist

### Responsive Experience
- Optimized for desktop, tablet, and mobile devices
- Touch-friendly interface on mobile devices
- Adaptive grid layouts for different screen sizes

## Development

### Available Scripts

In the project directory, you can run:

#### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in the browser. The page will reload if you make edits.

#### `npm test`
Launches the test runner in interactive watch mode. See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

#### `npm run build`
Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

#### `npm run eject`
**Note: this is a one-way operation. Once you `eject`, you can't go back!**

### Code Standards
- ESLint configuration for React best practices
- Prettier for code formatting
- Functional components with hooks
- PropTypes for type checking
- Semantic JSX elements
- Accessible component design
- Clean, maintainable code structure

### Testing

The application includes comprehensive testing coverage with React Testing Library:

- **Component tests** for UI components and user interactions
- **Hook tests** for custom React hooks
- **Integration tests** for API interactions and data flow
- **Accessibility tests** for WCAG compliance
- **Performance tests** for optimization validation

Test coverage includes:
- Component rendering and props handling
- User interactions (clicks, form inputs, navigation)
- API data fetching and error handling
- State management and context providers
- Custom hooks functionality
- Responsive behavior across devices

To run tests:
```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test MovieCard.test.js

# Run tests in CI mode
npm test -- --ci --coverage --verbose
```

### Building for Production

1. Create production build:
   ```bash
   npm run build
   ```

2. The build folder contains optimized files ready for deployment

3. Deploy to your preferred hosting service:
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3
   - Firebase Hosting

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure your code follows the project's coding standards and includes appropriate tests.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [The Movie Database (TMDb)](https://www.themoviedb.org/) for providing the comprehensive movie API
- [Ant Design](https://ant.design/) for the excellent React UI library
- [React](https://reactjs.org/) for the powerful JavaScript library
- [Create React App](https://create-react-app.dev/) for the initial project setup
- Movie poster images and data are provided by TMDb

## Contact

Dennis Voutos - [@dennisvoutos](https://github.com/dennisvoutos)

Project Link: [https://github.com/dennisvoutos/movierama-react](https://github.com/dennisvoutos/movierama-react)

---

*Built with ❤️ using React and Ant Design*