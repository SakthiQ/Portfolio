import { ogImage, ogSize } from "@/lib/ogImage";
import { site } from "@/lib/site";

export const alt = `${site.fullName}, ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OgImage() {
  return ogImage("AI that shows its sources. Backends that don’t double-book.", `${site.fullName}, ${site.role}`);
}
