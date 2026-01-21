import React from 'react';
import { useNavigate } from 'react-router-dom';
import DestinationCard from '../components/DestinationCard';

import liidoImg from '../images/Liido_Beach_Muqdisho.jpg';
import marImg from '../images/mar.jpg';
import mareeroImg from '../images/mareero.jpg';
import cbImg from '../images/c.b.jpg';
import jasiImg from '../images/jasi.jpg';
import jubbaImg from '../images/j.b.jpg';
import eyImg from '../images/ey.webp';
import wImg from '../images/w.b.jpg';

export default function DestinationsPage({ active, onBack }) {
  const navigate = useNavigate();
  if (!active) return null;

  const destinations = [
    {
      name: 'Mogadishu (Liido Beach)',
      region: 'Banaadir',
      image: liidoImg,
      description: 'Beautiful beach in Mogadishu',
      rating: 4.5,
      price: 899,
    },
    {
      name: 'Marka',
      region: 'Sh/Hoose',
      image: marImg,
      description: 'Historic coastal city',
      rating: 4.6,
      price: 650,
    },
    {
      name: 'Mareero Beach',
      region: 'Bosaaso',
      image: mareeroImg,
      description: 'Family-friendly beach',
      rating: 4.4,
      price: 720,
    },
    {
      name: 'Laas Geel',
      region: 'Somaliland',
      image: cbImg,
      description: 'Ancient cave paintings',
      rating: 4.9,
      price: 1200,
    },
    {
      name: 'Jasiro Beach',
      region: 'Banaadir',
      image: jasiImg,
      description: 'Beautiful beach in Mogadishu',
      rating: 4.5,
      price: 499,
    },
    {
      name: 'Wabiga Jubba',
      region: 'Jubbaland',
      image: jubbaImg,
      description: 'River tourism',
      rating: 4.6,
      price: 650,
    },
    {
      name: 'Eyl',
      region: 'Bosaaso',
      image: eyImg,
      description: 'Peaceful coastal town',
      rating: 4.4,
      price: 720,
    },
    {
      name: 'Warshikh',
      region: 'Sh/Dhexe',
      image: wImg,
      description: 'Ancient coastal town',
      rating: 4.9,
      price: 1200,
    },
  ];

  // ✅ BOOK TOUR → ROUTER
  const handleBookTour = (destinationName) => {
    navigate(`/booking?place=${encodeURIComponent(destinationName)}`);
  };

  return (
    <div className="destinations-page">
      <button className="btn-back" onClick={onBack}>← Back</button>

      <section className="destinations-page-hero">
        <div className="container">
          <h1>Explore Somalia</h1>
          <p>Discover the most beautiful and culturally rich destinations in Somalia.</p>
        </div>
      </section>

      <section className="destinations-section">
        <div className="section-title">
          <h2>All Destinations</h2>
          <p>Click a destination to book your tour</p>
        </div>

        <div className="destinations-grid">
          {destinations.map((d, i) => (
            <DestinationCard
              key={i}
              destination={d}
              onBook={handleBookTour}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
