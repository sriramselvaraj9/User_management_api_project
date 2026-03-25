// Validate required fields for creating a user
const validateUser = (req, res, next) => {
  const { name, email, age } = req.body;
  
  // Validate required fields
  if (!name || !email || age === undefined) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields: name, email, age'
    });
  }
  
  // Validate name
  if (typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Name must be a non-empty string'
    });
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid email format'
    });
  }
  
  // Validate age
  if (typeof age !== 'number' || age < 0 || age > 150) {
    return res.status(400).json({
      success: false,
      error: 'Age must be a number between 0 and 150'
    });
  }
  
  next();
};

// Validate fields for updating a user (all optional)
const validateUpdateUser = (req, res, next) => {
  const { name, email, age, phone } = req.body;
  
  // At least one field should be provided
  if (!name && !email && age === undefined && !phone) {
    return res.status(400).json({
      success: false,
      error: 'At least one field must be provided for update'
    });
  }
  
  // Validate name if provided
  if (name !== undefined && (typeof name !== 'string' || name.trim().length === 0)) {
    return res.status(400).json({
      success: false,
      error: 'Name must be a non-empty string'
    });
  }
  
  // Validate email if provided
  if (email !== undefined) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid email format'
      });
    }
  }
  
  // Validate age if provided
  if (age !== undefined && (typeof age !== 'number' || age < 0 || age > 150)) {
    return res.status(400).json({
      success: false,
      error: 'Age must be a number between 0 and 150'
    });
  }
  
  // Validate phone if provided
  if (phone !== undefined && typeof phone !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Phone must be a string'
    });
  }
  
  next();
};

module.exports = {
  validateUser,
  validateUpdateUser
};
