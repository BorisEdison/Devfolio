import { defineConfig, devices } from "@playwright/test";

const previewPort = 4410;
const previewUrl = `http://localhost:${String(previewPort)}`;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: previewUrl,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npm run preview -- --host localhost --port ${String(previewPort)} --ignore-lock`,
    url: previewUrl,
    reuseExistingServer: false,
  },
});
