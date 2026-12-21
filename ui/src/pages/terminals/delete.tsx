import { useTerminalTargetPermissions, useWrite } from "@/lib/hooks";
import { ICONS } from "@/lib/icons";
import { ConfirmButton } from "mogh_ui";
import { ButtonProps } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { Types } from "komodo_client";
import { useNavigate } from "react-router-dom";
import { useT } from "@/lib/i18n";

export default function DeleteTerminal({
  target,
  terminal,
  refetch,
  navTo,
  ...buttonProps
}: {
  target: Types.TerminalTarget;
  terminal: string;
  refetch?: () => void;
  navTo?: string;
} & ButtonProps) {
  const t = useT();
  const nav = useNavigate();
  const { canWrite } = useTerminalTargetPermissions(target);
  const { mutate, isPending } = useWrite("DeleteTerminal", {
    onSuccess: () => {
      refetch?.();
      notifications.show({
        message: t("Deleted Terminal '{name}'", { name: terminal }),
        color: "green",
      });
      navTo && nav(navTo);
    },
  });
  return (
    <ConfirmButton
      icon={<ICONS.Delete size="1rem" />}
      onClick={() => mutate({ target, terminal })}
      w={160}
      disabled={!canWrite}
      loading={isPending}
      confirmProps={{ variant: "filled", color: "red" }}
      {...buttonProps}
    >
      {t("Delete")}
    </ConfirmButton>
  );
}
