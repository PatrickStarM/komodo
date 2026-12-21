import { Button } from "@mantine/core";
import { Eye, EyeOff } from "lucide-react";
import { useDashboardPreferences } from "@/lib/hooks";
import { useT } from "@/lib/i18n";

export default function ServerShowStats() {
  const t = useT();
  const { preferences, togglePreference } = useDashboardPreferences();
  return (
    <Button
      variant="outline"
      onClick={() => togglePreference("showServerStats")}
      leftSection={
        preferences.showServerStats ? (
          <EyeOff size="1rem" />
        ) : (
          <Eye size="1rem" />
        )
      }
      w={{ base: "100%", xs: "fit-content" }}
    >
      {preferences.showServerStats
        ? t("Hide Server Stats")
        : t("Show Server Stats")}
    </Button>
  );
}
