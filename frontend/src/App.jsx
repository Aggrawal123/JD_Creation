import React from 'react';
import JobForm from './components/JobForm';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="background-glow generic-glow"></div>
      <div className="background-glow purple-glow"></div>
      <div className="content-wrapper">
        <header className="app-header">
          <h1>AI Job Description Generator</h1>
          <p>Create professional job descriptions in seconds</p>
        </header>
        <main>
          <JobForm />
        </main>
      </div>
    </div>
  );
}

export default App;
