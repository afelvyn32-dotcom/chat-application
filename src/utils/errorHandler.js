export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error
    const { status, data } = error.response;
    
    switch (status) {
      case 400:
        return data.message || 'Bad request';
      case 401:
        return 'Session expired. Please login again.';
      case 403:
        return 'You don\'t have permission to do this.';
      case 404:
        return 'Resource not found.';
      case 429:
        return 'Too many requests. Please slow down.';
      case 500:
        return 'Server error. Please try again later.';
      default:
        return data.message || 'An error occurred';
    }
  } else if (error.request) {
    // Request made but no response
    return 'Cannot connect to server. Check your internet.';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred';
  }
};