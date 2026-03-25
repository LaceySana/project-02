const router = require('express').Router();
const dogController = require('../controllers/dogs');
const { saveDog } = require('../middleware/validate');

router.get('/', dogController.getAllDogs);
router.get('/:id', dogController.getDogById);
router.post('/', saveDog, dogController.addDog);
router.put('/:id', saveDog, dogController.updateDog);
router.delete('/:id', dogController.deleteDog);

module.exports = router;
