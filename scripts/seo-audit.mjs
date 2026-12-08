import { load } from "cheerio";

const PLACEHOLDER_DOMAINS = ["example.com", "localhost", "127.0.0.1"];
const REQUEST_TIMEOUT_MS = 8000;
const MAX_ASSET_CHECKS = 25;

function parseArgs(argv) {
  let url = process.env.SEO_AUDIT_URL || "http://localhost:3000";
  let requireProductionDomain = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--url" && argv[i + 1]) {
      url = argv[i + 1];
      i += 1;
    } else if (arg.startsWith("--url=")) {
      url = arg.slice("--url=".length);
    } else if (arg === "--strict-prod") {
      requireProductionDomain = true;
    }
  }

  return {
    baseUrl: url.replace(/\/+$/, ""),
    requireProductionDomain,
  };
}

async function fetchWithTimeout(targetUrl) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(targetUrl, {
      signal: controller.signal,
      redirect: "manual",
    });
  } finally {
    clearTimeout(timer);
  }
}

function isPlaceholderUrl(value) {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return PLACEHOLDER_DOMAINS.includes(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

async function runAudit() {
  const { baseUrl, requireProductionDomain } = parseArgs(process.argv.slice(2));
  const configuredProdUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.vapeshoppchennai.com"
  )
    .trim()
    .replace(/\/+$/, "");

  const results = [];
  const addResult = (status, check, evidence) => {
    results.push({ status, check, evidence });
  };

  console.log(`\n=== Brandmingo Automated SEO Audit ===`);
  console.log(`Target URL: ${baseUrl}`);
  console.log(
    `Configured NEXT_PUBLIC_SITE_URL: ${configuredProdUrl || "(not set — local check mode)"}\n`
  );

  // 1. Fetch homepage
  let homeRes;
  let html = "";
  try {
    homeRes = await fetchWithTimeout(`${baseUrl}/`);
    const contentType = homeRes.headers.get("content-type") || "";
    const xRobots = homeRes.headers.get("x-robots-tag") || "";

    if (homeRes.status === 200 && contentType.includes("text/html")) {
      addResult(
        "PASS",
        "Homepage HTTP 200 & HTML Content-Type",
        `status=${homeRes.status}, content-type=${contentType}`
      );
    } else {
      addResult(
        "FAIL",
        "Homepage HTTP 200 & HTML Content-Type",
        `status=${homeRes.status}, content-type=${contentType}`
      );
    }

    if (xRobots.toLowerCase().includes("noindex")) {
      addResult("FAIL", "X-Robots-Tag header", `Unexpected noindex: ${xRobots}`);
    } else {
      addResult("PASS", "X-Robots-Tag header", xRobots || "none");
    }

    html = await homeRes.text();
  } catch (err) {
    addResult("FAIL", "Homepage fetch", String(err));
    printSummary(results);
    process.exit(1);
  }

  const $ = load(html);

  // 2. Title, description, robots meta, canonical
  const title = $("title").first().text().trim();
  if (title.length >= 20) {
    addResult("PASS", "Meta title", `"${title}" (${title.length} chars)`);
  } else {
    addResult("FAIL", "Meta title", `Missing or too short: "${title}"`);
  }

  const description = ($('meta[name="description"]').attr("content") || "").trim();
  if (description.length >= 60) {
    addResult(
      "PASS",
      "Meta description",
      `Present (${description.length} chars)`
    );
  } else {
    addResult(
      "FAIL",
      "Meta description",
      `Missing or too short (${description.length} chars)`
    );
  }

  const metaRobots = ($('meta[name="robots"]').attr("content") || "").toLowerCase();
  if (metaRobots.includes("noindex")) {
    addResult("FAIL", "Meta robots", `Unexpected noindex: "${metaRobots}"`);
  } else {
    addResult("PASS", "Meta robots", metaRobots || "default (indexable)");
  }

  const canonicals = $('link[rel="canonical"]')
    .map((_, el) => $(el).attr("href") || "")
    .get();
  if (canonicals.length > 1) {
    addResult(
      "FAIL",
      "Canonical tag uniqueness",
      `Found ${canonicals.length} canonical tags`
    );
  } else if (canonicals.length === 1) {
    const href = canonicals[0];
    if (isPlaceholderUrl(href)) {
      addResult("FAIL", "Canonical URL", `Placeholder/localhost canonical: ${href}`);
    } else if (configuredProdUrl && !href.startsWith(configuredProdUrl)) {
      addResult(
        "FAIL",
        "Canonical origin",
        `Canonical ${href} does not match ${configuredProdUrl}`
      );
    } else {
      addResult("PASS", "Canonical URL", href);
    }
  } else if (configuredProdUrl || requireProductionDomain) {
    addResult(
      "FAIL",
      "Canonical URL",
      "Missing canonical link when production URL is expected"
    );
  } else {
    addResult(
      "WARN",
      "Canonical URL",
      "Omitted because NEXT_PUBLIC_SITE_URL is not configured (production launch blocker)"
    );
  }

  // 3. Open Graph & Twitter
  const ogTitle = $('meta[property="og:title"]').attr("content") || "";
  const ogImage = $('meta[property="og:image"]').attr("content") || "";
  if (ogTitle && ogImage) {
    addResult("PASS", "Open Graph tags", `og:title present, og:image=${ogImage}`);
  } else {
    addResult(
      "FAIL",
      "Open Graph tags",
      `Missing og:title (${Boolean(ogTitle)}) or og:image (${Boolean(ogImage)})`
    );
  }

  // 4. H1, headings, visible content, duplicate IDs, images
  const h1Elements = $("h1");
  if (h1Elements.length === 1) {
    addResult(
      "PASS",
      "Primary H1",
      `"${h1Elements.first().text().replace(/\s+/g, " ").trim()}"`
    );
  } else {
    addResult(
      "FAIL",
      "Primary H1",
      `Expected 1 H1, found ${h1Elements.length}`
    );
  }

  const emptyHeadings = $("h1, h2, h3, h4")
    .filter((_, el) => $(el).text().trim().length === 0)
    .length;
  if (emptyHeadings > 0) {
    addResult("WARN", "Heading diagnostics", `Found ${emptyHeadings} empty headings`);
  } else {
    addResult("PASS", "Heading diagnostics", "All headings have visible text");
  }

  // Visible text excluding scripts/styles/noscript
  const $clone = load(html);
  $clone("script, style, noscript, template").remove();
  const visibleText = $clone("body").text().replace(/\s+/g, " ").trim();
  const wordCount = visibleText ? visibleText.split(" ").length : 0;
  const hasEssentialContent =
    visibleText.includes("Vape Shop Chennai") &&
    visibleText.includes("Frequently Asked Questions") &&
    visibleText.includes("T. Nagar");

  if (wordCount >= 250 && hasEssentialContent) {
    addResult(
      "PASS",
      "Initial HTML content",
      `${wordCount} visible words; brand, catalog, Chennai areas, and FAQs present`
    );
  } else {
    addResult(
      "FAIL",
      "Initial HTML content",
      `Insufficient SSR content (${wordCount} words)`
    );
  }

  // Duplicate IDs
  const idCounts = new Map();
  $("[id]").each((_, el) => {
    const id = $(el).attr("id");
    if (id) idCounts.set(id, (idCounts.get(id) || 0) + 1);
  });
  const dupIds = [...idCounts.entries()].filter(([, count]) => count > 1);
  if (dupIds.length === 0) {
    addResult("PASS", "Duplicate IDs", "None found");
  } else {
    addResult(
      "FAIL",
      "Duplicate IDs",
      dupIds.map(([id, c]) => `${id} (${c}x)`).join(", ")
    );
  }

  // Image alt checks
  const images = $("img");
  const missingAlt = images.filter((_, el) => $(el).attr("alt") === undefined).length;
  if (missingAlt === 0) {
    addResult("PASS", "Image alt attributes", `${images.length} images checked`);
  } else {
    addResult("FAIL", "Image alt attributes", `${missingAlt} images missing alt`);
  }

  // 5. JSON-LD parsing
  const ldScripts = $('script[type="application/ld+json"]');
  if (ldScripts.length === 0) {
    addResult("FAIL", "JSON-LD presence", "No application/ld+json script found");
  } else {
    let validCount = 0;
    let invalidReason = "";
    ldScripts.each((_, el) => {
      try {
        const parsed = JSON.parse($(el).html() || "");
        if (!parsed["@context"]) {
          invalidReason = "Missing @context in JSON-LD";
        } else {
          validCount += 1;
        }
      } catch (e) {
        invalidReason = `Malformed JSON-LD: ${String(e)}`;
      }
    });
    if (invalidReason) {
      addResult("FAIL", "JSON-LD syntax", invalidReason);
    } else {
      addResult(
        "PASS",
        "JSON-LD syntax (parse check only; not full Schema.org validation)",
        `${validCount} valid JSON-LD block(s) parsed`
      );
    }
  }

  // 6. robots.txt and sitemap.xml
  try {
    const robotsRes = await fetchWithTimeout(`${baseUrl}/robots.txt`);
    const robotsBody = await robotsRes.text();
    if (robotsRes.status === 200 && robotsBody.includes("User-Agent")) {
      addResult("PASS", "robots.txt", `HTTP 200 (${robotsBody.length} bytes)`);
    } else {
      addResult("FAIL", "robots.txt", `HTTP ${robotsRes.status}`);
    }
  } catch (err) {
    addResult("FAIL", "robots.txt", String(err));
  }

  try {
    const sitemapRes = await fetchWithTimeout(`${baseUrl}/sitemap.xml`);
    const sitemapBody = await sitemapRes.text();
    if (sitemapRes.status === 200 && sitemapBody.includes("<urlset")) {
      const locs = [...sitemapBody.matchAll(/<loc>(.*?)<\/loc>/g)].map(
        (m) => m[1]
      );
      const urlCount = [...sitemapBody.matchAll(/<url>/g)].length;
      if (locs.some((loc) => isPlaceholderUrl(loc))) {
        addResult("FAIL", "sitemap.xml", "Contains placeholder/localhost URL");
      } else if (urlCount === 0 || locs.length === 0) {
        addResult("FAIL", "sitemap.xml", "HTTP 200 but <urlset> is empty");
      } else if (
        configuredProdUrl &&
        !locs.every((loc) => loc.startsWith(configuredProdUrl))
      ) {
        addResult(
          "FAIL",
          "sitemap.xml origin",
          `Some sitemap URLs do not match ${configuredProdUrl}`
        );
      } else {
        addResult(
          "PASS",
          "sitemap.xml",
          `HTTP 200 (${urlCount} URLs, ${sitemapBody.length} bytes)`
        );
      }
    } else {
      addResult("FAIL", "sitemap.xml", `HTTP ${sitemapRes.status}`);
    }
  } catch (err) {
    addResult("FAIL", "sitemap.xml", String(err));
  }

  // 6b. Key indexable routes spot-check
  const keyRoutes = [
    "/products",
    "/locations",
    "/collections/disposable-vapes",
    "/locations/t-nagar",
    "/products/elfbar-bc5000-disposable-vape-grape-energy",
    "/contact",
  ];
  for (const route of keyRoutes) {
    try {
      const res = await fetchWithTimeout(`${baseUrl}${route}`);
      if (res.status !== 200) {
        addResult("FAIL", `Route ${route}`, `Expected 200, got ${res.status}`);
        continue;
      }
      const routeHtml = await res.text();
      const $r = load(routeHtml);
      const canon = $r('link[rel="canonical"]').attr("href") || "";
      const h1Count = $r("h1").length;
      if (!canon.startsWith(configuredProdUrl) || h1Count !== 1) {
        addResult(
          "FAIL",
          `Route ${route}`,
          `canonical=${canon || "missing"}, h1Count=${h1Count}`
        );
      } else {
        addResult("PASS", `Route ${route}`, `HTTP 200, canonical=${canon}`);
      }
    } catch (err) {
      addResult("FAIL", `Route ${route}`, String(err));
    }
  }

  // 7. Bounded internal asset/link checks
  const assetPaths = new Set();
  $("link[rel='icon'], link[rel='apple-touch-icon'], meta[property='og:image']").each(
    (_, el) => {
      const val = $(el).attr("href") || $(el).attr("content") || "";
      if (val.startsWith("/")) {
        assetPaths.add(val);
      } else if (val.startsWith(baseUrl)) {
        assetPaths.add(val.slice(baseUrl.length));
      }
    }
  );
  $("a[href]").each((_, el) => {
    const href = $(el).attr("href") || "";
    if (href.startsWith("/") && !href.startsWith("/#") && !href.startsWith("//")) {
      assetPaths.add(href.split("#")[0] || "/");
    }
  });

  const pathsToCheck = [...assetPaths].slice(0, MAX_ASSET_CHECKS);
  let brokenCount = 0;
  for (const p of pathsToCheck) {
    try {
      const res = await fetchWithTimeout(`${baseUrl}${p}`);
      if (res.status >= 400) {
        brokenCount += 1;
        addResult("FAIL", `Asset/route ${p}`, `HTTP ${res.status}`);
      }
    } catch (err) {
      brokenCount += 1;
      addResult("FAIL", `Asset/route ${p}`, String(err));
    }
  }
  if (brokenCount === 0) {
    addResult(
      "PASS",
      "Internal routes & referenced assets",
      `Checked ${pathsToCheck.length} path(s), all < 400`
    );
  }

  // 8. Nonexistent route should return 404
  try {
    const notFoundRes = await fetchWithTimeout(
      `${baseUrl}/__nonexistent-seo-check-404`
    );
    if (notFoundRes.status === 404) {
      addResult("PASS", "404 handling", "Nonexistent route returns HTTP 404");
    } else {
      addResult(
        "FAIL",
        "404 handling",
        `Expected 404, got HTTP ${notFoundRes.status}`
      );
    }
  } catch (err) {
    addResult("FAIL", "404 handling", String(err));
  }

  printSummary(results);
  const hasFailures = results.some((r) => r.status === "FAIL");
  process.exit(hasFailures ? 1 : 0);
}

function printSummary(results) {
  for (const item of results) {
    const icon =
      item.status === "PASS" ? "[PASS]" : item.status === "WARN" ? "[WARN]" : "[FAIL]";
    console.log(`${icon} ${item.check}: ${item.evidence}`);
  }
  const counts = results.reduce(
    (acc, r) => {
      acc[r.status] += 1;
      return acc;
    },
    { PASS: 0, WARN: 0, FAIL: 0 }
  );
  console.log(
    `\nSummary: ${counts.PASS} passed, ${counts.WARN} warnings, ${counts.FAIL} failed.\n`
  );
}

runAudit();
