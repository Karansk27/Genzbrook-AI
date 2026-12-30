import type { SiteSettings } from "@/types/content";

export const settingFields: { name: keyof SiteSettings; label: string; long?: boolean; help?: string }[] = [
  { name: "heroHeadline", label: "Homepage headline" },
  { name: "heroText", label: "Homepage supporting text", long: true },
  { name: "whoWeAre", label: "Who we are", long: true },
  { name: "whatWeBuild", label: "What we build", long: true },
  { name: "vision", label: "Our vision", long: true },
  { name: "mission", label: "Our mission", long: true },
  { name: "approach", label: "Our approach", long: true },
  { name: "email", label: "Contact email", help: "Shown in the footer and contact page." },
  { name: "phone", label: "Phone number" },
  { name: "whatsapp", label: "WhatsApp number", help: "With country code, digits only." },
  { name: "linkedin", label: "LinkedIn page", help: "Full https:// address." },
];

export function parseSettings(values: Record<string, string>) {
  const errors: Record<string, string> = {};
  const value: Record<string, string> = {};
  for (const { name } of settingFields) {
    value[name] = (values[name] ?? "").trim();
    if (value[name].length > 2000) errors[name] = "Up to 2000 characters.";
  }
  if (value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)) errors.email = "Enter a valid email address.";
  if (value.phone && !/^\+?[\d\s()-]{6,20}$/.test(value.phone)) errors.phone = "Enter a valid phone number.";
  if (value.whatsapp && !/^\+?\d{8,15}$/.test(value.whatsapp.replace(/\s/g, ""))) errors.whatsapp = "Digits only, with country code.";
  if (value.linkedin && !/^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(value.linkedin)) errors.linkedin = "Use a https://linkedin.com/ address.";
  if (Object.keys(errors).length) return { ok: false as const, errors };
  return { ok: true as const, value };
}
