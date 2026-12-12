import { readFile } from "node:fs/promises";

const file = new URL("../docs/tools.json", import.meta.url);
const tools = JSON.parse(await readFile(file, "utf8"));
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

if (errors.length) {
  console.error("Directory data validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Directory data validation passed: ${tools.length} tools, ${new Set(tools.map((tool) => tool.category)).size} categories.`);
}
