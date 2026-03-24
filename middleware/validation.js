const validateItem = (req, res, next) => {
    const { name, category, quantity, price } = req.body;
    
    // Check if the required fields are present and of the correct type
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
        return res.status(400).json({ success: false, error: 'Valid item name is required.' });
    }
    
    if (!category || typeof category !== 'string' || category.trim().length === 0) {
        return res.status(400).json({ success: false, error: 'Valid category is required.' });
    }
    
    if (quantity === undefined || typeof quantity !== 'number' || quantity < 0) {
        return res.status(400).json({ success: false, error: 'Valid quantity is required and must be a non-negative number.' });
    }
    
    if (price === undefined || typeof price !== 'number' || price < 0) {
        return res.status(400).json({ success: false, error: 'Valid price is required and must be a non-negative number.' });
    }
    
    // Proceed to next middleware/controller if all checks pass
    next();
};

const validateUpdateItem = (req, res, next) => {
    const { name, category, quantity, price } = req.body;
    
    // For updates, the fields are optional, so we only validate them if they are provided
    if (name !== undefined && (typeof name !== 'string' || name.trim().length === 0)) {
        return res.status(400).json({ success: false, error: 'Name must be a valid non-empty string.' });
    }
    
    if (category !== undefined && (typeof category !== 'string' || category.trim().length === 0)) {
        return res.status(400).json({ success: false, error: 'Category must be a valid non-empty string.' });
    }
    
    if (quantity !== undefined && (typeof quantity !== 'number' || quantity < 0)) {
        return res.status(400).json({ success: false, error: 'Quantity must be a non-negative number.' });
    }
    
    if (price !== undefined && (typeof price !== 'number' || price < 0)) {
        return res.status(400).json({ success: false, error: 'Price must be a non-negative number.' });
    }
    
    next();
};

module.exports = {
    validateItem,
    validateUpdateItem
};
