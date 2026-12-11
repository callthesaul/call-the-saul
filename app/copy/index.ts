import type { Locale } from "../../lib/i18n";
import { en } from "./en";
import { fr } from "./fr";
import { nl } from "./nl";

export type { Copy } from "./types";

const copies = { en, nl, fr } as const;

/** Every visible string of the site in one language. */
export const copyFor = (locale: Locale) => copies[locale];
