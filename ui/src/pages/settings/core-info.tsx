import { MonacoEditor } from "@/components/monaco-editor";
import { useRead } from "@/lib/hooks";
import { ICONS } from "@/lib/icons";
import { CopyText } from "mogh_ui";
import { DividedChildren } from "mogh_ui";
import {
  ActionIcon,
  Box,
  Center,
  Group,
  Loader,
  Modal,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useT } from "@/lib/i18n";

export default function SettingsCoreInfo() {
  const t = useT();
  const info = useRead("GetCoreInfo", {}).data;
  return (
    <DividedChildren>
      <Box>
        <Text
          ff="monospace"
          fz="xl"
          className="accent-hover-light bordered-heavy"
          bdrs="sm"
          px="lg"
          py="0.5rem"
        >
          {info?.title}
        </Text>
      </Box>

      <AllInfo />

      {info?.public_key && (
        <Group gap="xs">
          <Text c="dimmed" size="lg">
            {t("Public Key:")}
          </Text>
          <CopyText
            content={info.public_key}
            label={t("public key")}
            ff="monospace"
            className="text-ellipsis accent-hover-light bordered-heavy"
          />
        </Group>
      )}
    </DividedChildren>
  );
}

function AllInfo() {
  const t = useT();
  const [opened, { open, close }] = useDisclosure();
  const info = useRead("GetCoreInfo", {}).data;
  return (
    <Box>
      <Modal
        opened={opened}
        onClose={close}
        title={<Text size="xl">{t("Core Info")}</Text>}
        size="xl"
      >
        {info ? (
          <MonacoEditor
            value={JSON.stringify(info, undefined, 2)}
            language="json"
            readOnly
          />
        ) : (
          <Center h="20vh">
            <Loader size="xl" />
          </Center>
        )}
      </Modal>

      <ActionIcon onClick={open} size="lg">
        <ICONS.Info size="1rem" />
      </ActionIcon>
    </Box>
  );
}
