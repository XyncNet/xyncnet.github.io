import Head from "next/head";
import {CSSProperties, useEffect, useState} from "react";
import {app, categories, Id, ids, projects, support} from "./projects";

const site = "https://xync.net";
const paySite = "https://pay.xync.net";
const payHost = process.env.NEXT_PUBLIC_PAY_SITE === "1";
const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  external: "M5 19 19 5M6 5h13v13",
  down: "M12 4v16m-7-7 7 7 7-7",
  chevron: "m6 9 6 6 6-6",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z",
  menu: "M3 7h18M3 17h18",
  close: "m5 5 14 14M5 19 19 5",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
};
function Icon({name}: {name: keyof typeof paths}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}

function artwork(id: Id): CSSProperties {
  const {icon, color} = projects[id];
  return {"--accent": color, "--position": `${icon % 3 * 50}% ${Math.floor(icon / 3) * 50}%`} as CSSProperties;
}

type Lang = "ru" | "en";
type Filter = keyof typeof categories | "all";

export default function Network({id, language}: {id?: Id; language?: Lang}) {
  const [lang, setLang] = useState<Lang>(language || "ru");
  const [filter, setFilter] = useState<Filter>("all");
  const [legacyWallet, setLegacyWallet] = useState(false);
  const [menu, setMenu] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const ru = lang === "ru";
  const i = ru ? 0 : 1;
  const project = id && projects[id];
  const t = (r: string, e: string) => ru ? r : e;

  function selectLanguage(value: Lang) {
    setLang(value);
    document.documentElement.lang = value;
    try {localStorage.setItem("locale", value);} catch {}
  }

  useEffect(() => {
    let saved = null;
    try {saved = localStorage.getItem("locale");} catch {}
    if (payHost) {
      try {setLegacyWallet(Boolean(localStorage.getItem("w3")));} catch {}
    }
    const pref = language || new URLSearchParams(location.search).get("lang") || saved;
    selectLanguage(pref === "en" ? "en" : "ru");
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {setDropdown(false); setMenu(false);}
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [language]);

  const network = (path: string) => payHost ? `${site}${path}?lang=${lang}` : path;
  const home = !id && !language ? "" : network("/");
  const url = (key: Id) => key === "pay" && process.env.NODE_ENV === "production"
    ? paySite + "/?lang=" + lang : network("/" + key + "/");
  const canonical = id === "pay" ? paySite + "/" : site + (id ? "/" + id + "/" : "/");
  const tagline = t("Платежи, блокчейн, VPN, почта и другие сервисы для жизни и бизнеса.",
    "Payments, blockchain, VPN, email and more for everyday life and business.");
  const title = project ? project.name + " — " + project.summary[i] : "Xync Network — " + t("Все проекты", "All projects");
  const description = project?.intro[i] || tagline;
  const logo = <a className="brand" href={home || "/"}><span/>Xync Network</a>;
  const all = t("Все проекты", "All projects");
  const visible = ids.filter(key => filter === "all" || projects[key].category === filter);

  function cards(items: Id[]) {
    return <div className="cards">{items.map(key => {
      const p = projects[key];
      return <a className="card" key={key} href={url(key)} style={artwork(key)}>
        <div className="art" aria-hidden="true"/>
        <h3>{p.name}</h3>
        <p>{p.summary[i]}</p>
        <span className="cardLink">{t("Подробнее", "Learn more")} <Icon name="arrow"/></span>
        {key === "ai" && <small>{t("В планах", "Planned")}</small>}
      </a>;
    })}</div>;
  }

  return <>
    <Head>
      <title>{title}</title>
      <meta name="description" content={description}/>
      <link rel="canonical" href={canonical}/>
      <meta property="og:type" content="website"/>
      <meta property="og:site_name" content="Xync Network"/>
      <meta property="og:title" content={title}/>
      <meta property="og:description" content={description}/>
      <meta property="og:url" content={canonical}/>
      <meta property="og:image" content={site + "/network/orbit.webp"}/>
      <meta name="twitter:card" content="summary_large_image"/>
    </Head>
    <header>
      <div className="wrap bar">
        {logo}
        <nav className={menu ? "open" : ""} onClick={() => setMenu(false)}>
          <div className="chooser" onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(false);
          }}>
            <button className="desktop" aria-expanded={dropdown} onClick={() => setDropdown(!dropdown)}>
              {t("Проекты", "Projects")} <Icon name="chevron"/>
            </button>
            <a className="mobile" href={home + "#projects"} onClick={() => setFilter("all")}>{all}</a>
            {dropdown && <div className="dropdown">
              <a href={home + "#projects"} onClick={() => {setFilter("all"); setDropdown(false);}}><Icon name="grid"/>{all}</a>
              {ids.map(key => <a key={key} style={artwork(key)} href={url(key)}>
                <span className="art"/>{projects[key].name}
              </a>)}
            </div>}
          </div>
          <a href={home + "#about"}>{t("О компании", "About")}</a>
          <a href="#contacts">{t("Контакты", "Contact")}</a>
        </nav>
        <div className="controls">
          <button className="language" onClick={() => selectLanguage(ru ? "en" : "ru")}
            aria-label={t("Switch to English", "Переключить на русский")}><Icon name="globe"/>{lang.toUpperCase()}</button>
          <a className="launch" href={app}><span>{t("Открыть", "Open")} </span>XyncPay <Icon name="external"/></a>
          <button className="mobile toggle" aria-expanded={menu} aria-label={t("Меню", "Menu")} onClick={() => setMenu(!menu)}>
            <Icon name={menu ? "close" : "menu"}/>
          </button>
        </div>
      </div>
    </header>
    <main>
      {project && id ? <>
        <section className="wrap product" style={artwork(id)}>
          <div>
            <a className="back" href={home + "#projects"}><Icon name="arrow"/>{all}</a>
            <h1>{project.name}</h1>
            {id === "ai" && <small>{t("В планах", "Planned")}</small>}
            <p>{description}</p>
            <div className="actions">
              {project.actions.map(([href, r, e], j) => <a key={href} className={j ? "secondary" : "primary"}
                href={href.startsWith("/papers") ? href + "." + lang + ".pdf" : href}>
                {t(r, e)}<Icon name={href.startsWith("#") ? "down" : "external"}/>
              </a>)}
            </div>
            {legacyWallet && <a className="wallet" href="/web3">
              {t("Открыть Web3-кошелёк на этом устройстве", "Open the Web3 wallet on this device")} →
            </a>}
          </div>
          <div className="art" aria-hidden="true"/>
        </section>
        <div className="wrap">
          <div className="features">{project.features.map(([heading, body]) =>
            <section key={heading[0]}><h2>{heading[i]}</h2><p>{body[i]}</p></section>)}</div>
          <section id="guide" className="split">
            <h2>{project.guide[i]}</h2>
            <ol>{project.steps.map(step => <li key={step[0]}>{step[i]}</li>)}</ol>
          </section>
          <section className="related">
            <h2>{t("Другие проекты", "Related projects")}</h2>
            {cards(project.related)}
          </section>
        </div>
      </> : <>
        <section className="wrap hero">
          <div className="orbit" aria-hidden="true"/>
          <div className="intro">
            <h1>Xync <span>Network</span></h1>
            <p>{tagline}</p>
            <a className="primary" href="#projects" onClick={() => setFilter("all")}>
              {t("Смотреть проекты", "Explore projects")} <Icon name="down"/>
            </a>
          </div>
        </section>
        <div className="wrap">
          <section id="projects">
            <div className="toolbar">
              <h2>{t("Проекты", "Projects")} <sup aria-live="polite">{visible.length}</sup></h2>
              <div className="filters" role="group" aria-label={t("Категория", "Category")}>
                {(["all", ...Object.keys(categories)] as Filter[]).map(key =>
                  <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
                    {key === "all" ? t("Все", "All") : categories[key][i]}
                  </button>)}
              </div>
            </div>
            {cards(visible)}
          </section>
          <section id="about" className="split">
            <h2>{t("О компании", "About us")}</h2>
            <div>
              <p>{t("Xync Network объединяет сервисы для платежей, связи и работы в Telegram. В основе платёжного направления — XyncPay и блокчейн XyncNet. Клиентам XyncPay также доступны снятие наличных через XyncATM и почта XyncMail.",
              "Xync Network builds payment, connectivity and productivity services for Telegram. XyncPay and the XyncNet blockchain power our payment services. XyncPay customers can also use XyncATM for cash withdrawals and XyncMail for email.")}</p>
              <p>{t("У каждого проекта свой способ входа. XyncVPN и FireWall запускаются через ботов, XyncP2P работает в Chrome, а Lead Sniper помогает командам следить за заявками в чатах.",
              "Each project has its own entry point. XyncVPN and FireWall start in Telegram bots, XyncP2P runs in Chrome, and Lead Sniper helps teams monitor customer requests in chats.")}</p>
            </div>
          </section>
        </div>
      </>}
    </main>
    <footer id="contacts">
      <div className="wrap">
        <div className="foot">
          {logo}
          <a href={home + "#projects"} onClick={() => setFilter("all")}>{all}</a>
          <a href="mailto:support@xync.net">support@xync.net</a>
          <a href={support}>Telegram <Icon name="external"/></a>
        </div>
        <div className="legal">
          <span>© Xync Network</span>
          <a href={site + "/privacy-policy.html"}>{t("Конфиденциальность", "Privacy policy")}</a>
          <a href={site + "/terms-of-service.html"}>{t("Условия использования", "Terms of service")}</a>
        </div>
      </div>
    </footer>
  </>;
}
