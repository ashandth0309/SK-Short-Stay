import {
  test,
  expect,
  type Page,
  type Locator,
} from "@playwright/test";

/* ==========================================
   SK SHORT STAYS
   END-TO-END QUALITY ASSURANCE
========================================== */

const routes = [
  {
    path: "/",
    title: "SK Short Stays",
  },
  {
    path: "/the-stay",
    title: "The Residence",
  },
  {
    path: "/gallery",
    title: "Property Gallery",
  },
  {
    path: "/location",
    title: "Location",
  },
  {
    path: "/contact",
    title: "Reservations",
  },
  {
    path: "/privacy",
    title: "Privacy Policy",
  },
];

const TEST_WHATSAPP =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
  "94777956449";

const DAY = 86_400_000;

function futureDate(days: number) {
  return new Date(
    Date.now() + days * DAY
  ).toISOString().slice(0, 10);
}
async function fillBookingDate(
  field: Locator,
  value: string
) {
  await expect(field).toBeVisible();
  await expect(field).toBeEnabled();

  await field.fill(value);
  await field.blur();

  await expect(field).toHaveValue(value);
}

async function checkOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    viewport:
      document.documentElement.clientWidth,

    document:
      document.documentElement.scrollWidth,
  }));

  expect(dimensions.document).toBeLessThanOrEqual(
    dimensions.viewport + 1
  );
}

/* ==========================================
   01 — ALL WEBSITE PAGES
========================================== */

test.describe("Website availability", () => {
  for (const route of routes) {
    test(`${route.path} loads correctly`, async ({ page }) => {
      const response = await page.goto(route.path);

      expect(response?.status()).toBe(200);

      await expect(
        page.locator("h1")
      ).toHaveCount(1);

      await expect(
        page.locator("h1")
      ).toBeVisible();

      await expect(page).toHaveTitle(
        new RegExp(route.title, "i")
      );

      await expect(
        page.locator("main")
      ).toBeVisible();

      await checkOverflow(page);
    });
  }
});

/* ==========================================
   02 — NAVIGATION
========================================== */

test("Main navigation works", async ({ page }) => {
  await page.goto("/");

  const mobileToggle =
    page.getByRole("button", {
      name: "Open menu",
      exact: true,
    });

  if (await mobileToggle.isVisible()) {
    await mobileToggle.click();

    const navigation =
      page.getByRole("navigation", {
        name: "Mobile navigation",
      });

    await expect(navigation).toBeVisible();

    await navigation.getByRole("link", {
      name: "Gallery",
      exact: true,
    }).click();

    await expect(navigation).toBeHidden();
  } else {
    const navigation =
      page.getByRole("navigation", {
        name: "Main navigation",
      });

    await navigation.getByRole("link", {
      name: "Gallery",
      exact: true,
    }).click();
  }

  await expect(page).toHaveURL(
    /\/gallery(?:[?#].*)?$/
  );

  await page.getByRole("link", {
    name: "SK Short Stays Home",
    exact: true,
  }).click();

  await expect(page).toHaveURL(
    /http:\/\/127\.0\.0\.1:3100\/(?:[?#].*)?$/
  );
});

/* ==========================================
   03 — PROPERTY GALLERY
========================================== */

test("Gallery opens and changes photographs", async ({
  page,
}) => {
  await page.goto("/gallery");

  const gallery = page.locator(
    ".signature-gallery-grid"
  );

  await expect(
    gallery.locator("button")
  ).toHaveCount(7);

  await gallery.locator("button").first().click();

  const dialog = page.getByRole("dialog");

  await expect(dialog).toBeVisible();

  await expect(
    dialog.locator(".lightbox-toolbar")
  ).toContainText("1 / 7");

  await dialog.getByRole("button", {
    name: "Next photograph",
  }).click();

  await expect(
    dialog.locator(".lightbox-toolbar")
  ).toContainText("2 / 7");

  await dialog.getByRole("button", {
    name: "Previous photograph",
  }).click();

  await expect(
    dialog.locator(".lightbox-toolbar")
  ).toContainText("1 / 7");

  await dialog.getByRole("button", {
    name: "Close gallery",
  }).click();

  await expect(dialog).toBeHidden();
});

test("Gallery supports keyboard controls", async ({
  page,
}) => {
  await page.goto("/gallery");

  await page.locator(
    ".signature-gallery-grid button"
  ).first().click();

  const dialog = page.getByRole("dialog");

  await expect(dialog).toBeVisible();

  await page.keyboard.press("ArrowRight");

  await expect(
    dialog.locator(".lightbox-toolbar")
  ).toContainText("2 / 7");

  await page.keyboard.press("Escape");

  await expect(dialog).toBeHidden();
});

/* ==========================================
   04 — BOOKING PRICE CALCULATION
========================================== */

test("Booking calculates correct stay price", async ({
  page,
}) => {
  await page.goto("/contact");

  const form = page.locator(
    ".premium-booking-form"
  );

  await fillBookingDate(
    form.getByLabel("Check-in", { exact: true }),
    futureDate(3)
  );

  await fillBookingDate(
    form.getByLabel("Check-out", { exact: true }),
    futureDate(6)
  );

  await form.locator(
    'input[type="number"]'
  ).fill("2");

  await expect(
    form.locator(".booking-estimate")
  ).toContainText("3 nights");

  await expect(
    form.locator(".booking-estimate")
  ).toContainText("36,000");
});

/* ==========================================
   05 — INVALID BOOKING DATES
========================================== */

test("Booking rejects identical arrival and departure dates", async ({
  page,
}) => {
  await page.goto("/contact");

  const form = page.locator(
    ".premium-booking-form"
  );

  const selectedDate = futureDate(3);

  await fillBookingDate(
    form.getByLabel("Check-in", { exact: true }),
    selectedDate
  );

  await fillBookingDate(
    form.getByLabel("Check-out", { exact: true }),
    selectedDate
  );

  await form.getByRole("button", {
    name: "Enquire on WhatsApp",
  }).click();

  await expect(
    form.getByRole("alert")
  ).toContainText(
    "Check-out must be after your check-in date."
  );

  await expect(page).toHaveURL(/\/contact/);
});

/* ==========================================
   06 — WHATSAPP MESSAGE VALIDATION
========================================== */

test("WhatsApp enquiry contains correct booking details", async ({
  page,
}) => {
  // Intercept WhatsApp navigation.
  // No real message is sent.

  await page.route(
    "https://wa.me/**",
    async (route) => {
      await route.fulfill({
        status: 200,

        contentType: "text/html",

        body: "<html><body>WhatsApp test intercepted</body></html>",
      });
    }
  );

  await page.goto("/contact");

  const form = page.locator(
    ".premium-booking-form"
  );

  const checkIn = futureDate(5);
  const checkOut = futureDate(8);

  await fillBookingDate(
    form.getByLabel("Check-in", { exact: true }),
    checkIn
  );

  await fillBookingDate(
    form.getByLabel("Check-out", { exact: true }),
    checkOut
  );

  await form.locator(
    'input[type="number"]'
  ).fill("2");

  await form.locator("textarea").fill(
    "Automated booking test"
  );

  const requestPromise = page.waitForRequest(
    (request) =>
      request.url().startsWith("https://wa.me/")
  );

  await form.getByRole("button", {
    name: "Enquire on WhatsApp",
  }).click();

  const request = await requestPromise;

  const whatsappUrl = new URL(request.url());

  expect(whatsappUrl.pathname).toBe(
    `/${TEST_WHATSAPP}`
  );

  const message =
    whatsappUrl.searchParams.get("text") ?? "";

  expect(message).toContain(checkIn);

  expect(message).toContain(checkOut);

  expect(message).toContain("3 night(s)");

  expect(message).toContain("Guests: 2");

  expect(message).toContain("36,000");

  expect(message).toContain(
    "Automated booking test"
  );
});

/* ==========================================
   07 — SEO AND STRUCTURED DATA
========================================== */

test("Demo indexing protection is active", async ({
  page,
}) => {
  await page.goto("/");

  const robots = page.locator(
    'meta[name="robots"]'
  );

  await expect(robots).toHaveAttribute(
    "content",
    /noindex/
  );

  const description = page.locator(
    'meta[name="description"]'
  );

  await expect(description).toHaveAttribute(
    "content",
    /Colombo/
  );
});

test("Homepage Organization schema is valid JSON", async ({
  page,
}) => {
  await page.goto("/");

  const data = await page.locator(
    'script[type="application/ld+json"]'
  ).evaluateAll((scripts) =>
    scripts.map((script) =>
      JSON.parse(script.textContent ?? "{}")
    )
  );

  const organization = data
    .flatMap((item) => item["@graph"] ?? [])
    .find((item) => item["@type"] === "Organization");

  expect(organization).toBeDefined();

  expect(organization.name).toBe(
    "SK Short Stays"
  );

  expect(organization.telephone).toBe(
    "+94777956449"
  );
});

test("Residence Accommodation schema is valid JSON", async ({
  page,
}) => {
  await page.goto("/the-stay");

  const data = await page.locator(
    'script[type="application/ld+json"]'
  ).evaluateAll((scripts) =>
    scripts.map((script) =>
      JSON.parse(script.textContent ?? "{}")
    )
  );

  const accommodation = data.find(
    (item) => item["@type"] === "Accommodation"
  );

  expect(accommodation).toBeDefined();

  expect(
    accommodation.numberOfBedrooms
  ).toBe(2);

  expect(
    accommodation.numberOfBathroomsTotal
  ).toBe(1);
});

test("Robots and sitemap endpoints work", async ({
  request,
}) => {
  const robots = await request.get("/robots.txt");

  expect(robots.ok()).toBeTruthy();

  expect(await robots.text()).toContain(
    "User-Agent: *"
  );

  const sitemap = await request.get(
    "/sitemap.xml"
  );

  expect(sitemap.ok()).toBeTruthy();

  expect(await sitemap.text()).toContain(
    "<urlset"
  );
});

/* ==========================================
   08 — RUNTIME ERRORS
========================================== */

test("Homepage has no runtime or resource errors", async ({
  page,
}) => {
  const errors: string[] = [];

  page.on("pageerror", (error) => {
    errors.push(error.message);
  });

  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  page.on("response", (response) => {
    if (
      response.url().startsWith(
        "http://127.0.0.1:3100/"
      ) &&
      response.status() >= 400
    ) {
      errors.push(
        `${response.status()} ${response.url()}`
      );
    }
  });

  await page.goto("/", {
    waitUntil: "load",
  });

  await expect(
    page.locator("h1")
  ).toBeVisible();

  await page.locator(
    ".signature-hero-image"
  ).scrollIntoViewIfNeeded();

  await expect.poll(async () => {
    return page.locator(
      ".signature-hero-image"
    ).evaluate((image: HTMLImageElement) =>
      image.complete && image.naturalWidth > 0
    );
  }).toBe(true);

  expect(errors).toEqual([]);
});

/* ==========================================
   09 — RESPONSIVE LAYOUT
========================================== */

test.describe("Responsive layout", () => {
  const widths = [
    320,
    375,
    390,
    425,
    768,
    1024,
    1440,
    1920,
    2560,
  ];

  for (const width of widths) {
    test(`Homepage fits ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width,
        height: 900,
      });

      await page.goto("/");

      await expect(
        page.locator("h1")
      ).toBeVisible();

      await checkOverflow(page);
    });
  }
});

/* ==========================================
   10 — REDUCED MOTION
========================================== */

test("Reduced-motion preference disables hero animation", async ({
  page,
}) => {
  await page.emulateMedia({
    reducedMotion: "reduce",
  });

  await page.goto("/");

  const animationName = await page.locator(
    ".signature-hero-image"
  ).evaluate((element) =>
    getComputedStyle(element).animationName
  );

  expect(animationName).toBe("none");
});
