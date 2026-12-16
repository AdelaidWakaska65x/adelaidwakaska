import "./globals.css";
import Script from "next/script";
export const metadata = { metadataBase: new URL("https://adelaidwakaska.com"), icons: { icon: "/image/applogo/favicon.ico" } };
export const viewport = { themeColor: "#4b5320" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>
    {children}
    <Script src="https://www.googletagmanager.com/gtag/js?id=G-N8110V2HSF" strategy="afterInteractive" />
    <Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-N8110V2HSF');gtag('config','AW-17633841513')`}</Script>
  </body></html>);
}
