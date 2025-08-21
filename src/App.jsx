import React, { Component } from 'react';
import './App.css';

class App extends Component {
  // Arrow function to auto-bind 'this'
  menuClick = () => {
    const navlist = document.getElementById("navlist");
    if (navlist) {
      navlist.classList.toggle("active");
    }
  }

  render() {
    return (
      <>
        <header>
          <nav>
            <div className="logo">My Website</div>
            <ul id="navlist">
              <li>Home</li>
              <li>About</li>
              <li>Service</li>
              <li>Contact</li>
            </ul>
            <div className="menu" onClick={this.menuClick}>&#9776;</div>
          </nav>
        </header>
        <section>
          <h1>Welcome to my Responsive website</h1>
          <p>This design adapts to various screen sizes</p>
        </section>
        <footer>Copyright @2025 All rights reserved</footer>
      </>
    );
  }
}

export default App;