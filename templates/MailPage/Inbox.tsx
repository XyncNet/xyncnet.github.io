import {useEffect, useState} from "react";
import cn from "classnames";
import styles from "./MailPage.module.sass";
import russian from "../../locales/ru.json";
import english from "../../locales/en.json";

const NAMES = ["alex", "maria", "trader", "anna.k", "max", "crypto.pro"];
const AVATARS = ["#EBB15B", "#54C310", "#54B3B0"];

// печатает имена по очереди: alex@xync.net → maria@xync.net → …
const useTyping = () => {
    const [text, setText] = useState("");
    useEffect(() => {
        let i = 0,
            pos = 0,
            del = false;
        let timer: ReturnType<typeof setTimeout>;
        const tick = () => {
            const w = NAMES[i % NAMES.length];
            pos += del ? -1 : 1;
            setText(w.slice(0, pos));
            let wait = del ? 45 : 95;
            if (!del && pos === w.length) [del, wait] = [true, 1600];
            else if (del && pos === 0) [del, i, wait] = [false, i + 1, 300];
            timer = setTimeout(tick, wait);
        };
        timer = setTimeout(tick, 400);
        return () => clearTimeout(timer);
    }, []);
    return text;
};

export default function Inbox({ru}: {ru: boolean}) {
    const typed = useTyping();
    const mail = ru ? russian.mail : english.mail;
    return (
        <div className={styles.mock} aria-hidden>
            <div className={styles.claim}>
                <b>{typed}</b>
                <i className={styles.caret} />
                <em>@xync.net</em>
                <span className={styles.ok}>✓ {mail.free}</span>
            </div>
            <div className={styles.list}>
                {mail.mails.map(([from, subj, time]: string[], i: number) => (
                    <div key={from} className={cn(styles.mail, { [styles.unread]: i === 0 })}>
                        <div className={styles.ava} style={{ background: AVATARS[i] }}>
                            {from[0]}
                        </div>
                        <div className={styles.mailBody}>
                            <div className={styles.mailFrom}>{from}</div>
                            <div className={styles.mailSubj}>{subj}</div>
                        </div>
                        <div className={styles.mailTime}>{time}</div>
                    </div>
                ))}
            </div>
            <div className={styles.toast}>
                <span className={styles.toastIco}>📩</span>
                <div>
                    <b>{mail.new_mail}</b>
                    <small>Bybit · {mail.mails[0]?.[1]}</small>
                </div>
            </div>
        </div>
    );
}
