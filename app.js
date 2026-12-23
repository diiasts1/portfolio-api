const express = require ('express');
const app = express();
const profileRoutes = require('./routes/profileRoutes');
const { notFound, errorHandler } = require('./middleware/errors');

app.use(express.json());

app.get('/', (req, res) => {
    res.json({message: 'Portfolio API is running'});
});

app.use('/api/profiles', profileRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
