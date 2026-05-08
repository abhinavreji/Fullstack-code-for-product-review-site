const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

app.use(cors());

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/productReviewDB')
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log(err));

app.use('/api/products', productRoutes);

app.use('/api/orders', orderRoutes);

app.listen(5000, () => {

    console.log('Server running on port 5000');

});