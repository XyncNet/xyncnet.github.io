import type {Id} from "./projects";

type Text = [ru: string, en: string];
type Answer = [question: Text, answer: Text];

export const faq: Record<Id, Answer[]> = {
  pay: [
    [
      ["Как отправить деньги в Telegram через XyncPay?", "How do I send money in Telegram with XyncPay?"],
      ["Откройте мини-приложение @XyncPayBot. В «Балансах» выберите валюту и нажмите «Отправить». Укажите получателя и сумму, проверьте их и подтвердите перевод.", "Open the @XyncPayBot mini app. Choose a currency in Balances and tap Send. Enter the recipient and amount, review both and confirm."],
    ],
    [
      ["Как запросить оплату у другого пользователя?", "Can I request a payment from another user?"],
      ["В XyncPay создайте запрос на оплату в нужной валюте, укажите сумму и отправьте его плательщику. Поступление можно проверить в истории операций.", "Create a payment request in XyncPay, select the currency, enter the amount and send it to the payer. Check your transaction history for the payment."],
    ],
  ],
  atm: [
    [
      ["Как снять тайские баты с баланса USDT в Таиланде?", "How do I withdraw Thai baht from my USDT balance in Thailand?"],
      ["Откройте @THBATMBot с того же аккаунта Telegram, что и XyncPay. Передайте геопозицию, выберите предложение XyncATM и следуйте подсказкам бота у банкомата выбранного банка.", "Open @THBATMBot with the Telegram account you use for XyncPay. Share your location, choose an XyncATM offer and follow the bot’s instructions at the selected bank’s ATM."],
    ],
    [
      ["Где проверить курс и минимальную сумму снятия?", "Where can I check the rate and minimum withdrawal?"],
      ["XyncATM показывает курс и минимум для каждого предложения. До подтверждения сверьте сумму выдачи в THB и сумму списания в USDT.", "XyncATM shows the rate and minimum for each offer. Before confirming, review the payout in THB and the amount charged in USDT."],
    ],
  ],
  mail: [
    [
      ["Можно ли завести почту @xync.net в Telegram?", "Can I create an @xync.net email address in Telegram?"],
      ["Да, XyncMail доступна клиентам XyncPay. Откройте «Настройки» → «Почта @xync.net» → «Новый ящик» в мини-приложении @XyncPayBot и выберите свободный адрес.", "Yes. XyncMail is available to XyncPay customers. In the @XyncPayBot mini app, go to Settings → Mail @xync.net → New mailbox and choose an available address."],
    ],
    [
      ["Куда придёт уведомление, если XyncPay закрыт?", "Where do notifications go when XyncPay is closed?"],
      ["XyncPay пришлёт уведомление о новом письме в Telegram. Читать почту, отвечать и открывать вложения можно в XyncMail.", "XyncPay sends new email notifications to Telegram. Open XyncMail to read messages, reply and view attachments."],
    ],
  ],
  net: [
    [
      ["На каком блокчейне работает XyncPay?", "Which blockchain powers XyncPay?"],
      ["Транзакции XyncPay обрабатывает XyncNet, блокчейн первого уровня (L1). Он ведёт учёт балансов и фиксирует порядок операций.", "XyncPay uses XyncNet, a layer 1 blockchain that tracks balances and records transaction order."],
    ],
    [
      ["Нужно ли запускать узел XyncNet для перевода?", "Do I need an XyncNet node to send a payment?"],
      ["Нет. Платежи и обмен доступны через XyncPay. Устройство узлов и правила проверки транзакций описаны в Yellowpaper XyncNet.", "No. XyncPay handles payments and swaps. The XyncNet yellowpaper describes nodes and transaction validation."],
    ],
  ],
  p2p: [
    [
      ["Как сравнить предложения разных P2P-бирж в Chrome?", "How can I compare P2P exchange offers in Chrome?"],
      ["В XyncP2P выберите валютную пару, сумму и способ оплаты. Сравните курс и лимиты, затем проверьте исходное объявление на бирже. Доступ к расширению можно запросить у поддержки Xync.", "Choose a currency pair, amount and payment method in XyncP2P. Compare rates and limits, then verify the exchange listing. Contact Xync support for extension access."],
    ],
    [
      ["Что отслеживает P2P-снайпер?", "What does the P2P sniper track?"],
      ["Снайпер XyncP2P следит за объявлениями на поддерживаемых биржах и отбирает предложения, которые соответствуют заданным условиям.", "The XyncP2P sniper monitors listings on supported exchanges and identifies offers that match your criteria."],
    ],
  ],
  vpn: [
    [
      ["Какой сервер VPN выбрать для российских банков за границей?", "Which VPN server should I use for Russian banking while abroad?"],
      ["В XyncVPN выберите Санкт-Петербург для российского IP. Для финского IP откройте @backInTheUSSRbot и нажмите «Через Финляндию» перед выбором устройства.", "Select Saint Petersburg in XyncVPN for a Russian IP. For a Finnish IP, open @backInTheUSSRbot and tap «Через Финляндию» before selecting a device."],
    ],
    [
      ["Меняется ли IP при повторном подключении к XyncVPN?", "Does my IP change when I reconnect to XyncVPN?"],
      ["У серверов в Санкт-Петербурге и Хельсинки разные постоянные IP-адреса. При повторном подключении к тому же серверу внешний IP останется прежним. Это удобно для списков разрешённых адресов.", "The Saint Petersburg and Helsinki servers have different static IP addresses. Reconnecting to the same server keeps the same public IP, which is useful for IP allowlists."],
    ],
    [
      ["Гарантирует ли постоянный финский IP доступ к Claude из России?", "Does a static Finnish IP guarantee access to Claude from Russia?"],
      ["Нет. При подключении через Хельсинки внешний IP остаётся постоянным. Доступ к Claude зависит от региональных правил Anthropic, и постоянный адрес не исключает блокировку.", "No. The Helsinki server keeps the same public IP. Access to Claude depends on Anthropic’s regional policies, and a static IP cannot prevent account restrictions."],
    ],
    [
      ["Будет ли работать VPN при ограничениях оператора?", "Will XyncVPN work on a restricted network?"],
      ["Для обоих направлений нужен доступ к серверу в Санкт-Петербурге по IKEv2. Если сеть блокирует этот адрес или протокол, подключение не установится.", "Both routes require IKEv2 access to the Saint Petersburg server. The connection cannot be established if the network blocks the address or protocol."],
    ],
    [
      ["Можно ли использовать оба направления на нескольких устройствах?", "Can I use both routes on multiple devices?"],
      ["Да. Получите отдельные данные для каждого устройства и направления. Один логин на двух устройствах приводит к разрывам соединения. Ненужный профиль можно удалить в боте.", "Yes. Get separate credentials for each device and route. Sharing a login between devices causes disconnections. Remove unused profiles in the bot."],
    ],
    [
      ["Что будет, когда неделя закончится?", "What happens when my week ends?"],
      ["За сутки бот напомнит о продлении. Если срок закончится, VPN отключится. После продления за счёт недели из запаса снова заработают прежние настройки.", "The bot sends a reminder one day before expiry. The VPN stops when time runs out. Renew with a saved week to reconnect with your existing settings."],
    ],
    [
      ["Как защищено подключение?", "How is the connection protected?"],
      ["XyncVPN использует IKEv2/IPsec и поддерживает AES-256-GCM. Алгоритм шифрования согласуют устройство и сервер. На устройствах Apple профиль подписан. Ссылка на него содержит пароль и действует сутки. Никому её не пересылайте.", "XyncVPN uses IKEv2/IPsec and supports AES-256-GCM. Your device and the server negotiate the encryption algorithm. The Apple profile is signed. The link contains your password and expires in 24 hours. Keep it private."],
    ],
    [
      ["Нужно ли заново включать VPN при смене сети на iPhone?", "Do I need to reconnect when switching networks on iPhone?"],
      ["При смене Wi-Fi на мобильную сеть IKEv2 поддерживает перенос соединения с помощью MOBIKE. Если в новой сети VPN недоступен, проверьте подключение в настройках.", "IKEv2 supports moving a connection from Wi-Fi to mobile data using MOBIKE. If the new network blocks VPN traffic, check your connection in Settings."],
    ],
    [
      ["Что делать, если профиль не скачивается в Telegram?", "What if Telegram won’t download the profile?"],
      ["В меню «⋯» выберите «Открыть в Safari». На Mac тоже используйте Safari. Если прошли сутки, нажмите «Новая ссылка» в боте.", "Choose Open in Safari in the ⋯ menu. Use Safari on Mac too. If the link is over 24 hours old, tap «Новая ссылка» in the bot to request a new one."],
    ],
  ],
  play: [
    [
      ["Как запустить Tower Defense на TON в Telegram?", "How can I play a TON tower defense game in Telegram?"],
      ["Откройте @FireWallGameBot и запустите FireWall, первую игру XyncPlay. Создайте матч или присоединитесь к существующему и выберите сторону.", "Open @FireWallGameBot and launch FireWall, the first XyncPlay game. Create or join a match and choose a side."],
    ],
    [
      ["Сколько человек могут играть в FireWall?", "How many people can play FireWall together?"],
      ["В каждой команде до четырёх игроков. Одна сторона защищает ядро, другая пытается прорвать защиту. Если соперников нет, за другую сторону сыграет бот.", "Each team has up to four players. One team defends the core and the other tries to get through. A bot plays for the opposing team if it is empty."],
    ],
  ],
  ls: [
    [
      ["Как искать заявки в сообщениях Telegram-чатов?", "How can I find customer requests in Telegram chats?"],
      ["В XyncLS (Lead Sniper) укажите чаты, где разрешён мониторинг, ключевые фразы и исключения. Подходящие сообщения получит менеджер для проверки.", "In XyncLS (Lead Sniper), specify chats that permit monitoring, keywords and exclusions. A manager receives matching messages for review."],
    ],
    [
      ["Как настроить поиск заявок для конкретного города?", "How can I narrow the search to one city?"],
      ["Выберите местные чаты, добавьте название города и варианты написания услуги. Проверьте первые совпадения и исключите фразы из нерелевантных обсуждений.", "Choose local chats and include the city name and common ways to describe the service. Review early matches and exclude phrases from unrelated conversations."],
    ],
  ],
  ai: [
    [
      ["Можно ли уже пользоваться чатом или API XyncAI?", "Is XyncAI chat or API access available yet?"],
      ["Нет. XyncAI находится на стадии планирования. Чат, API и каталог моделей пока недоступны.", "No. XyncAI is in planning. The chat, API and model catalog are not available yet."],
    ],
    [
      ["Будут ли в XyncAI бесплатные модели?", "Will XyncAI offer free models?"],
      ["Команда планирует включить в каталог бесплатные варианты и запускать открытые модели на собственном сервере. Список моделей и лимиты пока не объявлены.", "The team plans to include free options and host open models on its own server. The model list and limits have not been announced."],
    ],
  ],
};
