import React, { useState } from 'react';
import Card from './Card';

const Testimonial = ({ reviews }) => {
  const [index, setIndex] = useState(0);

  const lefthandler = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const righthandler = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const suprisehandler = () => {
    let randomIndex = Math.floor(Math.random() * reviews.length);
    setIndex(randomIndex);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <Card review={reviews[index]} />

      <div className="flex gap-6 mt-4">
        <button
          onClick={lefthandler}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-full shadow-md transform hover:scale-110 transition duration-300"
        >
          ◀
        </button>
        <button
          onClick={righthandler}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-full shadow-md transform hover:scale-110 transition duration-300"
        >
          ▶
        </button>
      </div>

      <button
        onClick={suprisehandler}
        className="mt-4 bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-6 rounded-full animate-pulse transition duration-300"
      >
        Surprise Me
      </button>
    </div>
  );
};

export default Testimonial;
