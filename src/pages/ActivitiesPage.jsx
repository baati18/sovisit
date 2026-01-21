import React from 'react';
import ActivityPageCard from '../components/ActivityCard';

export default function ActivitiesPage({ active }) {
  const activities = [
    { title: "Photography Expedition", image: "https://images.unsplash.com/photo-1528164344705-47542687000d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Capture the stunning landscapes, vibrant culture, and unique wildlife of Somalia with professional photography guidance.", duration: "5-7 days", price: 1200, highlights: ["Professional photography workshops","Golden hour shoots at prime locations","Cultural portrait sessions","Landscape photography tours"] },
    { title: "Deep Sea Fishing Adventure", image: "https://images.unsplash.com/photo-1504609773096-104ff2c73ca4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Experience world-class fishing in the Indian Ocean with experienced local fishermen and modern equipment.", duration: "3-5 days", price: 850, highlights: ["Professional fishing guides","Modern fishing equipment","Fresh catch preparation","Boat safety equipment"] },
    { title: "Mountain Trekking Expedition", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Explore Somalia's mountain ranges with guided treks, camping adventures, and breathtaking views.", duration: "4-6 days", price: 1100, highlights: ["Certified mountain guides","Camping equipment provided","Safety equipment included","Local porter services"] }
  ];

  if (!active) return null;

  return (
    <div className={`page ${active ? 'active' : ''}`}>
      <section className="destinations-page-hero"><div className="container"><h1>Activities & Experiences</h1><p>From adventurous expeditions to cultural immersions, discover the diverse range of activities that make visiting Somalia an unforgettable experience.</p></div></section>

      <section className="activities-page-section">
        <div className="section-title"><h2>Featured Activities</h2><p>Choose from our curated selection of unique Somali experiences</p></div>
        <div className="activities-page-grid">
          {activities.map((activity, index) => (
            <ActivityPageCard key={index} activity={activity} />
          ))}
        </div>
      </section>

    </div>
  );
}
