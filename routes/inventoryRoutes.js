const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const { validateItem, validateUpdateItem } = require('../middleware/validation');

// Map routes to controllers with validation middleware
router.route('/')
    .get(inventoryController.getItems)
    .post(validateItem, inventoryController.addItem);

router.route('/:id')
    .get(inventoryController.getItemById)
    .put(validateUpdateItem, inventoryController.updateItem)
    .delete(inventoryController.deleteItem);

module.exports = router;
