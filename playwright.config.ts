import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on',
    launchOptions: {
      args: [
        '--disable-save-password-bubble',
        '--disable-features=PasswordLeakDetection',
        // useful in Docker/CI environments
        '--no-sandbox', 
        //prevents memory issues in low-memory environments
        '--disable-dev-shm-usage'
      ],
    },
  },
  projects: [
    { name: 'Chromium', use: { browserName: 'chromium' } },
    // { name: 'Firefox', use: { browserName: 'firefox' } },
  ],
  reporter: [['html', { open: 'never' }]]
});