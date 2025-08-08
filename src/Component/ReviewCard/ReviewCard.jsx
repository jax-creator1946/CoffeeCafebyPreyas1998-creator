import React from 'react';
import avtar from '../../assets/images/avtar.jpeg';


const ReviewCard = () => {
  return (
    <div className='max-w-sm p-6 w-60 min-h-90 rounded-lg shadow-2xl m-2 bg-white flex flex-col items-center  space-y-4'>

      
      {/* Avatar */}
      <div className='h-30 w-30 rounded-full overflow-hidden shadow-2xl '>
        <img src={avtar} alt="Customer Avatar" className="w-full h-full object-cover " />
      </div>

      {/* Review Content */}
      <div className="text-center space-y-2">
        <h3 className='text-lg font-semibold text-gray-800'>John Doe</h3>
        <p className='text-amber-500 text-xl'>⭐⭐⭐⭐⭐</p>
        <p className='text-md text-gray-600 italic'>
          "The best coffee in town! Love the ambiance and the aroma that fills the air."
        </p>
      </div>
      
    </div>
  );
};

export default ReviewCard;
