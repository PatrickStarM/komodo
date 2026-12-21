import { useInvalidate, useWrite } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { CreateModal } from "mogh_ui";
import { TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";

export default function NewTag() {
  const t = useT();
  const invalidate = useInvalidate();
  const [name, setName] = useState("");
  const { mutateAsync: create, isPending } = useWrite("CreateTag", {
    onSuccess: () => {
      invalidate(["ListTags"], ["GetTag"]);
      notifications.show({ message: t("Tag Created") });
      setName("");
    },
  });
  return (
    <CreateModal
      entityType="Tag"
      onConfirm={() => create({ name }).then(() => true)}
      disabled={false}
      loading={isPending}
      openShiftKeyListener="N"
      configSection={() => (
        <>
          <TextInput
            autoFocus
            placeholder="tag-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={!name.trim() && t("Enter name")}
          />
        </>
      )}
    />
  );
}
