const { BaseApiClient } = require('./BaseApiClient.js');

/**
 * User API client for user-related operations
 */
class UserApiClient extends BaseApiClient {
  constructor(baseURL) {
    super(baseURL);
    this.endpoint = '/api/users';
  }

  /**
   * Get all users
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} Users list response
   */
  async getAllUsers(params = {}) {
    return await this.get(this.endpoint, params);
  }

  /**
   * Get user by ID
   * @param {string|number} userId - User ID
   * @returns {Promise<Object>} User details response
   */
  async getUserById(userId) {
    return await this.get(`${this.endpoint}/${userId}`);
  }

  /**
   * Create new user
   * @param {Object} userData - User data
   * @returns {Promise<Object>} Created user response
   */
  async createUser(userData) {
    return await this.post(this.endpoint, userData);
  }

  /**
   * Update user
   * @param {string|number} userId - User ID
   * @param {Object} userData - Updated user data
   * @returns {Promise<Object>} Updated user response
   */
  async updateUser(userId, userData) {
    return await this.put(`${this.endpoint}/${userId}`, userData);
  }

  /**
   * Partially update user
   * @param {string|number} userId - User ID
   * @param {Object} userData - Partial user data
   * @returns {Promise<Object>} Updated user response
   */
  async patchUser(userId, userData) {
    return await this.patch(`${this.endpoint}/${userId}`, userData);
  }

  /**
   * Delete user
   * @param {string|number} userId - User ID
   * @returns {Promise<Object>} Delete response
   */
  async deleteUser(userId) {
    return await this.delete(`${this.endpoint}/${userId}`);
  }

  /**
   * Authenticate user
   * @param {Object} credentials - Login credentials
   * @returns {Promise<Object>} Authentication response
   */
  async authenticateUser(credentials) {
    return await this.post('/api/auth/login', credentials);
  }

  /**
   * Register new user
   * @param {Object} userData - Registration data
   * @returns {Promise<Object>} Registration response
   */
  async registerUser(userData) {
    return await this.post('/api/auth/register', userData);
  }

  /**
   * Get user profile
   * @param {string} token - Authorization token
   * @returns {Promise<Object>} User profile response
   */
  async getUserProfile(token) {
    this.setAuthToken(token);
    return await this.get('/api/profile');
  }

  /**
   * Update user profile
   * @param {string} token - Authorization token
   * @param {Object} profileData - Profile data
   * @returns {Promise<Object>} Updated profile response
   */
  async updateUserProfile(token, profileData) {
    this.setAuthToken(token);
    return await this.put('/api/profile', profileData);
  }

  /**
   * Change user password
   * @param {string} token - Authorization token
   * @param {Object} passwordData - Old and new password
   * @returns {Promise<Object>} Password change response
   */
  async changePassword(token, passwordData) {
    this.setAuthToken(token);
    return await this.post('/api/auth/change-password', passwordData);
  }

  /**
   * Logout user
   * @param {string} token - Authorization token
   * @returns {Promise<Object>} Logout response
   */
  async logoutUser(token) {
    this.setAuthToken(token);
    return await this.post('/api/auth/logout');
  }

  /**
   * Verify user email
   * @param {string} verificationToken - Verification token
   * @returns {Promise<Object>} Verification response
   */
  async verifyEmail(verificationToken) {
    return await this.post('/api/auth/verify-email', { token: verificationToken });
  }

  /**
   * Request password reset
   * @param {string} email - User email
   * @returns {Promise<Object>} Reset request response
   */
  async requestPasswordReset(email) {
    return await this.post('/api/auth/reset-password', { email });
  }

  /**
   * Reset password with token
   * @param {string} token - Reset token
   * @param {string} newPassword - New password
   * @returns {Promise<Object>} Password reset response
   */
  async resetPassword(token, newPassword) {
    return await this.post('/api/auth/reset-password/confirm', { 
      token, 
      password: newPassword 
    });
  }
}

module.exports = { UserApiClient };