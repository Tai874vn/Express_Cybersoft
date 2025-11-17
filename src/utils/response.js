export const successResponse = (data, message = 'Success') => {
  return {
    statusCode: 200,
    message,
    data
  };
};

export const errorResponse = (message = 'Error', statusCode = 500) => {
  return {
    statusCode,
    message,
    data: null
  };
};

export const sendResponse = (res, statusCode, message, data = null) => {
  res.status(statusCode).json({
    statusCode,
    message,
    data
  });
};
