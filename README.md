# Photo Gallery Web App

This is a React + Vite + Tailwind CSS implementation of the Celebrare frontend pre-screening assignment.

## Features

- Fetches 30 photos from the Picsum Photos API on load
- Shows loading and error states
- Displays photos in a responsive grid
- Filters photos by author name in real time
- Toggles favourites with `useReducer`
- Persists favourites in `localStorage`
- Uses a custom `useFetchPhotos` hook
- Uses `useCallback` for the search handler and `useMemo` for filtered photos

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Recording checklist

- Show the app loading photos
- Show the search filter updating results live
- Toggle favourites and refresh to prove persistence
- Open `useFetchPhotos` and explain `photos`, `loading`, and `error`
- Open the reducer and explain the handled action
- Open the gallery and explain why `useCallback` and `useMemo` are used
