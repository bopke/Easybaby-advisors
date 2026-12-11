#!/usr/bin/env node
// Staging only: adds X-Robots-Tag to every static file served by Workers Assets
// (images, fonts, /_next/static). Those requests never reach the Worker, so the
// headers() rule in next.config.ts doesn't cover them. Runs after the OpenNext
// build, on the copy of public/_headers in .open-next/assets — production's
// _headers is untouched.
import { appendFileSync, existsSync } from "node:fs";

const file = new URL("../.open-next/assets/_headers", import.meta.url);
if (!existsSync(file)) throw new Error("Run after `opennextjs-cloudflare build`: " + file.pathname);
appendFileSync(file, "\n/*\n  X-Robots-Tag: noindex, nofollow\n");
console.log("staging-headers: added X-Robots-Tag to", file.pathname);
