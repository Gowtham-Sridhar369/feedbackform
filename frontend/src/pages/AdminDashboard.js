import React, { useEffect, useState } from 'react';
import axios from 'axios';

const cardStyleBase = {
  background: '#232735',
  borderRadius: '12px',
  padding: '28px 22px 18px 22px',
  minWidth: '320px',
  maxWidth: '340px',
  minHeight: '180px',
  boxShadow: '0 2px 18px 0 rgba(32,36,49,0.13)',
  color: '#fff',
  position: 'relative',
  cursor: 'pointer',
  margin: '0 28px 40px 0',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between'
};

const AdminDashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedIdx, setExpandedIdx] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/feedback')
      .then(response => {
        setFeedbacks(response.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load feedback data.");
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/feedback/${id}`);
      setFeedbacks(prev => prev.filter(fb => fb.id !== id));
      setExpandedIdx(null);
      alert("Feedback deleted!");
    } catch {
      alert("Delete failed, try again.");
    }
  };

  return (
    <>
      <style>
        {`
          body {
            margin: 0;
            padding: 0;
          }
          .cards-wrapper {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            justify-content: center;
            margin-left: 0;
            margin-right: 0;
          }
          .feedback-card {
            margin-bottom: 24px;
            min-width: 310px;
            max-width: 340px;
            width: 100%;
          }
          .modal-container {
            min-width: 90vw;
            max-width: 95vw;
            min-height: auto;
            box-sizing: border-box;
          }
          @media (max-width: 480px) {
            .cards-wrapper {
              margin-left: 6px !important;
              margin-right: 6px !important;
              gap: 10px !important;
            }
            .feedback-card {
              min-width: 90vw !important;
              max-width: 98vw !important;
              width: 100% !important;
              margin-right: 0 !important;
            }
            .modal-container {
              min-width: 98vw !important;
              max-width: 98vw !important;
              padding: 18px 8px 18px 8px !important;
            }
            h1 {
              margin-left: 10px !important;
              font-size: 1.3rem !important;
            }
          }
          @media (min-width: 481px) and (max-width: 768px) {
            .cards-wrapper {
              margin-left: 16px !important;
              margin-right: 16px !important;
              gap: 14px !important;
            }
            .feedback-card {
              min-width: 260px !important;
              max-width: 320px !important;
            }
            .modal-container {
              min-width: 80vw !important;
              max-width: 90vw !important;
              padding: 28px 18px 28px 18px !important;
            }
            h1 {
              margin-left: 20px !important;
              font-size: 1.7rem !important;
            }
          }
          @media (min-width: 769px) {
            .cards-wrapper {
              margin-left: 80px !important;
              margin-right: 40px !important;
            }
            .feedback-card {
              min-width: 320px !important;
              max-width: 340px !important;
            }
            .modal-container {
              min-width: 520px !important;
              max-width: 620px !important;
              padding: 36px 38px 30px 38px !important;
            }
            h1 {
              margin-left: 80px !important;
              font-size: 2rem !important;
            }
          }
        `}
      </style>
      <div style={{
        background: '#122869dc',
        minHeight: '100vh',
        paddingTop: '40px',
        paddingBottom: '40px',
        color: '#fff',
      }}>
        <h1 style={{
          marginLeft: 80,
          marginBottom: 24,
          fontWeight: 600,
          fontSize: '2rem',
          letterSpacing: 1,
          textAlign: 'left'
        }}>
          Feedback Admin
        </h1>
        {loading && <p style={{ marginLeft: 80 }}>Loading feedback...</p>}
        {!loading && feedbacks.length === 0 && <p style={{ marginLeft: 70 }}>No feedback submitted yet.</p>}
        {/* Cards Grid */}
        {expandedIdx === null && (
          <div className="cards-wrapper">
            {feedbacks.map((fb, idx) => (
              <div key={fb.id}
                className="feedback-card"
                style={cardStyleBase}
                onClick={() => setExpandedIdx(idx)}
              >
                <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 6 }}>
                  <span role="img" aria-label="user" style={{ marginRight: 5 }}>👤</span>{fb.name}
                  <span style={{ float: 'right', fontWeight: 400, fontSize: '0.93rem', color: '#bdbfc4' }}>
                    {formatDate(fb.purchase_date)}
                  </span>
                </div>
                <div style={{ fontSize: '0.96rem', marginBottom: 10 }}>
                  <span role="img" aria-label="mail" style={{ marginRight: 4 }}>📧</span>{fb.email}<br />
                  <span role="img" aria-label="phone" style={{ marginRight: 4 }}>📞</span>{fb.phone}
                </div>
                <div style={{ margin: '10px 0 7px 0' }}>
                  {JSON.parse(fb.products).map((p, i) => (
                    <span key={i} style={{
                      display: 'inline-block',
                      background: '#252a39',
                      color: '#fff',
                      borderRadius: '7px',
                      padding: '1px 10px',
                      marginRight: 7,
                      fontSize: '0.98rem',
                      fontWeight: 500,
                    }}>{p}</span>
                  ))}
                </div>
                <div style={{ fontSize: '1.09rem', fontWeight: 400 }}>
                  <div style={{ margin: '6px 0' }}>
                    Quality: <StarRow value={fb.rating_quality} /> <span style={{ fontSize: 13, color: '#bdbfc4' }}>{fb.rating_quality}/5</span>
                  </div>
                  <div style={{ margin: '6px 0' }}>
                    Staff: <StarRow value={fb.rating_staff} /> <span style={{ fontSize: 13, color: '#bdbfc4' }}>{fb.rating_staff}/5</span>
                  </div>
                  <div style={{ margin: '6px 0' }}>
                    Overall: <StarRow value={fb.rating_overall} /> <span style={{ fontSize: 13, color: '#bdbfc4' }}>{fb.rating_overall}/5</span>
                  </div>
                </div>
                <div style={{
                  fontSize: '.93rem',
                  marginTop: 14,
                  color: '#bdbfc4',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  maxWidth: 295
                }}>
                  {fb.feedback}
                </div>
              </div>
            ))}
          </div>
        )}
        {/* Expanded Detail Modal */}
        {expandedIdx !== null && (
          <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(24,27,37,0.92)',
            zIndex: 99,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div className="modal-container" style={{
              background: '#232735',
              borderRadius: '13px',
              color: '#eef0f7',
              boxShadow: '0 20px 70px #0008',
              position: 'relative'
            }}>
              <button
                onClick={() => setExpandedIdx(null)}
                style={{
                  position: 'absolute', top: 22, right: 28,
                  background: 'none', border: 'none', color: '#bdbfc4',
                  fontSize: 26, cursor: 'pointer'
                }}
                title="Close"
              >×</button>
              <h2 style={{ fontWeight: 600, fontSize: '1.31rem', marginTop: 0, marginBottom: 22, color: '#fff' }}>
                Feedback Details
              </h2>
              {renderDetail(feedbacks[expandedIdx], () => handleDelete(feedbacks[expandedIdx].id))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

function renderDetail(fb, onDelete) {
  if (!fb) return null;
  return (
    <div>
      <div style={{ display: 'flex', marginBottom: 12, flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: 2, color: '#fff' }}>Customer Information</div>
          <div style={{ fontSize: '0.99rem', marginBottom: 8 }}>
            <div><b>Name</b>: {fb.name}</div>
            <div><b>Email</b>: {fb.email}</div>
            <div><b>Phone</b>: {fb.phone}</div>
            <div><b>Purchase Date</b>: {formatDate(fb.purchase_date)}</div>
          </div>
          <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: 2, color: '#fff' }}>Products Purchased</div>
          <div style={{ marginBottom: 10 }}>
            {JSON.parse(fb.products).map((p, i) => (
              <span key={i} style={{
                display: 'inline-block',
                background: '#252a39',
                color: '#fff',
                borderRadius: '7px',
                padding: '1px 10px',
                marginRight: 7,
                fontSize: '0.98rem',
                fontWeight: 500,
              }}>{p}</span>
            ))}
          </div>
        </div>
      </div>
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontWeight: 600, fontSize: '1rem', color: '#fff' }}>Ratings</div>
        <div>Product Quality: <StarRow value={fb.rating_quality} /></div>
        <div>Staff Friendliness: <StarRow value={fb.rating_staff} /></div>
        <div>Overall Experience: <StarRow value={fb.rating_overall} /></div>
      </div>
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontWeight: 600, color: '#fff', fontSize: '1rem' }}>Customer Feedback</div>
        <div style={{
          background: '#222730',
          padding: '10px',
          borderRadius: 7,
          fontSize: '1.06rem',
          color: '#eef0f7',
          marginTop: 2
        }}>{fb.feedback}</div>
      </div>
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontWeight: 600, color: '#fff', fontSize: '1rem' }}>Signature</div>
        {fb.signature ? (
          <img src={fb.signature} alt="Signature" style={{ width: '100%', minHeight: 80, background: '#fff', borderRadius: '6px', marginTop: 7 }} />
        ) : (
          <div style={{ color: '#b1b5cf', fontStyle: 'italic', marginTop: 12 }}>No signature</div>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
        <button
          onClick={onDelete}
          style={{
            background: "#d70040",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            padding: "8px 22px",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            marginTop: 4
          }}
        >
          Delete
        </button>
      </div>
      <div style={{ marginTop: 18, color: '#bdbfc4', fontSize: '0.96rem' }}>
        Submitted on {formatDate(fb.purchase_date)}
      </div>
    </div>
  );
}

function StarRow({ value }) {
  value = parseInt(value);
  return (
    <span>
      {[1, 2, 3, 4, 5].map(i =>
        <span key={i} style={{
          color: i <= value ? '#ffc107' : '#363946',
          fontSize: '1.09rem',
          marginRight: 2
        }}>★</span>
      )}
    </span>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default AdminDashboard;
