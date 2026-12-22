import { Types } from "komodo_client";
import { UsableResource } from "@/resources";
import { isContainerUnhealthy } from "@/lib/color";
import { fmtTimeOfDay } from "@/lib/timezone";
import { translate } from "@/lib/i18n";

export const fmtVersion = (version: Types.Version | undefined) => {
  if (!version) return "...";
  const { major, minor, patch } = version;
  if (major === 0 && minor === 0 && patch === 0) return translate("Latest");
  return `v${major}.${minor}.${patch}`;
};

export function fmtResourceType(type: UsableResource) {
  if (type === "ResourceSync") {
    return "Resource Sync";
  }
  return type;
}

/**
 * The container state for display, including the healthcheck
 * status when it is `unhealthy`, e.g. `running (unhealthy)`.
 */
export function fmtContainerState(
  state: Types.ContainerStateStatusEnum | undefined,
  health?: Types.HealthStatusEnum,
): string | undefined {
  if (!state) return state;
  const label = translate(state);
  if (isContainerUnhealthy(state, health)) {
    return `${label}（${translate("unhealthy")}）`;
  }
  return label;
}

export function fmtPortMount(port: Types.Port) {
  return `${port.IP ? port.IP + ":" : ""}${port.PublicPort ?? "NONE"}:${port.PrivatePort ?? "NONE"}${port.Type ? "/" + port.Type : ""}`;
}

export function fmtMaintenanceWindowTime(window: Types.MaintenanceWindow) {
  const time = fmtTimeOfDay(window.hour ?? 0, window.minute ?? 0);
  return `${time} ${window.timezone ? `(${window.timezone})` : ""}`;
}
