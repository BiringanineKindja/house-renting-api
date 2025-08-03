const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  res.status(err.statusCode || 500).json({
    status: err.statusCode || 500,
    error: err.message || 'Something went wrong!'
  });
};

module.exports = errorHandler;