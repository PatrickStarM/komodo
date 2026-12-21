import { useInvalidate, useWrite } from "@/lib/hooks";
import { ICONS } from "@/lib/icons";
import { HoldOpen, RevealOnce, useHoldOpen } from "mogh_ui";
import {
  Button,
  Group,
  Modal,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  useMatches,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { useState } from "react";
import ExpirySelect from "@/components/expiry-select";
import {
  ExpiryDays,
  expiresAt,
  ONBOARDING_KEY_EXPIRY_DAYS,
} from "@/lib/expiry";
import { useT } from "@/lib/i18n";

export default function NewOnboardingKey() {
  const t = useT();
  const [opened, { open, close: _close }] = useDisclosure();
  const [name, setName] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [expires, setExpires] = useState<ExpiryDays>(1);

  const [created, setCreated] = useState<{ private_key: string }>();
  const invalidate = useInvalidate();
  const { mutate, isPending } = useWrite("CreateOnboardingKey", {
    onSuccess: ({ private_key }) => {
      notifications.show({ message: t("Onboarding Key Created") });
      invalidate(["ListOnboardingKeys"]);
      setCreated({ private_key });
    },
  });
  const create = () =>
    mutate({
      name,
      expires: expiresAt(expires),
      private_key: privateKey || undefined,
    });

  // The onboarding key shown once must not vanish on a stray click or
  // Escape: only its Done closes the dialog then, once the user said it
  // is saved (RevealOnce's confirmSaved).
  const { held, setHeld } = useHoldOpen();

  const close = () => {
    setName("");
    setPrivateKey("");
    setExpires(1);
    setCreated(undefined);
    _close();
  };

  const size = useMatches({ base: "90%", md: 500 });

  return (
    <>
      <Modal
        opened={opened}
        onClose={close}
        closeOnClickOutside={!held}
        closeOnEscape={!held}
        withCloseButton={!held}
        title={
          <Text size="lg">
            {!created && t("Create Onboarding Key")}
            {created && t("Onboarding Key Created")}
          </Text>
        }
        size={size}
      >
        <Stack>
          {!created && (
            <>
              <Group justify="space-between">
                <Text>{t("Name")}</Text>
                <TextInput
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("Optional")}
                  w={{ base: 200, lg: 300 }}
                />
              </Group>

              <Group justify="space-between">
                <Text>{t("Pre-Existing Key")}</Text>
                <PasswordInput
                  value={privateKey}
                  onChange={(e) => setPrivateKey(e.target.value)}
                  placeholder={t("Optional")}
                  description={t(
                    "PKCS#8 (PEM or base64 DER) or exactly 32 characters. Left empty, Komodo generates a key which takes Periphery v2.4 or later.",
                  )}
                  w={{ base: 200, lg: 300 }}
                />
              </Group>

              <ExpirySelect
                options={ONBOARDING_KEY_EXPIRY_DAYS}
                value={expires}
                onChange={setExpires}
              />

              <Group justify="end">
                <Button
                  variant="secondary"
                  className="gap-4"
                  onClick={create}
                  leftSection={<ICONS.Check size="1rem" />}
                  loading={isPending}
                >
                  {t("Create")}
                </Button>
              </Group>
            </>
          )}

          {created && (
            <HoldOpen.Provider value={setHeld}>
              <RevealOnce
                confirmSaved
                message={
                  <>
                    {t("Copy the onboarding key.")}{" "}
                    <b>{t("It won't be shown again.")}</b>
                  </>
                }
                values={[
                  {
                    label: t("Onboarding key"),
                    value: created.private_key,
                    monospace: true,
                  },
                ]}
                onDone={close}
              />
            </HoldOpen.Provider>
          )}
        </Stack>
      </Modal>

      <Button leftSection={<ICONS.Create size="1rem" />} onClick={open}>
        {t("New Onboarding Key")}
      </Button>
    </>
  );
}
