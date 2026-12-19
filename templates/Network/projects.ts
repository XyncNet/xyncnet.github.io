export const categories = {
  finance: ["Финансы", "Finance"],
  tech: ["Технологии", "Technology"],
  tools: ["Инструменты", "Tools"],
  games: ["Игры", "Games"],
};

export type Id = "pay" | "atm" | "mail" | "net" | "p2p" | "vpn" | "play" | "ls" | "ai";
type Text = [ru: string, en: string];
type Action = [url: string, ...label: Text];

export interface Project {
  name: string;
  category: keyof typeof categories;
  color: string;
  figure: number;
  summary: Text;
  intro: Text;
  features: [Text, Text][];
  guide: Text;
  steps: Text[];
  actions: Action[];
  related: Id[];
}

export const support = "https://t.me/XyncPay";
export const telegram = "https://t.me/XyncPayBot?startapp";
const openTelegram: Action = [telegram, "Открыть в Telegram", "Open in Telegram"];

export const projects: Record<Id, Project> = {
  pay: {
    name: "XyncPay", category: "finance", figure: 3, color: "#54C310",
    summary: ["Платежи, переводы и обмен валют в Telegram", "Payments, transfers and currency exchange in Telegram"],
    intro: ["Управляйте деньгами в Telegram и браузере. В XyncPay можно пополнить счёт, обменять валюту, отправить перевод или запросить оплату.", "Manage money in Telegram and on the web. Add funds, exchange currencies, send a transfer or request a payment."],
    features: [
      [["Переводы и запросы", "Send and request"], ["Выберите валюту и получателя. Если заплатить должны вам, отправьте запрос с суммой.", "Choose a currency and a recipient. To get paid, send a request with the amount."]],
      [["Обмен", "Exchange"], ["Сравните сумму списания и сумму к получению перед подтверждением обмена.", "Check what you spend and what you receive before confirming a swap."]],
      [["Общий баланс", "Shared balance"], ["С баланса USDT можно получить наличные баты в Таиланде через XyncATM. Историю операций смотрите в XyncPay.", "Use your USDT balance to collect Thai baht through XyncATM. Review transactions in XyncPay."]],
    ],
    guide: ["Как отправить перевод", "Sending a transfer"],
    steps: [
      ["Запустите @XyncPayBot и откройте мини-приложение. Для входа в браузере подтвердите запрос в Telegram.", "Start @XyncPayBot and open the mini app. For web access, confirm the sign-in request in Telegram."],
      ["В разделе «Балансы» выберите валюту. Если нужно, нажмите «Пополнить» и выберите способ пополнения.", "Select a currency in Balances. If necessary, tap Deposit and choose how to add funds."],
      ["Нажмите «Отправить», укажите получателя и сумму. Сверьте данные, подтвердите перевод и проверьте статус в истории.", "Tap Send, enter the recipient and amount, check the details and confirm. Review the status in History."],
    ],
    actions: [openTelegram],
    related: ["atm", "mail", "net"],
  },
  atm: {
    name: "XyncATM", category: "finance", figure: 12, color: "#EBB15B",
    summary: ["Снятие наличных в банкоматах Таиланда", "Cash withdrawals at ATMs in Thailand"],
    intro: ["Снимайте тайские баты с баланса USDT в XyncPay. Бот @THBATMBot подберёт банкомат рядом и покажет условия выдачи для каждого банка.", "Get Thai baht using your XyncPay USDT balance. @THBATMBot finds nearby ATMs and shows each bank’s withdrawal terms."],
    features: [
      [["Поиск рядом", "Nearby ATMs"], ["Сравните расстояние и время пешком. Самый короткий маршрут по карте не всегда самый быстрый.", "Compare distance and walking time. The nearest ATM may take longer to reach on foot."]],
      [["Курс и лимит", "Rates and limits"], ["У каждого предложения видны курс и минимальная сумма снятия. Кнопка «Ещё» раскрывает другие варианты.", "Each offer shows a rate and a minimum withdrawal amount. Tap More to see additional options."]],
      [["Связь с XyncPay", "Linked to XyncPay"], ["Бот отмечает доступные предложения и показывает, сколько USDT не хватает для остальных.", "The bot highlights available offers and shows how much more USDT you need for the others."]],
    ],
    guide: ["Как получить баты", "Collecting baht"],
    steps: [
      ["Запустите @THBATMBot с того же аккаунта Telegram, что и XyncPay. Отправьте геопозицию рядом с местом снятия.", "Start @THBATMBot with your XyncPay Telegram account. Share your location near the withdrawal point."],
      ["Сравните банки, маршрут и курс. Выберите доступное предложение и подойдите к банкомату нужного банка.", "Compare banks, directions and rates. Pick an available offer and go to an ATM of that bank."],
      ["Проверьте сумму в THB и списание в USDT. Следуйте подсказкам бота у банкомата и подтверждайте получение только после выдачи денег.", "Review the THB amount and USDT cost. Follow the bot’s prompts at the ATM. Confirm receipt only after collecting the cash."],
    ],
    actions: [["https://t.me/THBATMBot", "Найти банкомат", "Find an ATM"], [telegram, "Баланс XyncPay", "XyncPay balance"]],
    related: ["pay", "vpn", "p2p"],
  },
  mail: {
    name: "XyncMail", category: "tools", figure: 0, color: "#EB5BE4",
    summary: ["Почта @xync.net внутри XyncPay", "An @xync.net mailbox inside XyncPay"],
    intro: ["Личная почта для клиентов XyncPay. Создайте адрес @xync.net, читайте письма и отвечайте прямо в мини-приложении Telegram.", "Personal email for XyncPay customers. Create an @xync.net address, read messages and reply inside the Telegram mini app."],
    features: [
      [["Свои адреса", "Your addresses"], ["Разделите рабочую и личную переписку по ящикам. Для каждого можно выбрать имя отправителя.", "Keep work and personal mail in separate inboxes, each with its own sender name."]],
      [["Уведомления", "Notifications"], ["О новом письме сообщит XyncPay. Если приложение закрыто, уведомление придёт в Telegram.", "XyncPay announces new mail. When the app is closed, notifications arrive in Telegram."]],
      [["Поиск и вложения", "Search and files"], ["Ищите сообщения во входящих и отправленных, скачивайте вложения и добавляйте файлы к ответам.", "Search incoming and sent messages, download attachments and include files in replies."]],
    ],
    guide: ["Как создать ящик", "Creating a mailbox"],
    steps: [
      ["Войдите в XyncPay, откройте «Настройки» → «Почта @xync.net».", "Sign in to XyncPay and go to Settings → Mail @xync.net."],
      ["В разделе «Новый ящик» введите имя до знака @ и дождитесь проверки доступности адреса.", "In New mailbox, enter the part before @ and wait for the availability check."],
      ["Задайте имя отправителя, нажмите «Создать ящик» и выберите новый адрес в списке «Мои ящики».", "Enter a sender name, tap Create mailbox and select the address in My mailboxes."],
    ],
    actions: [[telegram, "Открыть XyncPay в Telegram", "Open XyncPay in Telegram"]],
    related: ["pay", "vpn", "ls"],
  },
  net: {
    name: "XyncNet", category: "tech", figure: 9, color: "#9A8AFF",
    summary: ["Блокчейн первого уровня для платежей XyncPay", "Layer 1 blockchain for XyncPay payments"],
    intro: ["XyncNet — платёжный блокчейн первого уровня, на котором основана обработка транзакций XyncPay. Сеть отвечает за учёт балансов и порядок операций.", "XyncNet is the layer 1 payment blockchain behind XyncPay’s transaction processing. It tracks balances and orders transactions."],
    features: [
      [["Платёжные операции", "Payment operations"], ["Протокол описывает переводы, запросы денег и обмен активов. Работать с ними можно через интерфейс XyncPay.", "The protocol models transfers, payment requests and asset swaps. XyncPay provides the user interface."]],
      [["Подтверждение", "Confirmation"], ["В архитектуре сети валидаторы проверяют операцию и подтверждают её до окончательной записи порядка транзакций в блоки.", "The network design lets validators check and certify payments before blocks establish final transaction order."]],
      [["Контрольные точки", "Checkpoints"], ["Узлы сохраняют состояние реестра в контрольных точках. Это позволяет ограничить объём истории для хранения.", "Nodes save ledger state at checkpoints so they can limit the amount of historical data they retain."]],
    ],
    guide: ["Как изучить протокол", "Exploring the protocol"],
    steps: [
      ["Начните с Whitepaper. В нём описаны задачи сети и роль XyncPay в платёжном процессе.", "Start with the whitepaper for the network’s purpose and XyncPay’s role in payments."],
      ["Откройте Yellowpaper, чтобы разобраться в формате транзакции, проверках и согласовании состояния узлов.", "Read the yellowpaper to study the transaction format, validation and how nodes agree on state."],
      ["Для обычных платежей откройте XyncPay. Отдельно устанавливать узел или настраивать сеть не требуется.", "For everyday payments, open XyncPay. You don’t need to install a node or set up the network."],
    ],
    actions: [["/papers/whitepaper", "Whitepaper · PDF", "Whitepaper · PDF"], ["/papers/yellowpaper", "Yellowpaper · PDF", "Yellowpaper · PDF"]],
    related: ["pay", "p2p", "play"],
  },
  p2p: {
    name: "XyncP2P", category: "finance", figure: 6, color: "#FF884D",
    summary: ["Поиск и отслеживание сделок на P2P-биржах", "Find and track deals across P2P exchanges"],
    intro: ["Инструменты для P2P-трейдеров. Сравнивайте предложения бирж, фильтруйте объявления по условиям и отслеживайте нужные сделки с помощью расширения Chrome.", "Tools for P2P traders. Compare exchange offers, filter listings by their terms and track deals with the Chrome extension."],
    features: [
      [["Агрегатор", "Offer comparison"], ["Сопоставьте курс, лимиты и способы оплаты по одной валютной паре, прежде чем открывать сделку.", "Compare rates, limits and payment methods for a currency pair before opening a trade."]],
      [["Помощник в Chrome", "Chrome assistant"], ["Расширение Xync Agent Setter показывает разобранные условия рядом с объявлениями на поддерживаемых страницах биржи.", "Xync Agent Setter shows parsed terms next to listings on supported exchange pages."]],
      [["Снайпер", "Sniper"], ["Задайте условия поиска. Снайпер следит за подходящими объявлениями, пока вы занимаетесь другими сделками.", "Set your criteria. The sniper watches for matching offers while you work on other trades."]],
    ],
    guide: ["Как настроить поиск", "Setting up a search"],
    steps: [
      ["Запросите доступ к расширению у поддержки Xync. Изучите разрешения и политику обработки данных до установки.", "Ask Xync support for extension access. Review permissions and the data policy before installation."],
      ["Откройте боковую панель Chrome и войдите через Telegram. На поддерживаемой бирже выберите пару и способ оплаты.", "Open the Chrome side panel and sign in with Telegram. Select a pair and payment method on a supported exchange."],
      ["Уточните сумму и фильтры. Сверяйте условия с исходным объявлением. Подключение агента отдельно даёт сервису доступ к сессии биржи.", "Set the amount and filters. Check terms against the original listing. Connecting an agent separately grants access to the exchange session."],
    ],
    actions: [[support, "Запросить расширение", "Request extension access"], ["/PRIVACY.md", "Данные расширения", "Extension privacy"]],
    related: ["pay", "atm", "ls"],
  },
  vpn: {
    name: "XyncVPN", category: "tools", figure: 8, color: "#54B3B0",
    summary: ["VPN с постоянными IP в России и Финляндии", "VPN with static IPs in Russia and Finland"],
    intro: ["Выберите постоянный IP в Санкт-Петербурге для российских сервисов за границей или в Хельсинки для доступа к сайтам через Европу. Первая неделя на одном устройстве бесплатна.", "Choose a static IP in Saint Petersburg for Russian services abroad or in Helsinki to access sites through Europe. Your first week on one device is free."],
    features: [
      [["Постоянный IP", "Static IP"], ["У каждого сервера свой адрес. Даже через месяц при подключении к тому же серверу сайты увидят тот же IP. Это удобно, если рабочий сервис требует заранее указать разрешённый адрес.", "Each server has its own address. Even a month later, reconnecting to the same server gives you the same public IP. This is useful for work services with IP allowlists."]],
      [["Встроенный VPN", "Built-in VPN"], ["iPhone, iPad, Mac, Windows 10 и 11 и Android 11+ поддерживают IKEv2 без отдельного приложения. На старых версиях Android можно использовать strongSwan.", "iPhone, iPad, Mac, Windows 10 and 11 and Android 11+ support IKEv2 without another app. On older Android versions you can use strongSwan."]],
      [["Два профиля", "Two profiles"], ["На одном телефоне можно держать оба профиля и переключаться между ними в настройках VPN. Для каждой страны и каждого устройства бот выдаёт отдельные данные.", "Keep both profiles on one phone and switch between them in VPN settings. The bot provides separate credentials for each device and exit country."]],
    ],
    guide: ["Как подключить XyncVPN", "How to set up XyncVPN"],
    steps: [
      ["Запустите @backInTheUSSRbot. Для российского IP выберите устройство в первом меню. Для финского сначала нажмите «Через Финляндию».", "Start @backInTheUSSRbot. For a Russian IP, select a device in the first menu. For a Finnish IP, tap «Через Финляндию» (Via Finland) first."],
      ["На iPhone, iPad и Mac установите профиль по ссылке из бота. На Android и Windows введите данные вручную. Подробные шаги и видео для каждого устройства — ниже.", "Install the profile from the bot’s link on iPhone, iPad or Mac. Enter the settings manually on Android or Windows. Follow the steps and videos below."],
      ["Включите «ru.xync.net» или «ru.xync.net FI» в настройках VPN. Пока профиль активен, трафик устройства идёт через выбранный сервер.", "Enable “ru.xync.net” or “ru.xync.net FI” in VPN settings. While the profile is active, device traffic goes through the selected server."],
    ],
    actions: [["#ru", "Российский IP", "Russian IP"], ["#vpn", "Европейский IP", "European IP"], ["#guides", "Инструкции", "Setup guides"]],
    related: ["mail", "pay", "atm"],
  },
  play: {
    name: "XyncPlay", category: "games", figure: 10, color: "#EE789A",
    summary: ["FireWall — командная стратегия в Telegram на TON", "FireWall, a team strategy game on TON in Telegram"],
    intro: ["Первая игра XyncPlay — FireWall, многопользовательская Tower Defense в Telegram с механикой Play-to-Earn на TON. Защищайте ядро или ищите путь сквозь оборону соперника.", "XyncPlay’s first game is FireWall, a multiplayer tower defense game in Telegram with play-to-earn mechanics on TON. Defend the core or find a way through the opposing team’s defenses."],
    features: [
      [["Две стороны", "Two sides"], ["Защитники ставят узлы вдоль маршрута. Атакующие выбирают последовательность вирусов, чтобы прорваться к ядру.", "Defenders build nodes along the route. Attackers queue viruses to break through to the core."]],
      [["Командная игра", "Team play"], ["На каждой стороне до четырёх игроков. Если в другой команде никого нет, за неё сыграет бот.", "Up to four players can join each side. A bot takes over if the other team is empty."]],
      [["Циклы", "Cycles"], ["Это ресурс матча. Действия расходуют циклы, а удачные атаки и перехваты приносят их. Итог зависит от ваших решений.", "Cycles are the match resource. Actions cost cycles, while successful attacks and interceptions earn them. Your decisions shape the outcome."]],
    ],
    guide: ["Как сыграть первый матч", "Playing your first match"],
    steps: [
      ["Запустите @FireWallGameBot в Telegram и откройте игру.", "Launch @FireWallGameBot in Telegram and open the game."],
      ["Создайте матч или присоединитесь к игре. Выберите защиту или атаку.", "Create or join a match. Choose defense or attack."],
      ["Изучите маршрут и стоимость действий. В защите прикройте повороты, в атаке попробуйте разные сочетания юнитов.", "Check the route and action costs. Cover bends in defense or try different unit combinations in attack."],
    ],
    actions: [["https://t.me/FireWallGameBot?startapp", "Играть в FireWall", "Play FireWall"]],
    related: ["net", "pay", "ai"],
  },
  ls: {
    name: "XyncLS", category: "tools", figure: 14, color: "#75B7F5",
    summary: ["Lead Sniper — поиск заявок в Telegram-чатах", "Lead Sniper finds customer requests in Telegram chats"],
    intro: ["Lead Sniper помогает менеджерам находить заявки среди сообщений Telegram. Например, обменный пункт может отслеживать запросы на обмен рублей на баты в своём городе.", "Lead Sniper helps teams find customer requests in Telegram messages. A currency exchange, for example, can monitor requests to exchange rubles for baht in its city."],
    features: [
      [["Источники", "Sources"], ["Выберите тематические и местные чаты, к которым у вас есть доступ и где разрешён мониторинг.", "Select local and topic-specific chats you can access and are allowed to monitor."]],
      [["Условия поиска", "Search criteria"], ["Опишите нужную услугу, валюты и географию. Примеры реальных фраз помогут отделить заявки от обсуждений.", "Specify a service, currencies and a region. Sample phrases help distinguish requests from general discussion."]],
      [["Передача менеджеру", "Team handoff"], ["Подходящие сообщения поступают менеджеру. Он проверяет контекст и решает, уместно ли отвечать.", "Matching messages go to a manager, who reviews the context and decides whether to reply."]],
    ],
    guide: ["Как подготовить поиск", "Preparing a search"],
    steps: [
      ["Соберите список разрешённых источников и несколько примеров заявок без личных данных.", "List permitted sources and collect sample requests without personal information."],
      ["Определите ключевые фразы, исключения и получателя уведомлений. Обсудите настройку с командой Xync.", "Choose keywords, exclusions and a notification recipient. Discuss setup with the Xync team."],
      ["Проверьте первые совпадения и уточните фильтры. Отвечайте с учётом правил каждого чата.", "Review the first matches and refine the filters. Follow each chat’s rules when replying."],
    ],
    actions: [[support, "Обсудить подключение", "Discuss setup"], ["https://gitlab.com/infiniChat", "Группа в GitLab", "GitLab group"]],
    related: ["p2p", "mail", "ai"],
  },
  ai: {
    name: "XyncAI", category: "tech", figure: 7, color: "#C193FF",
    summary: ["Единый чат и выбор языковых моделей", "One chat with a choice of language models"],
    intro: ["Планируем объединить языковые модели разных провайдеров в одном чате. Чат, каталог и API пока недоступны.", "We plan to bring multiple language model providers into one chat. Chat, catalog and API access are not yet available."],
    features: [
      [["Каталог моделей", "Model catalog"], ["Хотим показывать возможности и стоимость моделей рядом, включая доступные бесплатные варианты.", "We plan to show capabilities and pricing side by side, including available free options."]],
      [["Общий чат", "A shared chat interface"], ["В одном интерфейсе можно будет выбирать модель под задачу, от перевода письма до разбора кода.", "Choose a model for each task, from translating email to reviewing code, in the same interface."]],
      [["Маршрутизация", "Routing"], ["Планируем единый API для внешних провайдеров и собственный сервер для запуска открытых моделей.", "Plans include one API for external providers and our own server for running open models."]],
    ],
    guide: ["Как будет устроен чат", "How the chat will work"],
    steps: [
      ["Вы сможете открыть каталог и сравнить модели по назначению, цене и ограничениям.", "Browse the catalog to compare use cases, prices and limits."],
      ["Затем выбрать модель и отправить вопрос в чат. До отправки будет видно, кто обрабатывает запрос.", "Choose a model and ask a question. The provider will be visible before you send."],
      ["Чтобы сравнить ответы, можно будет выбрать другую модель и повторить запрос.", "To compare answers, switch models and repeat the request."],
    ],
    actions: [["#guide", "Планы XyncAI", "Explore the plan"]],
    related: ["ls", "mail", "net"],
  },
};

export const ids = Object.keys(projects) as Id[];
