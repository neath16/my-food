const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-6 px-16 bg-white">
      <h1 className="text-3xl font-bold text-[#fe9e0d] tracking-tight">FOODIE</h1>
      <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
        <li className="cursor-pointer hover:text-[#fe9e0d]">Home</li>
        <li className="cursor-pointer text-[#fe9e0d] border-b-2 border-[#fe9e0d]">Menu</li>
        <li className="cursor-pointer hover:text-[#fe9e0d]">About</li>
        <li className="cursor-pointer hover:text-[#fe9e0d]">Work</li>
        <li className="cursor-pointer hover:text-[#fe9e0d]">Testimonials</li>
        <li className="cursor-pointer hover:text-[#fe9e0d]">Contact</li>
      </ul>
      <button className="bg-[#fe9e0d] text-white px-8 py-2 rounded-full font-bold shadow-lg shadow-orange-200">
        Book Now
      </button>
    </nav>
  );
};

export default Navbar;



