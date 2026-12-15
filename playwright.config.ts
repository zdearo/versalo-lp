import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  webServer: {
    command:
      "npm run build && npm run preview -- --ignore-lock --host 127.0.0.1 --port 44328",
    url: "http://127.0.0.1:44328/versalo-lp/",
  },
  use: { baseURL: "http://127.0.0.1:44328/versalo-lp/" },
  projects: [
    {
      name: "phone",
      use: {
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      },
    },
    { name: "desktop", use: { viewport: { width: 1440, height: 960 } } },
  ],
});
