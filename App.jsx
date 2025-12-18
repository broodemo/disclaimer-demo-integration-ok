import React from 'react';
import Disclaimer from './components/Disclaimer';

function App() {
  return (
    <div className="App">
      <header style={{ padding: '20px', backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
        <h1>AI-Powered Assistant Demo</h1>
        <p>This application uses Artificial Intelligence to provide responses.</p>
      </header>

      <main style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <Disclaimer />
        
        <div style={{ marginTop: '30px' }}>
          <h2>Chat Interface</h2>
          <textarea 
            placeholder="Type your question here..."
            style={{ width: '100%', minHeight: '100px', padding: '10px', fontSize: '16px' }}
          />
          <button style={{ marginTop: '10px', padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
            Send to AI
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
