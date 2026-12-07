const express = require('express');
const router = express.Router();
const { getLikes, toggleLike } = require('../controllers/projectController');

router.get('/likes', getLikes);
router.post('/like', toggleLike);

module.exports = router;
