import { deployTargetGroups } from "@/components/config/deploy-target";
import { linksGroup } from "@/components/config/links";
import { WEBHOOK_SECRET_FIELD } from "@/components/webhook/secret";
import { webhookPath } from "@/lib/webhook";
import {
  useRead,
  useWebhookIdOrName,
  useWebhookIntegrations,
  useWrite,
  useLocalDraft,
  useConfigCanWrite,
} from "@/lib/hooks";
import { multiSelectStyles, renderOnlyFields } from "@/lib/utils";
import { ICONS } from "@/lib/icons";
import {
  Config,
  ConfigGroupArgs,
  ConfigProps,
  ConfigItem,
  ConfigList,
  ConfigSwitch,
} from "mogh_ui";
import {
  ActionIcon,
  Button,
  Group,
  MultiSelect,
  Select,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useLocalStorage } from "@mantine/hooks";
import { Types } from "komodo_client";
import { ShowHideButton } from "mogh_ui";
import SecretsSearch from "@/components/config/secrets-search";
import { MonacoEditor } from "@/components/monaco-editor";
import { EnableSwitch } from "mogh_ui";
import StackConfigFiles from "./config-files";
import SystemCommand from "@/components/config/system-command";
import { Link } from "react-router-dom";
import AddExtraArg from "@/components/config/add-extra-arg";
import { InputList } from "mogh_ui";
import { ProviderSelectorConfig } from "@/components/config/provider-selector";
import { AccountSelectorConfig } from "@/components/config/account-selector";
import LinkedRepo from "@/components/config/linked-repo";
import { DEFAULT_STACK_FILE_CONTENTS, useFullStack } from "..";
import { ReactNode } from "react";
import WebhookBuilder from "@/components/webhook/builder";
import CopyWebhookUrl from "@/components/webhook/copy-url";
import { useT } from "@/lib/i18n";

type StackMode = "UI Defined" | "Files On Server" | "Git Repo" | undefined;
const STACK_MODES = ["UI Defined", "Files On Server", "Git Repo"] as const;

export function getStackMode(
  update: Partial<Types.StackConfig>,
  config: Types.StackConfig,
): StackMode {
  if (update.files_on_host ?? config.files_on_host) return "Files On Server";
  if (
    (update.linked_repo ?? config.linked_repo) ||
    (update.repo ?? config.repo)
  )
    return "Git Repo";
  if (update.file_contents ?? config.file_contents) return "UI Defined";
  return undefined;
}

export default function StackConfig({
  id,
  titleOther,
}: {
  id: string;
  titleOther: ReactNode;
}) {
  const t = useT();
  const [show, setShow] = useLocalStorage({
    key: `stack-${id}-show`,
    defaultValue: {
      file: true,
      env: true,
      webhooks: true,
    },
  });
  const canWrite = useConfigCanWrite({ type: "Stack", id });
  const stack = useFullStack(id);
  // The services to pick from: the deployed ones, and the ones the
  // latest files declare, so a service just added to the files can be
  // configured before it is deployed.
  const allServices = [
    ...new Set(
      [
        ...(stack?.info?.deployed_services ?? []),
        ...(stack?.info?.latest_services ?? []),
      ].map((s) => s.service_name),
    ),
  ].sort();
  const config = stack?.config;
  const name = stack?.name;
  const swarmsExist = useRead("ListSwarms", {}).data?.length ? true : false;
  const [update, setUpdate] = useLocalDraft<Partial<Types.StackConfig>>({
    key: `stack-${id}-update-v1`,
    defaultValue: {},
    readOnly: !canWrite,
  });
  const { mutateAsync } = useWrite("UpdateStack");
  const { getIntegration } = useWebhookIntegrations();
  const [idOrName] = useWebhookIdOrName();

  if (!config) return null;

  // `canWrite` includes `ui_write_disabled` (also for admins).
  const disabled = !canWrite;

  const runBuild = update.run_build ?? config.run_build;
  const autoOrPollUpdates =
    (update.auto_update ?? config.auto_update) ||
    (update.poll_for_updates ?? config.poll_for_updates);

  const mode = getStackMode(update, config);

  const gitProvider = update.git_provider ?? config.git_provider;
  const webhookIntegration = getIntegration(gitProvider);

  const setMode = (mode: StackMode) => {
    if (mode === "Files On Server") {
      setUpdate({ ...update, files_on_host: true });
    } else if (mode === "Git Repo") {
      setUpdate({
        ...update,
        files_on_host: false,
        repo: update.repo || config.repo || "namespace/repo",
      });
    } else if (mode === "UI Defined") {
      setUpdate({
        ...update,
        files_on_host: false,
        repo: "",
        file_contents:
          update.file_contents ||
          config.file_contents ||
          DEFAULT_STACK_FILE_CONTENTS,
      });
    } else if (mode === undefined) {
      setUpdate({
        ...update,
        files_on_host: false,
        repo: "",
        file_contents: "",
      });
    }
  };

  let groups: ConfigProps<Types.StackConfig>["groups"] = {};

  const currSwarmId = update.swarm_id ?? config.swarm_id;
  const currServerId = update.server_id ?? config.server_id;

  const swarmServerGroup = deployTargetGroups<Types.StackConfig>({
    disabled,
    swarmsExist,
    swarmId: currSwarmId,
    serverId: currServerId,
  });

  const chooseMode: ConfigGroupArgs<Types.StackConfig> = {
    label: t("Choose Mode"),
    labelHidden: true,
    fields: {
      server_id: () => {
        return (
          <ConfigItem
            label={t("Choose Mode")}
            description={t(
              "Will the file contents be defined in UI, stored on the server, or pulled from a git repo?",
            )}
          >
            <Select
              w="fit-content"
              placeholder={t("Choose Mode")}
              value={mode}
              onChange={(mode) => mode && setMode(mode as StackMode)}
              disabled={disabled}
              data={STACK_MODES.map((mode) => ({
                value: mode,
                label: t(mode),
              }))}
            />
          </ConfigItem>
        );
      },
    },
  };

  const environment: ConfigGroupArgs<Types.StackConfig> = {
    label: t("Environment"),
    description: t(
      "Pass these variables to the docker {command} command",
      { command: currSwarmId ? "stack" : "compose" },
    ),
    actions: (
      <ShowHideButton
        show={show.env}
        setShow={(env) => setShow({ ...show, env })}
      />
    ),
    contentHidden: !show.env,
    fields: {
      environment: (env, set) => (
        <Stack>
          <SecretsSearch server={update.server_id ?? config.server_id} />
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
          "The path to write the file to, relative to the 'Run Directory'.",
        ),
        placeholder: ".env",
      },
      additional_env_files:
        (mode === "Files On Server" || mode === "Git Repo") &&
        ((values, set) => {
          // Plain paths are the older format (eg. in a saved draft).
          const entries: (Types.AdditionalEnvFile | string)[] = values ?? [];
          const files = entries.map((v) =>
            typeof v === "string" ? { path: v, track: true } : v,
          );
          return (
            <ConfigItem label={t("Additional Env Files")}>
              <Stack>
                {files.map((file, i) => (
                  <Group key={i}>
                    <TextInput
                      value={file.path || ""}
                      onChange={(e) => {
                        set({
                          additional_env_files: files.map((v, index) =>
                            i === index
                              ? {
                                  path: e.target.value,
                                  track: file.track ?? true,
                                }
                              : v,
                          ),
                        });
                      }}
                      placeholder=".env"
                      disabled={disabled}
                      w={400}
                      maw="100%"
                    />
                    <Group>
                      <EnableSwitch
                        label={t("Track")}
                        checked={file.track ?? true}
                        onCheckedChange={(track) => {
                          set({
                            additional_env_files: files.map((v, index) =>
                              i === index ? { ...v, track } : v,
                            ),
                          });
                        }}
                        disabled={disabled}
                        id={`track-${i}`}
                      />
                    </Group>
                    {!disabled && (
                      <ActionIcon
                        aria-label={t("Remove env file")}
                        color="red"
                        onClick={() => {
                          set({
                            additional_env_files: files.filter(
                              (_, idx) => idx !== i,
                            ),
                          });
                        }}
                      >
                        <ICONS.Remove size="1rem" />
                      </ActionIcon>
                    )}
                  </Group>
                ))}
                {!disabled && (
                  <Button
                    onClick={() => {
                      set({
                        additional_env_files: [
                          ...files,
                          { path: "", track: true },
                        ],
                      });
                    }}
                    leftSection={<ICONS.Add size="1rem" />}
                    w={{ base: "85%", lg: 400 }}
                  >
                    {t("Add Env File")}
                  </Button>
                )}
                <Text c="dimmed" fz="sm">
                  {t(
                    "Add additional env files to pass with '--env-file'. Relative to the 'Run Directory'. Uncheck 'Track' for externally managed files (e.g., sops decrypted).",
                  )}
                </Text>
              </Stack>
            </ConfigItem>
          );
        }),
    },
  };

  const configFiles: ConfigGroupArgs<Types.StackConfig> = {
    label: t("Config Files"),
    labelHidden: true,
    fields: {
      config_files: (value, set) => (
        <ConfigItem
          label={t("Config Files")}
          description={t(
            "Add other config files to associate with the Stack, and edit in the UI. Relative to 'Run Directory'.",
          )}
        >
          <StackConfigFiles
            services={allServices}
            value={value}
            set={set}
            disabled={disabled}
          />
        </ConfigItem>
      ),
    },
  };

  const auto_update = update.auto_update ?? config.auto_update ?? false;

  const generalCommon: ConfigGroupArgs<Types.StackConfig>[] = [
    {
      label: t("Auto Update"),
      labelHidden: true,
      fields: {
        poll_for_updates: (poll, set) => {
          return (
            <ConfigSwitch
              label={t("Poll for Updates")}
              description={t(
                "Check for updates to the image during Global Auto Update.",
              )}
              value={auto_update || poll}
              onCheckedChange={(poll_for_updates) => set({ poll_for_updates })}
              disabled={disabled || auto_update}
            />
          );
        },
        auto_update_skip_services: (values, set) =>
          autoOrPollUpdates && (
            <ConfigItem
              label={t("Ignore Services During Auto Update")}
              description={t(
                "Services listed here are skipped only during Global Auto Update checks. Manual checks still include all services.",
              )}
            >
              <MultiSelect
                leftSection={<ICONS.Service size="1rem" />}
                placeholder={
                  values?.length ? t("Add services") : t("Select services")
                }
                value={values}
                data={allServices}
                onChange={(auto_update_skip_services) =>
                  set({ auto_update_skip_services })
                }
                disabled={disabled}
                w="fit-content"
                maw={{ base: "100%", xs: 400 }}
                styles={multiSelectStyles()}
                searchable
                clearable
              />
            </ConfigItem>
          ),
        auto_update: {
          description: t(
            "Trigger a redeploy if a newer image is found. The redeploy always pulls, regardless of Pre Pull Images.",
          ),
        },
        auto_update_all_services: (value, set) => {
          return (
            <ConfigSwitch
              label={t("Full Stack Auto Update")}
              description={t(
                "Always redeploy full stack instead of just specific services with update.",
              )}
              value={value}
              onCheckedChange={(auto_update_all_services) =>
                set({ auto_update_all_services })
              }
              disabled={disabled || !auto_update}
            />
          );
        },
      },
    },
    {
      label: t("Alerts"),
      labelHidden: true,
      fields: {
        send_alerts: {
          label: t("Send State Change Alerts"),
          description: currSwarmId
            ? t(
                "Send an alert when the stack is deployed to or removed from the Swarm.",
              )
            : t(
                "Send an alert when the stack state changes (containers starting, stopping, crashing).",
              ),
        },
        send_unhealthy_alerts: {
          description: currSwarmId
            ? t(
                "Send an alert when a service's tasks don't match their desired state.",
              )
            : t(
                "Send an alert when a service's container is running, but failing its healthcheck.",
              ),
        },
      },
    },
    linksGroup<Types.StackConfig>(disabled),
  ];

  const advanced: ConfigGroupArgs<Types.StackConfig>[] = [
    {
      label: t("Project Name"),
      labelHidden: true,
      fields: {
        project_name: {
          placeholder: t("Compose project name"),
          description: t(
            "Optionally set a different compose project name. If importing existing stack, this should match the compose project name on your host.",
          ),
        },
      },
    },
    {
      label: t("Ignore Services"),
      labelHidden: true,
      fields: {
        ignore_services: (values, set) => (
          <ConfigItem
            label={t("Ignore Services")}
            description={t(
              "If your compose file has init services that exit early, ignore them here so your stack will report the correct health.",
            )}
          >
            <MultiSelect
              leftSection={<ICONS.Service size="1rem" />}
              placeholder={
                values?.length ? t("Add services") : t("Select services")
              }
              value={values}
              data={allServices}
              onChange={(ignore_services) => set({ ignore_services })}
              disabled={disabled}
              w="fit-content"
              maw={{ base: "100%", xs: 400 }}
              styles={multiSelectStyles()}
              searchable
              clearable
            />
          </ConfigItem>
        ),
      },
    },
    {
      label: t("Pull Images"),
      labelHidden: true,
      fields: {
        registry_provider: (provider, set) => {
          return (
            <ProviderSelectorConfig
              description={t(
                "Login to a registry for private image access.",
              )}
              accountType="docker"
              selected={provider}
              disabled={disabled}
              onSelect={(registry_provider) => set({ registry_provider })}
            />
          );
        },
        registry_account: (value, set) => {
          const server_id = update.server_id || config.server_id;
          const provider = update.registry_provider ?? config.registry_provider;
          if (!provider) {
            return null;
          }
          return (
            <AccountSelectorConfig
              id={server_id}
              type={server_id ? "Server" : "None"}
              accountType="docker"
              provider={provider}
              selected={value}
              onSelect={(registry_account) => set({ registry_account })}
              disabled={disabled}
              placeholder={t("None")}
            />
          );
        },
        auto_pull: {
          label: t("Pre Pull Images"),
          hidden: !!currSwarmId,
          description: t(
            "Run 'docker compose pull --ignore-buildable' before redeploying the Stack. Services with a 'build' section are skipped. Otherwise, use 'pull_policy' in docker compose file. Auto Update always pulls, regardless of this setting.",
          ),
        },
      },
    },
    {
      label: t("Build Images"),
      hidden: !!currSwarmId,
      labelHidden: true,
      fields: {
        run_build: {
          label: t("Pre Build Images"),
          description: t(
            "Run 'docker compose build' before redeploying the Stack. Otherwise, can use '--build' as an Extra Arg.",
          ),
        },
        build_extra_args: (value, set) =>
          runBuild && (
            <ConfigItem
              label={t("Build Extra Args")}
              description={t(
                "Add extra args inserted after 'docker compose build'",
              )}
            >
              {!disabled && (
                <AddExtraArg
                  type="StackBuild"
                  onSelect={(suggestion) =>
                    set({
                      build_extra_args: [
                        ...(update.build_extra_args ??
                          config.build_extra_args ??
                          []),
                        suggestion,
                      ],
                    })
                  }
                  disabled={disabled}
                />
              )}
              <InputList
                field="build_extra_args"
                values={value ?? []}
                set={set}
                disabled={disabled}
                placeholder="--extra-arg=value"
              />
            </ConfigItem>
          ),
      },
    },
    {
      label: t("Destroy"),
      labelHidden: true,
      fields: {
        force_recreate: {
          label: t("Force Recreate"),
          description: currSwarmId
            ? t(
                "Run 'docker service update --force' on every service after the deploy, restarting them (rolling) even when their spec is unchanged.",
              )
            : t(
                "Add '--force-recreate' to 'docker compose up', recreating the containers even when the compose config and images are unchanged. Unlike Destroy Before Deploy, the network and anonymous volumes are kept.",
              ),
        },
        destroy_before_deploy: {
          label: t("Destroy Before Deploy"),
          description: currSwarmId
            ? t("Run 'docker stack rm' before redeploying the Stack.")
            : t(
                "Run 'docker compose down' before redeploying the Stack. Note: a partial (per service) deploy removes just the given services ('compose rm -sf'), keeping the project network and any services which 'depends_on' them running.",
              ),
        },
      },
    },
    {
      label: t("Pre Deploy"),
      labelHidden: true,
      fields: {
        pre_deploy: (value, set) => (
          <ConfigItem
            label={t("Pre Deploy")}
            description={t(
              "Execute a shell command before running docker compose up. The 'path' is relative to the Run Directory",
            )}
          >
            <SystemCommand
              value={value}
              set={(value) => set({ pre_deploy: value })}
              disabled={disabled}
            />
          </ConfigItem>
        ),
      },
    },
    {
      label: t("Post Deploy"),
      labelHidden: true,
      fields: {
        post_deploy: (value, set) => (
          <ConfigItem
            label={t("Post Deploy")}
            description={t(
              "Execute a shell command after running docker compose up. The 'path' is relative to the Run Directory",
            )}
          >
            <SystemCommand
              value={value}
              set={(value) => set({ post_deploy: value })}
              disabled={disabled}
            />
          </ConfigItem>
        ),
      },
    },
    {
      label: t("Wrapper"),
      description: t("Optional wrapper for secrets management tools."),
      fields: {
        compose_cmd_wrapper: (value, set) => (
          <MonacoEditor
            value={
              value || "# sops exec-env .encrypted.env '[[COMPOSE_COMMAND]]'\n"
            }
            language="shell"
            onValueChange={(compose_cmd_wrapper) =>
              set({ compose_cmd_wrapper })
            }
            readOnly={disabled}
          />
        ),
        compose_cmd_wrapper_include: (values, set) => {
          const commands = currSwarmId
            ? ["config", "deploy"]
            : ["config", "build", "pull", "up", "run"];
          const filtered = (values ?? []).filter((v: string) =>
            commands.includes(v),
          );
          return (
            <ConfigItem
              label={t("Apply To")}
              description={t(
                "Select which docker {command} subcommands to wrap.",
                { command: currSwarmId ? "stack" : "compose" },
              )}
            >
              <MultiSelect
                placeholder={
                  filtered.length
                    ? t("Add commands")
                    : t("Select commands")
                }
                value={filtered}
                data={commands}
                onChange={(compose_cmd_wrapper_include) =>
                  set({ compose_cmd_wrapper_include })
                }
                disabled={disabled}
                w="fit-content"
                maw={{ base: "100%", xs: 400 }}
                styles={multiSelectStyles()}
                clearable
              />
            </ConfigItem>
          );
        },
      },
    },
    {
      label: t("Extra Args"),
      labelHidden: true,
      fields: {
        extra_args: (value, set) => (
          <ConfigItem
            label={t("Extra Args")}
            description={
              <Group gap="xs">
                <Text>
                  {t("Pass extra arguments to docker '{command}'.", {
                    command: currSwarmId ? "stack deploy" : "compose up",
                  })}
                </Text>
                <Text
                  className="hover-underline"
                  fw="bold"
                  component={Link}
                  to={
                    currSwarmId
                      ? "https://docs.docker.com/reference/cli/docker/stack/deploy/#options"
                      : "https://docs.docker.com/reference/cli/docker/service/create/#options"
                  }
                  target="_blank"
                >
                  {t("See docker docs.")}
                </Text>
              </Group>
            }
          >
            <InputList
              field="extra_args"
              values={value ?? []}
              set={set}
              disabled={disabled}
              placeholder="--extra-arg=value"
            />
            {!disabled && (
              <AddExtraArg
                type="Stack"
                onSelect={(suggestion) =>
                  set({
                    extra_args: [
                      ...(update.extra_args ?? config.extra_args ?? []),
                      suggestion,
                    ],
                  })
                }
                disabled={disabled}
              />
            )}
          </ConfigItem>
        ),
      },
    },
  ];

  if (mode === undefined) {
    groups = {
      "": [...swarmServerGroup, chooseMode],
    };
  } else if (mode === "Files On Server") {
    groups = {
      "": [
        ...swarmServerGroup,
        {
          label: t("Files"),
          labelHidden: true,
          fields: {
            run_directory: {
              label: t("Run Directory"),
              description: t(
                "Set the working directory when running the 'compose up' command. Can be absolute path, or relative to {path}",
                { path: `$PERIPHERY_STACK_DIR/${stack.name}` },
              ),
              placeholder: "/path/to/folder",
            },
            file_paths: (value, set) => (
              <ConfigList
                label={t("File Paths")}
                description={t(
                  "Add files to include using 'docker compose -f'. If empty, uses 'compose.yaml'. Relative to 'Run Directory'.",
                )}
                field="file_paths"
                values={value ?? []}
                set={set}
                disabled={disabled}
                placeholder="compose.yaml"
              />
            ),
          },
        },
        environment,
        configFiles,
        ...generalCommon,
      ],
      advanced,
    };
  } else if (mode === "Git Repo") {
    const repoLinked = !!(update.linked_repo ?? config.linked_repo);
    groups = {
      "": [
        ...swarmServerGroup,
        {
          label: t("Source"),
          labelHidden: true,
          fields: {
            linked_repo: (linkedRepo, set) => (
              <LinkedRepo
                linkedRepo={linkedRepo}
                repoLinked={repoLinked}
                set={set}
                disabled={disabled}
              />
            ),
            ...(!repoLinked
              ? {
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
                  git_account: (value, set) => {
                    const server_id = update.server_id || config.server_id;
                    return (
                      <AccountSelectorConfig
                        id={server_id}
                        type={server_id ? "Server" : "None"}
                        accountType="git"
                        provider={update.git_provider ?? config.git_provider}
                        selected={value}
                        onSelect={(git_account) => set({ git_account })}
                        disabled={disabled}
                        placeholder={t("None")}
                      />
                    );
                  },
                  repo: {
                    placeholder: t("Enter repo"),
                    description: t(
                      "The repo path on the provider. {namespace}/{repo_name}",
                    ),
                  },
                  branch: {
                    placeholder: t("Enter branch"),
                    description: t(
                      "Select a custom branch, or default to 'main'.",
                    ),
                  },
                  commit: {
                    label: t("Commit Hash"),
                    placeholder: t("Input commit hash"),
                    description: t(
                      "Optional. Switch to a specific commit hash after cloning the branch.",
                    ),
                  },
                  clone_path: {
                    placeholder: "/clone/path/on/host",
                    description: (
                      <Stack gap="0">
                        <Text component="span">
                          {t(
                            "Explicitly specify the folder on the host to clone the repo in.",
                          )}
                        </Text>
                        <Text component="span">
                          {t(
                            "If relative (no leading '/'), relative to {path}",
                            { path: "$root_directory/stacks/" + stack.name },
                          )}
                        </Text>
                      </Stack>
                    ),
                  },
                }
              : {}),
            reclone: {
              description: t(
                "Delete the repo folder and clone it again, instead of using 'git pull'.",
              ),
            },
          },
        },
        {
          label: t("Files"),
          labelHidden: true,
          fields: {
            run_directory: {
              description: t(
                "Set the working directory when running the compose up command, relative to the root of the repo.",
              ),
              placeholder: "path/to/folder",
            },
            file_paths: (value, set) => (
              <ConfigList
                label={t("File Paths")}
                description={t(
                  "Add files to include using 'docker compose -f'. If empty, uses 'compose.yaml'. Relative to 'Run Directory'.",
                )}
                field="file_paths"
                values={value ?? []}
                set={set}
                disabled={disabled}
                placeholder="compose.yaml"
              />
            ),
          },
        },
        environment,
        configFiles,
        ...generalCommon,
        {
          label: t("Webhooks"),
          description: t(
            "Copy the webhook given here, and configure your {provider}-style repo provider to send webhooks to Komodo",
            { provider: webhookIntegration },
          ),
          actions: (
            <ShowHideButton
              show={show.webhooks}
              setShow={(webhooks) => setShow({ ...show, webhooks })}
            />
          ),
          contentHidden: !show.webhooks,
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
              Deploy: () =>
                (update.branch ?? config.branch) && (
                  <CopyWebhookUrl
                    label={t("Webhook URL - Deploy")}
                    integration={webhookIntegration}
                    path={webhookPath(
                      "stack",
                      { idOrName, id, name },
                      "deploy",
                    )}
                  />
                ),
            }),
            webhook_force_deploy: {
              description: t(
                "Usually the Stack won't deploy unless there are changes to the files. Use this to force deploy.",
              ),
            },
            webhook_enabled: true,
            webhook_secret: WEBHOOK_SECRET_FIELD,
          },
        },
      ],
      advanced,
    };
  } else if (mode === "UI Defined") {
    groups = {
      "": [
        ...swarmServerGroup,
        {
          label: t("Compose File"),
          description: t("Manage the compose file contents here."),
          actions: (
            <ShowHideButton
              show={show.file}
              setShow={(file) => setShow({ ...show, file })}
            />
          ),
          contentHidden: !show.file,
          fields: {
            file_contents: (file_contents, set) => {
              const show_default =
                !file_contents &&
                update.file_contents === undefined &&
                !(update.repo ?? config.repo);
              return (
                <Stack>
                  <SecretsSearch />
                  <MonacoEditor
                    value={
                      show_default ? DEFAULT_STACK_FILE_CONTENTS : file_contents
                    }
                    filename="compose.yaml"
                    onValueChange={(file_contents) => set({ file_contents })}
                    language="yaml"
                    readOnly={disabled}
                  />
                </Stack>
              );
            },
          },
        },
        environment,
        ...generalCommon,
      ],
      advanced,
    };
  }

  return (
    <Config
      titleOther={titleOther}
      disabled={disabled}
      original={config}
      update={update}
      setUpdate={setUpdate}
      onSave={async () => {
        await mutateAsync({ id, config: update });
      }}
      groups={groups}
      fileContentsLanguage="yaml"
    />
  );
}
