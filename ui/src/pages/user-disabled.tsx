import { useUser } from "@/lib/hooks";
import { Button, Center, Paper, Stack, Text } from "@mantine/core";
import { LogOut, UserX } from "lucide-react";
import { MoghAuth } from "komodo_client";
import { clearLocalDrafts } from "@/lib/utils";
import { useT } from "@/lib/i18n";

export default function UserDisabled() {
  const t = useT();
  const user_id = useUser().data?._id?.$oid;
  return (
    <Center h="70vh">
      <Paper bdrs="md" p="xl">
        <Stack justify="center" align="center">
          <UserX size="2rem" />
          <Text fz="h2">{t("User Not Enabled")}</Text>
          <Button
            variant="filled"
            color="red"
            leftSection={<LogOut size="1rem" />}
            onClick={() => {
              if (user_id) {
                MoghAuth.LOGIN_TOKENS.remove(user_id);
                clearLocalDrafts({ userIds: [user_id] });
              }
              location.reload();
            }}
          >
            {t("Log Out")}
          </Button>
        </Stack>
      </Paper>
    </Center>
  );
}
