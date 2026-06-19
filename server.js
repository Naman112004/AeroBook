require('dotenv').config();

const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB Connection Error:", err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layouts.ejs');


const authRoutes = require('./routes/auth');
const flightRoutes = require('./routes/flights');
const bookingRoutes = require('./routes/bookings');
const hotelRoutes = require('./routes/hotels');
const carRoutes = require('./routes/cars');
const feedbackRoutes = require('./routes/feedback');

// Use imported routes
app.use('/', authRoutes);
app.use('/', flightRoutes);
app.use('/', bookingRoutes);
app.use('/', hotelRoutes);
app.use('/', carRoutes);
app.use('/', feedbackRoutes);


app.get('/', (req, res) => {
  res.render('home');
});

app.get('/rate', (req, res) => {
  res.render('rate');   // rate.ejs page
});


app.post('/submit-rating', (req, res) => {
  const { rating, feedback } = req.body;

  console.log("Rating received:", rating);
  console.log("Feedback:", feedback);

  res.render("thankyou", { rating });
});

app.use((req, res) => {
  res.status(404).render('error', { message: 'Page not found' });
});

app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err);
  res.status(500).render('error', { message: 'Internal Server Error' });
});


app.listen(PORT, () => {
  console.log(`🚀 AeroBook running at http://localhost:${PORT}`);
});
