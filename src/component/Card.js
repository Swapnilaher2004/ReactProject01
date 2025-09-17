import React from 'react';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

const Card = ({ review }) => {
  return (
    <div className="relative bg-white text-gray-800 rounded-3xl shadow-2xl p-8 w-full transition-transform transform hover:scale-105 duration-500 hover:shadow-purple-600 hover:ring-4 ring-purple-300 animate-slide-up">
      <div className="flex justify-center mb-6">
        <img
          src={review.image}
          alt={review.name}
          className="w-32 h-32 rounded-full border-4 border-pink-400 shadow-md transition-all duration-500 hover:scale-110 hover:rotate-6"
        />
      </div>

      <div className="text-center space-y-2">
        <p className="text-xl font-bold text-purple-800">{review.name}</p>
        <p className="text-md font-medium text-pink-600">{review.job}</p>
      </div>

      <div className="mt-6 text-center relative">
        <FaQuoteLeft className="absolute left-0 top-0 text-purple-500 text-xl animate-bounce" />
        <p className="text-lg italic text-gray-700 px-4">{review.text}</p>
        <FaQuoteRight className="absolute right-0 bottom-0 text-purple-500 text-xl animate-bounce" />
      </div>
    </div>
  );
};

export default Card;
