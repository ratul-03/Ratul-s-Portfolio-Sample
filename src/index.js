import React from 'react';
import ReactDOM from 'react-dom/client'; // update import
import './style.css'
import Header from './components/Header'
import Footer from './components/Footer';

// If I want to create a component I have to use Capital letter
class MyApplication extends React.Component {
  render() {
    return (
      <>
        <Header />
        <div className="container">
          <h1>Hello I am Ratul</h1>
          <img src="ratul.jpg" alt="logo" />
          <p>
            Hi, I'm Ratul—a passionate web developer with a love for creating
            modern, user-friendly websites. I enjoy learning new technologies
            and building projects that make a difference. Let's connect and
            create something amazing together!
          </p>
          <button>Learn More</button>
        </div>
        <Footer />
      </>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<MyApplication />);
