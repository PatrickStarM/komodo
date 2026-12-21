import { useT } from "@/lib/i18n";
import { fmtSnakeCaseToUpperSpaceCase } from "mogh_ui";
import { Select, SelectProps } from "@mantine/core";
import { Types } from "komodo_client";

export interface PermissionLevelSelectorProps extends Omit<
  SelectProps,
  "onChange"
> {
  level: Types.PermissionLevel;
  onChange?: (level: Types.PermissionLevel) => void;
}

export default function PermissionLevelSelector({
  level,
  onChange,
  ...selectProps
}: PermissionLevelSelectorProps) {
  const t = useT();
  return (
    <Select
      value={level}
      onChange={(value) => value && onChange?.(value as Types.PermissionLevel)}
      data={Object.keys(Types.PermissionLevel).map((level) => ({
        value: level,
        label: t(fmtSnakeCaseToUpperSpaceCase(level)),
      }))}
      w={200}
      {...selectProps}
    />
  );
}
