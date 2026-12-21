import { Button, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { CircleOff } from "lucide-react";
import { useState } from "react";
import { usePermissions, useWrite } from "@/lib/hooks";
import { attemptedKeyNote, removesPostQuantumKey } from "@/lib/server-identity";
import { ConfirmModal } from "mogh_ui";
import { useServer } from ".";
import { useT } from "@/lib/i18n";

export default function ConfirmServerPubkey({ id }: { id: string }) {
  const t = useT();
  const server = useServer(id);
  const { canWrite } = usePermissions({ type: "Server", id });
  // The key the dialog was opened on. Each refused login records the
  // key it tried, also while the dialog is open: the dialog keeps
  // showing the key the user read, and confirms that one.
  const [shown, setShown] = useState<string>();
  const { mutateAsync: confirm, isPending } = useWrite(
    "UpdateServerPublicKey",
    {
      onSuccess: () => {
        notifications.show({
          message: t("Confirmed Server public key"),
          color: "green",
        });
      },
    },
  );

  const attempted = server?.info.attempted_public_key;
  const key = shown ?? attempted;
  if (!server || !key) return null;

  const note = attemptedKeyNote(server.info.public_key, key);

  return (
    <>
      {/* As the button ConfirmModal renders for itself, which can't
          tell when it opens. */}
      <Button
        onClick={(e) => {
          e.stopPropagation();
          setShown(attempted);
        }}
        justify="space-between"
        w={{ base: "100%", xs: 190 }}
        miw="fit-content"
        rightSection={<CircleOff size="1rem" />}
        disabled={!canWrite || !attempted}
        color="red"
      >
        {t("Invalid Pubkey")}
      </Button>
      <ConfirmModal
        opened={shown !== undefined}
        onClose={() => setShown(undefined)}
        disabled={!canWrite}
        title={t("Confirm Public Key")}
        confirmButtonContent={t("Confirm")}
        confirmText={server.name}
        icon={<CircleOff size="1rem" />}
        topAdditonal={
          <Stack gap="xs">
            <Text c="dimmed">{t("Public Key:")}</Text>
            {/* With its fingerprint the key is longer than the dialog is wide. */}
            <Text style={{ overflowWrap: "anywhere" }}>{key}</Text>
            {note && <Text c="yellow">{note}</Text>}
            {attempted && attempted !== key && (
              <Text c="yellow">
                {t(
                  "Another key was tried since this dialog opened. Close it to see that one.",
                )}
              </Text>
            )}
          </Stack>
        }
        additional={
          <Text>
            {t("Note. May take a few moments for status to update.")}
          </Text>
        }
        onConfirm={() =>
          confirm({
            server: id,
            public_key: key,
            // The login proved no post-quantum key: confirming it takes
            // the saved one off the Server, as the note says.
            remove_post_quantum: removesPostQuantumKey(
              server.info.public_key,
              key,
            ),
          })
        }
        loading={isPending}
      >
        {t("Invalid Pubkey")}
      </ConfirmModal>
    </>
  );
}
