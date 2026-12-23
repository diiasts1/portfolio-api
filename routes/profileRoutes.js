const express = require('express');
const controller = require('../controllers/profileController');

const router = express.Router();

router.get('/', controller.getProfiles);
router.get('/:id', controller.getProfile);

module.exports = router;