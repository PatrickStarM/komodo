import { useServerStats } from "@/resources/server/hooks";
import { useFullServer } from "@/resources/server";
import { ICONS } from "@/lib/icons";
import { StatBar } from "mogh_ui";
import { useT } from "@/lib/i18n";

export default function ServerCpuUsage({ id }: { id: string }) {
  const t = useT();
  const server = useFullServer(id);
  const stats = useServerStats(id);
  return (
    <StatBar
      title={t("CPU Usage")}
      icon={<ICONS.Cpu size="1.3rem" />}
      percentage={stats?.cpu_perc}
      warning={server?.config?.cpu_warning}
      critical={server?.config?.cpu_critical}
      flex="1"
    />
  );
}
