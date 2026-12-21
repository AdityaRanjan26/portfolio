import { site } from "@/content/site";

/** Assembled at runtime so the address never appears as one string in the HTML. */
export const getEmail = () => site.emailParts.join(String.fromCharCode(64));
export const getPhone = () => site.phoneParts.join(" ");
export const hasPhone = () => site.phoneParts.length > 0;
