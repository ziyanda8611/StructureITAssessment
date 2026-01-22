const { BaseApiClient } = require('./BaseApiClient.js');
const { logger } = require('../../utils/logger.js');

/**
 * Cars API client for handling car-related API operations
 */
class CarsApiClient extends BaseApiClient {
  constructor(baseURL = process.env.BASE_URL || 'https://practice.expandtesting.com') {
    super(baseURL);
    this.endpoints = {
      cars: '/api/cars',
      carById: '/api/cars/:id',
      carsByBrand: '/api/cars/brand/:brand',
      carsByType: '/api/cars/type/:type'
    };
  }

  /**
   * Get all cars
   * @returns {Promise<Object>} API response with cars data
   */
  async getAllCars() {
    try {
      logger.info('Fetching all cars');
      const response = await this.client.get(this.endpoints.cars);
      return {
        status: response.status,
        data: response.data,
        headers: response.headers
      };
    } catch (error) {
      logger.error('Error fetching all cars:', error.message);
      return {
        status: error.response?.status || 500,
        error: error.response?.data || { message: error.message },
        headers: error.response?.headers || {}
      };
    }
  }

  /**
   * Get car by ID
   * @param {string|number} carId - Car ID
   * @returns {Promise<Object>} API response with car data
   */
  async getCarById(carId) {
    try {
      logger.info(`Fetching car with ID: ${carId}`);
      const endpoint = this.endpoints.carById.replace(':id', carId);
      const response = await this.client.get(endpoint);
      return {
        status: response.status,
        data: response.data,
        headers: response.headers
      };
    } catch (error) {
      logger.error(`Error fetching car with ID ${carId}:`, error.message);
      return {
        status: error.response?.status || 500,
        error: error.response?.data || { message: error.message },
        headers: error.response?.headers || {}
      };
    }
  }

  /**
   * Get cars by brand
   * @param {string} brand - Car brand
   * @returns {Promise<Object>} API response with cars data
   */
  async getCarsByBrand(brand) {
    try {
      logger.info(`Fetching cars by brand: ${brand}`);
      const endpoint = this.endpoints.carsByBrand.replace(':brand', encodeURIComponent(brand));
      const response = await this.client.get(endpoint);
      return {
        status: response.status,
        data: response.data,
        headers: response.headers
      };
    } catch (error) {
      logger.error(`Error fetching cars by brand ${brand}:`, error.message);
      return {
        status: error.response?.status || 500,
        error: error.response?.data || { message: error.message },
        headers: error.response?.headers || {}
      };
    }
  }

  /**
   * Get cars by type
   * @param {string} type - Car type (e.g., SUV, Sedan, Hatchback)
   * @returns {Promise<Object>} API response with cars data
   */
  async getCarsByType(type) {
    try {
      logger.info(`Fetching cars by type: ${type}`);
      const endpoint = this.endpoints.carsByType.replace(':type', encodeURIComponent(type));
      const response = await this.client.get(endpoint);
      return {
        status: response.status,
        data: response.data,
        headers: response.headers
      };
    } catch (error) {
      logger.error(`Error fetching cars by type ${type}:`, error.message);
      return {
        status: error.response?.status || 500,
        error: error.response?.data || { message: error.message },
        headers: error.response?.headers || {}
      };
    }
  }

  /**
   * Validate car data structure
   * @param {Object} car - Car object to validate
   * @returns {boolean} True if car data is valid
   */
  validateCarData(car) {
    const requiredFields = ['id', 'brand', 'model'];
    const optionalFields = ['year', 'price', 'type', 'color', 'transmission', 'fuel'];
    
    // Check required fields
    for (const field of requiredFields) {
      if (!car.hasOwnProperty(field) || car[field] === null || car[field] === undefined) {
        logger.warn(`Car validation failed: missing required field '${field}'`);
        return false;
      }
    }

    logger.info('Car data validation passed');
    return true;
  }

  /**
   * Validate cars array structure
   * @param {Array} cars - Array of car objects
   * @returns {boolean} True if all cars are valid
   */
  validateCarsArray(cars) {
    if (!Array.isArray(cars)) {
      logger.warn('Cars validation failed: expected array');
      return false;
    }

    for (let i = 0; i < cars.length; i++) {
      if (!this.validateCarData(cars[i])) {
        logger.warn(`Car validation failed at index ${i}`);
        return false;
      }
    }

    logger.info(`Cars array validation passed for ${cars.length} cars`);
    return true;
  }
}

module.exports = { CarsApiClient };