const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
// user schema
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        require: true
    }
});

module.exports = mongoose.model('User', userSchema);
