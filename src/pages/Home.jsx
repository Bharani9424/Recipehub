
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-warning-subtle py-5">
      <div className="container py-lg-5">

        <div className="row align-items-center g-5">

          <div className="col-lg-6">

            <span className="badge rounded-pill bg-warning-subtle text-warning-emphasis px-3 py-2">
              WELCOME TO RECIPEHUB
            </span>

            <h1 className="display-3 fw-bold mt-4">
              Cooking is an art.
              <span className="text-warning d-block">
                Let's make it delicious!
              </span>
            </h1>

            <p className="lead text-secondary my-4">
              Discover delicious recipes from around the world.
              Find inspiration and make every meal special.
            </p>

            <div className="d-flex flex-wrap gap-3">

              <Link to="/recipes" className="btn btn-warning btn-lg">
                Explore Recipes
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>

              <Link to="/favourites" className="btn btn-outline-dark btn-lg">
                <i className="bi bi-heart me-2"></i>
                Favourites
              </Link>

            </div>

          </div>

          <div className="col-lg-6">

            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
              alt="Delicious food"
              className="img-fluid rounded-4 shadow-lg"
            />

          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;
