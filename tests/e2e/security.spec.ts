import { test, expect } from "@playwright/test";

const routes = [
  "/",
  "/the-stay",
  "/gallery",
  "/location",
  "/contact",
  "/privacy",
];

test.describe("Production security headers", () => {
  for (const route of routes) {
    test(`${route} has required security headers`, async ({
      request,
    }) => {
      const response = await request.get(route);

      expect(response.status()).toBe(200);

      const headers = response.headers();

      expect(
        headers["x-content-type-options"]
      ).toBe("nosniff");

      expect(
        headers["x-frame-options"]
      ).toBe("DENY");

      expect(
        headers["referrer-policy"]
      ).toBe("strict-origin-when-cross-origin");

      expect(
        headers["permissions-policy"]
      ).toContain("camera=()");

      expect(
        headers["permissions-policy"]
      ).toContain("microphone=()");

      expect(
        headers["permissions-policy"]
      ).toContain("geolocation=()");

      expect(
        headers["x-powered-by"]
      ).toBeUndefined();
    });
  }
});
