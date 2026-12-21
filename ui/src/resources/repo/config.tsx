import { linksGroup } from "@/components/config/links";
import { WEBHOOK_SECRET_FIELD } from "@/components/webhook/secret";
import { webhookPath } from "@/lib/webhook";
import {
  useWebhookIdOrName,
  useWebhookIntegrations,
  useWrite,
  useLocalDraft,
  useConfigCanWrite,
} from "@/lib/hooks";
import { Config, ConfigItem } from "mogh_ui";
import { Types } from "komodo_client";
import ResourceLink from "@/resources/link";
import ResourceSelector from "@/resources/selector";
import { Group, Stack, Text } from "@mantine/core";
import { ProviderSelectorConfig } from "@/components/config/provider-selector";
import { AccountSelectorConfig } from "@/components/config/account-selector";
import SecretsSearch from "@/components/config/secrets-search";
import { MonacoEditor } from "@/components/monaco-editor";
import SystemCommand from "@/components/config/system-command";
import { ReactNode } from "react";
import CopyWebhookUrl from "@/components/webhook/copy-url";
import { renderOnlyFields } from "@/lib/utils";
import WebhookBuilder from "@/components/webhook/builder";
import { useFullRepo } from ".";
import { useT } from "@/lib/i18n";

export default function RepoConfig({
  id,
  titleOther,
}: {
  id: string;
  titleOther?: ReactNode;
}) {
  const t = useT();
  const canWrite = useConfigCanWrite({ type: "Repo", id });
  const repo = useFullRepo(id);
  const config = repo?.config;
  const name = repo?.name;
  const [update, setUpdate] = useLocalDraft<Partial<Types.RepoConfig>>({
    key: `repo-${id}-update-v1`,
    defaultValue: {},
    readOnly: !canWrite,
  });
  const { mutateAsync } = useWrite("UpdateRepo");
  const { getIntegration } = useWebhookIntegrations();
  const [idOrName] = useWebhookIdOrName();

  if (!config) return null;

  // `canWrite` includes `ui_write_disabled` (also for admins).
  const disabled = !canWrite;

  const gitProvider = update.git_provider ?? config.git_provider;
  const webhookIntegration = getIntegration(gitProvider);

  return (
    <Config
      titleOther={titleOther}
      disabled={disabled}
      original={config}
      update={update}
      setUpdate={setUpdate}
      onSave={() => mutateAsync({ id, config: update })}
      groups={{
        "": [
          {
            label: t("Server"),
            labelHidden: true,
            fields: {
              server_id: (server_id, set) => {
                return (
                  <ConfigItem
                    label={
                      server_id ? (
                        <Group fz="h3">
                          {t("Server:")}
                          <ResourceLink
                            type="Server"
                            id={server_id}
                            fz="h3"
                            iconSize="1.2rem"
                          />
                        </Group>
                      ) : (
                        t("Select Server")
                      )
                    }
                    description={t("Select the Server to clone on. Optional.")}
                  >
                    <ResourceSelector
                      type="Server"
                      selected={server_id}
                      onSelect={(server_id) => set({ server_id })}
                      disabled={disabled}
                      clearable
                    />
                  </ConfigItem>
                );
              },
            },
          },
          {
            label: t("Builder"),
            labelHidden: true,
            fields: {
              builder_id: (builder_id, set) => {
                return (
                  <ConfigItem
                    label={
                      builder_id ? (
                        <Group fz="h3">
                          {t("Builder:")}
                          <ResourceLink
                            type="Builder"
                            id={builder_id}
                            fz="h3"
                            iconSize="1.2rem"
                          />
                        </Group>
                      ) : (
                        t("Select Builder")
                      )
                    }
                    description={t(
                      "Select the Builder to build with. Optional.",
                    )}
                  >
                    <ResourceSelector
                      type="Builder"
                      selected={builder_id}
                      onSelect={(builder_id) => set({ builder_id })}
                      disabled={disabled}
                      clearable
                    />
                  </ConfigItem>
                );
              },
            },
          },
          {
            label: t("Source"),
            fields: {
              git_provider: (provider, set) => {
                const https = update.git_https ?? config.git_https;
                return (
                  <ProviderSelectorConfig
                    accountType="git"
                    selected={provider}
                    disabled={disabled}
                    onSelect={(git_provider) => set({ git_provider })}
                    https={https}
                    onHttpsSwitch={() => set({ git_https: !https })}
                  />
                );
              },
              git_account: (account, set) => (
                <AccountSelectorConfig
                  id={update.builder_id ?? config.builder_id ?? undefined}
                  accountType="git"
                  type="Builder"
                  provider={update.git_provider ?? config.git_provider}
                  selected={account}
                  onSelect={(git_account) => set({ git_account })}
                  disabled={disabled}
                  placeholder={t("None")}
                />
              ),
              repo: {
                placeholder: t("Enter repo"),
                description: t(
                  "The repo path on the provider. {namespace}/{repo_name}",
                ),
              },
              branch: {
                placeholder: t("Enter branch"),
                description: t("Select a custom branch, or default to 'main'."),
              },
              commit: {
                label: t("Commit Hash"),
                placeholder: t("Input commit hash"),
                description: t(
                  "Optional. Switch to a specific commit hash after cloning the branch.",
                ),
              },
            },
          },
          {
            label: t("Path"),
            labelHidden: true,
            fields: {
              path: {
                label: t("Clone Path"),
                placeholder: "/clone/path/on/host",
                description: (
                  <Stack gap="0">
                    <Text>
                      {t(
                        "Explicitly specify the folder on the host to clone the repo in.",
                      )}
                    </Text>
                    <Text>
                      {t(
                        "If relative path (no leading '/'), relative to {path}",
                        { path: "$root_directory/repos/" + repo.name },
                      )}
                    </Text>
                  </Stack>
                ),
              },
            },
          },
          {
            label: t("Environment"),
            description: t(
              "Write these variables to a .env-formatted file at the specified path before on_clone / on_pull are run.",
            ),
            fields: {
              environment: (env, set) => (
                <Stack gap="xs">
                  <SecretsSearch
                    server={update.server_id ?? config.server_id}
                  />
                  <MonacoEditor
                    value={env || "  # VARIABLE = value\n"}
                    onValueChange={(environment) => set({ environment })}
                    language="key_value"
                    readOnly={disabled}
                  />
                </Stack>
              ),
              env_file_path: {
                description: t(
                  "The path to write the file to, relative to the root of the repo.",
                ),
                placeholder: ".env",
              },
              // skip_secret_interp: true,
            },
          },
          {
            label: t("On Clone"),
            description: t(
              "Execute a shell command after cloning the repo. The given Cwd is relative to repo root.",
            ),
            fields: {
              on_clone: (value, set) => (
                <SystemCommand
                  value={value}
                  set={(value) => set({ on_clone: value })}
                  disabled={disabled}
                />
              ),
            },
          },
          {
            label: t("On Pull"),
            description: t(
              "Execute a shell command after pulling the repo. The given Cwd is relative to repo root.",
            ),
            fields: {
              on_pull: (value, set) => (
                <SystemCommand
                  value={value}
                  set={(value) => set({ on_pull: value })}
                  disabled={disabled}
                />
              ),
            },
          },
          {
            label: t("Webhooks"),
            description: t(
              "Copy the webhook given here, and configure your {provider}-style repo provider to send webhooks to Komodo",
              { provider: webhookIntegration },
            ),
            fields: {
              ...renderOnlyFields({
                Guard: () => {
                  if (update.branch ?? config.branch) {
                    return null;
                  }
                  return (
                    <ConfigItem label={t("Configure Branch")}>
                      <Text>
                        {t("Must configure Branch before webhooks will work.")}
                      </Text>
                    </ConfigItem>
                  );
                },
                Builder: () => <WebhookBuilder gitProvider={gitProvider} />,
                Pull: () => (
                  <CopyWebhookUrl
                    label={t("Webhook URL - Pull")}
                    integration={webhookIntegration}
                    path={webhookPath("repo", { idOrName, id, name }, "pull")}
                  />
                ),
                Clone: () => (
                  <CopyWebhookUrl
                    label={t("Webhook URL - Clone")}
                    integration={webhookIntegration}
                    path={webhookPath("repo", { idOrName, id, name }, "clone")}
                  />
                ),
                Build: () => (
                  <CopyWebhookUrl
                    label={t("Webhook URL - Build")}
                    integration={webhookIntegration}
                    path={webhookPath("repo", { idOrName, id, name }, "build")}
                  />
                ),
              }),
              webhook_enabled: true,
              webhook_secret: WEBHOOK_SECRET_FIELD,
            },
          },
          linksGroup<Types.RepoConfig>(disabled),
        ],
      }}
    />
  );
}
