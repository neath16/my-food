import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../Components/Navbar";
import Herosection from "../Components/Herosection";
import Card from "../Components/Card";
const Home = () => {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    axios
      .get("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood")
      .then((res) => setFoods(res.data.meals));
  }, []);
  const filtered = foods.filter((f) =>
    f.strMeal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <Herosection onSearchChange={setSearch} />

      <div className="bg-[#f6f6f6] px-16 py-20">
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-gray-800">Our Special Menu</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {filtered.length > 0 ? (
            filtered.map((f) => (
              <Link key={f.idMeal} to={`/detail/${f.idMeal}`}>
                <Card title={f.strMeal} img={f.strMealThumb} />
              </Link>
            ))
          ) : (
            <p className="text-gray-500">No dishes found matching "{search}"</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;


