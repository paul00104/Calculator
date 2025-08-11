type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

function calculate(a: number, b: number, op: Operation): number | string {
	switch (op) {
		case 'add':
			return a + b;
		case 'subtract':
			return a - b;
		case 'multiply':
			return a * b;
		case 'divide':
			return b !== 0 ? a / b : 'Error: Division by zero';
		default:
			return 'Error: Unknown operation';
	}
}

// Example usage:
console.log('2 + 3 =', calculate(2, 3, 'add'));
console.log('5 - 2 =', calculate(5, 2, 'subtract'));
console.log('4 * 3 =', calculate(4, 3, 'multiply'));
console.log('10 / 2 =', calculate(10, 2, 'divide'));
console.log('10 / 0 =', calculate(10, 0, 'divide'));
