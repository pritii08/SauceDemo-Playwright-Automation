import { test, expect } from '@playwright/test';

test.describe('Login_tests', () => {

    test.beforeEach('Before each tests', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
    })


    test('TC_LOGIN_01', async ({ page }) => {
        // await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="inventory-container"]')).toBeVisible();
    });


    test('TC_LOGIN_02', async ({ page }) => {
        // await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('locked_out_user');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('TC_LOGIN_03', async ({ page }) => {

        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('TC_LOGIN_04', async ({ page }) => {

        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('TC_LOGIN_05', async ({ page }) => {

        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('div').filter({ hasText: /^Epic sadface: Username is required$/ })).toBeVisible();
    });

    test('TC_LOGIN_06', async ({ page }) => {

        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('radha');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('1234');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('TC_LOGIN_07', async ({ page }) => {

        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('radha');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('TC_LOGIN_08', async ({ page }) => {

        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('12345');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });



})