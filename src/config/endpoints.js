/**
 * API and Web Endpoints Configuration
 * Centralized endpoint management for all tests
 */

const endpoints = {
  // Web UI Endpoints
  web: {
    home: '/',
    inputs: '/inputs',
    cars: '/cars',
    login: '/login',
    forms: '/forms',
    tables: '/tables',
    popups: '/popups',
    fileUpload: '/file-upload',
    dynamicTable: '/dynamic-table',
    checkboxes: '/checkboxes',
    dropdown: '/dropdown',
    radioButtons: '/radio-buttons',
    dragAndDrop: '/drag-and-drop'
  },

  // API Endpoints
  api: {
    users: '/api/users',
    cars: '/api/cars',
    auth: '/api/auth',
    health: '/api/health',
    // Cars specific endpoints
    carsById: '/api/cars/:id',
    carsByBrand: '/api/cars/brand/:brand',
    carsByType: '/api/cars/type/:type'
  }
};

module.exports = { endpoints };
