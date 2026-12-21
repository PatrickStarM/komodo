import { languageFromPath } from "mogh_ui";
import { MonacoEditor } from "@/components/monaco-editor";
import {
  requestErrorMessage,
  useExecute,
  useInvalidate,
  usePermissions,
  waitForUpdate,
} from "@/lib/hooks";
import { CreateModal } from "mogh_ui";
import { Stack, Text, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useMemo, useState } from "react";
import { useT } from "@/lib/i18n";

/**
 * Creates a Swarm secret or config: a name and its content. One dialog
 * for both kinds (it was two copies).
 */
export default function NewSwarmSecretOrConfig({
  kind,
  id,
}: {
  kind: "Secret" | "Config";
  id: string;
}) {
  const t = useT();
  const invalidate = useInvalidate();
  const { canExecute } = usePermissions({ type: "Swarm", id });
  const [name, setName] = useState("");
  const [data, setData] = useState("");
  const { mutateAsync: createSecret, isPending: secretPending } =
    useExecute("CreateSwarmSecret");
  const { mutateAsync: createConfig, isPending: configPending } =
    useExecute("CreateSwarmConfig");
  const create = kind === "Secret" ? createSecret : createConfig;
  const isPending = kind === "Secret" ? secretPending : configPending;
  const [waiting, setWaiting] = useState(false);

  /** Closes the dialog only once it was created. */
  const onConfirm = async () => {
    let update;
    try {
      update = await create({ swarm: id, name, data });
    } catch {
      // The execute call shows the error.
      return false;
    }
    // It is created after this answers.
    setWaiting(true);
    try {
      const done = await waitForUpdate(update);
      if (!done.success) {
        notifications.show({
          message: t(
            "Failed to create the Swarm {kind}, see the Update for details.",
            { kind: t(kind) },
          ),
          color: "red",
        });
        return false;
      }
    } catch (e) {
      notifications.show({
        message: t("Failed to follow the creation: {error}", {
          error: requestErrorMessage(e),
        }),
        color: "red",
      });
      return false;
    } finally {
      setWaiting(false);
    }
    invalidate(kind === "Secret" ? ["ListSwarmSecrets"] : ["ListSwarmConfigs"]);
    notifications.show({
      message: t("Swarm {kind} created.", { kind: t(kind) }),
      color: "green",
    });
    setName("");
    setData("");
    return true;
  };
  const language = useMemo(() => languageFromPath(name), [name]);
  return (
    <CreateModal
      modalSize="xl"
      entityType={t("Swarm {kind}", { kind: t(kind) })}
      onConfirm={onConfirm}
      disabled={!canExecute}
      loading={isPending || waiting}
      configureLabel={t("a unique name and content")}
      configSection={() => (
        <Stack>
          <TextInput
            label={t("Name")}
            autoFocus
            placeholder={kind === "Secret" ? "db_password" : "config.yaml"}
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={!name.trim() && t("Enter name")}
            maw={{ base: "100%", sm: 300 }}
          />
          <Stack gap="0.1rem">
            <Text size="sm">{t("Content")}</Text>
            <MonacoEditor
              value={data}
              onValueChange={setData}
              language={language}
              maxHeightProportion={0.4}
            />
          </Stack>
          {kind === "Secret" && (
            <Text>
              {t(
                "Note: the content is saved as entered, including any trailing newline, with its line endings as LF (the editor turns pasted CRLF line endings into LF). It cannot be viewed again after creation, but can be rotated.",
              )}
            </Text>
          )}
        </Stack>
      )}
    />
  );
}
