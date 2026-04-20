import React, { useState } from 'react';
import { Map, Clock, Bell, Coffee, Users, MapPin, AlertCircle } from 'lucide-react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('crowd');

  return (
    <div className="app-container">
      <header className="header">
        <h1>StadiumXperience</h1>
        <p>Your real-time guide to the event</p>
      </header>

      <div className="tabs">
        <button className={activeTab === 'crowd' ? 'active' : ''} onClick={() => setActiveTab('crowd')}>
          <Users size={20} /> Crowd & Navigation
        </button>
        <button className={activeTab === 'queues' ? 'active' : ''} onClick={() => setActiveTab('queues')}>
          <Clock size={20} /> Live Queues
        </button>
        <button className={activeTab === 'alerts' ? 'active' : ''} onClick={() => setActiveTab('alerts')}>
          <Bell size={20} /> Updates
        </button>
      </div>

      <main className="content">
        {activeTab === 'crowd' && (
          <div className="card">
            <h2>Crowd Heatmap & Routing</h2>
            <div className="heatmap-mockup">
              <div className="zone zone-red">North Gate (High Traffic)</div>
              <div className="zone zone-green">East Gate (Low Traffic)</div>
              <div className="zone zone-yellow">Main Concourse (Moderate)</div>
            </div>
            <p className="suggestion">
              <MapPin size={16} /> Recommendation: Use the East Gate for faster entry.
            </p>
          </div>
        )}

        {activeTab === 'queues' && (
          <div className="card">
            <h2>Wait Times</h2>
            <ul className="queue-list">
              <li>
                <span><Coffee size={18} /> Food Stand A (Section 101)</span>
                <span className="wait-time green">5 mins</span>
              </li>
              <li>
                <span><Coffee size={18} /> Food Stand B (Section 204)</span>
                <span className="wait-time red">25 mins</span>
              </li>
              <li>
                <span>Restrooms (North Wing)</span>
                <span className="wait-time yellow">12 mins</span>
              </li>
            </ul>
            <p className="suggestion">
              <AlertCircle size={16} /> Order ahead via the app to skip the line!
            </p>
          </div>
        )}

        {activeTab === 'alerts' && (
          <div className="card">
            <h2>Live Announcements</h2>
            <div className="alert-item">
              <strong>15:30</strong> - Half-time show will start in 15 minutes.
            </div>
            <div className="alert-item">
              <strong>15:00</strong> - Reminder: Exit routes have been updated due to construction at South Plaza.
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
