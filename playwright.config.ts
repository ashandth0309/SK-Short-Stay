import { defineConfig, devices } from "@playwright/test";
import { loadEnvConfig } from "@next/env";
loadEnvConfig(process.cwd());
export default defineConfig({
  testDir:"./tests/e2e", fullyParallel:false, workers:1, timeout:45000,
  reporter:[["list"],["html",{open:"never"}]],
  use:{baseURL:"http://127.0.0.1:3100", reducedMotion:"reduce",trace:"retain-on-failure",screenshot:"only-on-failure"},
  projects:[
    {name:"Desktop Chromium",use:{...devices["Desktop Chrome"],viewport:{width:1440,height:900}}},
    {name:"Mobile Chromium",use:{...devices["Pixel 7"]}},
    {name:"Desktop Firefox",use:{...devices["Desktop Firefox"]}},
    {name:"Desktop WebKit",use:{...devices["Desktop Safari"]}},
    {name:"Mobile WebKit",use:{...devices["iPhone 13"]}},
  ],
  webServer:{command:"node scripts/serve-static.mjs",url:"http://127.0.0.1:3100",reuseExistingServer:false,timeout:30000},
});
