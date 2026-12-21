import {
  useWebhookIdOrName,
  useWebhookIntegrations,
  WebhookIdOrName,
  WebhookIntegration,
} from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { ConfigItem, ConfigItemProps } from "mogh_ui";
import { Select, Stack } from "@mantine/core";
import { ReactNode } from "react";

export interface WebhookBuilderProps extends Omit<ConfigItemProps, "children"> {
  gitProvider: string;
  extra?: ReactNode;
}

export default function WebhookBuilder({
  gitProvider,
  extra,
  ...itemProps
}: WebhookBuilderProps) {
  const t = useT();
  const { setIntegration, getIntegration } = useWebhookIntegrations();
  const [idOrName, setIdOrName] = useWebhookIdOrName();
  return (
    <ConfigItem {...itemProps}>
      <Stack gap="xs">
        <Select
          label={t("Auth style?")}
          value={getIntegration(gitProvider)}
          onChange={(integration) =>
            integration &&
            setIntegration(gitProvider, integration as WebhookIntegration)
          }
          data={["Github", "Gitlab"]}
          w={{ base: "100%", sm: 200 }}
        />
        <Select
          label={t("Resource Id or Name?")}
          value={idOrName}
          onChange={(value) => value && setIdOrName(value as WebhookIdOrName)}
          data={[
            { value: "Id", label: t("Id") },
            { value: "Name", label: t("Name") },
          ]}
          w={{ base: "100%", sm: 200 }}
        />
        {extra}
      </Stack>
    </ConfigItem>
  );
}
