import React from "react";
import coffeeImg from "../../assets/images/coffee1.jpg"; // replace with your actual image path

const Header = () => {
  return (
    <div className="w-full min-h-160 flex items-center bg-gradient-to-r from-black via-gray-900 to-black px-6 md:px-20">
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-6xl mx-auto gap-10">
        
        {/* Left: Text Content */}
        <div className="text-white md:w-1/2">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Your daily escape into aroma, warmth, and comfort.
          </h1>
          <p className="text-md md:text-lg mt-4 text-gray-300 max-w-md">
Savor every sip, enjoy cozy moments, and recharge with handcrafted brews made just for you.

          </p>
          <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-md shadow-md transition">
            Reservation
          </button>
        </div>

        {/* Right: Coffee Image */}
        <div className="md:w-1/2">
          <img
            src={coffeeImg}
            alt="Coffee pot"
            className="rounded-xl shadow-xl w-full max-w-sm mx-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
