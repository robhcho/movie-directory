# Movie Directory

A responsive movie discovery application built with React, Typescript, and Vite using TMDB API.

---

### Features
- Browse movies from the TMDB Discover endpoint
- Filter movies by genre
- Sort movies by:
  - Most popular
  - Highest rated
  - Newest releases
- Featured movie hero banner with dynamic backdrop image
- Responsive movie grid layout
- Loading and error states
- Animated card transitions and hover interactions

---

### Tech Stack
- React 19
- Vite
- Typescript
- CSS Modules
- Native Fetch API
- ESLint
- Prettier

---

### Getting Started
Create a .env file and add:
```
VITE_TMDB_BASE_URL=<provided endpoint>
VITE_TMDB_API_KEY=<provided key>
```
Install dependencies and run the development server
```
npm install
npm start
```
Then open the app at:
```
http://localhost:5173
```

---

### How It Works
1. The application fetches movie data from TMDB's Discover Movies endpoint.
2. Users can filter results by genre using TMDB's with_genres query param.
3. Users can sort results by popularity, rating, or release date using TMDB's sort_by param.
4. The first movie returned from current result set is displayed as featured movie in a hero section.
5. Movies are rendered in a responsive grid with poster, title, rating, and release year.
6. Loading and error states provide feedback during API requests.
---

### Tradeoffs
- Filtering and sorting are performed through TMDB's API rather than client-side manipulation to ensure results reflect server's dataset.
- A lightweight custom hook manages movie fetching and UI state instead of introducing a larger state management solution.
- CSS Modules were chosen to keep styles component-scoped and avoid global styling conflicts.
- Pagination and search were intentionall omitted to keep the implementation focused on assignment requirements.
  
---

### Future Improvements
- Add search by movie title.
- Add pagination or infinite scrolling.
- Implement request cancellation using AbortController
- Add unit and integration tests
- Add favoriting and/or watchlist functionality
- Introduc image lazy loading for additional performance optimization.

---

### API

Movie data provided by The Movie Database (TMDB):

https://www.themoviedb.org/
