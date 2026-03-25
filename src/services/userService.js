const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_FILE = path.join(__dirname, '../data/users.json');

// Ensure data directory and file exist
const initializeDataFile = async () => {
  try {
    const dir = path.dirname(DATA_FILE);
    await fs.mkdir(dir, { recursive: true });
    
    try {
      await fs.access(DATA_FILE);
    } catch {
      // File doesn't exist, create it
      await fs.writeFile(DATA_FILE, JSON.stringify([], null, 2));
    }
  } catch (error) {
    console.error('Error initializing data file:', error);
    throw error;
  }
};

// Read all users from JSON file
const readUsers = async () => {
  try {
    await initializeDataFile();
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading users:', error);
    return [];
  }
};

// Write users to JSON file
const writeUsers = async (users) => {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Error writing users:', error);
    throw error;
  }
};

// Get all users with optional filtering and sorting
const getAllUsers = async (options = {}) => {
  let users = await readUsers();
  const { search, sort, order } = options;
  
  // Apply search filter
  if (search) {
    const searchTerm = search.toLowerCase();
    users = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm)
    );
  }
  
  // Apply sorting
  if (sort) {
    const sortField = sort === 'name' ? 'name' : 'createdAt';
    const sortOrder = order === 'desc' ? -1 : 1;
    
    users.sort((a, b) => {
      if (sortField === 'name') {
        return a.name.localeCompare(b.name) * sortOrder;
      }
      return (new Date(b[sortField]) - new Date(a[sortField])) * sortOrder;
    });
  }
  
  return users;
};

// Get user by ID
const getUserById = async (id) => {
  const users = await readUsers();
  return users.find(user => user.id === id);
};

// Get user by email
const getUserByEmail = async (email) => {
  const users = await readUsers();
  return users.find(user => user.email === email);
};

// Create new user
const createUser = async (userData) => {
  const users = await readUsers();
  
  const newUser = {
    id: uuidv4(),
    name: userData.name,
    email: userData.email,
    age: userData.age,
    phone: userData.phone || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  users.push(newUser);
  await writeUsers(users);
  
  return newUser;
};

// Update existing user
const updateUser = async (id, userData) => {
  const users = await readUsers();
  const index = users.findIndex(user => user.id === id);
  
  if (index === -1) {
    throw new Error('User not found');
  }
  
  users[index] = {
    ...users[index],
    ...userData,
    updatedAt: new Date().toISOString()
  };
  
  await writeUsers(users);
  return users[index];
};

// Delete user
const deleteUser = async (id) => {
  const users = await readUsers();
  const index = users.findIndex(user => user.id === id);
  
  if (index === -1) {
    throw new Error('User not found');
  }
  
  users.splice(index, 1);
  await writeUsers(users);
};

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser
};
