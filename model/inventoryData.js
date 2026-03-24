// Array-based in-memory model
let inventory = [];

// Helper functions for accessing and modifying the inventory array
const getInventory = () => inventory;

const addItem = (item) => {
    item.id = Date.now().toString(); // Generate unique ID based on timestamp
    inventory.push(item);
    return item;
};

const updateItem = (id, updatedFields) => {
    const itemIndex = inventory.findIndex(item => item.id === id);
    if (itemIndex === -1) return null;
    
    // Update the item and keep the same ID
    inventory[itemIndex] = { ...inventory[itemIndex], ...updatedFields, id };
    return inventory[itemIndex];
};

const deleteItem = (id) => {
    const itemIndex = inventory.findIndex(item => item.id === id);
    if (itemIndex === -1) return false;
    
    inventory.splice(itemIndex, 1);
    return true;
};

const getItemById = (id) => {
    return inventory.find(item => item.id === id);
};

module.exports = {
    getInventory,
    addItem,
    updateItem,
    deleteItem,
    getItemById
};
