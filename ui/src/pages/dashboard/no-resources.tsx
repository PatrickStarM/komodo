import { useNoResources, useUser } from "@/lib/hooks";
import { ICONS } from "@/lib/icons";
import { Group, Text } from "@mantine/core";
import { useT } from "@/lib/i18n";

export default function DashboardNoResources() {
  const t = useT();
  const noResources = useNoResources();
  const user = useUser().data!;
  return (
    noResources && (
      <Group gap="sm" opacity={0.6}>
        <ICONS.Alert size="1rem" />
        <Text fz="lg">
          {t("No resources found.")}{" "}
          {user.admin
            ? t("To get started, create a server.")
            : t("Contact an admin for access to resources.")}
        </Text>
      </Group>
    )
  );
}
