const requiredFields = ['name', 'email', 'professionalTitle', 'biography'];

function validateProfile(req, res, next) {
    const data = req.body || {};

    for (const field of requiredFields) {
        if (typeof data[field] !== 'string' || data[field].trim() === '') {
            return res.status(400).json({ error: `${field} is required` });
        }
    }

    if (!data.email.includes('@')) {
        return res.status(400).json({ error: 'email is invalid' });
    }

    next();
}

module.exports = validateProfile;
