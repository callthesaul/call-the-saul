import type { Locale } from "../../lib/i18n";
import { en } from "./en";
import { fa } from "./fa";

export type { Copy } from "./types";

/** Every visible string of the site in one language. */
export const copyFor = (locale: Locale) => (locale === "fa" ? fa : en);
