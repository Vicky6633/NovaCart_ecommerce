import React from 'react';

const About = () => {
  const containerStyle = {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '40px',
    background: '#18181b',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
    textAlign: 'center'
  };

  const socialBtnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    margin: '10px',
    padding: '10px 18px',
    background: 'linear-gradient(135deg, #2a2a31 0%, #1f1f24 100%)',
    color: '#fff',
    borderRadius: '999px',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
    fontWeight: 600,
    letterSpacing: '0.3px'
  };

  return (
    <div style={containerStyle}>
      <img
        src="/dp.jpg"
        alt="@vickyyadav"
        style={{ width: '180px', height: '180px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #f97316', marginBottom: '20px', boxShadow: '0 4px 20px rgba(249, 115, 22, 0.4)' }}
      />
      <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', color: '#fff' }}>About Me</h2>
      <h3 style={{ fontSize: '1.5rem', color: '#f97316', marginBottom: '15px' }}> (@vickyyadav)</h3>

      <p style={{ color: '#a1a1aa', fontSize: '1.2rem', lineHeight: '1.8', maxWidth: '600px', margin: '0 auto 30px auto' }}>
        <strong>Welcome to my website.</strong> This is a simple place to explore my work, connect with me, and learn more about what I do.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
        <a href="https://codeforces.com/profile/vsy3009" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)', color: '#fff', borderColor: '#f59e0b' }}>
          <span style={{ fontSize: '1rem' }}>⚡</span> Codeforces
        </a>

        <a href="https://leetcode.com/u/vsy3009/" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'linear-gradient(135deg, #f472b6 0%, #ec4899 100%)', color: '#fff', borderColor: '#ec4899' }}>
          <span style={{ fontSize: '1rem' }}>🧠</span> LeetCode
        </a>

        <a href="https://www.linkedin.com/in/vicky-yadav-05b6a8348/" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)', color: '#fff', borderColor: '#60a5fa' }}>
          <span style={{ fontSize: '1rem' }}>💼</span> LinkedIn
        </a>

        <a href="https://github.com/Vicky6633" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: '#fff', borderColor: '#3b82f6' }}>
          <span style={{ fontSize: '1rem' }}>💻</span> GitHub
        </a>
      </div>
    </div>
  );
};

export default About;
