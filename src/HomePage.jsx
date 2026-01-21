import React, { useState } from 'react';
import DestinationCard from './components/DestinationCard';
import BookingPage from './Booking';

// ✅ Local images
import liidoImg from './images/Liido_Beach_Muqdisho.jpg';
import marImg from './images/mar.jpg';
import mareeroImg from './images/mareero.jpg';
import cbImg from './images/c.b.jpg';
import jasiImg from './images/jasi.jpg';
import jubbaImg from './images/j.b.jpg';
import eyImg from './images/ey.webp';
import wImg from './images/w.b.jpg';

export default function HomePage() {
  const destinations = [
    {
      name: 'Mogadishu (Liido Beach)',
      region: 'Banaadir',
      image: liidoImg,
      description: 'Beautiful beach in Mogadishu',
      bestTime: 'Dec–Feb',
      climate: 'Tropical',
      rating: 4.5,
      price: 899,
    },
    {
      name: 'Marka',
      region: 'Sh/Hoose',
      image: marImg,
      description: 'Historic coastal city',
      bestTime: 'Nov–Mar',
      climate: 'Warm',
      rating: 4.6,
      price: 650,
    },
    {
      name: 'Mareero Beach',
      region: 'Bosaaso',
      image: mareeroImg,
      description: 'Family-friendly beach',
      bestTime: 'Year-round',
      climate: 'Tropical',
      rating: 4.4,
      price: 720,
    },
    {
      name: 'Laas Geel',
      region: 'Somaliland',
      image: cbImg,
      description: 'Ancient cave paintings',
      bestTime: 'Oct–Feb',
      climate: 'Dry',
      rating: 4.9,
      price: 1200,
    },
    {
      name: 'Jasiro Beach',
      region: 'Banaadir',
      image: jasiImg,
      description: 'Beautiful beach in Mogadishu',
      bestTime: 'Dec–Feb',
      climate: 'Tropical',
      rating: 4.5,
      price: 499,
    },
    {
      name: 'Wabiga Jubba',
      region: 'Jubbaland',
      image: jubbaImg,
      description: 'Historic coastal city',
      bestTime: 'Nov–Mar',
      climate: 'Warm',
      rating: 4.6,
      price: 650,
    },
    {
      name: 'Eyl',
      region: 'Bosaaso',
      image: eyImg,
      description: 'Family-friendly beach',
      bestTime: 'Year-round',
      climate: 'Tropical',
      rating: 4.4,
      price: 720,
    },
    {
      name: 'Warshikh',
      region: 'Sh/Dhexe',
      image: wImg,
      description: 'Ancient cave paintings',
      bestTime: 'Oct–Feb',
      climate: 'Dry',
      rating: 4.9,
      price: 1200,
    },
  ];

  // State to manage pages: home / booking
  const [page, setPage] = useState('home');
  const [selectedDestination, setSelectedDestination] = useState(null);

  // Handle "Book Tour"
  const handleBookTour = (name) => {
    const dest = destinations.find((d) => d.name === name);
    setSelectedDestination(dest);
    setPage('booking');
  };

  // Back to home
  const handleBackToHome = () => {
    setPage('home');
    setSelectedDestination(null);
  };

  return (
    <>
      {page === 'home' && (
        <section className="home-page">
          {/* HERO */}
          <section
            className="hero"
            style={{ background: `url(${liidoImg}) center/cover no-repeat` }}
          >
            <div className="hero-content">
              <h1>Discover Somalia</h1>
              <p>The Land of the Moon</p>
            </div>
          </section>

          {/* DESTINATIONS */}
          <section className="destinations-section">
            <div className="section-title">
              <h2>Top Destinations</h2>
              <p>Qurux, dhaqan iyo taariikh isku jira</p>
            </div>
            <div className="destinations-grid">
              {destinations.map((d, i) => (
                <DestinationCard
                  key={i}
                  destination={d}
                  onBook={handleBookTour} // Booking page trigger
                />
              ))}
            </div>
          </section>
        </section>
      )}

      {page === 'booking' && selectedDestination && (
        <BookingPage
          active={true}
          prefillDestination={selectedDestination}
          onBack={handleBackToHome} // Back button works
        />
      )}
    </>
  );
}
