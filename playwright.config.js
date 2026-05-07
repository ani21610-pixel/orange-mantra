import { defineConfig } from '@playwright/test';

export default defineConfig({

    timeout: 180000,

    use: {

        headless: false,

        viewport: null,

        launchOptions: {

            slowMo: 1000,
        },
    },
});