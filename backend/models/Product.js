const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    username: String,
    comment: String,
    rating: Number
});

const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    reviews: [reviewSchema]
});

module.exports = mongoose.model('Product', productSchema);