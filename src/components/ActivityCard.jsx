import React from 'react';

export default function ActivityCard({ activity }) {
  return (
    <div className="activity-card fade-in">
      <div className="activity-header">
        <i className={activity.icon}></i>
        <h4>{activity.title}</h4>
      </div>
      <div className="activity-content">
        <p>{activity.description}</p>
        <ul className="activity-details">
          {activity.details && activity.details.map((detail, index) => (
            <li key={index}>
              <i className="fas fa-check"></i>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
        <button className="btn-destination" style={{width: '100%'}}>
          <i className="fas fa-plus-circle"></i>
          Learn More
        </button>
      </div>
    </div>
  );
}
