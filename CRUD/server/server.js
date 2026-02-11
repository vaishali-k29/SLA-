const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const jwtMiddleware = require('./middleware/jwtMiddleware');

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

connectDB();


app.use('/auth', require('./routes/authRouter'));
app.use('/users', require('./routes/usersRouter'));

app.use(errorHandler);
app.use(jwtMiddleware);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
