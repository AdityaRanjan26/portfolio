import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/content/site";

/** Checked at build time. Drop the PDF into /public and redeploy. */
export const hasResume = () => existsSync(join(process.cwd(), "public", site.resumePath));
