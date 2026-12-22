import { ExpiryDays } from "@/lib/expiry";
import { useT } from "@/lib/i18n";
import { Group, Select, Text } from "@mantine/core";

/** The "Expiry" row of a new credential dialog. */
function expiryDisplay(days: ExpiryDays, t: (key: string, vars?: Record<string, string | number>) => string) {
  if (days === null) return t("Never expires");
  if (days % 365 === 0) {
    return t("{count} year(s)", { count: days / 365 });
  }
  return t("{count} day(s)", { count: days });
}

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
  const labels = options.map((days) => expiryDisplay(days, t));
  return (
    <Group justify="space-between">
      <Text>{t("Expiry")}</Text>
      <Select
        value={expiryDisplay(value, t)}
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
