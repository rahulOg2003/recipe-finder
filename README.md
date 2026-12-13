# FlavoursHub – Recipe Finder

A responsive recipe search app built with React. Search any dish, filter by category, open full recipes with ingredients and steps, and save your favourites. Supports dark and light themes.

**Live demo:** https://recipe-finder-one-mauve.vercel.app

![FlavoursHub home page](./screenshots/home.png)

## Features

- **Search with debounce** – results load 300 ms after you stop typing, so the API is not called on every keystroke
- **Category filter** – pick a category (Beef, Chicken, Dessert...); the choice lives in the URL, so it survives refresh and the back button
- **Recipe details** – ingredients with measures and step-by-step instructions
- **Favourites** – save and remove recipes; saved in `localStorage`, so they stay after a reload
- **Dark / light theme** – follows your system setting on first visit, then remembers your choice
- **Loading, error and empty states** on every page
- **Accessible** – labelled icon buttons, `aria-pressed` toggles, keyboard friendly
- **Responsive** – checked down to 360 px wide

## Tech stack

- React 19 + Vite
- React Router (nested routes, `useParams`, `useSearchParams`)
- Tailwind CSS v4
- axios
- [TheMealDB](https://www.themealdb.com/api.php) API

## What I practised

- **Custom hooks:** `useFetch` (with a stale-response guard so an old request can never overwrite a newer one), `useDebounce`, `useTheme`
- **Context API:** `FavouritesContext` with a custom `useFavourites` hook
- **State in the URL:** the selected category is kept in query params instead of component state
- **Persistence:** `localStorage` with a lazy `useState` initializer
- **Performance and quality:** Lighthouse on the production build scored 99 Performance, 100 Accessibility, 100 Best Practices, 91 SEO

## Run it locally

```bash
git clone https://github.com/rahulOg2003/<your-repo-name>.git
cd <your-repo-name>
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  api/          axios client and endpoint helpers
  components/   Layout, RecipeCard, CategoryList, ...
  context/      FavouritesContext
  hooks/        useFetch, useDebounce, useTheme
  pages/        Home, RecipeDetail, Favourites
  utils/        getIngredients, getInstructionSteps
```

## Notes

- Favourites and theme are stored per browser, so they do not sync across devices.
- `vercel.json` rewrites all paths to `index.html` so refreshing on `/recipe/:id` works.