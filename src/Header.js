// src/Header.js
import React from 'react';
import './Header.css'; // Import the CSS file for styling

const Header = ({ onShowPosts }) => {
    return (
        <header className="header">
            <div className="logo">BlogPlug - An AI Blogging Platform</div>
            <nav>
                <ul className="nav-list">
                    <li><a href="/">Home</a></li>
                    <li><a href="/posts" onClick={onShowPosts}>Posts</a></li>
                    <li><a href="/about" onClick={(e) => e.preventDefault()}>About</a></li>
                    <li><a href="/contact" onClick={(e) => e.preventDefault()}>Contact</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;

