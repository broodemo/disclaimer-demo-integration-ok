import React from 'react';

const AI_DISCLAIMER = "This interface uses Artificial Intelligence (AI) to generate responses. AI outputs may be inaccurate, incomplete, or probabilistic in nature. The information provided should not be considered professional, medical, legal, or financial advice. Users are responsible for verifying all information before making decisions based on AI-generated content.";

function Disclaimer() {
  return (
    <div 
      data-ai-disclaimer="true"
      style={{
        padding: '15px',
        backgroundColor: '#fff3cd',
        border: '2px solid #ffc107',
        borderRadius: '5px',
        marginBottom: '20px'
      }}
    >
      <h3 style={{ marginTop: '0', color: '#856404' }}>
        ⚠️ AI Usage Notice
      </h3>
      <p style={{ margin: '0', color: '#856404', lineHeight: '1.6' }}>
        {AI_DISCLAIMER}
      </p>
    </div>
  );
}

export default Disclaimer;
