
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Loader from "../components/Loader";

function RecipeDetail({ favourites, onToggleFavourite }) {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        setRecipe(response.data.meals?.[0] || null);
      } catch {
        setError("Unable to load recipe details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) return <Loader />;

  if (error) {
    return <div className="container py-5"><p className="text-danger">{error}</p></div>;
  }

  if (!recipe) {
    return <div className="container py-5"><h2>Recipe not found.</h2></div>;
  }

  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];

    if (ingredient?.trim()) {
      ingredients.push({ ingredient, measure });
    }
  }

  const isFavourite = favourites.some(
    (item) => item.idMeal === recipe.idMeal
  );

  return (
    <section className="py-5">
      <div className="container">
        <Link to="/recipes" className="btn btn-outline-secondary btn-sm">
          <i className="bi bi-arrow-left"></i> Back to recipes
        </Link>

        <div className="row g-5 mt-2">
          <div className="col-lg-5">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="img-fluid rounded-4 shadow w-100"
            />

            <button
              className={`btn w-100 mt-3 ${
                isFavourite ? "btn-danger" : "btn-primary"
              }`}
              onClick={() => onToggleFavourite(recipe)}
            >
              <i className={`bi ${isFavourite ? "bi-heart-fill" : "bi-heart"} me-2`}></i>
              {isFavourite ? "Remove from Favourites" : "Save to Favourites"}
            </button>
          </div>

          <div className="col-lg-7">
            <span className="badge text-bg-warning mb-3">
              {recipe.strCategory || "RECIPE"}
            </span>

            <h1>{recipe.strMeal}</h1>

            <p className="text-secondary">
              <i className="bi bi-geo-alt me-2"></i>
              {recipe.strArea || "International"} cuisine
            </p>

            <hr />

            <h2 className="h4">Ingredients</h2>

            <ul className="list-group list-group-flush">
              {ingredients.map((item, index) => (
                <li className="list-group-item d-flex justify-content-between" key={index}>
                  <span className="fw-semibold">{item.ingredient}</span>
                  <span>{item.measure}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5">
          <h2 className="h4">Cooking Instructions</h2>
          <p className="lh-lg">{recipe.strInstructions}</p>

          {recipe.strYoutube && (
            <a
              href={recipe.strYoutube}
              target="_blank"
              rel="noreferrer"
              className="btn btn-danger mt-3"
            >
              <i className="bi bi-youtube me-2"></i>
              Watch Cooking Video
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default RecipeDetail;
