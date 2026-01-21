import React from 'react';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card fade-in">
      <div className="testimonial-text">
        {testimonial.text}
      </div>
      <div className="testimonial-author">
        <div className="author-avatar">
          {testimonial.initials}
        </div>
        <div className="author-info">
          <h4>{testimonial.name}</h4>
          <p>{testimonial.country} • {testimonial.date}</p>
        </div>
      </div>
    </div>
  );
}
