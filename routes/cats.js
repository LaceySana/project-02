const router = require('express').Router();
const catController = require('../controllers/cats');
const { saveCat } = require('../middleware/validate');

router.get('/', catController.getAllCats);
router.get('/:id', catController.getCatById);
router.post('/', saveCat, catController.addCat);
router.put('/:id', saveCat, catController.updateCat);
router.delete('/:id', catController.deleteCat);

module.exports = router;
