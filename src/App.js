// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import './App.css';
import HomePage from './HomePage';
import PostListPage from './PostListPage';
import PostDetailsPage from './PostDetailsPage';
import Footer from './Footer';
import Header from './Header';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Include the Header */}
        <Header />

        {/* Main content */}
        <main>
          <Routes>
            {/* Route for HomePage */}
            <Route path="/" element={<HomePage />} />
            
            {/* Route for PostListPage */}
            <Route path="/posts" element={<PostListPage />} />

            {/* Route for PostDetailPage */}
            <Route path="/posts/:id" element={<PostDetailsPage />} /> {/* Dynamic route */}

          </Routes>
        </main>

        {/* Include the Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
