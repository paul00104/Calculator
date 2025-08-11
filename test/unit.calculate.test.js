
const { expect } = require('chai');
const { calculate } = require('../dist/index');

describe('Unit: calculate()', () => {
  it('should add two numbers', () => {
    expect(calculate(2, 3, 'add')).to.equal(5);
  });

  it('should subtract two numbers', () => {
    expect(calculate(5, 2, 'subtract')).to.equal(3);
  });

  it('should multiply two numbers', () => {
    expect(calculate(4, 3, 'multiply')).to.equal(12);
  });

  it('should divide two numbers', () => {
    expect(calculate(10, 2, 'divide')).to.equal(5);
  });

  it('should handle division by zero', () => {
    expect(calculate(10, 0, 'divide')).to.equal('Error: Division by zero');
  });

  it('should return error on invalid operator', () => {
    expect(calculate(1, 2, 'mod')).to.equal('Error: Unknown operation');
  });
});
