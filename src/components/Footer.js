import React from 'react';
import ReactDOM from 'react-dom/client';
import '../style.css';

class Footer extends React.Component {
  render() {
    return (
      <footer>
        <p>© 2025 Ratul's Portfolio. All rights reserved.</p>
        <nav>
          <ul>
            <li>
              <a href="Footer.js">Privacy Policy</a>
            </li>
            <li>
              <a href="Footer.js">Terms of Service</a>
            </li>
            <li>
              <a href="Footer.js">Contact Us</a>
            </li>
          </ul>
        </nav>
      </footer>
    )
  }
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render()

export default Footer;