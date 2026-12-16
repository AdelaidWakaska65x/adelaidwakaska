import { all } from "@/lib/pages";
export default function sitemap() { return all.map(p => ({ url: "https://adelaidwakaska.com/" + p.slug })); }
export const dynamic = "force-static";
