import React from 'react';
import './App.css';
import Testimonial from './component/Testimonial';
import reviews from './data';

function App() {
  return (
    <div className="bg-gradient-to-r from-purple-800 via-pink-600 to-red-500 text-white font-sans flex flex-col items-center justify-center min-h-screen p-10 animate-fade-in">
      <h1 className="text-5xl font-extrabold mb-8 drop-shadow-lg animate-bounce">
        Our Testimonials
      </h1>
      <div className="w-full max-w-4xl">
        <Testimonial reviews={reviews} />
      </div>
    </div>
  );
}

export default App;