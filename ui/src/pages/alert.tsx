import AlertDetails from "@/components/alerts/details";
import { useRead, useSetTitle } from "@/lib/hooks";
import { PageGuard } from "mogh_ui";
import { useParams } from "react-router-dom";
import { useT } from "@/lib/i18n";

export default function Alert() {
  const t = useT();
  useSetTitle(t("Alert"));
  const id = useParams().id as string;
  const { data: alert, isPending } = useRead("GetAlert", { id });

  return (
    <PageGuard
      isPending={isPending}
      error={!alert ? t("Alert could not be found.") : undefined}
    >
      <AlertDetails alertId={id} />
    </PageGuard>
  );
}
