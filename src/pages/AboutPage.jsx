import React from 'react';
import FeatureCard from '../components/FeatureCard';

export default function AboutPage({ active, onBack }) {
  if (!active) return null;

  const values = [
    {
      icon: "fas fa-handshake",
      title: "Trust & Safety",
      description: "Badbaadada iyo kalsoonida dalxiisayaasha waa mudnaanteena koowaad."
    },
    {
      icon: "fas fa-users",
      title: "Community Focus",
      description: "Dalxiiska waxaan la wadaagnaa bulshada si ay uga faa’iideystaan."
    },
    {
      icon: "fas fa-leaf",
      title: "Sustainable Tourism",
      description: "Waxaan dhiirrigelinaa dalxiis ilaalinaya dabeecadda iyo dhaqanka."
    },
    {
      icon: "fas fa-star",
      title: "Excellence",
      description: "Waxaan u shaqeynaa tayo sare iyo adeeg heer caalami ah."
    }
  ];

  return (
    <div className={`page ${active ? 'active' : ''}`}>

      {/* HERO / INTRO */}
      <section className="about-hero">
        <div className="container">
          <h1>About Soomaaliya Tourism</h1>
          <p>
            Soomaaliya Tourism waa hay’ad u heellan soo bandhigista quruxda,
            taariikhda, iyo dhaqanka hodanka ah ee Soomaaliya.
          </p>

          {onBack && (
            <button className="back-btn" onClick={onBack}>
              ⬅ Back to Home
            </button>
          )}
        </div>
      </section>

      {/* VALUES */}
      <section className="values-section">
        <div className="section-title">
          <h2>Our Core Values</h2>
        </div>

        <div className="values-grid">
          {values.map((value, index) => (
            <FeatureCard key={index} value={value} />
          ))}
        </div>
      </section>

      {/* SOMALI TOURISM BACKGROUND SECTION */}
      <section
        className="somali-tourism-section"
        style={{
          backgroundImage: "url('/images/somalia-tourism.jpg')"
        }}
      >
        <div className="overlay">
          <div className="container">
            <h2>Discover Somali Tourism</h2>
            <p>
              Soomaaliya waa dal leh xeebaha ugu dhaadheer Afrika, magaalooyin
              taariikhi ah, dhul qurux badan, iyo dad marti-soor ah.
              Dalxiiska Soomaaliya wuxuu isku daraa dhaqan, ganacsi,
              taariikh iyo dabeecad dabiici ah.
            </p>

            <p>
              Waxaan u diyaar nahay inaan dunida tusno wejiga dhabta ah
              ee Soomaaliya – nabad, qurux, iyo fursado cusub.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
