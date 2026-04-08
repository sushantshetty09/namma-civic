import React, { useState } from 'react';
import './App.css';

// Types (relative path)
import type { Complaint, ComplaintStatus } from '../../../shared/types';

// Mock Data
const MOCK_COMPLAINTS: Complaint[] = [
  {
    id: '1',
    citizenId: 'u1',
    type: 'pothole',
    description: 'Deep pothole outside main gate',
    imageUrl: 'https://via.placeholder.com/300x200',
    location: { latitude: 12.9716, longitude: 77.5946, address: 'Koramangala, 5th Block' },
    status: 'PENDING',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    aiClassification: {
      confidence: 0.95,
      labels: ['pothole', 'street_damage'],
      analysis: 'Severe road damage'
    }
  },
  {
    id: '2',
    citizenId: 'u2',
    type: 'garbage',
    description: 'Overflowing dustbin for 3 days',
    imageUrl: 'https://via.placeholder.com/300x200',
    location: { latitude: 12.9279, longitude: 77.6271, address: 'HSR Layout, Sector 2' },
    status: 'IN_PROGRESS',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

function App() {
  const [complaints, setComplaints] = useState<Complaint[]>(MOCK_COMPLAINTS);
  const [activeTab, setActiveTab] = useState<ComplaintStatus | 'ALL'>('ALL');

  const filteredComplaints = complaints.filter(c => 
    activeTab === 'ALL' ? true : c.status === activeTab
  );

  return (
    <div className="admin-container">
      <aside className="sidebar">
        <div className="logo">
          <h2>Namma <span>Civic</span></h2>
          <p>Admin Dashboard</p>
        </div>
        <nav>
          <a href="#" className="active">Complaints</a>
          <a href="#">Map View</a>
          <a href="#">Performance</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="main-header">
          <h1>Public Complaints</h1>
          <div className="user-info">
            <span>BBMP Official #420</span>
            <div className="avatar">B</div>
          </div>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <h3>Total</h3>
            <p className="value">{complaints.length}</p>
          </div>
          <div className="stat-card pending">
            <h3>Pending</h3>
            <p className="value">{complaints.filter(c => c.status === 'PENDING').length}</p>
          </div>
          <div className="stat-card progress">
            <h3>In Progress</h3>
            <p className="value">{complaints.filter(c => c.status === 'IN_PROGRESS').length}</p>
          </div>
          <div className="stat-card resolved">
            <h3>Resolved</h3>
            <p className="value">{complaints.filter(c => c.status === 'RESOLVED').length}</p>
          </div>
        </section>

        <section className="list-section">
          <div className="filters">
            <button className={activeTab === 'ALL' ? 'active' : ''} onClick={() => setActiveTab('ALL')}>All</button>
            <button className={activeTab === 'PENDING' ? 'active' : ''} onClick={() => setActiveTab('PENDING')}>Pending</button>
            <button className={activeTab === 'IN_PROGRESS' ? 'active' : ''} onClick={() => setActiveTab('IN_PROGRESS')}>Processing</button>
            <button className={activeTab === 'RESOLVED' ? 'active' : ''} onClick={() => setActiveTab('RESOLVED')}>Resolved</button>
          </div>

          <table className="complaints-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Location</th>
                <th>AI Analysis</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredComplaints.map(c => (
                <tr key={c.id}>
                  <td className="type-cell">
                    <span className={`icon type-${c.type}`}></span>
                    {c.type}
                  </td>
                  <td>{c.location.address}</td>
                  <td>
                    {c.aiClassification ? (
                      <span className="tooltip" title={c.aiClassification.analysis}>
                        {Math.round(c.aiClassification.confidence * 100)}% Match
                      </span>
                    ) : '-'}
                  </td>
                  <td>
                    <span className={`status-badge ${c.status.toLowerCase()}`}>
                      {c.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td>
                    <button className="small">Assign</button>
                    <button className="small primary">Resolve</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;
