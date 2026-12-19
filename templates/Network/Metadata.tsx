import Head from "next/head";
import {Id, ids, projects} from "./projects";
import {faq} from "./faq";

export const site = "https://xync.net";
export const paySite = "https://pay.xync.net";

export function path(ru: boolean, id?: Id) {
  return (ru ? "/" : "/en/") + (id && id !== "pay" ? id + "/" : "");
}

function address(ru: boolean, id?: Id) {
  return (id === "pay" ? paySite : site) + path(ru, id);
}

export default function Metadata({id, ru}: {id?: Id; ru: boolean}) {
  const i = ru ? 0 : 1;
  const project = id && projects[id];
  const canonical = address(ru, id);
  const name = project?.name || "Xync Network";
  const title = name + " — " + (project?.summary[i] || (ru
    ? "Платежи, блокчейн, VPN и сервисы в Telegram"
    : "Payments, blockchain, VPN and Telegram services"));
  const description = project?.intro[i] || (ru
    ? "Все решения Xync Network. Откройте XyncPay, найдите банкомат в Таиланде, создайте почту @xync.net или настройте VPN через Россию и Финляндию."
    : "Explore Xync Network solutions. Launch XyncPay, find an ATM in Thailand, create an @xync.net mailbox or set up a VPN with Russian and Finnish servers.");
  const organization = {
    "@type": "Organization", "@id": site + "/#organization", name: "Xync Network", url: site + "/",
    logo: site + "/images/xync-net-white.svg", email: "support@xync.net",
  };
  const subject = id ? {
    "@type": id === "ai" ? "Project" : "Service", name, description, url: canonical,
    ...(id !== "ai" && {provider: {"@id": organization["@id"]}}),
  } : {
    "@type": "ItemList", name,
    itemListElement: ids.map((key, j) => ({
      "@type": "ListItem", position: j + 1, name: projects[key].name, url: address(ru, key),
    })),
  };
  const page = {
    "@type": id ? "WebPage" : "CollectionPage", url: canonical, name: title, description,
    inLanguage: ru ? "ru" : "en", publisher: {"@id": organization["@id"]}, mainEntity: subject,
    ...(id && {hasPart: {
      "@type": "FAQPage", "@id": canonical + "#faq",
      mainEntity: faq[id].map(([question, answer]) => ({
        "@type": "Question", name: question[i], acceptedAnswer: {"@type": "Answer", text: answer[i]},
      })),
    }}),
  };
  const data = {"@context": "https://schema.org", "@graph": [organization, page]};

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description}/>
      <link rel="canonical" href={canonical}/>
      <link rel="alternate" hrefLang="ru" href={address(true, id)}/>
      <link rel="alternate" hrefLang="en" href={address(false, id)}/>
      <link rel="alternate" hrefLang="x-default" href={address(true, id)}/>
      <meta property="og:type" content="website"/>
      <meta property="og:site_name" content="Xync Network"/>
      <meta property="og:title" content={title}/>
      <meta property="og:description" content={description}/>
      <meta property="og:url" content={canonical}/>
      <meta property="og:image" content={site + "/android-chrome-512x512.png"}/>
      <meta name="twitter:card" content="summary"/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, "\\u003c")}}/>
    </Head>
  );
}
