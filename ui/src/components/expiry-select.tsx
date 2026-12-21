import { ExpiryDays, expiryLabel } from "@/lib/expiry";
import { useT } from "@/lib/i18n";
import { Group, Select, Text } from "@mantine/core";

/** The "Expiry" row of a new credential dialog. */
export default function ExpirySelect({
  options,
  value,
  onChange,
}: {
  options: ExpiryDays[];
  value: ExpiryDays;
  onChange: (days: ExpiryDays) => void;
}) {
  const t = useT();
  const labels = options.map(expiryLabel);
  return (
    <Group justify="space-between">
      <Text>{t("Expiry")}</Text>
      <Select
        value={expiryLabel(value)}
        onChange={(label) => {
          const index = labels.indexOf(label ?? "");
          if (index !== -1) onChange(options[index]);
        }}
        data={labels}
        allowDeselect={false}
        w={{ base: 200, lg: 300 }}
      />
    </Group>
  );
}
