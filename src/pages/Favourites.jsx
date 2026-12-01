
import RecipeCard from "../components/RecipeCard";
import { Link } from "react-router-dom";

function Favourites({ favourites, onToggleFavourite }) {
  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge text-bg-warning mb-3">YOUR PERSONAL COLLECTION</span>
          <h1>My Favourites <i className="bi bi-heart-fill text-danger"></i></h1>
          <p className="text-secondary">All the recipes you love, in one place.</p>
        </div>

        {favourites.length === 0 ? (
          <div className="text-center bg-light border rounded-4 py-5 px-3">
            <i className="bi bi-heart fs-1 text-secondary"></i>
            <h3 className="mt-3">Your collection is empty</h3>
            <p className="text-secondary">Save recipes you love and find them here anytime.</p>
            <Link to="/recipes" className="btn btn-primary mt-3">
              Explore Recipes
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            {favourites.map((recipe) => (
              <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={recipe.idMeal}>
                <RecipeCard
                  recipe={recipe}
                  favourites={favourites}
                  onToggleFavourite={onToggleFavourite}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Favourites;
