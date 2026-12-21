import { deployTargetGroups } from "@/components/config/deploy-target";
import { linksField } from "@/components/config/links";
import {
  useListItem,
  useLocalDraft,
  useRead,
  useWrite,
  useConfigCanWrite,
} from "@/lib/hooks";
import {
  Config,
  ConfigItem,
  ConfigNumberInput,
  ConfigSwitch,
} from "mogh_ui";
import { Group, Stack, Text } from "@mantine/core";
import { Types } from "komodo_client";
import { AccountSelectorConfig } from "@/components/config/account-selector";
import { extractRegistryDomain } from "@/lib/utils";
import DeploymentImageConfig from "./image";
import { MonacoEditor } from "@/components/monaco-editor";
import DeploymentNetworkSelector from "./network";
import SecretsSearch from "@/components/config/secrets-search";
import DeploymentRestartSelector from "./restart";
import { Link } from "react-router-dom";
import AddExtraArg from "@/components/config/add-extra-arg";
import { InputList } from "mogh_ui";
import { TerminationSignal, TerminationTimeout } from "./termination";
import { ReactNode } from "react";
import { useFullDeployment } from "..";
import { useT } from "@/lib/i18n";

/** Core's `replicas` is an i32. */
const MAX_REPLICAS = 2_147_483_647;

export default function DeploymentConfig({
  id,
  titleOther,
}: {
  id: string;
  titleOther?: ReactNode;
}) {
  const t = useT();
  const canWrite = useConfigCanWrite({ type: "Deployment", id });
  const config = useFullDeployment(id)?.config;
  const swarmsExist = useRead("ListSwarms", {}).data?.length ? true : false;
  const [update, setUpdate] = useLocalDraft<Partial<Types.DeploymentConfig>>({
    key: `deployment-${id}-update-v1`,
    defaultValue: {},
    readOnly: !canWrite,
  });
  const { mutateAsync } = useWrite("UpdateDeployment");
  // The attached Build (for its registry domain), not every Build.
  const image = update.image ?? config?.image;
  const build = useListItem(
    "Build",
    image?.type === "Build" ? image.params.build_id : undefined,
  );

  if (!config) return null;

  const network = update.network ?? config.network;
  const hidePorts = network === "host" || network === "none";
  const autoUpdate = update.auto_update ?? config.auto_update ?? false;

  // `canWrite` includes `ui_write_disabled` (also for admins).
  const disabled = !canWrite;

  const currSwarmId = update.swarm_id ?? config.swarm_id;
  const currServerId = update.server_id ?? config.server_id;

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
          ...deployTargetGroups<Types.DeploymentConfig>({
            disabled,
            swarmsExist,
            swarmId: currSwarmId,
            serverId: currServerId,
          }),
          {
            label:
              (update.image ?? config.image)?.type === "Build"
                ? t("Build")
                : t("Image"),
            description: t(
              "Either pass a docker image directly, or choose a Build to deploy",
            ),
            fields: {
              image: (value, set) => (
                <DeploymentImageConfig
                  image={value}
                  setUpdate={set}
                  disabled={disabled}
                />
              ),
              image_registry_account: (account, set) => {
                const provider =
                  image?.type === "Image" && image.params.image
                    ? extractRegistryDomain(image.params.image)
                    : image?.type === "Build"
                      ? build?.info.image_registry_domain
                      : undefined;
                return (
                  <AccountSelectorConfig
                    id={update.server_id ?? config.server_id ?? undefined}
                    type="Server"
                    accountType="docker"
                    provider={provider ?? "docker.io"}
                    selected={account}
                    onSelect={(image_registry_account) =>
                      set({ image_registry_account })
                    }
                    disabled={disabled}
                    placeholder={
                      image?.type === "Build" ? t("Same as Build") : undefined
                    }
                    description={
                      image?.type === "Build"
                        ? t(
                            "Select an alternate account used to log in to the provider",
                          )
                        : undefined
                    }
                  />
                );
              },
              redeploy_on_build: (update.image?.type ?? config.image?.type) ===
                "Build" && {
                description: t(
                  "Automatically redeploy when the image is built.",
                ),
              },
            },
          },
          {
            label: t("Network"),
            labelHidden: true,
            fields: {
              network: (value, set) => (
                <DeploymentNetworkSelector
                  swarmId={update.swarm_id ?? config.swarm_id}
                  serverId={update.server_id ?? config.server_id}
                  selected={value}
                  onSelect={(network) => set({ network })}
                  disabled={disabled}
                />
              ),
              ports:
                !hidePorts &&
                ((ports, set) => (
                  <ConfigItem
                    label={t("Ports")}
                    description={t("Configure port mappings.")}
                  >
                    <MonacoEditor
                      value={ports || "  # 3000:3000\n"}
                      language="key_value"
                      onValueChange={(ports) => set({ ports })}
                      readOnly={disabled}
                    />
                  </ConfigItem>
                )),
              links: linksField<Types.DeploymentConfig>(disabled),
            },
          },
          {
            label: t("Replicas"),
            hidden: !currSwarmId,
            labelHidden: true,
            fields: {
              // Periphery creates the Swarm service with `--replicas`,
              // so a hand scaled service goes back to it on redeploy.
              replicas: (value, set) => (
                <ConfigItem
                  label={t("Replicas")}
                  description={t(
                    "The number of tasks the Swarm service runs, unless Extra Args set '--replicas' or a global '--mode'.",
                  )}
                >
                  <ConfigNumberInput
                    w={160}
                    value={value}
                    onValueChange={(replicas) => set({ replicas })}
                    min={0}
                    max={MAX_REPLICAS}
                    allowDecimal={false}
                    aria-label={t("Replicas")}
                    disabled={disabled}
                  />
                </ConfigItem>
              ),
            },
          },
          {
            label: t("Environment"),
            description: t("Pass these variables to the container"),
            fields: {
              environment: (env, set) => (
                <Stack>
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
              // skip_secret_interp: true,
            },
          },
          {
            label: t("Volumes"),
            description: t("Configure the volume bindings."),
            fields: {
              volumes: (volumes, set) => (
                <MonacoEditor
                  value={volumes || "  # volume:/container/path\n"}
                  language="key_value"
                  onValueChange={(volumes) => set({ volumes })}
                  readOnly={disabled}
                />
              ),
            },
          },
          {
            label: t("Restart"),
            hidden: !!currSwarmId,
            labelHidden: true,
            fields: {
              restart: (value, set) => (
                <DeploymentRestartSelector
                  selected={value}
                  set={set}
                  disabled={disabled}
                />
              ),
            },
          },
          {
            label: t("Auto Update"),
            hidden: (update.image ?? config.image)?.type === "Build",
            fields: {
              poll_for_updates: (poll, set) => {
                return (
                  <ConfigSwitch
                    label={t("Poll for Updates")}
                    description={t(
                      "Check for updates to the image during Global Auto Update.",
                    )}
                    value={autoUpdate || poll}
                    onCheckedChange={(poll_for_updates) =>
                      set({ poll_for_updates })
                    }
                    disabled={disabled || autoUpdate}
                  />
                );
              },
              auto_update: {
                description: t(
                  "Trigger a redeploy if a newer image is found.",
                ),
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
                      "Send an alert when the service is deployed to or removed from the Swarm.",
                    )
                  : t(
                      "Send an alert when the container state changes (starting, stopping, crashing).",
                    ),
              },
              send_unhealthy_alerts: {
                description: currSwarmId
                  ? t(
                      "Send an alert when the service is running, but its tasks don't match their desired state.",
                    )
                  : t(
                      "Send an alert when the container is running, but failing its healthcheck.",
                    ),
              },
            },
          },
        ],
        advanced: [
          {
            label: t("Custom Name"),
            labelHidden: true,
            fields: {
              custom_name: {
                // A Swarm Deployment names a service, a Server one a container.
                placeholder: currSwarmId
                  ? t("Custom service name")
                  : t("Custom container name"),
                description: currSwarmId
                  ? t(
                      "Optionally set a custom service name, if different from the Deployment name.",
                    )
                  : t(
                      "Optionally set a custom container name, if different from the Deployment name.",
                    ),
              },
            },
          },
          {
            label: t("Command"),
            labelHidden: true,
            fields: {
              command: (value, set) => (
                <ConfigItem
                  label={t("Command")}
                  description={
                    <Group>
                      <Text>{t("Replace the CMD, or extend the ENTRYPOINT.")}</Text>
                      <Link
                        to={
                          currSwarmId
                            ? "https://docs.docker.com/reference/cli/docker/service/create/#create-a-service"
                            : "https://docs.docker.com/engine/reference/run/#commands-and-arguments"
                        }
                        target="_blank"
                      >
                        {t("See docker docs.")}
                      </Link>
                    </Group>
                  }
                >
                  <MonacoEditor
                    value={value}
                    language="shell"
                    onValueChange={(command) => set({ command })}
                    readOnly={disabled}
                  />
                </ConfigItem>
              ),
            },
          },
          {
            label: t("Labels"),
            description: t("Attach --labels to the container."),
            fields: {
              labels: (labels, set) => (
                <MonacoEditor
                  value={labels || "  # your.docker.label: value\n"}
                  language="key_value"
                  onValueChange={(labels) => set({ labels })}
                  readOnly={disabled}
                />
              ),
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
                    <div className="flex flex-row flex-wrap gap-2">
                      <div>
                        {t("Pass extra arguments to '{command}'.", {
                          command: currSwarmId
                            ? "docker service create"
                            : "docker run",
                        })}
                      </div>
                      <Link
                        to={
                          currSwarmId
                            ? "https://docs.docker.com/reference/cli/docker/service/create/#options"
                            : "https://docs.docker.com/reference/cli/docker/container/run/#options"
                        }
                        target="_blank"
                        className="text-primary"
                      >
                        {t("See docker docs.")}
                      </Link>
                    </div>
                  }
                >
                  {!disabled && (
                    <AddExtraArg
                      type="Deployment"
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
                  <InputList
                    field="extra_args"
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
            label: t("Termination"),
            hidden: !!currSwarmId,
            description: t(
              "Configure the signals used to 'docker stop' the container. Options are SIGTERM, SIGQUIT, SIGINT, and SIGHUP.",
            ),
            fields: {
              termination_signal: (value, set) => (
                <TerminationSignal arg={value} set={set} disabled={disabled} />
              ),
              termination_timeout: (value, set) => (
                <TerminationTimeout arg={value} set={set} disabled={disabled} />
              ),
              term_signal_labels: (value, set) => (
                <ConfigItem
                  label={t("Termination Signal Labels")}
                  description={t(
                    "Choose between multiple signals when stopping",
                  )}
                >
                  <MonacoEditor
                    value={value || DEFAULT_TERM_SIGNAL_LABELS}
                    language="key_value"
                    onValueChange={(term_signal_labels) =>
                      set({ term_signal_labels })
                    }
                    readOnly={disabled}
                  />
                </ConfigItem>
              ),
            },
          },
        ],
      }}
    />
  );
}

const DEFAULT_TERM_SIGNAL_LABELS = `  # SIGTERM: sigterm label
  # SIGQUIT: sigquit label
  # SIGINT: sigint label
  # SIGHUP: sighup label
`;
