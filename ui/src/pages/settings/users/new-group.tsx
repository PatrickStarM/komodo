import { useInvalidate, useWrite } from "@/lib/hooks";
import { CreateModal } from "mogh_ui";
import { TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";
import { useT } from "@/lib/i18n";

export default function NewUserGroup() {
  const t = useT();
  const inv = useInvalidate();
  const { mutateAsync: create, isPending } = useWrite("CreateUserGroup", {
    onSuccess: () => {
      inv(["ListUserGroups"]);
      notifications.show({ message: t("Created User Group"), color: "green" });
    },
  });
  const [name, setName] = useState("");
  return (
    <CreateModal
      entityType={t("User Group")}
      onConfirm={() => create({ name }).then(() => true)}
      loading={isPending}
      configSection={() => (
        <>
          <TextInput
            autoFocus
            placeholder={t("group-name")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            // onKeyDown={(e) => {
            //   if (!name) {
            //     return;
            //   }
            //   if (e.key === "Enter") {
            //     create({});
            //   }
            // }}
            error={!name.trim() && t("Enter name")}
          />
        </>
      )}
    />
  );
}
