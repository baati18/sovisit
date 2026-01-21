import React, { useState, useEffect } from 'react';
import { api } from './api'; // ← sax
import DestinationCard from './components/DestinationCard';
import FeatureCard from './components/FeatureCard';
import ActivityCard from './components/ActivityCard';
import TestimonialCard from './components/TestimonialCard';
import BookingPage from './Booking';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import DestinationsPage from './pages/DestinationsPage';
import ActivitiesPage from './pages/ActivitiesPage';
import AboutPage from './pages/AboutPage';
// ✅ IMAGES FROM SRC
import liidoImg from './images/Liido_Beach_Muqdisho.jpg';
import marImg from './images/mar.jpg';
import mareeroImg from './images/mareero.jpg';
import cbImg from './images/c.b.jpg';

export default function HomePage({ active, onNavigate, setBookingPrefill, skipLayout = false }) {
  const initialDestinations = [
    {
      name: 'Mogadishu (Liido Beach)',
          region: 'Banaadir',
          image: liidoImg,
          description: 'Beautiful beach in Mogadishu, perfect for relaxation.',
          bestTime: 'Dec–Feb',
          climate: 'Tropical',
          rating: 4.5,
          price: 899,
        },
        {
          name: 'Marka',
          region: 'Sh/Hoose',
          image: marImg,
          description: 'Historic coastal city with strong cultural heritage.',
          bestTime: 'Nov–Mar',
          climate: 'Warm',
          rating: 4.6,
          price: 650,
        },
        {
          name: 'Mareero Beach',
          region: 'Muqdisho',
          image: mareeroImg,
          description: 'Calm family-friendly beach with white sand.',
          bestTime: 'Year-round',
          climate: 'Tropical',
          rating: 4.4,
          price: 720,
        },
        {
          name: 'Laas Geel',
          region: 'Somaliland',
          image: cbImg,
          description: 'Ancient cave paintings, one of Africa’s treasures.',
          bestTime: 'Oct–Feb',
          climate: 'Dry',
          rating: 4.9,
          price: 1200,
        },
      ];
  const [destinations, setDestinations] = useState(initialDestinations);

  // Local navigation fallback when `onNavigate` prop isn't provided by a parent
  const [localPage, setLocalPage] = useState('home');
  const handleNavigate = (page) => {
    if (onNavigate) onNavigate(page);
    else setLocalPage(page);
  };

  // Booking form state
  const [bookingDestination, setBookingDestination] = useState('');
  const [bookingTravelers, setBookingTravelers] = useState('1');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingDuration, setBookingDuration] = useState('3');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingStatusMessage, setBookingStatusMessage] = useState(null);

  useEffect(() => {
    let mounted = true;
    api.get('/destinations/popular')
      .then(res => {
        if (mounted && Array.isArray(res.data) && res.data.length > 0) {
          setDestinations(res.data.map(d => ({
            name: d.name,
            region: d.region,
            image: d.imageUrl || d.image || '',
            description: d.description,
            bestTime: d.bestTime,
            climate: d.climate,
            rating: d.rating,
            price: d.price
          })));
        }
      })
      .catch(err => {
        console.warn('Could not fetch destinations from backend, using fallback', err && err.message);
      });

    return () => { mounted = false; };
  }, []);

  const handleBookingSubmit = async (e) => {
    e && e.preventDefault && e.preventDefault();
    setBookingStatusMessage('Submitting...');
    try {
      const payload = {
        guestName: bookingName,
        guestEmail: bookingEmail,
        guestPhone: bookingPhone,
        destination: bookingDestination || (destinations[0] && destinations[0].name),
        travelers: Number(bookingTravelers),
        travelDate: bookingDate,
        duration: Number(bookingDuration),
        totalPrice: destinations.find(d => d.name === bookingDestination)?.price || destinations[0]?.price || 0,
        specialRequirements: ''
      };

      const res = await api.post('/bookings/public', payload);
      if (res.status === 201) {
        setBookingStatusMessage('Booking submitted successfully! Our team will contact you.');
        setBookingName(''); setBookingEmail(''); setBookingPhone(''); setBookingDate('');
      } else {
        setBookingStatusMessage('Could not submit booking. Please try again.');
      }
    } catch (err) {
      console.error('Booking submit error', err);
      setBookingStatusMessage(err?.response?.data?.message || 'Server error while submitting booking');
    }
    setTimeout(() => setBookingStatusMessage(null), 6000);
  };

  const features = [
    { icon: "fas fa-shield-alt", title: "Safe & Secure", description: "We provide comprehensive security arrangements and local guides for all our tours." },
    { icon: "fas fa-handshake", title: "Cultural Immersion", description: "Authentic experiences with local communities, traditional food, and cultural activities." },
    { icon: "fas fa-umbrella-beach", title: "Beautiful Beaches", description: "Discover Somalia's pristine coastline with some of Africa's most beautiful beaches." },
    { icon: "fas fa-landmark", title: "Rich History", description: "Explore ancient sites, historic cities, and archaeological wonders dating back millennia." }
  ];

  const activities = [
    { icon: "fas fa-camera", title: "Photography Tours", description: "Capture stunning landscapes, wildlife, and cultural moments with professional guides.", details: ["Professional photography guidance","Best locations at optimal times","Cultural photography permissions","Equipment rental available"] },
    { icon: "fas fa-fish", title: "Deep Sea Fishing", description: "Experience world-class fishing in the Indian Ocean with experienced local fishermen.", details: ["All equipment provided","Experienced fishing guides","Fresh catch preparation","Boat tours available"] },
    { icon: "fas fa-hiking", title: "Mountain Trekking", description: "Explore Somalia's mountain ranges with guided treks and camping adventures.", details: ["Certified mountain guides","Camping equipment provided","Safety equipment included","Local porter services"] },
    { icon: "fas fa-archway", title: "Cultural Heritage", description: "Visit ancient ruins, historical sites, and traditional villages with expert historians.", details: ["Historical expert guides","Traditional village visits","Cultural performances","Local artisan workshops"] }
  ];

  const testimonials = [
    { initials: "AS", name: "Ahmed Said", country: "Kenya", date: "March 2024", text: "Visiting Somalia was a life-changing experience. The hospitality of the Somali people, the beautiful beaches, and the rich history made this trip unforgettable. Our guides were professional and knowledgeable." },
    { initials: "MJ", name: "Maria Johnson", country: "United Kingdom", date: "February 2024", text: "The beaches in Kismayo are absolutely breathtaking - some of the most beautiful I've seen anywhere in the world. The tour was well-organized and I felt completely safe throughout my stay." },
    { initials: "KO", name: "Khalid Omar", country: "Qatar", date: "January 2024", text: "As someone with Somali heritage, visiting Laas Geel and seeing the ancient cave paintings was a dream come true. The cultural insights and historical context provided by our guide made the experience even more meaningful." }
  ];

  if (!active) return null;

  return (
    <div className={`page ${active ? 'active' : ''}`}>
      {!skipLayout && <Header onNavigate={handleNavigate} activePage={localPage} />}
      {localPage === 'home' && (
        <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="welcome-text">Soo dhawoow • Welcome</div>
          <h1>Discover the Beauty of Somalia</h1>
          <div className="somali-subtitle">"The Land of the Moon"</div>
          <p>Experience the breathtaking beaches, rich cultural heritage, and warm hospitality of Somalia. From ancient archaeological sites to pristine coastline, discover why Somalia is Africa's best-kept secret.</p>
          <div className="hero-buttons">
            <button className="btn-explore" onClick={() => handleNavigate('destinations')}>
              <i className="fas fa-compass"></i>
              Explore Destinations
            </button>
            <button className="btn-video">
              <i className="fas fa-play-circle"></i>
              Watch Video
            </button>
          </div>
        </div>
      </section>

          {/* Destinations */}
          <section className="destinations-section">
            <div className="section-title">
              <div className="somali-subtitle">Must-Visit Places</div>
              <h2>Top Destinations</h2>
              <p>Explore Somalia's most beautiful and historically significant locations</p>
            </div>
            <div className="destinations-grid">
              {destinations.map((destination, index) => (
                <DestinationCard
                  key={index}
                  destination={destination}
                  onBook={(name) => { setBookingPrefill && setBookingPrefill(name); setBookingDestination(name); handleNavigate('booking'); }}
                />
              ))}
            </div>
          </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-title">
          <h2>Why Visit Somalia?</h2>
          <p>Discover unique experiences that only Somalia can offer</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </section>


      {/* Culture Section */}
      <section className="culture-section">
        <div className="culture-content">
          <div className="culture-text fade-in">
            <h3>Rich Cultural Heritage</h3>
            <p>Somalia boasts a rich cultural heritage spanning thousands of years, from ancient civilizations to modern traditions. Experience the warmth of Somali hospitality, traditional music, dance, and cuisine.</p>
            <p>Our cultural tours offer authentic interactions with local communities, traditional craft workshops, and opportunities to participate in cultural ceremonies and festivals.</p>
            <div className="culture-highlights">
              <div className="highlight-item">
                <div className="highlight-icon"><i className="fas fa-music"></i></div>
                <div className="highlight-text"><h4>Traditional Music</h4><p>Experience authentic Somali music and dance</p></div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon"><i className="fas fa-utensils"></i></div>
                <div className="highlight-text"><h4>Local Cuisine</h4><p>Taste traditional Somali dishes and delicacies</p></div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon"><i className="fas fa-hands-helping"></i></div>
                <div className="highlight-text"><h4>Community Visits</h4><p>Interact with local communities and artisans</p></div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon"><i className="fas fa-history"></i></div>
                <div className="highlight-text"><h4>Historical Sites</h4><p>Visit ancient ruins and historical landmarks</p></div>
              </div>
            </div>
          </div>
          <div className="culture-image fade-in delay-1">
            <img src={'/images/c.b.jpg'} alt="Somali Culture" />
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="activities-section">
        <div className="section-title">
          <div className="somali-subtitle">Adventure Awaits</div>
          <h2>Popular Activities</h2>
          <p>Choose from a variety of exciting activities and experiences</p>
        </div>
        <div className="activities-grid">
          {activities.map((activity, index) => (
            <ActivityCard key={index} activity={activity} />
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-title">
          <h2>Traveler Stories</h2>
          <p>See what our visitors say about their Somali experience</p>
        </div>
        <div className="testimonials-slider">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </section>

      {/* Booking Section */}
      <section className="booking-section">
        <div className="booking-content">
          <h2>Ready for Your Somali Adventure?</h2>
          <p>Book your unforgettable journey to Somalia today. Our expert team will help you plan the perfect itinerary tailored to your interests.</p>
          <div className="booking-form fade-in">
            <form className="form-grid" onSubmit={handleBookingSubmit}>
              <div className="form-group">
                <label htmlFor="destination">Destination</label>
                <select id="destination" value={bookingDestination} onChange={e => setBookingDestination(e.target.value)}>
                  <option value="">Choose Destination</option>
                  {destinations.map((d, idx) => (
                    <option key={idx} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="travelers">Travelers</label>
                <select id="travelers" value={bookingTravelers} onChange={e => setBookingTravelers(e.target.value)}>
                  <option value="1">1 Traveler</option>
                  <option value="2">2 Travelers</option>
                  <option value="3">3 Travelers</option>
                  <option value="4">4 Travelers</option>
                  <option value="5">5+ Travelers</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="date">Travel Date</label>
                <input type="date" id="date" value={bookingDate} onChange={e => setBookingDate(e.target.value)} />
              </div>
              <div className="form-group">
                <label htmlFor="duration">Duration</label>
                <select id="duration" value={bookingDuration} onChange={e => setBookingDuration(e.target.value)}>
                  <option value="3">3 Days</option>
                  <option value="5">5 Days</option>
                  <option value="7">7 Days</option>
                  <option value="10">10 Days</option>
                  <option value="14">14 Days</option>
                </select>
              </div>
            </form>

            <div style={{marginTop: '1rem'}}>
              <div className="form-grid" style={{gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                <div className="form-group">
                  <label htmlFor="booking-name">Full Name</label>
                  <input id="booking-name" value={bookingName} onChange={e => setBookingName(e.target.value)} placeholder="Your full name" />
                </div>
                <div className="form-group">
                  <label htmlFor="booking-email">Email</label>
                  <input id="booking-email" type="email" value={bookingEmail} onChange={e => setBookingEmail(e.target.value)} placeholder="Your email" />
                </div>
                <div className="form-group">
                  <label htmlFor="booking-phone">Phone</label>
                  <input id="booking-phone" value={bookingPhone} onChange={e => setBookingPhone(e.target.value)} placeholder="Phone number" />
                </div>
                <div className="form-group">
                  <label style={{visibility: 'hidden'}}>Submit</label>
                  <button className="btn-booking" onClick={handleBookingSubmit} style={{width: '100%'}}>
                    <i className="fas fa-paper-plane"></i>
                    Book Your Somali Adventure
                  </button>
                </div>
              </div>
              {bookingStatusMessage && <p style={{marginTop: '0.75rem', color: 'white'}}>{bookingStatusMessage}</p>}
            </div>
          </div>
        </div>
      </section>

        {/* Mount BookingPage when navigated to booking */}
        <BookingPage active={localPage === 'booking'} prefillDestination={bookingDestination} />
        </>
      )}

      <DestinationsPage active={localPage === 'destinations'} />
      <ActivitiesPage active={localPage === 'activities'} />
      <AboutPage active={localPage === 'about'} />

      {!skipLayout && <Footer />}
      <ScrollToTop />

    </div>
  );
}
