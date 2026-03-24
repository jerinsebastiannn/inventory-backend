const inventoryModel = require('../model/inventoryData');

const getItems = (req, res, next) => {
    try {
        const { category, search, minQuantity, maxQuantity } = req.query;
        let items = inventoryModel.getInventory();

        if (category) {
            items = items.filter(item => item.category.toLowerCase() === category.toLowerCase());
        }
        
        if (minQuantity !== undefined) {
            items = items.filter(item => item.quantity >= Number(minQuantity));
        }
        
        if (maxQuantity !== undefined) {
            items = items.filter(item => item.quantity <= Number(maxQuantity));
        }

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

const addItem = (req, res, next) => {
    try {
        const { name, category, quantity, price, description } = req.body;
        const newItem = inventoryModel.addItem({ name, category, quantity, price, description });
        
        res.status(201).json({ success: true, data: newItem });
    } catch (error) {
        next(error);
    }
};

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
