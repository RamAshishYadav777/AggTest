require('dotenv').config();
const express = require('express');
const connectDB = require('./app/config/db');
const userRoutes = require('./app/routes/userRoutes');
const dataRoutes = require('./app/routes/dataRoutes');
const reportRoutes = require('./app/routes/reportRoutes');

const app = express();

connectDB();

app.use(express.json());

app.use('/api', userRoutes);
app.use('/api', dataRoutes);
app.use('/api', reportRoutes);


const port = 5000;
app.listen(port, () => {
    console.log(`server running at port ${port}`);
});
