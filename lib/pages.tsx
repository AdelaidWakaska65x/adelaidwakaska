import pages from "@/content/pages.json";
import Page from "@/components/Page";
export const all = pages;
export const find = (slug: string) => pages.find(p => p.slug === slug)!;
export function meta(slug: string) {
  const p = find(slug), url = "/" + slug;
  return { title: p.title, description: p.desc, alternates: { canonical: url }, openGraph: { title: p.title, description: p.desc, url, siteName: "Adelaid Wakaska" } };
}
export function render(slug: string) {
  const p: any = find(slug);
  return <>
    {(p.css || []).map((h: string) => <link key={h} rel="stylesheet" href={h} />)}
    {p.style && <style dangerouslySetInnerHTML={{ __html: p.style }} />}
    {p.ld.map((j: string, i: number) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j }} />)}
    <Page html={p.html} lang={p.lang} cls={p.cls || ""} js={p.js || []} />
  </>;
}
