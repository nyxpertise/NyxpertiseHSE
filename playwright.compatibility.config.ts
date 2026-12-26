import { defineConfig, devices } from '@playwright/test';
import base from './playwright.config';

export default defineConfig({
  ...base,
  testMatch: '**/responsive-compatibility.spec.ts',
  fullyParallel: false,
  workers: 1,
  timeout: 120_000,
  expect: { timeout: 10_000 },
  use: { ...base.use, reducedMotion: 'reduce' },
  projects: [
    {
      name: 'chrome-desktop',
      use: { ...devices['Desktop Chrome'], browserName: 'chromium' },
    },
    {
      name: 'firefox-desktop',
      use: { ...devices['Desktop Firefox'], browserName: 'firefox' },
    },
    {
      name: 'webkit-desktop',
      use: { ...devices['Desktop Safari'], browserName: 'webkit' },
    },
    {
      name: 'android-touch',
      use: { ...devices['Pixel 7'], browserName: 'chromium' },
    },
    {
      name: 'ios-touch',
      use: { ...devices['iPhone 13'], browserName: 'webkit' },
    },
  ],
});
