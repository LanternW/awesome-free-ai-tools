import { readFile } from "node:fs/promises";

const file = new URL("../docs/tools.json", import.meta.url);
const tools = JSON.parse(await readFile(file, "utf8"));
const offersFile = new URL("../docs/offers.json", import.meta.url);
const offers = JSON.parse(await readFile(offersFile, "utf8"));
const allowedTypes = new Set(["Hosted", "Open source", "Local"]);
const requiredFields = ["name", "category", "description", "access", "url", "type"];
const errors = [];
const names = new Set();

if (!Array.isArray(tools) || tools.length === 0) {
  throw new Error("docs/tools.json must contain a non-empty array.");
}

for (const [index, tool] of tools.entries()) {
  const label = `tools[${index}]`;
  if (!tool || typeof tool !== "object" || Array.isArray(tool)) {
    errors.push(`${label} must be an object.`);
    continue;
  }

  for (const field of requiredFields) {
    if (typeof tool[field] !== "string" || tool[field].trim() === "") {
      errors.push(`${label} is missing a non-empty string: ${field}.`);
    }
  }

  if (typeof tool.name === "string") {
    const normalized = tool.name.trim().toLocaleLowerCase("en");
    if (names.has(normalized)) errors.push(`Duplicate tool name: ${tool.name}.`);
    names.add(normalized);
  }

  if (typeof tool.type === "string" && !allowedTypes.has(tool.type)) {
    errors.push(`${label} has unsupported type "${tool.type}".`);
  }

  if (typeof tool.url === "string") {
    try {
      const url = new URL(tool.url);
      if (url.protocol !== "https:") errors.push(`${label} URL must use HTTPS: ${tool.url}`);
      if (url.username || url.password) errors.push(`${label} URL must not contain credentials.`);
    } catch {
      errors.push(`${label} has an invalid URL: ${tool.url}`);
    }
  }
}

if (!offers || typeof offers !== "object" || !Array.isArray(offers.studentOffers) || !Array.isArray(offers.limitedTimeDeals)) {
  errors.push("docs/offers.json must contain studentOffers and limitedTimeDeals arrays.");
} else {
  const offerFields = ["name", "description", "benefit", "eligibility", "country", "status", "verification", "source"];
  for (const key of ["studentOffers", "limitedTimeDeals"]) {
    const offerNames = new Set();
    for (const [index, offer] of offers[key].entries()) {
      const label = `${key}[${index}]`;
      if (!offer || typeof offer !== "object" || Array.isArray(offer)) {
        errors.push(`${label} must be an object.`);
        continue;
      }
      for (const field of offerFields) {
        if (typeof offer[field] !== "string" || offer[field].trim() === "") {
          errors.push(`${label} is missing a non-empty string: ${field}.`);
        }
      }
      const normalized = typeof offer.name === "string" ? offer.name.trim().toLocaleLowerCase("en") : "";
      if (normalized && offerNames.has(normalized)) errors.push(`Duplicate offer name in ${key}: ${offer.name}.`);
      if (normalized) offerNames.add(normalized);
      if (typeof offer.verification === "string" && !/^\\d{4}-\\d{2}-\\d{2}$/.test(offer.verification)) {
        errors.push(`${label} verification must use YYYY-MM-DD.`);
      }
      if (typeof offer.source === "string") {
        try {
          const url = new URL(offer.source);
          if (url.protocol !== "https:") errors.push(`${label} source URL must use HTTPS.`);
        } catch {
          errors.push(`${label} has an invalid source URL.`);
        }
      }
      if (offer.expiry !== undefined && (typeof offer.expiry !== "string" || !/^\\d{4}-\\d{2}-\\d{2}$/.test(offer.expiry))) {
        errors.push(`${label} expiry must use YYYY-MM-DD when provided.`);
      }
    }
  }
}

if (errors.length) {
  console.error("Directory data validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Directory data validation passed: ${tools.length} tools, ${new Set(tools.map((tool) => tool.category)).size} categories, ${offers.studentOffers.length} student offers, and ${offers.limitedTimeDeals.length} limited-time deals.`);
}
