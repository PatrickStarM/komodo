import { ICONS } from "@/lib/icons";
import { StatBar } from "mogh_ui";
import { usagePercent } from "@/lib/stats";
import { Types } from "komodo_client";
import { useFullServer } from "@/resources/server";
import { Group, Text } from "@mantine/core";
import { useT } from "@/lib/i18n";

export function ServerRamUsage({
  id,
  stats,
}: {
  id: string;
  stats: Types.SystemStats | undefined;
}) {
  const t = useT();
  const server = useFullServer(id);
  const usedRam = stats?.mem_used_gb;
  const totalRam = stats?.mem_total_gb;
  const zfsArc = stats?.mem_zfs_arc_gb ?? 0;
  const buffCache = stats?.mem_buff_cache_gb ?? 0;
  // = free + reclaimable cache + ARC
  const availableRam =
    usedRam !== undefined && totalRam !== undefined
      ? Math.max(0, totalRam - usedRam)
      : undefined;
  return (
    <StatBar
      title={t("RAM Usage")}
      icon={<ICONS.Memory size="1.3rem" />}
      description={
        usedRam !== undefined &&
        totalRam !== undefined && (
          <>
            <Text span fz="sm">
              {t("Used")} <b>{usedRam.toFixed(1)} GB</b> {t("of")}{" "}
              <b>{totalRam.toFixed(1)} GB</b>
            </Text>
            <Group gap="xs" fz="xs" c="dimmed" mt={2}>
              <span>
                {t("{value} GB available", {
                  value: availableRam?.toFixed(1) ?? "0",
                })}
              </span>
              {zfsArc > 0 && (
                <span>
                  ·{" "}
                  {t("ZFS ARC {value} GB", { value: zfsArc.toFixed(1) })}
                </span>
              )}
              {buffCache > 0 && (
                <span>
                  ·{" "}
                  {t("Cache {value} GB", {
                    value: buffCache.toFixed(1),
                  })}
                </span>
              )}
            </Group>
          </>
        )
      }
      percentage={usagePercent(usedRam, totalRam)}
      warning={server?.config?.mem_warning}
      critical={server?.config?.mem_critical}
      flex="1"
    />
  );
}
