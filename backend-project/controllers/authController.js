const User = require('../models/User');
const jwt = require('jsonwebtoken');
// handle user login
exports.login = async (req, res) => {
    try{
        const { username, password } = req.body;
        // find user by username
        const user =  await User.findOne({ username });
        if(!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        // verify password
        const isMatch = await user.comparePassword(password);
        if(!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // create JWT token
        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        res.json({ token, user: { id: user._id, username: user.username } });

    } catch(error){
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// handle initial user creation (seed user)
exports.register = async (req, res) => {
    try{
        const { username, password } = req.body;
        const exists = await User.findOne({ username });
        if (exists) return res.status(400).json({ message: 'User arleady exist'});

        //insert user in the database
        const user =  new User({ username, password });
        await user.save();
        res.status(201).json({ message: 'User created successfully' })

    } catch(error){
        res.status(500).json({ message: 'server error', error: error.message });
    }
};


