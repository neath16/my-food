import { FaStar } from "react-icons/fa";
const Card = ({ title, img }) => {
  return (
    <div className="bg-white p-4 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 group">
      <div className="overflow-hidden rounded-2xl h-44">
        <img 
          src={img} 
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
          alt={title}
        />
      </div>
      <div className="mt-4 px-2">
        <h3 className="text-lg font-bold text-gray-800 truncate">{title}</h3>
        <div className="flex items-center gap-1 text-[#fe9e0d] mt-2 text-xs">
          <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
        </div>
      </div>
    </div>
  );
};

export default Card;

