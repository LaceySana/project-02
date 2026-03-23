const router = require('express').Router();

router.use('/dogs', require('./dogs'));
router.use('/cats', require('./cats'));
router.use('/', require('./swagger'));

module.exports = router;
