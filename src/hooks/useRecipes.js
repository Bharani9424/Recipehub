
import { useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

function useRecipes(query) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) {
      return;
    }

    const fetchRecipes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${BASE_URL}/search.php?s=${encodeURIComponent(query)}`
        );

        setData(response.data.meals || []);
      } catch {
        setError("Unable to fetch recipes. Please try again.");
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [query]);

  if (!query) {
    return { data: [], loading: false, error: "" };
  }

  return { data, loading, error };
}

export default useRecipes;
