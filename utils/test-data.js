/**
 * Test Data - Centralized test data for all test cases.
 */

const loginData = {
  validUser: {
    username: 'testuser',
    password: 'Password@123'
  },
  adminUser: {
    username: 'admin',
    password: 'Admin@123'
  },
  invalidUser: {
    username: 'invaliduser',
    password: 'wrongpassword'
  }
};

const userData = {
  newUser: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    role: 'admin'
  },
  viewerUser: {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    role: 'viewer'
  }
};

module.exports = { loginData, userData };
