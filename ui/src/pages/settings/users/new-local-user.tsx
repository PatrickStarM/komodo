import { useInvalidate, useWrite } from "@/lib/hooks";
import { CreateModal } from "mogh_ui";
import { PasswordInput, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";
import { useT } from "@/lib/i18n";

export default function NewLocalUser() {
  const t = useT();
  const inv = useInvalidate();
  const { mutateAsync: create, isPending } = useWrite("CreateLocalUser", {
    onSuccess: () => {
      inv(["ListUsers"]);
      notifications.show({ message: t("Created Local User"), color: "green" });
    },
  });
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <CreateModal
      entityType={t("Local User")}
      onConfirm={() => create({ username, password }).then(() => true)}
      loading={isPending}
      configureLabel={t("login information")}
      configSection={() => (
        <>
          <TextInput
            autoFocus
            label={t("Username")}
            placeholder={t("username")}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={!username.trim() && t("Enter username")}
          />
          <PasswordInput
            label={t("Password")}
            placeholder={t("password")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!password.trim() && t("Enter password")}
          />
          <PasswordInput
            label={t("Confirm Password")}
            placeholder={t("confirm-password")}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={
              password !== confirmPassword
                ? t("Passwords don't match")
                : undefined
            }
          />
        </>
      )}
    />
  );
}
