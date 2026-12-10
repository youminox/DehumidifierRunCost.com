#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const EXPECTED_TX = 1500;
const EXPECTED_INFO = 100;

const tx = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");

const errors = [];

if (tx.length !== EXPECTED_TX) {
  errors.push(`Expected ${EXPECTED_TX} transactional entries, got ${tx.length}`);
}
if (info.length !== EXPECTED_INFO) {
  errors.push(`Expected ${EXPECTED_INFO} informational entries, got ${info.length}`);
}

const slugs = new Set();
const keywords = new Set();

for (const item of plan) {
  if (!item.slug || slugs.has(item.slug)) {
    errors.push(`Duplicate or empty slug: ${item.slug}`);
  }
  slugs.add(item.slug);

  const kw = (item.primaryKeyword || "").toLowerCase().trim();
  if (!kw || keywords.has(kw)) {
    errors.push(`Duplicate or empty primaryKeyword: ${kw}`);
  }
  keywords.add(kw);

  if (item.type === "transactional") {
    if (item.requiresImage !== true) errors.push(`Transactional must have requiresImage=true: ${item.slug}`);
    if (!item.uniqueVisualBrief) errors.push(`Transactional missing uniqueVisualBrief: ${item.slug}`);
    if (item.minWords < 1100) errors.push(`Transactional minWords < 1100: ${item.slug}`);
  } else if (item.type === "informational") {
    if (item.requiresImage !== false) errors.push(`Informational must have requiresImage=false: ${item.slug}`);
    if (item.uniqueVisualBrief !== null) errors.push(`Informational uniqueVisualBrief must be null: ${item.slug}`);
    if (item.minWords < 850) errors.push(`Informational minWords < 850: ${item.slug}`);
  } else {
    errors.push(`Unknown type on ${item.slug}: ${item.type}`);
  }
}

for (const item of info) {
  if (!slugs.has(item.targetTransactionalSlug)) {
    errors.push(`Informational ${item.slug} references missing targetTransactionalSlug: ${item.targetTransactionalSlug}`);
  }
}

if (errors.length > 0) {
  console.error("SEO PLAN VALIDATION FAILED:");
  for (const e of errors.slice(0, 30)) console.error(" - " + e);
  process.exit(1);
}

console.log("SEO PLAN VALIDATION PASSED!");
console.log(`Total entries: ${plan.length} (${tx.length} transactional, ${info.length} informational)`);
console.log(`Unique slugs: ${slugs.size}, Unique primaryKeywords: ${keywords.size}, 0 cannibalization.`);
