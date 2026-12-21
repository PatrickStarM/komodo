import { ICONS } from "@/lib/icons";
import { useT } from "@/lib/i18n";
import { Badge, BadgeProps } from "@mantine/core";
import { Types } from "komodo_client";
import { LoginProviderIcon, useLoginOptions } from "mogh_ui";

export interface UserTypeBadgeProps extends BadgeProps {
  config: Types.UserConfig | undefined;
}

/**
 * The type of user. Users from a login provider show the provider
 * they signed up with, workload identity users are called out.
 */
export default function UserTypeBadge({
  config,
  ...badgeProps
}: UserTypeBadgeProps) {
  const t = useT();
  const providers = useLoginOptions().data?.providers;

  if (!config) return null;

  switch (config.type) {
    case "External": {
      const provider = providers?.find(
        (provider) => provider.id === config.data.provider_id,
      );
      return (
        <Badge
          leftSection={
            provider && <LoginProviderIcon kind={provider.kind} size="0.8rem" />
          }
          title={
            provider
              ? t("Signed up with {provider}", { provider: provider.name })
              : config.data.provider_id
                ? t("Signed up with login provider '{provider}'", {
                    provider: config.data.provider_id,
                  })
                : t("Signed up with a login provider which is no longer linked")
          }
          {...badgeProps}
        >
          {provider?.name ?? t("External")}
        </Badge>
      );
    }
    case "Workload":
      return (
        <Badge
          color="grape.9"
          leftSection={<ICONS.Workload size="0.8rem" />}
          title={t("Workload identity: defined by a trusted issuer rule")}
          {...badgeProps}
        >
          {t("Workload")}
        </Badge>
      );
    default:
      return <Badge {...badgeProps}>{t(config.type)}</Badge>;
  }
}
