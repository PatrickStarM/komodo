import { DataTable } from "mogh_ui";
import { Section } from "mogh_ui";
import { Types } from "komodo_client";
import { useRead } from "@/lib/hooks";
import { useIsServerAvailable } from "../hooks";
import { ICONS } from "@/lib/icons";
import { useT } from "@/lib/i18n";

export default function ServerSystemInfo({
  id,
  stats,
}: {
  id: string;
  stats: Types.SystemStats | undefined;
}) {
  const t = useT();
  const isServerAvailable = useIsServerAvailable(id);
  const info = useRead(
    "GetSystemInformation",
    { server: id },
    { enabled: isServerAvailable },
  ).data;
  const diskTotal = stats?.disks.reduce((acc, curr) => acc + curr.total_gb, 0);
  return (
    <Section title={t("System Info")} icon={<ICONS.Info size="1.3rem" />}>
      <DataTable
        tableKey="system-info"
        data={
          info
            ? [
                {
                  ...info,
                  memTotal: stats?.mem_total_gb,
                  diskTotal,
                },
              ]
            : []
        }
        columns={[
          {
            header: t("Hostname"),
            accessorKey: "host_name",
          },
          {
            header: t("Os"),
            accessorKey: "os",
          },
          {
            header: t("Kernel"),
            accessorKey: "kernel",
          },
          {
            header: t("CPU"),
            accessorKey: "cpu_brand",
          },
          {
            header: t("Arch"),
            accessorKey: "cpu_arch",
          },
          {
            header: t("Core Count"),
            accessorFn: ({ core_count, logical_core_count }) => {
              const cores = core_count || 0;
              if (logical_core_count) {
                return cores > 1
                  ? t("{logical} Logical / {physical} Physical Cores", {
                      logical: logical_core_count,
                      physical: cores,
                    })
                  : t("{logical} Logical / {physical} Physical Core", {
                      logical: logical_core_count,
                      physical: cores,
                    });
              }
              return cores > 1
                ? t("{physical} Physical Cores", { physical: cores })
                : t("{physical} Physical Core", { physical: cores });
            },
          },
          {
            header: t("Total Memory"),
            accessorFn: ({ memTotal }) => `${memTotal?.toFixed(2)} GB`,
          },
          {
            header: t("Total Disk Size"),
            accessorFn: ({ diskTotal }) => `${diskTotal?.toFixed(2)} GB`,
          },
        ]}
      />
    </Section>
  );
}
