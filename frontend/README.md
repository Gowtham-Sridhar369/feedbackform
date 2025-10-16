# Customer Feedback Application

## Overview

This is a full-stack Customer Feedback application where users can submit detailed feedback for products and services. The feedback includes customer details, product ratings, comments, and a digital signature. An admin dashboard displays all submitted feedback with options for detailed view and deletion.

---

## Features

- Multi-step feedback form with validation
- Product selection and star rating components
- Digital signature capture
- Backend API built with Node.js, Express, and MySQL
- Admin dashboard for viewing and deleting feedback entries
- Modular backend structure for scalability
- Responsive and modern UI with React

---

## Technologies Used

- Frontend: React.js, React Hooks
- Backend: Node.js, Express.js
- Database: MySQL
- API calls: Axios
- Environment variable management: dotenv

---

## Project Structure


---

## Setup Instructions

### Backend

- Navigate to the backend folder and install dependencies:

cd backend
npm install


- Configure your database credentials in `.env`:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=159357
DB_NAME=customer_feedback
PORT=5000


---

## API Endpoints

- `GET /api/feedback` - Fetch all feedback entries
- `POST /api/feedback` - Submit a feedback entry
- `DELETE /api/feedback/:id` - Delete a feedback entry by ID

---

## Usage

- Visit the React frontend to submit feedback.
- Use the admin dashboard to view detailed feedback entries and delete them as needed.

---

## Notes

- Ensure backend URL in frontend matches your server location.
- Restart your backend after making code changes.
- Handle CORS and database permissions appropriately.

---

## Contribution and Extensibility

This project’s modular backend structure allows easy extension including authentication, analytics, notifications, or export features.

For any questions or support, feel free to reach out!

---

Thank you for using the Customer Feedback Application.
