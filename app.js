const express = require ('express');
const app = express();
const profileRoutes = require('./routes/profileRoutes');

app.use(express.json());

app.get('/', (req, res) => {
    res.json({message: 'Portfolio API is running'});
});

app.use('/api/profiles', profileRoutes);

module.exports = app;
