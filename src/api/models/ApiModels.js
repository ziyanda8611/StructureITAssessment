/**
 * Echo API request model
 */
export class EchoRequest {
  constructor(requestData = {}) {
    this.name = requestData.name || '';
  }

  /**
   * Validate echo request
   * @returns {boolean} True if valid
   */
  isValid() {
    return this.name !== '' && typeof this.name === 'string';
  }

  /**
   * Convert to API request format
   * @returns {Object} Request data
   */
  toJSON() {
    return {
      name: this.name
    };
  }

  /**
   * Validate required fields
   * @returns {Array<string>} Array of missing fields
   */
  validateForSubmission() {
    const missingFields = [];
    
    if (!this.name || this.name.trim() === '') {
      missingFields.push('name');
    }

    return missingFields;
  }
}

/**
 * Echo API response model
 */
export class EchoResponse {
  constructor(responseData = {}) {
    this.message = responseData.message || '';
  }

  /**
   * Validate echo response structure
   * @returns {boolean} True if valid
   */
  isValid() {
    return this.message !== '' && 
           typeof this.message === 'string' &&
           this.message.startsWith('Hi ');
  }

  /**
   * Extract greeting name from message
   * @returns {string} Name from greeting
   */
  getGreetingName() {
    if (this.message.startsWith('Hi ')) {
      return this.message.substring(3);
    }
    return '';
  }

  /**
   * Check if response matches expected greeting
   * @param {string} expectedName - Expected name in greeting
   * @returns {boolean} True if matches
   */
  matchesExpectedGreeting(expectedName) {
    return this.message === `Hi ${expectedName}`;
  }

  /**
   * Convert to JSON object
   * @returns {Object} Response data
   */
  toJSON() {
    return {
      message: this.message
    };
  }
}

/**
 * Car model for Cars API
 */
export class Car {
  constructor(carData = {}) {
    this.id = carData.id || null;
    this.name = carData.name || '';
    this.price = carData.price || '';
  }

  /**
   * Validate car object structure
   * @returns {boolean} True if valid
   */
  isValid() {
    return this.id !== null && 
           this.name !== '' && 
           this.price !== '' &&
           typeof this.id === 'number' &&
           typeof this.name === 'string' &&
           typeof this.price === 'string';
  }

  /**
   * Get brand from car name (first word)
   * @returns {string} Car brand
   */
  getBrand() {
    if (!this.name) return '';
    return this.name.split(' ')[0];
  }

  /**
   * Get model from car name (everything after brand)
   * @returns {string} Car model
   */
  getModel() {
    if (!this.name) return '';
    const parts = this.name.split(' ');
    return parts.slice(1).join(' ');
  }

  /**
   * Get numeric price (removes currency symbols and commas)
   * @returns {number} Numeric price
   */
  getNumericPrice() {
    if (!this.price) return 0;
    const numericString = this.price.toString().replace(/[€,$,]/g, '');
    return Number(numericString) || 0;
  }

  /**
   * Check if car has all required fields
   * @returns {Array<string>} Array of missing fields
   */
  validateRequiredFields() {
    const requiredFields = ['id', 'name', 'price'];
    const missingFields = [];

    requiredFields.forEach(field => {
      if (this[field] === null || this[field] === undefined || this[field] === '') {
        missingFields.push(field);
      }
    });

    return missingFields;
  }

  /**
   * Convert to JSON object
   * @returns {Object} Car data
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      price: this.price
    };
  }

  /**
   * Check if price is positive
   * @returns {boolean} True if price is positive
   */
  hasPosivePrice() {
    return this.getNumericPrice() > 0;
  }
}

/**
 * Cars API response model
 */
export class CarsResponse {
  constructor(responseData = {}) {
    // Handle nested structure: { data: { cars: [...] } }
    let carsData = [];
    
    if (responseData.data && responseData.data.cars) {
      carsData = responseData.data.cars;
    } else if (Array.isArray(responseData.data)) {
      carsData = responseData.data;
    } else if (Array.isArray(responseData)) {
      carsData = responseData;
    }

    this.cars = carsData.map(car => new Car(car));
    this.total = this.cars.length;
  }

  /**
   * Validate cars response structure
   * @returns {boolean} True if valid
   */
  isValid() {
    return Array.isArray(this.cars) && 
           this.cars.length > 0 &&
           this.cars.every(car => car.isValid());
  }

  /**
   * Get all unique car brands
   * @returns {Array<string>} Array of unique brands
   */
  getUniqueBrands() {
    return [...new Set(this.cars.map(car => car.getBrand()))];
  }

  /**
   * Get all unique car models
   * @returns {Array<string>} Array of unique models
   */
  getUniqueModels() {
    return [...new Set(this.cars.map(car => car.getModel()))];
  }

  /**
   * Get cars by brand
   * @param {string} brand - Brand to filter by
   * @returns {Array<Car>} Cars of specified brand
   */
  getCarsByBrand(brand) {
    return this.cars.filter(car => car.getBrand() === brand);
  }

  /**
   * Get price range
   * @returns {Object} Min and max prices
   */
  getPriceRange() {
    const prices = this.cars.map(car => car.getNumericPrice()).filter(price => price > 0);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
      average: prices.reduce((sum, price) => sum + price, 0) / prices.length
    };
  }

  /**
   * Validate all cars have required fields
   * @returns {Object} Validation summary
   */
  validateAllCars() {
    const validationResults = this.cars.map((car, index) => ({
      carIndex: index,
      carId: car.id,
      carName: car.name,
      isValid: car.isValid(),
      missingFields: car.validateRequiredFields()
    }));

    return {
      totalCars: this.cars.length,
      validCars: validationResults.filter(result => result.isValid).length,
      invalidCars: validationResults.filter(result => !result.isValid).length,
      validationResults: validationResults
    };
  }

  /**
   * Convert to JSON object
   * @returns {Object} Cars data
   */
  toJSON() {
    return {
      cars: this.cars.map(car => car.toJSON()),
      total: this.total,
      uniqueBrands: this.getUniqueBrands(),
      priceRange: this.getPriceRange()
    };
  }
}

/**
 * API Error response model
 */
export class ApiError {
  constructor(errorData = {}) {
    this.code = errorData.code || 'UNKNOWN_ERROR';
    this.message = errorData.message || 'An unknown error occurred';
    this.details = errorData.details || {};
    this.timestamp = errorData.timestamp || new Date().toISOString();
    this.path = errorData.path || '';
    this.statusCode = errorData.statusCode || 500;
  }

  /**
   * Check if error is validation error
   * @returns {boolean} True if validation error
   */
  isValidationError() {
    return this.statusCode === 400 || this.code === 'VALIDATION_ERROR';
  }

  /**
   * Check if error is authorization error
   * @returns {boolean} True if auth error
   */
  isAuthError() {
    return this.statusCode === 401 || this.statusCode === 403;
  }

  /**
   * Check if error is not found error
   * @returns {boolean} True if not found
   */
  isNotFoundError() {
    return this.statusCode === 404;
  }

  /**
   * Get error summary
   * @returns {string} Error summary
   */
  getSummary() {
    return `${this.code}: ${this.message}`;
  }
}