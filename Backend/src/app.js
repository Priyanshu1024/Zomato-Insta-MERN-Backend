const express = require('express')
const cors = require('cors');
const cookieParser = require('cookie-parser');
const app = express();

app.set('trust proxy', 1);
app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const authRoutes = require('./routes/auth.routes')
const foodRoutes = require('./routes/food.routes')
app.use(cookieParser())
app.use(express.json())


app.get("/", (req, res) => {
    res.send("Hello! This is root page  ")
})

app.use('/api/auth', authRoutes);
app.use('/api/food', foodRoutes)

module.exports = app;