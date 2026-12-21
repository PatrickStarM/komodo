import UpdateDetails from "@/components/updates/details";
import { useRead, useSetTitle } from "@/lib/hooks";
import { PageGuard } from "mogh_ui";
import { useParams } from "react-router-dom";
import { useT } from "@/lib/i18n";

export default function Update() {
  const t = useT();
  useSetTitle(t("Update"));
  const id = useParams().id as string;
  const { data: update, isPending } = useRead(
    "GetUpdate",
    { id },
    { refetchInterval: 10_000 },
  );

  return (
    <PageGuard
      isPending={isPending}
      error={!update ? t("Update could not be found.") : undefined}
    >
      <UpdateDetails updateId={id} />
    </PageGuard>
  );
}
