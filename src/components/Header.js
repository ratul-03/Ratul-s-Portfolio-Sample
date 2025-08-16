import React from 'react';
import ReactDOM from 'react-dom/client';
import '../style.css';

class Header extends React.Component {
  render() {
    return (
      <header>
        <h1>Welcome to my portfolio site</h1>
        <nav>
          <ul>
            <li>
              <a href="Header.js">Home</a>
            </li>
            <li>
              <a href="Header.js">About</a>
            </li>
            <li>
              <a href="Header.js">Service</a>
            </li>
            <li>
              <a href="Header.js">Contact</a>
            </li>
          </ul>
        </nav>
      </header>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render()

export default Header;