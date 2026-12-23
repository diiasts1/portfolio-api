const Profile = require('../models/profileModel');

function getProfiles (req,res) {
    res.json(Profile.getAll());
}

function getProfile (req, res) {
    const id = Number(req.params.id);
    const profile = Profile.getById(id);

    if(!profile) {
        return res.status(404).json({error: 'Profile not found'});
    }
    res.json(profile);
}

module.exports = {getProfiles, getProfile};