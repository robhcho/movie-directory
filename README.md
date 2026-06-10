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
1. T
2. The value is sanitized and stored as a controlled input.
3. The amount is split into:
  - 70% Bitcoin allocation
  - 30% Ethereum allocation
4. The app fetches live exchange rates from Coinbase.
5. The allocated USD values are converted into BTC and ETH amounts.
6. Rates are refreshed automatically every 5 minutes.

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
