import Image from "next/image";
import Link from "next/link";
import { localizedPath, type Locale } from "@/shared/i18n/locales";
import { getMessages } from "@/shared/i18n/messages";
import { Arrow } from "@/shared/ui/Arrow";

export function AboutSection({ locale }: { locale: Locale }) {
    const t = getMessages(locale);

    return (
        <section className="about-section container" id="about">
            <div className="about-visual">
                <figure className="portrait-photo">
                    <Image
                        src="/profile/portrait.webp"
                        alt={t.portraitAlt}
                        width={575}
                        height={719}
                        sizes="(max-width: 700px) 75vw, 370px"
                    />
                    <figcaption>{t.portraitCaption}</figcaption>
                </figure>
            </div>
            <div className="about-copy">
                <p className="eyebrow">03 / {t.aboutLabel}</p>
                <h2>{t.aboutTitle}</h2>
                <p>{t.aboutBody}</p>
                <p>{t.aboutSecond}</p>
                <div className="now-note"><span className="eyebrow">{t.now}</span><p>{t.nowText}</p></div>
                <Link className="text-link" href={localizedPath(locale, "/resume/")}>{t.resume}<Arrow diagonal /></Link>
            </div>
            <div className="setup-gallery">
                <figure className="workspace-photo">
                    <Image
                        src="/profile/workspace.webp"
                        alt={t.workspaceAlt}
                        width={1400}
                        height={1050}
                        sizes="(max-width: 700px) 100vw, 640px"
                    />
                    <figcaption>{t.workspaceCaption}</figcaption>
                </figure>
                <figure className="workspace-photo">
                    <Image
                        src="/profile/setup-mac.webp"
                        alt={t.setupMacAlt}
                        width={1400}
                        height={1050}
                        sizes="(max-width: 700px) 100vw, 480px"
                    />
                    <figcaption>{t.setupMacCaption}</figcaption>
                </figure>
            </div>
        </section>
    );
}
