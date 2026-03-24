const router = require('express').Router();
const catController = require('../controllers/cats');

router.get('/', catController.getAllCats);
router.get('/:id', catController.getCatById);
router.post('/', catController.addCat);
router.put('/:id', catController.updateCat);
router.delete('/:id', catController.deleteCat);

module.exports = router;
