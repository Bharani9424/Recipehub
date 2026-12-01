
import { Link } from "react-router-dom";

function RecipeCard({ recipe, favourites, onToggleFavourite }) {
  const isFavourite = favourites.some(
    (item) => item.idMeal === recipe.idMeal
  );

  return (
    <div className="card h-100 shadow-sm overflow-hidden position-relative">
      <div className="ratio ratio-4x3">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="card-img-top object-fit-cover"
        />
      </div>

      <button
        type="button"
        className={`btn btn-light btn-sm rounded-circle shadow position-absolute top-0 end-0 m-2 d-flex align-items-center justify-content-center ${
          isFavourite ? "text-danger" : ""
        }`}
        onClick={() => onToggleFavourite(recipe)}
        aria-label={
          isFavourite ? "Remove favourite" : "Save favourite"
        }
      >
        <i className={`bi ${isFavourite ? "bi-heart-fill" : "bi-heart"}`}></i>
      </button>

      <div className="card-body d-flex flex-column">
        <span className="badge text-bg-warning align-self-start mb-2">
          {recipe.strCategory || "Recipe"}
        </span>

        <h3 className="card-title fs-5">{recipe.strMeal}</h3>

        <div className="mt-auto pt-3">
          <Link
            to={`/recipes/${recipe.idMeal}`}
            className="btn btn-outline-primary btn-sm"
          >
            View Recipe <i className="bi bi-arrow-up-right ms-1"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
