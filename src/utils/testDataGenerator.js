const { faker } = require('@faker-js/faker');

/**
 * Test data generator utility
 */
class TestDataGenerator {
  /**
   * Generate random user data
   * @param {Object} overrides - Override specific fields
   * @returns {Object} User data
   */
  static generateUser(overrides = {}) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    return {
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      username: faker.internet.username({ firstName, lastName }).toLowerCase(),
      firstName: firstName,
      lastName: lastName,
      password: faker.internet.password({ length: 12, memorable: true }),
      phone: faker.phone.number(),
      dateOfBirth: faker.date.birthdate({ min: 18, max: 65, mode: 'age' }),
      address: {
        street: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        zipCode: faker.location.zipCode(),
        country: faker.location.country()
      },
      ...overrides
    };
  }

  /**
   * Generate random company data
   * @param {Object} overrides - Override specific fields
   * @returns {Object} Company data
   */
  static generateCompany(overrides = {}) {
    return {
      name: faker.company.name(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      website: faker.internet.url(),
      industry: faker.company.buzzNoun(),
      description: faker.company.catchPhrase(),
      address: {
        street: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        zipCode: faker.location.zipCode(),
        country: faker.location.country()
      },
      ...overrides
    };
  }

  /**
   * Generate random product data
   * @param {Object} overrides - Override specific fields
   * @returns {Object} Product data
   */
  static generateProduct(overrides = {}) {
    return {
      name: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: parseFloat(faker.commerce.price()),
      category: faker.commerce.department(),
      brand: faker.company.name(),
      sku: faker.string.alphanumeric(10).toUpperCase(),
      inStock: faker.datatype.boolean(),
      quantity: faker.number.int({ min: 0, max: 1000 }),
      weight: parseFloat(faker.number.float({ min: 0.1, max: 50, precision: 0.1 })),
      dimensions: {
        length: faker.number.float({ min: 1, max: 100, precision: 0.1 }),
        width: faker.number.float({ min: 1, max: 100, precision: 0.1 }),
        height: faker.number.float({ min: 1, max: 100, precision: 0.1 })
      },
      ...overrides
    };
  }

  /**
   * Generate random order data
   * @param {Object} overrides - Override specific fields
   * @returns {Object} Order data
   */
  static generateOrder(overrides = {}) {
    const items = Array.from({ length: faker.number.int({ min: 1, max: 5 }) }, () => ({
      productId: faker.string.uuid(),
      quantity: faker.number.int({ min: 1, max: 10 }),
      price: parseFloat(faker.commerce.price())
    }));

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.1;
    const shipping = parseFloat(faker.commerce.price({ min: 5, max: 25 }));

    return {
      orderId: faker.string.uuid(),
      customerId: faker.string.uuid(),
      items: items,
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      shipping: shipping,
      total: parseFloat((subtotal + tax + shipping).toFixed(2)),
      status: faker.helpers.arrayElement([
        'pending',
        'processing',
        'shipped',
        'delivered',
        'cancelled'
      ]),
      orderDate: faker.date.recent({ days: 30 }),
      shippingAddress: {
        street: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        zipCode: faker.location.zipCode(),
        country: faker.location.country()
      },
      ...overrides
    };
  }

  /**
   * Generate random API credentials
   * @param {Object} overrides - Override specific fields
   * @returns {Object} API credentials
   */
  static generateApiCredentials(overrides = {}) {
    return {
      apiKey: faker.string.alphanumeric(32),
      apiSecret: faker.string.alphanumeric(64),
      clientId: faker.string.uuid(),
      clientSecret: faker.string.alphanumeric(128),
      ...overrides
    };
  }

  /**
   * Generate random test data for specific fields
   * @param {string} type - Data type
   * @param {Object} options - Generation options
   * @returns {*} Generated value
   */
  static generateField(type, options = {}) {
    switch (type) {
      case 'email':
        return faker.internet.email().toLowerCase();
      case 'username':
        return faker.internet.username().toLowerCase();
      case 'password':
        return faker.internet.password(options);
      case 'phone':
        return faker.phone.number();
      case 'url':
        return faker.internet.url();
      case 'uuid':
        return faker.string.uuid();
      case 'date':
        return faker.date.recent(options);
      case 'number':
        return faker.number.int(options);
      case 'decimal':
        return faker.number.float(options);
      case 'text':
        return faker.lorem.sentence(options);
      case 'name':
        return faker.person.fullName();
      case 'address':
        return faker.location.streetAddress();
      case 'city':
        return faker.location.city();
      case 'country':
        return faker.location.country();
      case 'zipcode':
        return faker.location.zipCode();
      case 'company':
        return faker.company.name();
      case 'boolean':
        return faker.datatype.boolean();
      case 'color':
        return faker.color.human();
      case 'currency':
        return faker.finance.currencyCode();
      case 'creditCard':
        return faker.finance.creditCardNumber();
      default:
        return faker.string.alphanumeric(10);
    }
  }

  /**
   * Generate array of data
   * @param {Function} generator - Generator function
   * @param {number} count - Number of items
   * @returns {Array} Array of generated data
   */
  static generateArray(generator, count = 5) {
    return Array.from({ length: count }, () => generator());
  }

  /**
   * Generate valid test data based on constraints
   * @param {Object} constraints - Field constraints
   * @returns {Object} Valid test data
   */
  static generateValid(constraints = {}) {
    const data = {};

    Object.keys(constraints).forEach(field => {
      const constraint = constraints[field];

      switch (constraint.type) {
        case 'string':
          data[field] = faker.string.alphanumeric({
            length: { min: constraint.minLength || 1, max: constraint.maxLength || 50 }
          });
          break;
        case 'number':
          data[field] = faker.number.int({
            min: constraint.min || 0,
            max: constraint.max || 1000
          });
          break;
        case 'email':
          data[field] = faker.internet.email().toLowerCase();
          break;
        case 'required':
          data[field] = constraint.value || faker.string.alphanumeric(10);
          break;
        default:
          data[field] = this.generateField(constraint.type, constraint.options);
      }
    });

    return data;
  }

  /**
   * Generate invalid test data for boundary testing
   * @param {Object} constraints - Field constraints
   * @returns {Object} Invalid test data
   */
  static generateInvalid(constraints = {}) {
    const data = {};

    Object.keys(constraints).forEach(field => {
      const constraint = constraints[field];

      switch (constraint.type) {
        case 'string':
          if (constraint.maxLength) {
            data[field] = faker.string.alphanumeric(constraint.maxLength + 10);
          } else {
            data[field] = '';
          }
          break;
        case 'number':
          if (constraint.max) {
            data[field] = constraint.max + 100;
          } else {
            data[field] = -999;
          }
          break;
        case 'email':
          data[field] = 'invalid-email-format';
          break;
        case 'required':
          data[field] = null;
          break;
        default:
          data[field] = null;
      }
    });

    return data;
  }

  /**
   * Generate test data for Web inputs form
   * @returns {Object} Form data with number, text, password, and date fields
   */
  static generateWebInputFormData() {
    const startDate = new Date(2020, 0, 1);
    const endDate = new Date(2025, 11, 31);
    const randomDate = new Date(
      startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime())
    );

    return {
      number: faker.number.int({ min: 1, max: 999999 }).toString(),
      text: faker.lorem.words(3),
      password: faker.internet.password({ length: 12, memorable: true }),
      date: randomDate.toISOString().split('T')[0] // YYYY-MM-DD format
    };
  }
}

module.exports = { TestDataGenerator };
