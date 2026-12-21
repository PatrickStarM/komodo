import { RESOURCE_TARGETS, UsableResource } from "@/resources";
import { useT } from "@/lib/i18n";
import { Select, SelectProps } from "@mantine/core";

export interface ResourceTypeSelectorProps extends Omit<
  SelectProps,
  "onChange"
> {
  value: UsableResource | null;
  onChange?: (type: UsableResource | null) => void;
}

export default function ResourceTypeSelector({
  value,
  onChange,
  ...selectProps
}: ResourceTypeSelectorProps) {
  const t = useT();
  return (
    <Select
      placeholder={t("Select resource type")}
      value={value}
      onChange={(type) => {
        onChange?.(type as UsableResource);
      }}
      data={RESOURCE_TARGETS.map((value) => ({ value, label: t(value) }))}
      w={{ base: "100%", xs: 200 }}
      searchable
      clearable
      {...selectProps}
    />
  );
}
