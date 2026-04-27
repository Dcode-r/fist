const errorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';
    res.status(err.statusCode).json({
        statusCode: err.statusCode,
        msg: "Something went wrong"
    });
};

module.exports = errorHandler; 
