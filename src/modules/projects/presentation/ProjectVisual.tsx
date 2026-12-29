import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "../domain/project";
import type { Locale } from "@/shared/i18n/locales";
import { getMessages } from "@/shared/i18n/messages";
import { SystemVisual } from "./SystemVisual";

const waveform = [12, 22, 17, 38, 27, 48, 65, 37, 56, 80, 62, 45, 74, 100, 69, 42, 60, 89, 52, 37, 62, 43, 25, 42, 68, 39, 21, 35, 18, 11, 17, 9];

export function ProjectVisual({ visual, locale, priority = false }: { visual: Project["visual"]; locale: Locale; priority?: boolean }) {
    const t = getMessages(locale);

    if (visual === "rag" || visual === "review") {
        return <SystemVisual kind={visual} locale={locale} />;
    }

    if (visual === "architecture") {
        return (
            <figure className="project-visual architecture-visual">
                <Image src="/projects/trilinea.webp" alt={locale === "en" ? "Trilinea living-room render used in the material configurator" : "Render de sala de Trilinea utilizado en el configurador de materiales"} fill sizes="(max-width: 700px) 100vw, 60vw" priority={priority} />
                <div className="room-overlay" aria-hidden="true"><span className="room-hotspot">+</span><div className="material-samples"><i /><i /><i /><span>Material study / 03</span></div></div>
                <figcaption>{t.roomLabel}</figcaption>
            </figure>
        );
    }

    return (
        <figure className="project-visual voice-visual">
            <div className="voice-window" aria-hidden="true">
                <div className="window-chrome"><span className="window-dots"><i /><i /><i /></span><span>opencode / voice-input</span><span>⌘</span></div>
                <div className="voice-command"><span>~/workspace</span><p><b>❯</b> /voice<span className="command-cursor" /></p></div>
                <div className="waveform">{waveform.map((height, index) => <i key={index} style={{ "--bar-height": `${height}%`, "--delay": `${index * 30}ms` } as CSSProperties} />)}</div>
                <div className="wave-caption"><span>16 kHz / mono</span><span>audio → text</span></div>
                <div className="transcript"><span>↳</span><div><small>{locale === "en" ? "PROMPT OUTPUT" : "PROMPT DE SALIDA"}</small><p>{locale === "en" ? "An idea. Spoken. Ready to build." : "Una idea. En voz alta. Lista para construir."}</p></div></div>
            </div>
            <figcaption>{t.visualLabel} · TypeScript + Whisper</figcaption>
        </figure>
    );
}
