import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Report from './pages/Report';
import MapView from './pages/Map';
import MyComplaints from './pages/MyComplaints';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="report" element={<Report />} />
          <Route path="map" element={<MapView />} />
          <Route path="my-complaints" element={<MyComplaints />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

