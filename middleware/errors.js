// No route matched the request
function notFound(req, res) {
    res.status(404).json({ error: 'Route not found' });
}

// Express recognises an error handler by its four parameters
function errorHandler(err, req, res, next) {
    console.error(err);

    const status = err.status || 500;

    if (status < 500) {
        return res.status(status).json({ error: err.message });
    }

    res.status(500).json({ error: 'Internal Server Error' });
}

module.exports = { notFound, errorHandler };
