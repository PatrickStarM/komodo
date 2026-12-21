import { ActionIcon, Menu, Tooltip } from "@mantine/core";
import { Check, Languages } from "lucide-react";
import { LANGUAGES, useI18n } from "@/lib/i18n";

/**
 * Switches the UI language. The choice is stored in localStorage
 * (`komodo.language`) and remembered across sessions.
 */
export default function LanguageSelector() {
  const { language, setLanguage, t } = useI18n();
  return (
    <Menu position="bottom-end" width={160} withinPortal>
      <Menu.Target>
        <Tooltip label={t("Language")}>
          <ActionIcon
            variant="subtle"
            color="gray"
            size="lg"
            aria-label={t("Language")}
          >
            <Languages size="1.1rem" />
          </ActionIcon>
        </Tooltip>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>{t("Language")}</Menu.Label>
        {LANGUAGES.map((item) => (
          <Menu.Item
            key={item.value}
            onClick={() => setLanguage(item.value)}
            leftSection={
              <Check
                size="1rem"
                style={{ visibility: language === item.value ? "visible" : "hidden" }}
              />
            }
          >
            {item.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
