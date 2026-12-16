import { all, meta, render } from "@/lib/pages";
type P = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => all.filter(p => p.slug).map(p => ({ slug: p.slug.split("/") }));
export async function generateMetadata({ params }: P) { return meta((await params).slug.join("/")); }
export default async function Route({ params }: P) { return render((await params).slug.join("/")); }
