import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import heroImg from '../assets/heroImg.jpg';

export default function HeroSection() {
  const settings = useQuery(api.settings.get, { type: "general" });

  // while loading
  const siteName =
    settings?.siteName || 'Imani Foundation';

  const siteDescription =
    settings?.siteDescription ||
    'Imani Foundation provides shelter, education, and care for vulnerable children in Kenya.';

  return (
    <section
      className="relative bg-center bg-cover text-white"
      style={{
        backgroundImage: `url(${heroImg})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {siteName}
          </h1>

          <p className="text-xl mb-6">
            {siteDescription}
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
