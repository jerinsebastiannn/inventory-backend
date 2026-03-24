const errorHandler = (err, req, res, next) => {
    // Log the error to console for development
    console.error(`Error: ${err.message}`);
    
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    
    res.status(statusCode).json({
        success: false,
        error: message
    });
};

module.exports = errorHandler;
