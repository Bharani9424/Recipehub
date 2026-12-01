
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import RecipeDetail from "./pages/RecipeDetail";
import Favourites from "./pages/Favourites";

function App() {
  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favourites") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const toggleFavourite = (recipe) => {
    setFavourites((previous) => {
      const exists = previous.some(
        (item) => item.idMeal === recipe.idMeal
      );

      return exists
        ? previous.filter((item) => item.idMeal !== recipe.idMeal)
        : [...previous, recipe];
    });
  };

  return (
    <>
      <Navbar favouritesCount={favourites.length} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/recipes"
            element={
              <Recipes
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
              />
            }
          />

          <Route
            path="/recipes/:id"
            element={
              <RecipeDetail
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
              />
            }
          />

          <Route
            path="/favourites"
            element={
              <Favourites
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
              />
            }
          />

          <Route
            path="*"
            element={
              <div className="container py-5 text-center">
                <h2>404 - Page not found</h2>
              </div>
            }
          />
        </Routes>
      </main>

      <footer className="border-top bg-light py-4 text-center">
        <p className="mb-1">Made with <span className="text-danger">♥</span> for food lovers.</p>
        <small className="text-secondary">RecipeHub © 2026</small>
      </footer>
    </>
  );
}

export default App;
