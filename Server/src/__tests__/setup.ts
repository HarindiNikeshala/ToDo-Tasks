// Test setup file

// Mock Sequelize Model for testing
class MockModel {
  static init() {
    return this;
  }
  static findAll() {
    return Promise.resolve([]);
  }
  static findByPk() {
    return Promise.resolve(null);
  }
  static create() {
    return Promise.resolve({});
  }
  static update() {
    return Promise.resolve([1]);
  }
}

// Mock Sequelize for testing
jest.mock("sequelize", () => {
  const mockSequelize = {
    authenticate: jest.fn(),
    sync: jest.fn(),
    define: jest.fn(),
  };
  return {
    Sequelize: jest.fn(() => mockSequelize),
    Model: MockModel,
    DataTypes: {
      INTEGER: "INTEGER",
      STRING: "STRING",
      TEXT: "TEXT",
      BOOLEAN: "BOOLEAN",
      DATE: "DATE",
      NOW: "NOW",
    },
  };
});

// Mock console methods to avoid noise in tests
global.console = {
  ...console,
  log: jest.fn(),
  error: jest.fn(),
};

// Add a dummy test to satisfy Jest
describe("Test Setup", () => {
  test("setup file loaded successfully", () => {
    expect(true).toBe(true);
  });
});
