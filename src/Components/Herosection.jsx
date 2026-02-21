import { FiArrowRight, FiSearch } from "react-icons/fi";
const Herosection = ({ onSearchChange }) => {
  return (
    <div className="relative flex flex-col lg:flex-row items-center justify-between px-16 py-10 bg-white">
      <div className="lg:w-1/2 z-10">
        <h1 className="text-6xl font-bold text-gray-800 leading-tight">
          Your Favorite Food <br />
          <span className="text-[#fe9e0d]">Delivered Hot & Fresh</span>
        </h1>
        <p className="text-gray-400 mt-6 max-w-md text-lg">
          Healthy meals delivered to your door. Freshly prepared, delicious, and ready to eat.
        </p>

        <button className="mt-8 bg-[#fe9e0d] text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 shadow-xl shadow-orange-200">
          Order Now <FiArrowRight size={20} />
        </button>
        <div className="mt-12 relative max-w-md">
          <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search for food..." 
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-14 pr-6 py-4 rounded-full border border-gray-200 focus:border-[#fe9e0d] focus:outline-none bg-white text-gray-700 shadow-sm transition-colors"
          />
        </div>

        <div className="mt-12 flex gap-12 font-bold text-gray-800">
           <span className="cursor-pointer border-b-2 border-transparent hover:border-[#fe9e0d]">The About Section</span>
           <span className="cursor-pointer border-b-2 border-transparent hover:border-[#fe9e0d]">How It Works</span>
        </div>
      </div>

      <div className="lg:w-1/2 flex justify-end">
        <div className="w-[480px] h-[480px] rounded-full overflow-hidden border-[18px] border-white shadow-2xl">
          <img
            src="https://www.themealdb.com/images/media/meals/1520084413.jpg"
            alt="Hero Plate"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Herosection;




