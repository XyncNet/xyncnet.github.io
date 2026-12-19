import {useEffect, useState} from "react";
import Image from "next/image";
import cn from "classnames";
import {useScrollPosition} from "@n8tb1t/use-scroll-position";
import {Parallax} from "react-scroll-parallax";
import Card from "@/components/Card";
import Logo, {Wordmark} from "@/components/Logo";
import Scroll from "@/components/Scroll";
import header from "@/components/Header/Header.module.sass";
import menu from "@/components/Header/Menu/Menu.module.sass";
import footer from "@/components/Footer/Footer.module.sass";
import {Figures} from "@/templates/HomePage/Main";
import main from "@/templates/HomePage/Main/Main.module.sass";
import Inbox from "@/templates/MailPage/Inbox";
import mail from "@/templates/MailPage/MailPage.module.sass";
import {categories, Id, ids, projects, support, telegram} from "./projects";
import {faq} from "./faq";
import VpnDirections, {VpnGuides} from "./Vpn";
import Metadata, {path, paySite, site} from "./Metadata";

const payHost = process.env.NEXT_PUBLIC_PAY_SITE === "1";
const external = {target: "_blank", rel: "noopener noreferrer"};
type Filter = keyof typeof categories | "all";

export default function Network({id, language = "ru"}: {id?: Id; language?: "ru" | "en"}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [legacyWallet, setLegacyWallet] = useState(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ru = language === "ru";
  const i = ru ? 0 : 1;
  const project = id && projects[id];
  const t = (r: string, e: string) => ru ? r : e;
  const home = (payHost ? site : "") + path(ru);
  const all = t("Все решения", "All solutions");
  const catalog = (id ? home : "") + "#solutions";
  const alternate = id === "pay" && !payHost ? path(!ru) + "pay/" : path(!ru, id);
  const url = (key: Id) => key === "pay" ? paySite + path(ru) : home + key + "/";
  const visible = ids.filter(key => filter === "all" || projects[key].category === filter);

  useScrollPosition(({currPos}) => setScrolled(currPos.y <= -2));
  useEffect(() => {
    if (payHost) {
      try {setLegacyWallet(Boolean(localStorage.getItem("w3")));} catch {}
    }
    const lang = new URLSearchParams(location.search).get("lang");
    if ((lang === "en" || lang === "ru") && lang !== language) location.replace(alternate + location.hash);
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [alternate, language]);

  function cards(items: Id[]) {
    return <div className="cards">{items.map(key => {
      const p = projects[key];
      return (
        <Card key={key} url={url(key)} className="project-card" innerCardClass="card-body" color={p.color}>
          <h3><span className="sr">{p.name}</span><span aria-hidden="true"><Wordmark product={p}/></span></h3>
          <p>{p.summary[i]}</p>
          <span className="more">{key === "ai" ? t("В планах", "Planned") : t("Подробнее", "Learn more")} ↗</span>
        </Card>
      );
    })}</div>;
  }

  const actions = project && <div className={cn(mail.cta, "actions")}>
    {project.actions.map(([href, r, e], j) => <a key={href} className={j && href !== "#vpn" ? mail.link : cn("button", mail.button)}
      style={href === "#vpn" ? {["--badge" as string]: project.color} : undefined}
      href={href.startsWith("/papers") ? href + "." + language + ".pdf" : href}
      {...(href.startsWith("https://") ? external : {})}>
      <span>{t(r, e)}</span>
    </a>)}
    {legacyWallet && <a className={cn(mail.link, "wallet")} href="/web3">
      {t("Открыть Web3-кошелёк на этом устройстве", "Open the Web3 wallet on this device")}
    </a>}
  </div>;

  return <>
    <Metadata id={id} ru={ru}/>
    <header className={cn(header.header, {[header.visible]: scrolled})}>
      <div className={cn("container-wide", header.container)}>
        <Logo className={header.logo} href={home} product={project} onClick={() => setOpen(false)}/>
        <a className="language" href={alternate} onClick={event => {
          if (id === "vpn") event.currentTarget.hash = location.hash;
        }} hrefLang={t("en", "ru")}
          aria-label={t("Switch to English", "Переключить на русский")}>{t("EN", "RU")}</a>
        <button className={cn(menu.burger, {[menu.active]: open})} aria-expanded={open}
          aria-label={t("Меню решений", "Solutions menu")} onClick={() => setOpen(!open)}>
          <span/><span/>
        </button>
        <a className="button launch" href={telegram} {...external}
          aria-label={t("Открыть XyncPay в Telegram", "Open XyncPay in Telegram")}><span>APP</span></a>
      </div>
      {open && <nav className="directory" onClick={() => setOpen(false)}>
        <div className="container">
          <div className="nav-links">
            <a href={catalog} onClick={() => setFilter("all")}>{all}</a>
            <a href={home + "#about"}>{t("О компании", "About")}</a>
            <a href="#contacts">{t("Контакты", "Contact")}</a>
          </div>
          <div className="nav-projects">{ids.map(key =>
            <a key={key} href={url(key)}>{projects[key].name}</a>
          )}</div>
        </div>
      </nav>}
    </header>
    <main>
      {!project || id === "pay" ? (
        <section className={cn("section", main.section, "network-main")}>
          <div className="container">
            <div className={cn(main.head, main[language])}>
              <div className={main.stage}>
                {project ? t("Платёжная система в Telegram", "Payment system in Telegram")
                  : t("Сервисы для жизни и бизнеса", "Services for everyday life and business")}
              </div>
              <h1 className={cn("h1", main.title)}>{project ? project.name : "Xync Network"}</h1>
              <p className={main.info}>{project
                ? t("Отправляйте переводы, обменивайте валюту и запрашивайте оплату в Telegram.",
                    "Send money, exchange currencies and request payments in Telegram.")
                : t("Платежи, блокчейн, VPN, почта и игры в Telegram.",
                    "Payments, blockchain, VPN, email and games in Telegram.")}</p>
              {actions || <a className="button explore" href="#solutions" onClick={() => setFilter("all")}>
                <span>{all} ↓</span>
              </a>}
            </div>
            <Figures/>
            <Scroll className={main.scroll} title={project ? t("Возможности", "Features") : all}
              onScroll={() => document.getElementById(project ? "features" : "solutions")?.scrollIntoView()}/>
          </div>
        </section>
      ) : (
        <section className={cn("section", mail.hero, "product")}>
          {id === "mail" && <div className={mail.glow}/>}
          <div className={cn("container", mail.heroContainer)}>
            <div>
              <a className="back" href={catalog}>← {all}</a>
              <h1 className={cn("h1", mail.title)}>{id === "mail" ? <>
                {t("Своя почта ", "Your own ")}<span className={mail.accent}>@xync.net</span>
                {t(" прямо в Telegram", " email right in Telegram")}
              </> : project.name}</h1>
              <p className={mail.info}>{project.intro[i]}</p>
              {actions}
            </div>
            {id === "mail" ? <Inbox ru={ru}/> :
              <Parallax rotate={[-4, 15]} speed={1} className="figure">
                <Image width={800} height={800} priority src={"/images/figures/figure-" + project.figure + ".png"} alt=""/>
              </Parallax>}
          </div>
        </section>
      )}
      <div className="container">
        {project && id ? <>
          {id === "vpn" && <VpnDirections ru={ru}/>}
          <div id="features" className="section cards">
            {project.features.map(([heading, body], index) =>
              <Card key={heading[0]} color={["#54C310", "#EB5BE4", "#EBB15B"][index]} innerCardClass="card-body">
                <h2 className="h4">{heading[i]}</h2><p>{body[i]}</p>
              </Card>)}
          </div>
          <section id="guide" className="section split">
            <h2 className="h2">{project.guide[i]}</h2>
            <ol>{project.steps.map(step => <li key={step[0]}>{step[i]}</li>)}</ol>
          </section>
          {id === "vpn" && <VpnGuides ru={ru}/>}
          <section id="faq" className="section split">
            <h2 className="h2">{t("Вопросы о ", "About ")}{project.name}</h2>
            <div>{faq[id].map(([question, answer]) =>
              <details key={question[0]}><summary className="h4">{question[i]}</summary><p>{answer[i]}</p></details>
            )}</div>
          </section>
          <section className="section related">
            <h2 className="h2">{t("Связанные решения", "Related solutions")}</h2>
            {cards(project.related)}
          </section>
        </> : <>
          <section id="solutions" className="section">
            <span id="projects" className="sr" aria-hidden="true"/>
            <div className="toolbar">
              <h2 className="h2">{t("Решения", "Solutions")}</h2>
              <div className="filters" role="group" aria-label={t("Категория", "Category")}>
                {(["all", ...Object.keys(categories)] as Filter[]).map(key =>
                  <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
                    {key === "all" ? t("Все", "All") : categories[key][i]}
                  </button>)}
              </div>
            </div>
            {cards(visible)}
          </section>
          <section id="about" className="section split">
            <h2 className="h2">{t("О компании", "About us")}</h2>
            <div>
              <p>{t("Xync Network объединяет сервисы для платежей, связи и работы в Telegram. Транзакции XyncPay обрабатывает блокчейн XyncNet. Клиентам XyncPay также доступны снятие наличных через XyncATM и почта XyncMail.",
              "Xync Network builds payment, connectivity and productivity services for Telegram. The XyncNet blockchain processes XyncPay transactions. XyncPay customers can also use XyncATM for cash withdrawals and XyncMail for email.")}</p>
              <p>{t("XyncVPN и игра FireWall запускаются через Telegram-ботов. XyncP2P работает в Chrome, а Lead Sniper помогает командам следить за заявками в чатах.",
              "XyncVPN and FireWall start in Telegram bots. XyncP2P runs in Chrome, and Lead Sniper helps teams monitor customer requests in chats.")}</p>
            </div>
          </section>
        </>}
      </div>
    </main>
    <footer id="contacts" className={footer.footer}>
      <div className="container">
        <div className="foot">
          <Logo href={home}/>
          <a href={catalog} onClick={() => setFilter("all")}>{all}</a>
          <a href="mailto:support@xync.net">support@xync.net</a>
          <a href={support} {...external}>Telegram ↗</a>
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
