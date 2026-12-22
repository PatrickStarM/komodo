import { fmtUpperCamelcase } from "mogh_ui";
import { ConfigItem } from "mogh_ui";
import { Select } from "@mantine/core";
import { Types } from "komodo_client";
import { useT } from "@/lib/i18n";

export interface DeploymentRestartSelectorProps {
  selected: Types.RestartMode | undefined;
  set: (input: Partial<Types.DeploymentConfig>) => void;
  disabled: boolean;
}

export default function DeploymentRestartSelector({
  selected,
  set,
  disabled,
}: DeploymentRestartSelectorProps) {
  const t = useT();
  return (
    <ConfigItem
      label={t("Restart Mode")}
      description={t("Configure the --restart behavior.")}
    >
      <Select
        value={selected || undefined}
        onChange={(restart) =>
          restart && set({ restart: restart as Types.RestartMode })
        }
        disabled={disabled}
        placeholder={t("Select Mode")}
        data={Object.entries(Types.RestartMode).map(([label, value]) => ({
          label: t(fmtUpperCamelcase(label)),
          value,
        }))}
        tt="capitalize"
        w={{ base: "100%", xs: "fit-content" }}
      />
    </ConfigItem>
  );
}
