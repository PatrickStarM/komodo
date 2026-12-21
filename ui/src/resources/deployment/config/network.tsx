import { useRead } from "@/lib/hooks";
import { ConfigItem } from "mogh_ui";
import { Select, TextInput } from "@mantine/core";
import { useState } from "react";
import { useT } from "@/lib/i18n";

export interface DeploymentNetworkSelectorProps {
  swarmId: string | undefined;
  serverId: string | undefined;
  selected: string | undefined;
  onSelect: (type: string) => void;
  disabled: boolean;
}

export default function DeploymentNetworkSelector({
  swarmId,
  serverId,
  selected,
  onSelect,
  disabled,
}: DeploymentNetworkSelectorProps) {
  const t = useT();
  const _networks =
    useRead(
      swarmId ? "ListSwarmNetworks" : "ListNetworks",
      { swarm: swarmId, server: serverId! },
      { enabled: !!swarmId || !!serverId },
    )
      .data?.filter((network) => network.name)
      .map((network) => network.name as string) ?? [];

  const [customMode, setCustomMode] = useState(false);

  const networks =
    !selected || _networks.includes(selected)
      ? [..._networks, "Custom"]
      : [..._networks, selected, "Custom"];

  return (
    <ConfigItem
      label={t("Network Mode")}
      description={t("Choose the --network attached to container")}
    >
      {customMode && (
        <TextInput
          placeholder={t("Input custom network name")}
          value={selected}
          onChange={(e) => onSelect(e.target.value)}
          className="max-w-[75%] lg:max-w-[400px]"
          onBlur={() => setCustomMode(false)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setCustomMode(false);
            }
          }}
          autoFocus
        />
      )}
      {!customMode && (
        <Select
          value={selected || undefined}
          onChange={(value) => {
            if (value === "Custom") {
              setCustomMode(true);
              onSelect("");
            } else if (value) {
              onSelect(value);
            }
          }}
          disabled={disabled}
          data={networks.map((network) => ({
            value: network,
            label: network === "Custom" ? t("Custom") : network,
          }))}
          w={{ base: "100%", xs: "fit-content" }}
          searchable
        />
      )}
    </ConfigItem>
  );
}
