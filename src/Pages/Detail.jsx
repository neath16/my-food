import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../Components/Navbar";

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);

  useEffect(() => {
    axios
      .get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => setFood(res.data.meals[0]));
  }, [id]);

  if (!food) return <div className="p-20 text-center">Loading...</div>;

  return (
    <>
      <Navbar />
      <div className="px-10 py-16 flex flex-col lg:flex-row gap-10">
        <img
          src={food.strMealThumb}
          className="lg:w-1/2 rounded-3xl shadow-xl"
        />

        <div>
          <button
            onClick={() => navigate(-1)}
            className="text-[#fe9e0d] font-bold mb-5"
          >
            ← Back
          </button>

          <h1 className="text-4xl font-bold text-gray-700 mb-4">
            {food.strMeal}
          </h1>

          <p className="text-orange-500 font-semibold text-xl mb-4">
            Category: {food.strCategory}
          </p>

          <p className="text-gray-600 leading-relaxed">
            {food.strInstructions}
          </p>
        </div>
      </div>
    </>
  );
};

export default Detail;





