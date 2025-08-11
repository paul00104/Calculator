"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const port = 3000;
app.use(express_1.default.json());
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
// Calculator REST API
app.post('/api/calculate', (req, res) => {
    const { a, b, op } = req.body;
    let result;
    switch (op) {
        case 'add':
            result = a + b;
            break;
        case 'subtract':
            result = a - b;
            break;
        case 'multiply':
            result = a * b;
            break;
        case 'divide':
            result = b !== 0 ? a / b : 'Error: Division by zero';
            break;
        default:
            result = 'Error: Unknown operation';
    }
    res.json({ result });
});
app.listen(port, () => {
    console.log(`Calculator UI running at http://localhost:${port}`);
});
