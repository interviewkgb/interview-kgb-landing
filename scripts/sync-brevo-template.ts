/**
 * CLI script to synchronize `emails/early-access-confirmation.html` to Brevo
 * as the Double Opt-In (DOI) transactional email template.
 *
 * Usage:
 *   npm run brevo:sync-template
 *
 * Reads configuration from environment variables (automatically loading `.env`
 * and `.env.local` via Node's `--env-file-if-exists` flags in package.json).
 * Never prints or writes secrets, and never modifies `.env.local`.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  DEFAULT_TEMPLATE_FILE,
  syncBrevoDoiTemplate,
} from "../lib/brevo-template-sync.ts";

async function main(): Promise<void> {
  const templatePath = resolve(process.cwd(), DEFAULT_TEMPLATE_FILE);

  let htmlContent: string;
  try {
    htmlContent = readFileSync(templatePath, "utf8");
  } catch {
    console.error(
      `[brevo:sync-template] Could not read local email template at ${DEFAULT_TEMPLATE_FILE}.`
    );
    process.exitCode = 1;
    return;
  }

  const result = await syncBrevoDoiTemplate({
    env: process.env,
    htmlContent,
  });

  if (!result.ok) {
    console.error(`[brevo:sync-template] Synchronization failed: ${result.error}`);
    process.exitCode = 1;
    return;
  }

  const verb = result.action === "created" ? "Created" : "Updated";
  console.log(
    `[brevo:sync-template] ${verb} Brevo DOI template successfully.`
  );
  console.log(`  Template ID : ${result.templateId}`);
  console.log(`  isActive    : ${result.isActive}`);
  console.log(`  doiTemplate : ${result.doiTemplate}`);

  if (result.action === "created") {
    console.log("");
    console.log("Next steps (manual configuration — .env.local was not modified):");
    console.log(
      `  1. Add this line to .env.local:\n     BREVO_DOI_TEMPLATE_ID=${result.templateId}`
    );
    console.log(
      `  2. Set BREVO_DOI_TEMPLATE_ID=${result.templateId} in Vercel Project Settings -> Environment Variables.`
    );
    console.log(
      "  3. Re-run `npm run brevo:sync-template` after future edits to emails/early-access-confirmation.html to update this template in place."
    );
  }
}

void main();
