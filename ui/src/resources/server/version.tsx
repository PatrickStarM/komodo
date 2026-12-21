import { serverVersionMismatch } from "@/lib/server-version";
import { useRead } from "@/lib/hooks";
import { useServer } from ".";
import { Group, HoverCard, Text } from "@mantine/core";
import { ICONS } from "@/lib/icons";
import { Types } from "komodo_client";
import { hexColorByIntention } from "mogh_ui";
import { useT } from "@/lib/i18n";

export default function ServerVersion({ id }: { id: string }) {
  const t = useT();
  const coreVersion = useRead("GetVersion", {}).data?.version;
  const server = useServer(id);
  const serverVersion = server?.info.version;
  const mismatch = serverVersionMismatch(coreVersion, serverVersion);

  return (
    <HoverCard width={300} position="bottom-start">
      <HoverCard.Target>
        {/* Focusable: the card also opens on keyboard focus. */}
        <Group gap="xs" wrap="nowrap" tabIndex={0}>
          {!serverVersion ? (
            <ICONS.Alert size="1rem" color={hexColorByIntention("Unknown")} />
          ) : mismatch ? (
            <ICONS.Alert size="1rem" color={hexColorByIntention("Critical")} />
          ) : (
            <ICONS.Check size="1rem" color={hexColorByIntention("Good")} />
          )}
          <Text style={{ textWrap: "nowrap" }}>
            {serverVersion ?? t("Unknown")}
          </Text>
        </Group>
      </HoverCard.Target>
      <HoverCard.Dropdown>
        {server?.info.state === Types.ServerState.Disabled ? (
          <Text>
            {t("Server version is")} <b>{t("disabled")}</b>
            {t(".")}
          </Text>
        ) : !serverVersion ? (
          <Text>
            {t("Periphery version is")} <b>{t("unknown")}</b>
            {t(".")}
          </Text>
        ) : mismatch ? (
          <Text>
            {t("Periphery version")} <b>{t("mismatch")}</b>
            {t(".")} {t("Expected")} <b>{coreVersion}</b>
            {t(".")}
          </Text>
        ) : (
          <Text>
            {t("Periphery and Core version")} <b>{t("match")}</b>
            {t(".")}
          </Text>
        )}
      </HoverCard.Dropdown>
    </HoverCard>
  );
}
