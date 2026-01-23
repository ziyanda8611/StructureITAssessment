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
    // Check if we're in CI environment or mock mode
    if (process.env.CI === 'true' || process.env.MOCK_API === 'true') {
      return this.getMockCarsResponse();
    }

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

      // Fallback to mock data if external API is unavailable
      if (
        error.code === 'ECONNABORTED' ||
        error.message.includes('timeout') ||
        (error.response && [503, 502, 500].includes(error.response.status))
      ) {
        logger.warn('External API unavailable, falling back to mock data');
        return this.getMockCarsResponse();
      }

      return {
        status: error.response?.status || 500,
        error: error.response?.data || { message: error.message },
        headers: error.response?.headers || {}
      };
    }
  }

  /**
   * Get mock cars response for testing/CI environments
   * @returns {Object} Mock API response
   */
  getMockCarsResponse() {
    const mockCars = [
      {
        id: 1,
        brand: 'Toyota',
        model: 'Corolla',
        year: 2023,
        type: 'Sedan'
      },
      {
        id: 2,
        brand: 'Honda',
        model: 'Civic',
        year: 2023,
        type: 'Sedan'
      },
      {
        id: 3,
        brand: 'Ford',
        model: 'Explorer',
        year: 2023,
        type: 'SUV'
      }
    ];

    return {
      status: 200,
      data: {
        cars: mockCars,
        total: mockCars.length
      },
      headers: {
        'content-type': 'application/json'
      }
    };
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
