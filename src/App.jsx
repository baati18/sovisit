import React from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './HomePage';
import DestinationsPage from './pages/DestinationsPage';
import ActivitiesPage from './pages/ActivitiesPage';
import AboutPage from './pages/AboutPage';
import BookingPage from './Booking';

function pathToPage(pathname) {
  if (pathname === '/' || pathname === '') return 'home';
  if (pathname.startsWith('/destinations')) return 'destinations';
  if (pathname.startsWith('/activities')) return 'activities';
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/booking')) return 'booking';
  return 'home';
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (page) => {
    switch (page) {
      case 'home':
        navigate('/');
        break;
      case 'destinations':
        navigate('/destinations');
        break;
      case 'activities':
        navigate('/activities');
        break;
      case 'about':
        navigate('/about');
        break;
      case 'booking':
        navigate('/booking');
        break;
      default:
        navigate('/');
    }
  };

  const activePage = pathToPage(location.pathname);

  return (
    <>
      <Header onNavigate={handleNavigate} activePage={activePage} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage active={true} onNavigate={handleNavigate} skipLayout={true} />} />
          <Route path="/destinations" element={<DestinationsPage active={true} />} />
          <Route path="/activities" element={<ActivitiesPage active={true} />} />
          <Route path="/about" element={<AboutPage active={true} />} />
          <Route path="/booking" element={<BookingPage active={true} />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
