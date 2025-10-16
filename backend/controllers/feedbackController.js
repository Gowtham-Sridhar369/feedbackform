const db = require('../config/db');

// POST /api/feedback - create new feedback
exports.createFeedback = (req, res) => {
  const {
    name,
    email,
    phone,
    purchase_date,
    products,
    feedback,
    rating_quality,
    rating_staff,
    rating_overall,
    signature,
  } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Name, email and phone are required.' });
  }
  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format.' });
  }
  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(phone)) {
    return res.status(400).json({ error: 'Phone number must be 10 digits.' });
  }
  if (
    rating_quality < 1 || rating_quality > 5 ||
    rating_staff < 1 || rating_staff > 5 ||
    rating_overall < 1 || rating_overall > 5
  ) {
    return res.status(400).json({ error: 'Ratings must be between 1 and 5.' });
  }

  const sql = `INSERT INTO feedbacks 
    (name, email, phone, purchase_date, products, feedback, rating_quality, rating_staff, rating_overall, signature)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const values = [
    name,
    email,
    phone,
    purchase_date || null,
    products ? JSON.stringify(products) : null,
    feedback || null,
    rating_quality,
    rating_staff,
    rating_overall,
    signature || null,
  ];

  db.query(sql, values, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database insert error.' });
    }
    res.json({ message: 'Feedback submitted successfully.', id: results.insertId });
  });
};


// GET /api/feedback - fetch all
exports.getAllFeedback = (req, res) => {
  const sql = 'SELECT * FROM feedbacks ORDER BY created_at DESC';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching feedback:', err);
      return res.status(500).json({ error: 'Unable to fetch feedback data' });
    }
    res.json(results);
  });
};

// DELETE /api/feedback/:id - delete feedback by id
exports.deleteFeedback = (req, res) => {
  const { id } = req.params;
  console.log("Delete request received for id:", id);
  db.query('DELETE FROM feedbacks WHERE id = ?', [id], (err, result) => {
    if (err) {
      console.error('Delete SQL error:', err);
      return res.status(500).json({ error: 'Delete failed', details: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    res.json({ success: true });
  });
};


