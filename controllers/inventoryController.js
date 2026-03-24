const inventoryModel = require('../model/inventoryData');

// @desc    Get all inventory items
// @route   GET /api/inventory
// @access  Public
const getItems = (req, res, next) => {
    try {
        const { category, search, minQuantity, maxQuantity } = req.query;
        let items = inventoryModel.getInventory();

        // 1. Filtering (by category or quantity)
        if (category) {
            items = items.filter(item => item.category.toLowerCase() === category.toLowerCase());
        }
        
        if (minQuantity !== undefined) {
            items = items.filter(item => item.quantity >= Number(minQuantity));
        }
        
        if (maxQuantity !== undefined) {
            items = items.filter(item => item.quantity <= Number(maxQuantity));
        }

        // 2. Searching (by item name)
        if (search) {
            items = items.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
        }

        res.status(200).json({
            success: true,
            count: items.length,
            data: items
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single inventory item by ID
// @route   GET /api/inventory/:id
// @access  Public
const getItemById = (req, res, next) => {
    try {
        const id = req.params.id;
        const item = inventoryModel.getItemById(id);
        
        if (!item) {
            const error = new Error(`Item not found with id of ${id}`);
            error.statusCode = 404;
            return next(error);
        }
        
        res.status(200).json({ success: true, data: item });
    } catch (error) {
        next(error);
    }
};

// @desc    Add a new inventory item
// @route   POST /api/inventory
// @access  Public
const addItem = (req, res, next) => {
    try {
        const { name, category, quantity, price, description } = req.body;
        const newItem = inventoryModel.addItem({ name, category, quantity, price, description });
        
        res.status(201).json({ success: true, data: newItem });
    } catch (error) {
        next(error);
    }
};

// @desc    Update an inventory item
// @route   PUT /api/inventory/:id
// @access  Public
const updateItem = (req, res, next) => {
    try {
        const id = req.params.id;
        const updatedFields = req.body;
        
        const updatedItem = inventoryModel.updateItem(id, updatedFields);
        
        if (!updatedItem) {
            const error = new Error(`Item not found with id of ${id}`);
            error.statusCode = 404;
            return next(error);
        }
        
        res.status(200).json({ success: true, data: updatedItem });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete an inventory item
// @route   DELETE /api/inventory/:id
// @access  Public
const deleteItem = (req, res, next) => {
    try {
        const id = req.params.id;
        const isDeleted = inventoryModel.deleteItem(id);
        
        if (!isDeleted) {
            const error = new Error(`Item not found with id of ${id}`);
            error.statusCode = 404;
            return next(error);
        }
        
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getItems,
    getItemById,
    addItem,
    updateItem,
    deleteItem
};
