
export type Operation = 'add' | 'subtract' | 'multiply' | 'divide';


export function calculate(a: number, b: number, op: Operation): number | string {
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


