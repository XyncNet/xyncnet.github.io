import Document, {Html, Head, Main, NextScript} from "next/document";

export default class SiteDocument extends Document {
  render() {
    return (
      <Html lang={/^\/en(\/|$)/.test(this.props.__NEXT_DATA__.page) ? "en" : "ru"}>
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
          <meta name="theme-color" content="#151515"/>
          <link rel="icon" href="/favicon.ico"/>
          <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
        </Head>
        <body><Main/><NextScript/></body>
      </Html>
    );
  }
}
