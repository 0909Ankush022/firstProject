
import "./App3.css";

function App() {
  return (
    <div className="page">
      <header className="header">
        My WebPage
      </header>

      <div className="content">
        <aside className="sidebar">
          <h3>Menu</h3>
          <p><a href="#about">Home</a></p>
          <p><a href="#about">About</a></p>
          <p><a href="#about">Contact</a></p>
        </aside>

        <main className="main">
          <h2>Welcome</h2>
          <p>This is the main content area.</p>
        </main>
      </div>

      <footer className="footer">
        Copyright 2026
      </footer>
    </div>
  );
  
}

export default App;
