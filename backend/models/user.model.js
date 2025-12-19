const mongoose = require('mongoose');
// const validator = require()

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    about: {
        type: String,
        required: false
    },
    avatar: {
        type: String,
        required: false
    }
});

module.exports = mongoose.model('User', userSchema);