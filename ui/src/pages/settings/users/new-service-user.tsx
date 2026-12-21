import { useInvalidate, useWrite } from "@/lib/hooks";
import { CreateModal } from "mogh_ui";
import { TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";
import { useT } from "@/lib/i18n";

export default function NewServiceUser() {
  const t = useT();
  const inv = useInvalidate();
  const { mutateAsync: create, isPending } = useWrite("CreateServiceUser", {
    onSuccess: () => {
      inv(["ListUsers"]);
      notifications.show({ message: t("Created Service User"), color: "green" });
    },
  });
  const [username, setUsername] = useState("");

  return (
    <CreateModal
      entityType={t("Service User")}
      onConfirm={() => create({ username, description: "" }).then(() => true)}
      loading={isPending}
      configureLabel={t("a unique username")}
      configSection={() => (
        <>
          <TextInput
            autoFocus
            placeholder={t("username")}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={!username.trim() && t("Enter username")}
          />
        </>
      )}
    />
  );
}
