import { useDashboardPreferences } from "@/lib/hooks";
import { ICONS } from "@/lib/icons";
import { Button } from "@mantine/core";
import { useT } from "@/lib/i18n";

export default function ShowTables() {
  const t = useT();
  const { preferences, togglePreference } = useDashboardPreferences();
  return (
    <Button
      variant="outline"
      onClick={() => togglePreference("showTables")}
      leftSection={
        preferences.showTables ? (
          <ICONS.Dashboard size="1rem" />
        ) : (
          <ICONS.Table size="1rem" />
        )
      }
      w={{ base: "100%", xs: "fit-content" }}
    >
      {preferences.showTables ? t("Show Dashboard") : t("Show Tables")}
    </Button>
  );
}
