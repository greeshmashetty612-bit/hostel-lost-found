import React, { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from 'react-router-dom';
import Home from './home';
import Report from './report';
import Items from './items';

export default function App() {
  const [items, setItems] = useState([]);

  const addItem = (newItem) => {
    setItems([...items, newItem]);
  };

  return (
    <BrowserRouter>
      <nav style={{
        background: '#0077cc',
        padding: '10px',
        display: 'flex',
        gap: '10px'
      }}>
        <Link to="/" style={{ color: 'white' }}>Home</Link>
        <Link to="/report" style={{ color: 'white' }}>Report</Link>
        <Link to="/items" style={{ color: 'white' }}>Items</Link>
      </nav>

      <main style={{ padding: 20 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/report" element={<Report addItem={addItem} />} />
          <Route path="/items" element={<Items items={items} />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}