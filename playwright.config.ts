import { defineConfig, devices } from "@playwright/test";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());
export default defineConfig({
  testDir: "./tests/e2e",

  fullyParallel: false,

  forbidOnly: Boolean(process.env.CI),

  retries: process.env.CI ? 2 : 0,

  workers: 1,

  timeout: 45_000,

  expect: {
    timeout: 10_000,
  },

  reporter: [
    ["list"],
    ["html", { open: "never" }],
  ],

  use: {
    baseURL: "http://127.0.0.1:3100",

    trace: "retain-on-failure",

    screenshot: "only-on-failure",

    video: "off",

    reducedMotion: "reduce",
  },

  projects: [
  {
    name: "Desktop Chromium",
    use: {
      ...devices["Desktop Chrome"],
      viewport: {
        width: 1440,
        height: 900,
      },
    },
  },

  {
    name: "Mobile Chromium",
    use: {
      ...devices["Pixel 7"],
    },
  },

  {
    name: "Desktop Firefox",
    use: {
      ...devices["Desktop Firefox"],
      viewport: {
        width: 1440,
        height: 900,
      },
    },
  },

  {
    name: "Desktop WebKit",
    use: {
      ...devices["Desktop Safari"],
      viewport: {
        width: 1440,
        height: 900,
      },
    },
  },

  {
    name: "Mobile WebKit",
    use: {
      ...devices["iPhone 13"],
    },
  },
],

  webServer: {
    command:
      "npm run start -- --hostname 127.0.0.1 --port 3100",

    url: "http://127.0.0.1:3100",

    reuseExistingServer: false,

    timeout: 120_000,

    stdout: "ignore",

    stderr: "pipe",
  },
});
