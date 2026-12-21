import { InfoCard } from "mogh_ui";
import { Group, Stack, Text } from "@mantine/core";
import { Types } from "komodo_client";
import { fmtRateBytes } from "mogh_ui";
import { useT } from "@/lib/i18n";

export default function ServerNetworkUsage({
  stats,
}: {
  stats: Types.SystemStats | undefined;
}) {
  const t = useT();
  return (
    <InfoCard
      title={t("Network Usage")}
      w={{ base: "100%", lg: 300 }}
      gap="xs"
    >
      <Stack gap="0">
        <Group justify="space-between">
          <Text>{t("Ingress")}</Text>
          <Text>{fmtRateBytes(stats?.network_ingress_bytes ?? 0)}</Text>
        </Group>
        <Group justify="space-between">
          <Text>{t("Egress")}</Text>
          <Text>{fmtRateBytes(stats?.network_egress_bytes ?? 0)}</Text>
        </Group>
      </Stack>
    </InfoCard>
  );
}
