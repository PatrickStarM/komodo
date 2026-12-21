import { useInvalidate, useWrite } from "@/lib/hooks";
import { ICONS } from "@/lib/icons";
import { ConfirmButton } from "mogh_ui";
import { notifications } from "@mantine/notifications";
import { useT } from "@/lib/i18n";

export default function DeleteOnboardingKey({
  publicKey,
}: {
  publicKey: string;
}) {
  const t = useT();
  const invalidate = useInvalidate();
  const { mutate, isPending } = useWrite("DeleteOnboardingKey", {
    onSuccess: () => {
      invalidate(["ListOnboardingKeys"]);
      notifications.show({ message: t("Onboarding Key Deleted") });
    },
  });
  return (
    <ConfirmButton
      icon={<ICONS.Delete size="1rem" />}
      onClick={(e) => {
        e.stopPropagation();
        mutate({ public_key: publicKey });
      }}
      loading={isPending}
      confirmProps={{ variant: "filled", color: "red" }}
    >
      {t("Delete")}
    </ConfirmButton>
  );
}
