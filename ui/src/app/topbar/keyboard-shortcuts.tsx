import { useSettingsView } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import {
  ActionIcon,
  Divider,
  Group,
  Kbd,
  Modal,
  SimpleGrid,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Keyboard } from "lucide-react";
import { useShiftKeyListener } from "mogh_ui";
import { useNavigate } from "react-router-dom";

export default function KeyboardShortcuts() {
  const t = useT();
  const [opened, { open, close }] = useDisclosure();
  const nav = useNavigate();
  const [, setSettingsView] = useSettingsView();

  useShiftKeyListener("H", () => nav("/"));
  useShiftKeyListener("G", () => nav("/servers"));
  useShiftKeyListener("Z", () => nav("/stacks"));
  useShiftKeyListener("D", () => nav("/deployments"));
  useShiftKeyListener("B", () => nav("/builds"));
  useShiftKeyListener("R", () => nav("/repos"));
  useShiftKeyListener("P", () => nav("/procedures"));
  useShiftKeyListener("X", () => nav("/terminals"));
  // Shift + C clears the filter tags (`TagsFilter`).
  useShiftKeyListener("E", () => nav("/schedules"));
  useShiftKeyListener("V", () => {
    setSettingsView("Variables");
    nav("/settings");
  });

  return (
    <>
      <Modal
        opened={opened}
        onClose={close}
        title={<Text size="xl">{t("Keyboard Shortcuts")}</Text>}
        size="lg"
      >
        <SimpleGrid cols={2} p="md" bg="accent.1">
          <KeyboardShortcut label={t("Save")} keys={["Meta", "Enter"]} />
          <KeyboardShortcut label={t("New")} keys={["Shift", "N"]} />
          <KeyboardShortcut label={t("Go Home")} keys={["Shift", "H"]} />

          <KeyboardShortcut label={t("Go to Servers")} keys={["Shift", "G"]} />
          <KeyboardShortcut label={t("Go to Stacks")} keys={["Shift", "Z"]} />
          <KeyboardShortcut
            label={t("Go to Deployments")}
            keys={["Shift", "D"]}
          />
          <KeyboardShortcut label={t("Go to Builds")} keys={["Shift", "B"]} />
          <KeyboardShortcut label={t("Go to Repos")} keys={["Shift", "R"]} />
          <KeyboardShortcut
            label={t("Go to Procedures")}
            keys={["Shift", "P"]}
          />
          <KeyboardShortcut
            label={t("Go to Variables")}
            keys={["Shift", "V"]}
          />
          <KeyboardShortcut
            label={t("Go to Terminals")}
            keys={["Shift", "X"]}
          />
          <KeyboardShortcut
            label={t("Go to Schedules")}
            keys={["Shift", "E"]}
          />

          <KeyboardShortcut label={t("Search")} keys={["Shift", "S"]} />
          <KeyboardShortcut
            label={t("Add Filter Tag")}
            keys={["Shift", "T"]}
          />
          <KeyboardShortcut
            label={t("Clear Filter Tags")}
            keys={["Shift", "C"]}
            divider={false}
          />
        </SimpleGrid>
      </Modal>

      <ActionIcon
        size="xl"
        variant="subtle"
        c="inherit"
        visibleFrom="lg"
        onClick={open}
      >
        <Keyboard size="1.3rem" />
      </ActionIcon>
    </>
  );
}

function KeyboardShortcut({
  label,
  keys,
  divider = true,
}: {
  label: string;
  keys: string[];
  divider?: boolean;
}) {
  return (
    <>
      <Text>{label}</Text>
      <Group gap="xs">
        {keys.map((key) => (
          <Kbd key={key}>{key}</Kbd>
        ))}
      </Group>

      {divider && <Divider style={{ gridColumn: "1 / -1" }} />}
    </>
  );
}
