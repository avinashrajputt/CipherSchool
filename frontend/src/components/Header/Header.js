import React from 'react';
import { Link } from 'react-router-dom';
import './Header.scss';

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          CipherSQLStudio
        </Link>
        <nav className="header__nav">
          <Link to="/" className="header__link">
            Assignments
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
