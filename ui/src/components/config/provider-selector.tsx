import { useRead } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { providerDomainOptions, providersRead } from "@/lib/providers";
import { ConfigItem } from "mogh_ui";
import { Button, Group, Select, SelectProps, TextInput } from "@mantine/core";
import { useState } from "react";

export type ProviderSelectorAccountType = "git" | "docker";

export interface ProviderSelectorProps extends Omit<SelectProps, "onSelect"> {
  disabled: boolean;
  accountType: ProviderSelectorAccountType;
  selected: string | undefined;
  onSelect: (provider: string) => void;
  showCustom?: boolean;
  showLabel?: boolean;
}

export default function ProviderSelector({
  accountType,
  selected,
  onSelect,
  disabled,
  showCustom,
  showLabel,
  ...selectorProps
}: ProviderSelectorProps) {
  const t = useT();
  // Holds the stored accounts' domains too ([providersRead]).
  const providers = useRead(providersRead(accountType), {}).data;
  const [customMode, setCustomMode] = useState(false);

  if (customMode) {
    return (
      <TextInput
        label={showLabel && t("Domain")}
        placeholder={t("Input custom provider domain")}
        w={{ base: "85%", lg: 400 }}
        value={selected}
        onChange={(e) => onSelect(e.target.value)}
        onBlur={() => setCustomMode(false)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setCustomMode(false);
          }
        }}
        autoFocus
      />
    );
  }

  return (
    <Select
      placeholder={t("Select Provider")}
      label={showLabel && t("Domain")}
      value={selected || "None"}
      disabled={disabled}
      data={providerDomainOptions(providers, selected, showCustom).map(
        (value) => ({
          value,
          label: value === "None" ? t("None") : value === "Custom" ? t("Custom") : value,
        }),
      )}
      onChange={(value) => {
        if (value === "Custom") {
          onSelect("");
          setCustomMode(true);
        } else if (value === "None") {
          onSelect("");
        } else if (value) {
          onSelect(value);
        }
      }}
      {...selectorProps}
    />
  );
}

export function ProviderSelectorConfig({
  description,
  https,
  onHttpsSwitch,
  accountType,
  ...props
}: {
  description?: string;
  https?: boolean;
  onHttpsSwitch?: () => void;
} & ProviderSelectorProps) {
  const t = useT();
  const select =
    accountType === "git" ? t("git provider") : t("docker registry");
  const label = accountType === "git" ? t("Git Provider") : t("Image Registry");
  const selector = (
    <ProviderSelector accountType={accountType} w="fit-content" {...props} />
  );
  return (
    <ConfigItem
      label={label}
      description={
        description ?? t("Select {provider} domain", { provider: select })
      }
    >
      {accountType === "git" ? (
        <Group>
          <Button
            onClick={onHttpsSwitch}
            disabled={props.disabled}
            px="sm"
            py="xs"
          >
            {`http${https ? "s" : ""}://`}
          </Button>
          {selector}
        </Group>
      ) : (
        selector
      )}
    </ConfigItem>
  );
}
