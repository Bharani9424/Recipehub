
import { useState } from "react";
import useRecipes from "../hooks/useRecipes";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";

function Recipes({ favourites, onToggleFavourite }) {
  const [input, setInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const { data, loading, error } = useRecipes(searchQuery);

  const suggestions = ["Chicken", "Pasta", "Beef", "Rice", "Salad"];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(input.trim());
  };

  const handleSuggestion = (item) => {
    setInput(item);
    setSearchQuery(item);
  };

  return (
    <section className="py-5">
      <div className="container">

        {/* Page Heading */}
        <div className="text-center mb-4">
          <span className="badge text-bg-warning mb-3">FIND YOUR INSPIRATION</span>
          <h1>Explore Recipes</h1>
          <p className="text-secondary">
            Search for your favourite meals and discover something new.
          </p>
        </div>

        {/* Search Form */}
        <form className="mx-auto container-md" onSubmit={handleSubmit}>
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search recipes, for example chicken..."
              aria-label="Search recipes"
              className="form-control"
            />
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </div>
        </form>

        {/* Popular Search Suggestions */}
        <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 mt-3 mb-5">
          <span className="text-secondary">Popular searches:</span>

          {suggestions.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => handleSuggestion(item)}
              className={`btn btn-sm rounded-pill px-3 ${
                searchQuery === item
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && <Loader />}

        {/* Error */}
        {error && (
          <div className="alert alert-danger mt-4">
            {error}
          </div>
        )}

        {/* No Results */}
        {!loading && !error && searchQuery && data.length === 0 && (
          <div className="text-center bg-light border rounded-4 py-5 px-3 mt-4">
            <i className="bi bi-search fs-1 text-secondary"></i>
            <h3 className="mt-3">No recipes found</h3>
            <p className="text-secondary">Try another recipe name.</p>
          </div>
        )}

        {/* Search Results */}
        {!loading && !error && data.length > 0 && (
          <>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h4 mb-0">Search Results</h2>
              <span className="badge text-bg-secondary">{data.length} recipes found</span>
            </div>

            <div className="row g-4">
              {data.map((recipe) => (
                <div
                  className="col-12 col-sm-6 col-lg-4 col-xl-3"
                  key={recipe.idMeal}
                >
                  <RecipeCard
                    recipe={recipe}
                    favourites={favourites}
                    onToggleFavourite={onToggleFavourite}
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Initial Empty State */}
        {!searchQuery && (
          <div className="text-center bg-light border rounded-4 py-5 px-3 mt-4">
            <i className="bi bi-egg-fried fs-1 text-secondary"></i>
            <h3 className="mt-3">What are you craving today?</h3>
            <p className="text-secondary">Enter a meal name above to find recipes.</p>
          </div>
        )}

      </div>
    </section>
  );
}

export default Recipes;
