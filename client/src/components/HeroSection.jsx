import React from 'react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section
      className="relative bg-center bg-cover text-white"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/premium-photo/midsection-man-holding-ball_1048944-30763118.jpg?w=1060)",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Help Us Make a Difference in Children's Lives
          </h1>
          <p className="text-xl mb-6">
            Imani Foundation provides shelter, education, and care for
            vulnerable children in Kenya.
          </p>
          <Link
            to="/user/donate"
            className="inline-block bg-orange-600 hover:bg-orange-700 transition-colors duration-200 font-bold py-3 px-6 rounded-md shadow-md hover:shadow-lg"
          >
            Donate Now
          </Link>
        </div>
      </div>
    </section>
  );
}
