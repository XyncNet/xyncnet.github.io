import {useEffect, useState} from "react";
import Card from "@/components/Card";
import styles from "./Vpn.module.sass";
import mail from "@/templates/MailPage/MailPage.module.sass";

type Props = {ru: boolean};
const bot = "https://t.me/backInTheUSSRbot";

function Connect({ru}: Props) {
  return (
    <a href={bot} className={"button " + mail.button} target="_blank" rel="noopener noreferrer">
      <span>{ru ? "Подключить в Telegram" : "Connect in Telegram"}</span>
    </a>
  );
}

export default function VpnDirections({ru}: Props) {
  const t = (r: string, e: string) => ru ? r : e;
  const spb = t("Санкт-Петербург", "Saint Petersburg");
  const fi = t("Хельсинки", "Helsinki");
  const routes = [
    {
      id: "ru", city: spb, profile: "ru.xync.net", country: t("Россия", "Russia"),
      title: t("Российские сервисы за границей", "Russian services from abroad"),
      description: t("В поездке или после переезда российский банк, маркетплейс или портал госуслуг может ограничить вход с иностранного IP. Через Санкт-Петербург сайт видит постоянный российский адрес.",
        "When you travel or move abroad, a Russian bank, marketplace or government portal may restrict sign-ins from foreign IPs. Connecting through Saint Petersburg gives you a static Russian IP."),
      example: t("Используйте этот профиль для входа в личный кабинет, оформления заказа или доступа к российским онлайн-кинотеатрам и музыке.",
        "Use this profile to access your account, place an order, or use Russian film and music services."),
      start: t("В @backInTheUSSRbot нажмите «Старт» и сразу выберите устройство.", "Start @backInTheUSSRbot and select your device in the first menu."),
      path: [spb], exit: t("Российский IP", "Russian IP"),
      other: "#vpn", otherLabel: t("Нужен европейский IP?", "Need a European IP?"),
    },
    {
      id: "vpn", city: fi, profile: "ru.xync.net FI", country: t("Финляндия", "Finland"),
      title: t("Доступ к сайтам через Европу", "Access websites through Europe"),
      description: t("Если в России, Китае, Мьянме или другой стране нужный сайт заблокирован, выберите выход через Хельсинки. Сайты видят постоянный финский IP.",
        "If a site is blocked in Russia, China, Myanmar or another country, choose the Helsinki exit. Sites see a static Finnish IP."),
      example: t("Устройство подключается к Санкт-Петербургу, затем трафик идёт по туннелю в Хельсинки. Если туннель недоступен, передача данных останавливается без переключения на российский IP.",
        "Your device connects to Saint Petersburg, then traffic travels through a tunnel to Helsinki. If the tunnel goes down, traffic stops without switching to a Russian IP."),
      start: t("В @backInTheUSSRbot нажмите «Старт» → «Через Финляндию» и выберите устройство.", "Start @backInTheUSSRbot, tap «Через Финляндию» (Via Finland), then select your device."),
      path: [spb, fi], exit: t("Финский IP", "Finnish IP"),
      other: "#ru", otherLabel: t("Нужен российский IP?", "Need a Russian IP?"),
    },
  ];
  return <>
    {routes.map(route => (
      <section key={route.id} id={route.id} className={"section " + styles.direction} aria-labelledby={route.id + "-title"}>
        <div>
          <div className={styles.location}>{route.country} · {route.city}</div>
          <h2 className="h2" id={route.id + "-title"}>{route.title}</h2>
          <p>{route.description}</p>
          <a className={styles.mobileStart} href={bot} target="_blank" rel="noopener noreferrer">
            {t("Подключить в Telegram", "Connect in Telegram")} ↗
          </a>
          <p>{route.example}</p>
          {route.id === "vpn" && <p className={styles.notice}>
            {t("Для обоих направлений оператор должен пропускать IKEv2 до сервера в России. Доступность конкретного сайта зависит и от правил самого сервиса.",
              "Both routes need IKEv2 connectivity to Russia. Access to a particular site also depends on the service’s own policies.")}
          </p>}
          <a className={styles.link} href={route.other}>{route.otherLabel} {route.id === "ru" ? "↓" : "↑"}</a>
        </div>
        <Card color={route.id === "ru" ? "#54C310" : "#54B3B0"} innerCardClass={styles.connect}>
          <h3 className="h3">{route.exit}</h3>
          <ol className={styles.path}>
            {[t("Ваше устройство", "Your device"), ...route.path, t("Интернет", "Internet")].map(item => <li key={item}>{item}</li>)}
          </ol>
          <p>{route.start} {t("Установите профиль", "Set up the profile")} <strong>{route.profile}</strong>.</p>
          <Connect ru={ru}/>
          <a className={styles.link} href="#guides">{t("Видео и инструкции", "Videos and instructions")} ↓</a>
        </Card>
      </section>
    ))}
  </>;
}

function Copy({value, ru}: Props & {value: string}) {
  const [state, setState] = useState("idle");
  const label = state === "error" ? (ru ? "Скопируйте вручную" : "Copy manually")
    : state === "done" ? (ru ? "Скопировано" : "Copied") : (ru ? "Копировать" : "Copy");
  return <>
    <code>{value}</code>
    <button type="button" disabled={state === "pending"} aria-live="polite" onClick={async () => {
      setState("pending");
      try {
        await navigator.clipboard.writeText(value);
        setState("done");
      } catch {
        setState("error");
      }
    }}>{state === "pending" ? "…" : label}</button>
  </>;
}

const platforms = ["ios", "mac", "android", "windows"];

export function VpnGuides({ru}: Props) {
  const t = (r: string, e: string) => ru ? r : e;
  const [selected, setSelected] = useState("ios");
  useEffect(() => {
    const ua = navigator.userAgent;
    if (/Android/.test(ua)) setSelected("android");
    else if (/Windows/.test(ua)) setSelected("windows");
    else if (/Macintosh/.test(ua) && navigator.maxTouchPoints < 2) setSelected("mac");
    const jump = () => {
      const id = location.hash.slice(1);
      if (platforms.includes(id)) {
        setSelected(id);
        document.getElementById("guides")?.scrollIntoView();
      }
    };
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);
  const login = t("Логин из бота", "Login from the bot");
  const password = t("Пароль из бота", "Password from the bot");
  const profile = <>ru.xync.net {t("или", "or")} ru.xync.net FI</>;
  const devices = [
    {
      title: "iPhone / iPad",
      steps: [
        t("Выберите «iPhone / iPad» в боте. Откройте ссылку в Safari или отсканируйте QR-код камерой iPhone, если Telegram открыт на компьютере.", "Select iPhone / iPad in the bot. Open the link in Safari or scan the QR code with your iPhone camera if Telegram is on your computer."),
        t("Нажмите «Разрешить» → «Закрыть».", "Tap Allow → Close."),
        t("Настройки → Профиль загружен → Установить. Введите код-пароль и ещё раз нажмите «Установить» → «Готово».", "Settings → Profile Downloaded → Install. Enter your passcode and tap Install again, then Done."),
        t("Включите VPN в «Настройки» → VPN. Если установлены оба профиля, выберите нужный.", "Enable VPN under Settings → VPN. If you installed both profiles, choose the one you want."),
      ],
    },
    {
      title: "Mac",
      steps: [
        t("Выберите «Mac» в боте. Откройте ссылку в Safari и дважды щёлкните загруженный файл vpn.mobileconfig.", "Select Mac in the bot. Open the link in Safari, then double-click the downloaded vpn.mobileconfig file."),
        t("Системные настройки → Основные → Управление устройством. В macOS 13–14 откройте «Конфиденциальность и безопасность» → «Профили».", "System Settings → General → Device Management. On macOS 13–14, go to Privacy & Security → Profiles."),
        t("Дважды щёлкните «VPN ru.xync.net» или «VPN ru.xync.net FI», нажмите «Установить…» и введите пароль от Mac.", "Double-click “VPN ru.xync.net” or “VPN ru.xync.net FI”, choose Install and enter your Mac password."),
        t("Включите соединение в «Системные настройки» → VPN.", "Enable the connection under System Settings → VPN."),
      ],
    },
    {
      title: "Android",
      steps: [
        t("Выберите «Android» в боте, чтобы получить идентификатор и ключ.", "Select Android in the bot for your identifier and key."),
        t("Настройки → Сеть и интернет → VPN → «+». На Samsung откройте «Подключения» → «Другие настройки», на Xiaomi — «Подключение и общий доступ».", "Settings → Network & Internet → VPN → +. On Samsung, go to Connections → More connection settings. On Xiaomi, go to Connection & sharing."),
        t("Заполните поля и нажмите «Сохранить». Для подключения нажмите на VPN.", "Fill in the fields, tap Save, then tap the VPN to connect."),
      ],
      fields: [
        [t("Название", "Name"), profile],
        [t("Тип", "Type"), "IKEv2/IPSec PSK (IPSec IKEv2 PSK)"],
        [t("Адрес сервера", "Server address"), <Copy key="address" ru={ru} value="45.131.43.24"/>],
        [t("Идентификатор IPSec", "IPSec identifier"), login],
        [t("Общий ключ IPSec", "IPSec pre-shared key"), password],
      ],
      note: t("Если IKEv2 нет в списке, например на Android 10 и старше, установите strongSwan. Выберите IKEv2 EAP и укажите ru.xync.net, логин и пароль из бота.", "If IKEv2 is missing, for example on Android 10 or earlier, install strongSwan. Select IKEv2 EAP and enter ru.xync.net and the login and password from the bot."),
    },
    {
      title: "Windows",
      steps: [
        t("На Windows 10 или 11 выберите «Windows» в боте и получите данные для входа.", "On Windows 10 or 11, choose Windows in the bot to get your login details."),
        t("Пуск → Параметры → Сеть и Интернет → VPN → Добавить VPN.", "Start → Settings → Network & Internet → VPN → Add VPN."),
        t("Заполните поля и нажмите «Сохранить» → «Подключиться». Позже подключайтесь через значок сети на панели задач.", "Complete the fields and select Save → Connect. Use the taskbar network icon to reconnect later."),
      ],
      fields: [
        [t("Поставщик услуг VPN", "VPN provider"), t("Windows (встроенные)", "Windows (built-in)")],
        [t("Имя подключения", "Connection name"), profile],
        [t("Имя или адрес сервера", "Server name or address"), <Copy key="domain" ru={ru} value="ru.xync.net"/>],
        [t("Тип VPN", "VPN type"), "IKEv2"],
        [t("Тип данных для входа", "Sign-in type"), t("Имя пользователя и пароль", "Username and password")],
        [t("Имя пользователя", "Username"), login],
        [t("Пароль", "Password"), password],
      ],
    },
  ];
  return <>
    <section className={"section " + styles.guides} id="guides">
      <h2 className="h2">{t("Настройка на устройстве", "Device setup")}</h2>
      <p>{t("Видео показывает подключение через Россию. Для выхода через Финляндию используйте данные профиля с пометкой FI. Адрес сервера для обоих направлений одинаковый.",
        "The Russian-language videos show the Russian route. For the Finnish exit, use the credentials for the profile marked FI. Both routes use the same server address.")}</p>
      {devices.map(({title, steps, fields, note}, index) => {
        const os = platforms[index];
        return <details key={os} id={os} open={selected === os} onToggle={event => {
          if (event.currentTarget.open) setSelected(os);
          else {
            event.currentTarget.querySelector("video")?.pause();
            setSelected(current => current === os ? "" : current);
          }
        }}>
          <summary className="h3">{title}</summary>
          <div className={styles.device}>
            <video controls muted playsInline loop preload={selected === os ? "metadata" : "none"} aria-label={title}
              src={"https://ru.xync.net/vpn/video/" + os + ".mp4"}/>
            <div>
              <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
              {fields && <dl>{fields.map(([key, value]) => <div key={String(key)}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>}
              <p className={styles.notice}>{note || (!fields && t("Ссылка и QR-код содержат пароль и действуют сутки. Не пересылайте их. Если ссылка не открывается в Telegram, выберите «⋯» → «Открыть в Safari». За новой ссылкой вернитесь в бот.",
                "The link and QR code contain a password and expire in 24 hours. Keep them private. If Telegram does not start the download, tap ⋯ → Open in Safari. Request a new link in the bot."))}</p>
              <Connect ru={ru}/>
            </div>
          </div>
        </details>;
      })}
    </section>
    <section className={"section split " + styles.price} id="price">
      <h2 className="h2">{t("Первая неделя бесплатно", "First week free")}</h2>
      <div>
        <p>{t("На старте вы получаете неделю на одно устройство и одно направление без банковской карты. Каждая следующая неделя из запаса идёт на новый профиль или продление действующего.", "Start with one free week for one device and one route. No bank card is required. Spend saved weeks on new profiles or renew existing ones.")}</p>
        <p>{t("Нажмите «Пригласить друга» в боте и отправьте карточку со своей ссылкой. Когда друг подключится, каждый из вас получит ещё неделю. Её можно потратить, например, на второй профиль на том же телефоне.", "Choose Invite a friend in the bot and send your referral card. When your friend joins, you both get another week. You can use it for a second profile on the same phone.")}</p>
        <Connect ru={ru}/>
      </div>
    </section>
  </>;
}
