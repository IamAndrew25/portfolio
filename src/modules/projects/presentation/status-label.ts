import type { Project } from "../domain/project";
import type { getMessages } from "@/shared/i18n/messages";

export function statusLabel(status: Project["status"], t: ReturnType<typeof getMessages>): string {
    if (status === "live") return t.live;
    return status === "in-progress" ? t.inProgress : t.maintained;
}
