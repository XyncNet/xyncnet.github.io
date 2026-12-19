import {Html, Head, Main, NextScript} from "next/document";

export default function Document() {
  return (
    <Html lang="ru">
      <Head>
        {process.env.NEXT_PUBLIC_PAY_SITE === "1" && (
          <script dangerouslySetInnerHTML={{__html: `
            // Telegram still opens older menu buttons at the former Mini App URL.
            if (/(?:^|[?#&])tgWebApp/.test(location.search + location.hash)) {
              var wallet = false;
              try { wallet = Boolean(localStorage.getItem("w3")); } catch {}
              location.replace((wallet ? "/legacy.html" : "https://app.xync.net/") + location.search + location.hash);
            }
          `}}/>
        )}
        <meta name="theme-color" content="#06070b"/>
        <link rel="icon" type="image/svg+xml" href="/network/x.svg"/>
        <link rel="preload" href="/network/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
      </Head>
      <body><Main/><NextScript/></body>
    </Html>
  );
}
