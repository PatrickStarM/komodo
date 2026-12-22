import { SearchPicker } from "mogh_ui";
import { fmtUpperCamelcase, useSearchCombobox } from "mogh_ui";
import { useInvalidate, useWrite } from "@/lib/hooks";
import { filterBySplit } from "mogh_ui";
import {
  Box,
  Button,
  Combobox,
  ComboboxProps,
  Group,
  Text,
} from "@mantine/core";
import { Types } from "komodo_client";
import { useT } from "@/lib/i18n";

export interface TagColorSelectorProps extends ComboboxProps {
  tagId: string;
  color: Types.TagColor;
  disabled: boolean;
}

export default function TagColorSelector({
  tagId,
  color,
  disabled,
  ...comboboxProps
}: TagColorSelectorProps) {
  const t = useT();
  const picker = useSearchCombobox();
  const { search, combobox } = picker;
  const filtered = filterBySplit(
    Object.values(Types.TagColor),
    search,
    (item) => item,
  );

  const inv = useInvalidate();
  const { mutateAsync: updateColor, isPending } = useWrite("UpdateTagColor", {
    onSuccess: () => {
      inv(["ListTags"]);
    },
  });

  return (
    <SearchPicker
      picker={picker}
      width={200}
      onOptionSubmit={(color) => {
        updateColor({ tag: tagId, color: color as Types.TagColor });
        combobox.closeDropdown();
      }}
      disabled={disabled}
      {...comboboxProps}
      empty={filtered.length === 0}
      target={
        <Button
          onClick={() => combobox.toggleDropdown()}
          rightSection={<Box w={25} h={25} bg={"Tag" + color} bdrs="md" />}
          loading={isPending}
          w={200}
          justify="space-between"
        >
          {t(fmtUpperCamelcase(color))}
        </Button>
      }
    >
      {filtered.map((color) => (
        <Combobox.Option key={color} value={color}>
          <Group justify="space-between">
            <Text>{t(fmtUpperCamelcase(color))}</Text>
            <Box w={25} h={25} bg={`Tag${color}.9`} bdrs="md" />
          </Group>
        </Combobox.Option>
      ))}
    </SearchPicker>
  );
}
