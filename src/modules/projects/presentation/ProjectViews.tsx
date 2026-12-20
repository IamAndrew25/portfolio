import Image from "next/image";
import type { Project } from "../domain/project";
import type { Locale } from "@/shared/i18n/locales";

export function ProjectViews({ views, locale }: { views: NonNullable<Project["views"]>; locale: Locale }) {
    return (
        <div className="project-views">
            {views.map((view, index) => (
                <figure className="case-cover" key={view.src}>
                    <Image
                        src={view.src}
                        alt={view.alt[locale]}
                        width={1400}
                        height={1539}
                        sizes="(max-width: 700px) 100vw, 1100px"
                        priority={index === 0}
                    />
                    <figcaption>{view.caption[locale]}</figcaption>
                </figure>
            ))}
        </div>
    );
}
