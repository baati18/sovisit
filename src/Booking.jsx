import React, { useState, useEffect } from 'react';
import { api } from './api';

const BookingPage = ({ active, prefillDestination }) => {
  const [destOptions, setDestOptions] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [date, setDate] = useState('');
  const [duration, setDuration] = useState(3);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let mounted = true;
    api.get('/destinations')
      .then(res => {
        if (mounted && Array.isArray(res.data)) {
          setDestOptions(res.data.map(d => ({ name: d.name, price: d.price })));
          // apply prefill if provided
          if (prefillDestination) setDestination(prefillDestination);
        }
      })
      .catch(err => console.warn('Could not load destinations for booking page', err && err.message));
    return () => { mounted = false; };
  }, []);

  // If prefillDestination changes after mount, apply it
  useEffect(() => {
    if (prefillDestination) setDestination(prefillDestination);
  }, [prefillDestination]);

  // Fallback destinations in case API doesn't return data
  const fallbackDestinations = [
    { name: 'Mogadishu', price: 899 },
    { name: 'Laas Geel', price: 1200 },
    { name: 'Kismayo Beaches', price: 750 },
    { name: 'Daallo Mountain', price: 950 }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Submitting...');
    try {
      const payload = {
        guestName: name,
        guestEmail: email,
        guestPhone: phone,
        destination,
        travelers,
        travelDate: date,
        duration,
        totalPrice: (destOptions.find(d => d.name === destination)?.price) || 0,
        specialRequirements: notes
      };
      const res = await api.post('/bookings/public', payload);
      if (res.status === 201) {
        setStatus('Booking submitted. We will contact you shortly.');
        setName(''); setEmail(''); setPhone(''); setDestination(''); setDate(''); setDuration(3); setNotes('');
      } else {
        setStatus(res.data?.message || 'Could not submit booking');
      }
    } catch (err) {
      console.error('Booking page submit error', err);
      setStatus(err?.response?.data?.message || 'Server error');
    }
    setTimeout(() => setStatus(null), 6000);
  };

  if (!active) return null;

  return (
    <div className={`page ${active ? 'active' : ''}`}>
      <section className="destinations-page-hero">
        <div className="container">
          <h1>Book Your Trip to Somalia</h1>
          <p>Complete the form below and our team will get back to you with confirmation and next steps.</p>
        </div>
      </section>

      <section className="booking-section">
        <div className="booking-content">
          <div className="booking-form fade-in" style={{maxWidth: 900, margin: '0 auto'}}>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input placeholder="Full name" value={name} onChange={e => setName(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input placeholder="you@example.com" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input placeholder="Phone number" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Destination</label>
                  <select value={destination} onChange={e => setDestination(e.target.value)} required>
                    <option value="">Select destination</option>
                    {(destOptions.length ? destOptions : fallbackDestinations).map((d, i) => (
                      <option key={i} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Travelers</label>
                  <select value={travelers} onChange={e => setTravelers(Number(e.target.value))}>
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                    <option value={4}>4</option>
                    <option value={5}>5+</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Travel Date</label>
                  <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label>Duration (days)</label>
                  <select value={duration} onChange={e => setDuration(Number(e.target.value))}>
                    <option value={3}>3</option>
                    <option value={5}>5</option>
                    <option value={7}>7</option>
                    <option value={10}>10</option>
                  </select>
                </div>
              </div>
              <div style={{marginTop: '1rem'}}>
                <label>Special Requirements</label>
                <textarea placeholder="Any special requirements or notes" value={notes} onChange={e => setNotes(e.target.value)} rows={4} style={{width: '100%', padding: '0.8rem'}} />
              </div>
              <div style={{marginTop: '1.25rem'}}>
                <button type="submit" className="btn-booking"><i className="fas fa-paper-plane"></i> Submit Booking</button>
              </div>
              {status && <p style={{marginTop: '0.75rem'}}>{status}</p>}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookingPage;
