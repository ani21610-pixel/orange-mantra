import { test, expect } from '@playwright/test';
import path from 'path';

test.setTimeout(180000);

test('Reconsyde Complete Flow', async ({ page }) => {

    // =========================
    // FILE PATH
    // =========================

    const filePath = path.join(
        process.cwd(),
        'test-data',
        'transactions_large.csv'
    );

    console.log('FILE PATH:', filePath);

    // =========================
    // OPEN APPLICATION
    // =========================

    await page.goto(
        'https://uat.reconsyde.io/auth/login'
    );

    // =========================
    // LOGIN
    // =========================

    await page.getByRole('textbox', {
        name: 'Email'
    }).fill('ani21610@gmail.com');

    await page.getByRole('textbox', {
        name: 'Enter your password'
    }).fill('Password@123');

    await page.getByRole('button', {
        name: 'Continue'
    }).click();

    // =========================
    // MANUAL OTP ENTRY
    // =========================

    console.log(
        'ENTER OTP MANUALLY WITHIN 30 SECONDS'
    );

    await page.waitForTimeout(30000);

    // =========================
    // NEXT PAGE SCREENSHOT
    // =========================

    await page.waitForLoadState('networkidle');

    await page.screenshot({
        path: 'after-login.png',
        fullPage: true
    });

    console.log('SCREENSHOT CAPTURED');

    // =========================
    // SETUPS
    // =========================

    await page.getByRole('button', {
        name: 'Setups'
    }).click();

    await page.getByText(
        'Add Connection Adaptor'
    ).click();

    // =========================
    // FORM DETAILS
    // =========================

    await page.getByRole('textbox', {
        name: 'Name *'
    }).fill('test_12345');

    await page.locator('#pn_id_6')
        .getByRole('button', {
            name: 'dropdown trigger'
        })
        .click();

    await page.getByRole('option', {
        name: 'Input Adaptor'
    }).click();

    await page.locator('#pn_id_7')
        .getByRole('button', {
            name: 'dropdown trigger'
        })
        .click();

    await page.getByRole('option', {
        name: 'Local Directory'
    }).click();

    await page.getByRole('textbox', {
        name: 'Directory *'
    }).fill('test');

    await page.locator('#pn_id_16')
        .getByRole('button', {
            name: 'dropdown trigger'
        })
        .click();

    await page.getByRole('option', {
        name: 'CSV (.csv)'
    }).click();

    await page.getByRole('textbox', {
        name: 'Starts With'
    }).fill('large');

    await page.locator('.w-9')
        .first()
        .click();

    // =========================
    // FILE UPLOAD
    // =========================

    await page.locator('input[type=\"file\"]')
        .setInputFiles(filePath);

    console.log('FILE UPLOADED');

    await page.locator('form')
        .filter({
            hasText: 'Name * Adaptor Type * Input'
        })
        .getByRole('checkbox')
        .check();

    // =========================
    // CONTINUE
    // =========================

    await page.getByRole('button', {
        name: 'Continue'
    }).click();

    // =========================
    // FINAL SCREENSHOT
    // =========================

    await page.waitForLoadState('networkidle');

    await page.screenshot({
        path: 'final-page.png',
        fullPage: true
    });

    console.log('FLOW COMPLETED');
});