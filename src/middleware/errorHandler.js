const errorHandling = (err, req, res, next) => {
  console.log(err.stack);
  if (err.code === "23503") {
    return res.status(400).json({
      status: 400,
      message: "User not found",
    });
  }
  res.status(500).json({
    status: 500,
    message: "Something went wrong",
    error: err.message,
  });
};

export default errorHandling;
