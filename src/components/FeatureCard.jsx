import React from 'react';

export default function FeatureCard({ value }) {
  if (!value) return null; // Prevent crash if value is undefined

  const { icon, title, description } = value;

  return (
    <div className="feature-card fade-in">
      {icon && <i className={icon}></i>} {/* only render icon if exists */}
      {title && <h3>{title}</h3>}
      {description && <p>{description}</p>}
    </div>
  );
}
