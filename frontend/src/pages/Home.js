import React from 'react';
import { Link } from 'react-router-dom';

const cardStyle = {
  background: '#232735c0',
  borderRadius: '10px',
  padding: '30px 20px',
  margin: '10px',
  color: '#fff',
  boxSizing: 'border-box',
  width: '100%',
  maxWidth: '240px',
  display: 'inline-block',
  verticalAlign: 'top',
};

const iconStyle = {
  display: 'block',
  fontSize: '32px',
  marginBottom: '10px',
};

const containerStyle = {
  minHeight: '91vh',
  // background: '#212431',
  color: '#fff',
  textAlign: 'center',
  paddingTop: '60px',
  paddingLeft: '10px',
  paddingRight: '10px',
};

const cardsContainer = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  flexWrap: 'wrap',
  gap: '20px',
  margin: '0 auto',
  maxWidth: '900px',
};

const buttonsContainer = {
  marginTop: '40px',
  display: 'flex',
  justifyContent: 'center',
  gap: '12px',
  flexWrap: 'wrap',
};

const primaryButton = {
  background: '#fff',
  color: '#212431',
  padding: '10px 32px',
  fontSize: '1.1rem',
  fontWeight: '600',
  borderRadius: '5px',
  border: 'none',
  cursor: 'pointer',
  minWidth: '170px',
};

const secondaryButton = {
  background: '#232735',
  color: '#fff',
  padding: '10px 28px',
  fontSize: '1.1rem',
  fontWeight: '600',
  borderRadius: '5px',
  border: '1px solid #50546B',
  cursor: 'pointer',
  minWidth: '170px',
};

const footerText = {
  marginTop: '50px',
  marginBottom: '30px',
  fontSize: '0.95rem',
  color: '#b1b5cf',
  maxWidth: '480px',
  marginLeft: 'auto',
  marginRight: 'auto',
  lineHeight: '1.5',
};

const backgroundLayer = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  zIndex: 0,
  background: 'url("/brand.gif") center center / cover no-repeat',
};

const overlayLayer = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  zIndex: 1,
  background: 'rgba(33, 36, 49, 0.51)', 
};

const Home = () => (
  <>
    <div style={backgroundLayer} />
    <div style={overlayLayer} />
    <div style={{ ...containerStyle, position: 'relative', zIndex: 2 }}>
      <div style={{
        marginBottom: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingLeft: 10,
        paddingRight: 10,
      }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '600', fontFamily: 'serif' }}>Fashion Store</h1>
        <h2 style={{ margin: '10px 0', fontSize: '1.7rem', fontWeight: '500' }}>We Value Your Feedback</h2>
        <p style={{ maxWidth: '480px', marginBottom: '30px', lineHeight: '1.7', fontSize: '1.07rem' }}>
          Help us improve our products and service by sharing your shopping experience.
          Your feedback matters to us and helps us serve you better.
        </p>
      </div>

      <div style={cardsContainer}>
        <div style={cardStyle}>
          <span style={iconStyle}>💬</span>
          <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Share Your Experience</div>
          <div style={{ fontSize: '0.97rem', marginTop: '8px', color: '#d2d6e8' }}>
            Tell us about your recent purchase and shopping experience.
          </div>
        </div>
        <div style={cardStyle}>
          <span style={iconStyle}>⭐</span>
          <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Rate Our Service</div>
          <div style={{ fontSize: '0.97rem', marginTop: '8px', color: '#d2d6e8' }}>
            Rate product quality, staff service, and overall experience.
          </div>
        </div>
        <div style={cardStyle}>
          <span style={iconStyle}>🖊️</span>
          <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Digital Signature</div>
          <div style={{ fontSize: '0.97rem', marginTop: '8px', color: '#d2d6e8' }}>
            Securely sign your feedback with our digital signature pad.
          </div>
        </div>
      </div>

      <div style={buttonsContainer}>
        <Link to="/feedback">
          <button style={primaryButton}>SHARE FEEDBACK</button>
        </Link>
        <Link to="/admin">
          <button style={secondaryButton}>VIEW ALL FEEDBACK</button>
        </Link>
      </div>

      <div style={footerText}>
        Your feedback helps us improve our products and service.<br />
        All submissions are confidential.
      </div>
    </div>
  </>
);

export default Home;
