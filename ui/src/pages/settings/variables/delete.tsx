import { useInvalidate, useWrite } from "@/lib/hooks";
import { ICONS } from "@/lib/icons";
import { ConfirmButton } from "mogh_ui";
import { notifications } from "@mantine/notifications";
import { useT } from "@/lib/i18n";

export default function DeleteVariable({
  name,
  disabled,
}: {
  name: string;
  disabled: boolean;
}) {
  const t = useT();
  const invalidate = useInvalidate();
  const { mutate, isPending } = useWrite("DeleteVariable", {
    onSuccess: () => {
      invalidate(["ListVariables"]);
      notifications.show({ message: t("Variable Deleted") });
    },
  });
  return (
    <ConfirmButton
      icon={<ICONS.Delete size="1rem" />}
      onClick={(e) => {
        e.stopPropagation();
        mutate({ name });
      }}
      loading={isPending}
      disabled={disabled}
      confirmProps={{ variant: "filled", color: "red" }}
    >
      {t("Delete")}
    </ConfirmButton>
  );
}
