import type { Project } from "../domain/project";

export function OpenSourceBadge({ openSource }: { openSource: Project["openSource"] }) {
    if (!openSource) return null;

    return (
        <a className="open-source-badge" href={openSource.url} target="_blank" rel="noopener noreferrer">
            Open source · {openSource.license} · v{openSource.version}
        </a>
    );
}
