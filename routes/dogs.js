const router = require('express').Router();
const dogController = require('../controllers/dogs');

router.get('/', dogController.getAllDogs);
router.get('/:id', dogController.getDogById);
router.post('/', dogController.addDog);
router.put('/:id', dogController.updateDog);
router.delete('/:id', dogController.deleteDog);

module.exports = router;
