const express = require('express');
const router = express.Router();
const user = require('../controllers/userController');

router.get('/users', user.getUsers);
router.get('/aggregate', user.getAggregation);
router.get('/flatten', user.getFlattenData);
router.post('/user', user.addUser);

module.exports = router;
