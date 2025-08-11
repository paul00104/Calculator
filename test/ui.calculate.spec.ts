

import { test, expect } from '@playwright/test';


const url = 'http://localhost:3000';

test.describe('Calculator UI', () => {
  test('should add two numbers', async ({ page }) => {
    await page.goto(url);
    await page.fill('#a', '2');
    await page.fill('#b', '3');
    await page.selectOption('#op', 'add');
    await page.click('button');
    await expect(page.locator('#result')).toHaveText('Result: 5');
  });

  test('should subtract two numbers', async ({ page }) => {
    await page.goto(url);
    await page.fill('#a', '5');
    await page.fill('#b', '2');
    await page.selectOption('#op', 'subtract');
    await page.click('button');
    await expect(page.locator('#result')).toHaveText('Result: 3');
  });

  test('should multiply two numbers', async ({ page }) => {
    await page.goto(url);
    await page.fill('#a', '4');
    await page.fill('#b', '3');
    await page.selectOption('#op', 'multiply');
    await page.click('button');
    await expect(page.locator('#result')).toHaveText('Result: 12');
  });

  test('should divide two numbers', async ({ page }) => {
    await page.goto(url);
    await page.fill('#a', '10');
    await page.fill('#b', '2');
    await page.selectOption('#op', 'divide');
    await page.click('button');
    await expect(page.locator('#result')).toHaveText('Result: 5');
  });

  test('should handle division by zero', async ({ page }) => {
    await page.goto(url);
    await page.fill('#a', '10');
    await page.fill('#b', '0');
    await page.selectOption('#op', 'divide');
    await page.click('button');
    await expect(page.locator('#result')).toHaveText('Result: Error: Division by zero');
  });


});
