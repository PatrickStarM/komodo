/** Chinese translations for resource configuration forms (maintained separately to keep diffs clean). */
export const zhCN: Record<string, string> = {
  "UI Defined": "界面定义",
  "Files On Server": "服务器上的文件",
  "Git Repo": "Git 仓库",
  "Discord": "Discord",
  "Slack": "Slack",
  "Ntfy": "Ntfy",
  "Pushover": "Pushover",
  "procedures": "流程",
  "actions": "动作",
  "builds": "构建",
  "deployments": "部署",
  "stacks": "项目",
  "repos": "仓库",
  "Periphery's public key: left empty, the key of its first accepted connection is saved. The part behind the '.' is the fingerprint of its post-quantum key, which it has to prove too.":
    "Periphery 的公钥：留空时，将保存其首次接受连接的公钥。'.' 后面的部分是其后量子密钥的指纹，它也必须证明该密钥。",

  "/work/dir (Optional)": "/work/dir（可选）",
  "Action Arguments (JSON)": "动作参数（JSON）",
  "Action File": "动作文件",
  "Add '--force-recreate' to 'docker compose up', recreating the containers even when the compose config and images are unchanged. Unlike Destroy Before Deploy, the network and anonymous volumes are kept.":
    "在 'docker compose up' 中添加 '--force-recreate'，即使 compose 配置和镜像未变化也会重新创建容器。与部署前销毁不同，网络和匿名卷会被保留。",
  "Add '.toml' files or folders to the sync, relative to the root of the repo.":
    "向同步添加 '.toml' 文件或文件夹，相对于仓库根目录。",
  "Add '.toml' files or folders to the sync. Relative to '/syncs/{sync_name}'.":
    "向同步添加 '.toml' 文件或文件夹。相对于 '/syncs/{sync_name}'。",
  "Add / Remove": "添加 / 移除",
  "Add Env File": "添加环境变量文件",
  "Add Execution": "添加执行",
  "Add File": "添加文件",
  "Add Filter": "添加过滤器",
  "Add Path": "添加路径",
  "Add Registry": "添加仓库",
  "Add Stage": "添加阶段",
  "Add additional env files to pass with '--env-file'. Relative to the 'Run Directory'. Uncheck 'Track' for externally managed files (e.g., sops decrypted).":
    "添加要通过 '--env-file' 传入的额外环境变量文件。相对于“运行目录”。对于外部管理的文件（例如 sops 解密的文件），请取消勾选“跟踪”。",
  "Add an execution below": "在下方添加执行",
  "Add commands": "添加命令",
  "Add extra args inserted after 'docker compose build'":
    "添加插入到 'docker compose build' 之后的额外参数",
  "Add files to include using 'docker compose -f'. If empty, uses 'compose.yaml'. Relative to 'Run Directory'.":
    "添加使用 'docker compose -f' 包含的文件。如果为空，则使用 'compose.yaml'。相对于“运行目录”。",
  "Add other config files to associate with the Stack, and edit in the UI. Relative to 'Run Directory'.":
    "添加与项目关联的其他配置文件，并在界面中编辑。相对于“运行目录”。",
  "Add services": "添加服务",
  "Additional Env Files": "额外环境变量文件",
  "Address": "地址",
  "Alert": "告警",
  "Alert Types": "告警类型",
  "Alert details": "告警详情",
  "Alert level": "告警级别",
  "Alert message": "告警消息",
  "Alerters to send to": "要发送到的告警器",
  "Alerters with Custom alerts": "具有自定义告警的告警器",
  "Alerts": "告警",
  "Alerts blacklisted by {count} resources": "被 {count} 个资源列入黑名单的告警",
  "Alerts whitelisted by {count} resources": "被 {count} 个资源列入白名单的告警",
  "All services": "所有服务",
  "Allow Deleting Everything": "允许删除全部内容",
  "Always redeploy full stack instead of just specific services with update.":
    "更新时始终重新部署整个项目，而不是仅部署特定服务。",
  "Apply To": "应用于",
  "Arguments": "参数",
  "Arguments:": "参数：",
  "Attach --labels to image.": "为镜像附加 --labels。",
  "Attach --labels to the container.": "为容器附加 --labels。",
  "Attach a key pair to the instance": "为实例附加密钥对",
  "Attach security groups to the instance.": "为实例附加安全组。",
  "Auth": "认证",
  "Auto Prune Images": "自动清理镜像",
  "Auto Update": "自动更新",
  "Automatically increment the patch number on every build.":
    "每次构建时自动递增修订号。",
  "Automatically redeploy when the image is built.":
    "镜像构建完成后自动重新部署。",
  "Blacklist": "黑名单",
  "Build": "构建",
  "Build Args": "构建参数",
  "Build Extra Args": "构建额外参数",
  "Build Images": "构建镜像",
  "Builder": "构建器",
  "Builder:": "构建器：",
  "CPU": "CPU",
  "Check for updates to the image during Global Auto Update.":
    "在全局自动更新期间检查镜像更新。",
  "Choose Mode": "选择模式",
  "Choose between multiple signals when stopping": "停止时可从多个信号中选择",
  "Choose the --network attached to container": "选择附加到容器的 --network",
  "Choose the instance type to launch": "选择要启动的实例类型",
  "Clone Path": "克隆路径",
  "Command": "命令",
  "Commit Hash": "提交哈希",
  "Compose File": "Compose 文件",
  "Compose project name": "Compose 项目名称",
  "Config Files": "配置文件",
  "Configure": "配置",
  "Configure Branch": "配置分支",
  "Configure Region": "配置区域",
  "Configure custom alert message": "配置自定义告警消息",
  "Configure maintenance windows to temporarily disable alerts during scheduled maintenance periods. When a maintenance window is active, alerts from this server will be suppressed.":
    "配置维护窗口，以便在预定的维护时段暂时禁用告警。当维护窗口处于活动状态时，来自此服务器的告警将被抑制。",
  "Configure maintenance windows to temporarily disable alerts during scheduled maintenance periods. When a maintenance window is active, alerts from this swarm will be suppressed.":
    "配置维护窗口，以便在预定的维护时段暂时禁用告警。当维护窗口处于活动状态时，来自此集群的告警将被抑制。",
  "Configure maintenance windows to temporarily disable alerts during scheduled maintenance periods. When a maintenance window is active, alerts which would be sent by this alerter will be suppressed.":
    "配置维护窗口，以便在预定的维护时段暂时禁用告警。当维护窗口处于活动状态时，此告警器将发送的告警将被抑制。",
  "Configure port mappings.": "配置端口映射。",
  "Configure the --restart behavior.": "配置 --restart 行为。",
  "Configure the AWS region to launch the instance in.":
    "配置要在其中启动实例的 AWS 区域。",
  "Configure the endpoint to send the alert to.": "配置要发送告警的端点。",
  "Configure the port to connect to Periphery on.":
    "配置连接到 Periphery 所使用的端口。",
  "Configure the signals used to 'docker stop' the container. Options are SIGTERM, SIGQUIT, SIGINT, and SIGHUP.":
    "配置用于 'docker stop' 容器的信号。选项有 SIGTERM、SIGQUIT、SIGINT 和 SIGHUP。",
  "Configure the subnet to launch the instance in.":
    "配置要在其中启动实例的子网。",
  "Configure the volume bindings.": "配置卷绑定。",
  "Configure where the built image is pushed.": "配置构建镜像推送的位置。",
  "Confirm": "确认",
  "Connection": "连接",
  "Copy the webhook given here, and configure your {provider}-style repo provider to send webhooks to Komodo":
    "复制此处给出的 Webhook，并配置你的 {provider} 风格的仓库提供程序以向 Komodo 发送 Webhook",
  "Create an AMI with Docker and Komodo Periphery installed.":
    "创建一个已安装 Docker 和 Komodo Periphery 的 AMI。",
  "Custom": "自定义",
  "Custom Name": "自定义名称",
  "Custom container name": "自定义容器名称",
  "Custom entrypoint (Optional)": "自定义入口点（可选）",
  "Custom image name": "自定义镜像名称",
  "Custom image tag": "自定义镜像标签",
  "Custom service name": "自定义服务名称",
  "Default termination signal": "默认终止信号",
  "Delete Unmatched Resources": "删除未匹配的资源",
  "Delete the repo folder and clone it again, instead of using 'git pull'.":
    "删除仓库文件夹并重新克隆，而不是使用 'git pull'。",
  "Destroy": "销毁",
  "Destroy Before Deploy": "部署前销毁",
  "Detach": "分离",
  "Details": "详情",
  "Disk": "磁盘",
  "Disks": "磁盘",
  "Dockerfile": "Dockerfile",
  "Docs": "文档",
  "Duration in milliseconds": "持续时间（毫秒）",
  "Edit Blacklisted Resources": "编辑黑名单资源",
  "Edit Params (JSON)": "编辑参数（JSON）",
  "Edit Resources": "编辑资源",
  "Edit Whitelisted Resources": "编辑白名单资源",
  "Either pass a docker image directly, or choose a Build to deploy":
    "直接传入 Docker 镜像，或选择要部署的构建",
  "Email": "邮箱",
  "Enabled": "已启用",
  "Enabled managed mode / the 'Commit' button. Commit is the 'reverse' of Execute, and will update the sync file with your configs updated in the UI. Also deletes unmatched resources on Execute (and the variables / user groups, when included).":
    "启用托管模式 / “提交”按钮。提交是执行的“反向”操作，会用界面中更新的配置更新同步文件。执行时还会删除未匹配的资源（以及变量 / 用户组，如果包含）。",
  "Endpoint": "端点",
  "Endpoint url": "端点 URL",
  "Enter branch": "输入分支",
  "Enter command (Optional)": "输入命令（可选）",
  "Enter repo": "输入仓库",
  "Entrypoint": "入口点",
  "Environment": "环境",
  "Execute a shell command after cloning the repo. The given Cwd is relative to repo root.":
    "克隆仓库后执行 shell 命令。给定的工作目录相对于仓库根目录。",
  "Execute a shell command after pulling the repo. The given Cwd is relative to repo root.":
    "拉取仓库后执行 shell 命令。给定的工作目录相对于仓库根目录。",
  "Execute a shell command after running docker compose up. The 'path' is relative to the Run Directory":
    "运行 docker compose up 后执行 shell 命令。'path' 相对于运行目录",
  "Execute a shell command before running docker build. The 'path' is relative to the root of the repo.":
    "运行 docker build 前执行 shell 命令。'path' 相对于仓库根目录。",
  "Execute a shell command before running docker compose up. The 'path' is relative to the Run Directory":
    "运行 docker compose up 前执行 shell 命令。'path' 相对于运行目录",
  "Execution": "执行",
  "Executions will delete any resources (and the variables / user groups, when included) not found in the resource files. Only use this when using one sync for everything.":
    "执行时会删除资源文件中未找到的任何资源（以及变量 / 用户组，如果包含）。仅在用单个同步管理所有内容时使用。",
  "Explicitly specify the folder on the host to clone the repo in.":
    "显式指定要在主机上克隆仓库的文件夹。",
  "Extra Args": "额外参数",
  "Extra Env": "额外环境变量",
  "File Paths": "文件路径",
  "Files": "文件",
  "Filter": "过滤器",
  "For Core -> Periphery connection mode, specify address of periphery in your network.":
    "对于 Core -> Periphery 连接模式，请指定网络中 Periphery 的地址。",
  "Force": "强制",
  "Force Recreate": "强制重新创建",
  "Full Stack Auto Update": "整个项目自动更新",
  "General": "常规",
  "If multiple servers are configured, builds will be distributed among them.":
    "如果配置了多个服务器，构建将分布到这些服务器上。",
  "If provided, the associated private key must be set as Periphery 'private_key'.":
    "如果提供，关联的私钥必须设置为 Periphery 的 'private_key'。",
  "If provided, the associated private key must be set as Periphery 'private_key'. For Periphery -> Core connection, either this or using 'periphery_public_keys' in Core config is required for Periphery to be able to connect.":
    "如果提供，关联的私钥必须设置为 Periphery 的 'private_key'。对于 Periphery -> Core 连接，需要使用此项或在 Core 配置中使用 'periphery_public_keys'，Periphery 才能连接。",
  "If relative (no leading '/'), relative to {path}":
    "如果是相对路径（没有前导 '/'），则相对于 {path}",
  "If relative path (no leading '/'), relative to {path}":
    "如果是相对路径（没有前导 '/'），则相对于 {path}",
  "If undesired disk mount points are coming through in server stats, filter them out here.":
    "如果服务器统计信息中出现不需要的磁盘挂载点，请在此处将其过滤掉。",
  "If your compose file has init services that exit early, ignore them here so your stack will report the correct health.":
    "如果你的 compose 文件包含会提前退出的初始化服务，请在此处忽略它们，以便项目报告正确的健康状态。",
  "Ignore Disks": "忽略磁盘",
  "Ignore Services": "忽略服务",
  "Ignore Services During Auto Update": "自动更新期间忽略服务",
  "Image": "镜像",
  "Image Registry": "镜像仓库",
  "Include": "包含",
  "Include in key rotation with 'RotateAllServerKeys'.":
    "包含在使用 'RotateAllServerKeys' 的密钥轮换中。",
  "Include resources (servers, stacks, etc.) in the sync.":
    "在同步中包含资源（服务器、项目等）。",
  "Include user groups in the sync.": "在同步中包含用户组。",
  "Include variables in the sync.": "在同步中包含变量。",
  "Input AMI ID": "输入 AMI ID",
  "Input ID": "输入 ID",
  "Input commit hash": "输入提交哈希",
  "Input custom network name": "输入自定义网络名称",
  "Input instance type": "输入实例类型",
  "Input key pair name": "输入密钥对名称",
  "Input port": "输入端口",
  "Input region": "输入区域",
  "Input resource path": "输入资源路径",
  "Input size": "输入大小",
  "Input subnet ID": "输入子网 ID",
  "Insert Above": "在上方插入",
  "Insert Below": "在下方插入",
  "Invalid JSON: {error}": "无效的 JSON：{error}",
  "Labels": "标签",
  "Latest": "最新",
  "Login to a registry for private image access.":
    "登录镜像仓库以访问私有镜像。",
  "Maintenance": "维护",
  "Manage the action file contents here.": "在此管理动作文件内容。",
  "Manage the action file default arguments.":
    "在此管理动作文件的默认参数。",
  "Manage the compose file contents here.": "在此管理 Compose 文件内容。",
  "Manage the dockerfile contents here.": "在此管理 Dockerfile 内容。",
  "Manage the resource file contents here, or use a git repo / the files on host option.":
    "在此管理资源文件内容，或使用 Git 仓库 / 主机上的文件选项。",
  "Managed": "托管",
  "Manager Nodes": "管理节点",
  "Managers": "管理节点",
  "Match Tags": "匹配标签",
  "Match {noun}": "匹配{noun}",
  "Memory": "内存",
  "Memory Critical": "内存严重告警",
  "Memory Warning": "内存警告",
  "Monitoring": "监控",
  "Move Down": "下移",
  "Move Up": "上移",
  "Must configure Branch before webhooks will work.":
    "必须先配置分支，Webhook 才能生效。",
  "Network": "网络",
  "Network Mode": "网络模式",
  "No Dependencies": "无依赖",
  "No TTY": "无 TTY",
  "None": "无",
  "On Clone": "克隆时",
  "On Pull": "拉取时",
  "One KEY=value per line, the value as written (quotes included).":
    "每行一个 KEY=value，值按原样写入（包括引号）。",
  "Only send alerts of certain types.": "仅发送特定类型的告警。",
  "Only sync resources matching all of these tags.":
    "仅同步匹配所有这些标签的资源。",
  "Optional details": "可选详情",
  "Optional wrapper for secrets management tools.":
    "用于密钥管理工具的可选包装器。",
  "Optional. Attach a region to the server for visual grouping.":
    "可选。为服务器附加区域以便视觉分组。",
  "Optional. Switch to a specific commit hash after cloning the branch.":
    "可选。克隆分支后切换到特定的提交哈希。",
  "Optional. The address of the server used in container links, if different than the Address.":
    "可选。用于容器链接的服务器地址（如果与“地址”不同）。",
  "Optionally set a custom container name, if different from the Deployment name.":
    "可选地设置自定义容器名称（如果与部署名称不同）。",
  "Optionally set a custom service name, if different from the Deployment name.":
    "可选地设置自定义服务名称（如果与部署名称不同）。",
  "Optionally set a different compose project name. If importing existing stack, this should match the compose project name on your host.":
    "可选地设置不同的 Compose 项目名称。如果是导入现有项目，这应与主机上的 Compose 项目名称一致。",
  "Options": "选项",
  "Pass build args to 'docker build'. These can be used in the Dockerfile via ARG, and are visible in the final image.":
    "向 'docker build' 传递构建参数。这些参数可在 Dockerfile 中通过 ARG 使用，并且会在最终镜像中可见。",
  "Pass extra arguments to 'docker build'.":
    "向 'docker build' 传递额外参数。",
  "Pass extra arguments to '{command}'.":
    "向 '{command}' 传递额外参数。",
  "Pass extra arguments to docker '{command}'.":
    "向 docker '{command}' 传递额外参数。",
  "Pass secrets to 'docker build'. These values remain hidden in the final image by using docker secret mounts.":
    "向 'docker build' 传递密钥。通过使用 Docker secret 挂载，这些值在最终镜像中保持隐藏。",
  "Pass these variables to the container": "将这些变量传递给容器",
  "Pass these variables to the docker {command} command":
    "将这些变量传递给 docker {command} 命令",
  "Path": "路径",
  "Pending Alerts": "待处理告警",
  "Periphery Public Key": "Periphery 公钥",
  "Poll for Updates": "轮询更新",
  "Ports": "端口",
  "Post Deploy": "部署后",
  "Pre Build": "构建前",
  "Pre Build Images": "预构建镜像",
  "Pre Deploy": "部署前",
  "Pre Pull Images": "预拉取镜像",
  "Project Name": "项目名称",
  "Pruning": "清理",
  "Pull Image": "拉取镜像",
  "Pull Images": "拉取镜像",
  "Push a custom tag, plus postfix the other tags (eg ':latest-{tag}').":
    "推送自定义标签，并为其他标签添加后缀（例如 ':latest-{tag}'）。",
  "Push the image under a different name": "以不同名称推送镜像",
  "Registry": "仓库",
  "Reload": "重载",
  "Reload Dependencies": "重载依赖",
  "Remove": "移除",
  "Remove config file": "移除配置文件",
  "Remove env file": "移除环境变量文件",
  "Remove stage": "移除阶段",
  "Remove this execution": "移除此执行",
  "Remove {type}": "移除{type}",
  "Replace the CMD, or extend the ENTRYPOINT.":
    "替换 CMD，或扩展 ENTRYPOINT。",
  "Replicas": "副本数",
  "Request Ntfy to send an email to this address. SMTP must be configured on the Ntfy instance. Only one email address per alerter is supported.":
    "请求 Ntfy 向此地址发送电子邮件。必须在 Ntfy 实例上配置 SMTP。每个告警器仅支持一个电子邮件地址。",
  "Required": "必填",
  "Resource": "资源",
  "Resource Blacklist": "资源黑名单",
  "Resource File": "资源文件",
  "Resource Paths": "资源路径",
  "Resource Whitelist": "资源白名单",
  "Restart": "重启",
  "Restart Mode": "重启模式",
  "Rotate": "轮换",
  "Run 'docker compose build' before redeploying the Stack. Otherwise, can use '--build' as an Extra Arg.":
    "重新部署项目前运行 'docker compose build'。否则，可将 '--build' 作为额外参数使用。",
  "Run 'docker compose down' before redeploying the Stack. Note: a partial (per service) deploy removes just the given services ('compose rm -sf'), keeping the project network and any services which 'depends_on' them running.":
    "重新部署项目前运行 'docker compose down'。注意：部分（按服务）部署仅移除给定的服务（'compose rm -sf'），保留项目网络以及任何 'depends_on' 它们的服务运行。",
  "Run 'docker compose pull --ignore-buildable' before redeploying the Stack. Services with a 'build' section are skipped. Otherwise, use 'pull_policy' in docker compose file. Auto Update always pulls, regardless of this setting.":
    "重新部署项目前运行 'docker compose pull --ignore-buildable'。具有 'build' 部分的服务将被跳过。否则，请在 docker compose 文件中使用 'pull_policy'。无论此设置如何，自动更新始终会拉取。",
  "Run 'docker service update --force' on every service after the deploy, restarting them (rolling) even when their spec is unchanged.":
    "部署后对每个服务运行 'docker service update --force'，即使其规格未更改也会（滚动）重启它们。",
  "Run 'docker stack rm' before redeploying the Stack.":
    "重新部署项目前运行 'docker stack rm'。",
  "Run Directory": "运行目录",
  "Run Stack Service": "运行项目服务",
  "Run a script to setup the instance.": "运行脚本来设置实例。",
  "Run on Startup": "启动时运行",
  "Run this action on completion of startup of Komodo Core":
    "在 Komodo Core 启动完成时运行此动作",
  "Same as Build": "与构建相同",
  "Save": "保存",
  "Seconds 'docker stop' waits for the container to stop before killing it.":
    "'docker stop' 在强制终止容器前等待其停止的秒数。",
  "Secret Args": "密钥参数",
  "Security Group IDs": "安全组 ID",
  "See docker docs.": "查看 Docker 文档。",
  "Select Builder": "选择构建器",
  "Select Mode": "选择模式",
  "Select Server": "选择服务器",
  "Select Servers": "选择服务器",
  "Select a custom branch, or default to 'main'.":
    "选择自定义分支，或默认使用 'main'。",
  "Select an alternate account used to log in to the provider":
    "选择用于登录提供程序的备用账户",
  "Select commands": "选择命令",
  "Select format": "选择格式",
  "Select services": "选择服务",
  "Select signal": "选择信号",
  "Select the Builder to build with.": "选择用于构建的构建器。",
  "Select the Builder to build with. Optional.": "选择用于构建的构建器。可选。",
  "Select the Server to clone on. Optional.": "选择要在其上克隆的服务器。可选。",
  "Select the Servers which have joined the Swarm as Manager Nodes.":
    "选择已作为管理节点加入集群的服务器。",
  "Select which docker {command} subcommands to wrap.":
    "选择要包装的 docker {command} 子命令。",
  "Send CPU Alerts": "发送 CPU 告警",
  "Send Memory Alerts": "发送内存告警",
  "Send State Change Alerts": "发送状态变更告警",
  "Send Version Mismatch Alerts": "发送版本不匹配告警",
  "Send a 'Critical' alert if the CPU usage in % is above these thresholds":
    "如果 CPU 使用率（%）高于这些阈值，发送“严重”告警",
  "Send a 'Critical' alert if the disk usage in % is above these thresholds":
    "如果磁盘使用率（%）高于这些阈值，发送“严重”告警",
  "Send a 'Critical' alert if the memory usage in % is above these thresholds":
    "如果内存使用率（%）高于这些阈值，发送“严重”告警",
  "Send a 'Warning' alert if the CPU usage in % is above these thresholds":
    "如果 CPU 使用率（%）高于这些阈值，发送“警告”告警",
  "Send a 'Warning' alert if the disk usage in % is above these thresholds":
    "如果磁盘使用率（%）高于这些阈值，发送“警告”告警",
  "Send a 'Warning' alert if the memory usage in % is above these thresholds":
    "如果内存使用率（%）高于这些阈值，发送“警告”告警",
  "Send a message to your Alerters when the Sync has Pending Changes":
    "当同步有待处理更改时向告警器发送消息",
  "Send alerts when the Swarm is unhealthy": "当集群不健康时发送告警",
  "Send an alert any time the Action fails": "动作失败时随时发送告警",
  "Send an alert any time the Procedure fails": "流程失败时随时发送告警",
  "Send an alert if the CPU usage is above the configured thresholds.":
    "如果 CPU 使用率高于配置的阈值，发送告警。",
  "Send an alert if the Disk Usage (for any mounted disk) is above the configured thresholds.":
    "如果磁盘使用率（任何已挂载磁盘）高于配置的阈值，发送告警。",
  "Send an alert if the Periphery agent cannot be reached, or Docker on it doesn't list the containers of its Stacks and Deployments.":
    "如果无法访问 Periphery 代理，或其上的 Docker 未列出其项目和部署的容器，则发送告警。",
  "Send an alert if the Periphery version differs from the Core version.":
    "如果 Periphery 版本与 Core 版本不同，发送告警。",
  "Send an alert if the memory usage is above the configured thresholds.":
    "如果内存使用率高于配置的阈值，发送告警。",
  "Send an alert when a service's container is running, but failing its healthcheck.":
    "当服务的容器正在运行但健康检查失败时发送告警。",
  "Send an alert when a service's tasks don't match their desired state.":
    "当服务的任务与其期望状态不匹配时发送告警。",
  "Send an alert when the container is running, but failing its healthcheck.":
    "当容器正在运行但健康检查失败时发送告警。",
  "Send an alert when the container state changes (starting, stopping, crashing).":
    "当容器状态变化（启动、停止、崩溃）时发送告警。",
  "Send an alert when the service is deployed to or removed from the Swarm.":
    "当服务部署到集群或从集群中移除时发送告警。",
  "Send an alert when the service is running, but its tasks don't match their desired state.":
    "当服务正在运行但其任务与期望状态不匹配时发送告警。",
  "Send an alert when the stack is deployed to or removed from the Swarm.":
    "当项目部署到集群或从集群中移除时发送告警。",
  "Send an alert when the stack state changes (containers starting, stopping, crashing).":
    "当项目状态变化（容器启动、停止、崩溃）时发送告警。",
  "Server": "服务器",
  "Server:": "服务器：",
  "Service": "服务",
  "Service Ports": "服务端口",
  "Services": "服务",
  "Services listed here are skipped only during Global Auto Update checks. Manual checks still include all services.":
    "此处列出的服务仅在全局自动更新检查时被跳过。手动检查仍包含所有服务。",
  "Set the working directory when running the 'compose up' command. Can be absolute path, or relative to {path}":
    "设置运行 'compose up' 命令时的工作目录。可以是绝对路径，或相对于 {path}",
  "Set the working directory when running the 'docker build' command. Can be absolute path, or relative to {path}":
    "设置运行 'docker build' 命令时的工作目录。可以是绝对路径，或相对于 {path}",
  "Set the working directory when running the compose up command, relative to the root of the repo.":
    "设置运行 compose up 命令时的工作目录，相对于仓库根目录。",
  "Skip Periphery TLS certificate validation when HTTPS is enabled.":
    "启用 HTTPS 时跳过 Periphery TLS 证书验证。",
  "Skip Periphery TLS certificate validation.": "跳过 Periphery TLS 证书验证。",
  "Skip redeploy": "跳过重新部署",
  "Sleep duration in milliseconds": "休眠持续时间（毫秒）",
  "Source": "来源",
  "Split into arguments like a shell does, but nothing is expanded: $VAR, * and # are passed as written. No shell runs the command, use eg. sh -c '...' for one.":
    "像 shell 一样拆分为参数，但不会展开任何内容：$VAR、* 和 # 按原样传入。没有 shell 会运行该命令，如需 shell，请使用 sh -c '...' 之类的形式。",
  "Stack": "项目",
  "Stage enabled": "阶段已启用",
  "Stage menu": "阶段菜单",
  "Stage name": "阶段名称",
  "Stage {index}": "阶段 {index}",
  "Stages": "阶段",
  "Startup": "启动",
  "Sync Resources": "同步资源",
  "Sync User Groups": "同步用户组",
  "Sync Variables": "同步变量",
  "System Stats Monitoring": "系统统计监控",
  "Tagging": "标签",
  "Target": "目标",
  "Termination": "终止",
  "Termination Signal Labels": "终止信号标签",
  "Termination timeout": "终止超时",
  "Termination timeout in seconds": "终止超时（秒）",
  "The address of the Periphery agent": "Periphery 代理的地址",
  "The directory to run 'docker build', relative to the root of the repo.":
    "运行 'docker build' 的目录，相对于仓库根目录。",
  "The executions in a stage are all run in parallel. The stages themselves are run sequentially.":
    "阶段内的执行全部并行运行。各阶段本身按顺序运行。",
  "The number of tasks the Swarm service runs, unless Extra Args set '--replicas' or a global '--mode'.":
    "集群服务运行的任务数，除非额外参数设置了 '--replicas' 或全局 '--mode'。",
  "The path to the dockerfile, relative to the build path.":
    "Dockerfile 的路径，相对于构建路径。",
  "The path to write the file to, relative to the 'Run Directory'.":
    "写入文件的路径，相对于“运行目录”。",
  "The path to write the file to, relative to the root of the repo.":
    "写入文件的路径，相对于仓库根目录。",
  "The repo path on the provider. {namespace}/{repo_name}":
    "提供程序上的仓库路径。{namespace}/{repo_name}",
  "The size of the disk to attach to the instance.":
    "要附加到实例的磁盘大小。",
  "There is no editor for this execution here, its params are shown as JSON.":
    "此处没有用于此执行的编辑器，其参数以 JSON 显示。",
  "This must be a JSON object": "必须是 JSON 对象",
  "Track": "跟踪",
  "Trigger a redeploy if a newer image is found.":
    "如果发现更新的镜像，则触发重新部署。",
  "Trigger a redeploy if a newer image is found. The redeploy always pulls, regardless of Pre Pull Images.":
    "如果发现更新的镜像，则触发重新部署。无论“预拉取镜像”如何，重新部署始终会拉取镜像。",
  "Trigger an execution of the sync.": "触发同步的执行。",
  "Trigger an update of the pending sync cache.":
    "触发待处理同步缓存的更新。",
  "Unreachable": "无法访问",
  "Update": "更新",
  "User": "用户",
  "User Data": "用户数据",
  "Usually the Stack won't deploy unless there are changes to the files. Use this to force deploy.":
    "通常除非文件有更改，否则项目不会部署。使用此项强制部署。",
  "Version": "版本",
  "Version the image with major.minor.patch. It can be interpolated using [[$VERSION]].":
    "使用 major.minor.patch 为镜像设置版本。可以使用 [[$VERSION]] 进行插值。",
  "View Params (JSON)": "查看参数（JSON）",
  "Volumes": "卷",
  "Webhook URL - Build": "Webhook URL - 构建",
  "Webhook URL - Clone": "Webhook URL - 克隆",
  "Webhook URL - Deploy": "Webhook URL - 部署",
  "Webhook URL - Execute Sync": "Webhook URL - 执行同步",
  "Webhook URL - Pull": "Webhook URL - 拉取",
  "Webhook URL - Refresh Pending": "Webhook URL - 刷新待处理",
  "Webhooks": "Webhook",
  "When the files declare nothing this sync manages (an empty file, a file moved away from the resource path, an empty directory), executions refuse to delete, and the pending view says why. Enable to delete every included resource (and variable / user group) then.":
    "当文件未声明此同步管理的任何内容时（空文件、文件移出资源路径、空目录），执行会拒绝删除，待处理视图会说明原因。启用后则会删除所有包含的资源（以及变量 / 用户组）。",
  "Whether deno will be instructed to reload all dependencies. This can usually be kept disabled outside of development.":
    "是否指示 deno 重新加载所有依赖项。在开发环境之外通常可以保持禁用。",
  "Whether to assign a public IP to the build instance.":
    "是否为构建实例分配公网 IP。",
  "Whether to attempt to connect to this host / send alerts if offline. Disabling will also convert all attached resource's state to 'Unknown'.":
    "是否尝试连接到此主机 / 在离线时发送告警。禁用还会将所有关联资源的状态转换为“未知”。",
  "Whether to connect to Periphery using HTTPS.":
    "是否使用 HTTPS 连接到 Periphery。",
  "Whether to connect to the instance over the public IP. Otherwise, will use the internal IP.":
    "是否通过公网 IP 连接到实例。否则将使用内部 IP。",
  "Whether to prune unused images every day at UTC 00:00":
    "是否每天 UTC 00:00 清理未使用的镜像",
  "Whether to send alerts to the endpoint.": "是否向端点发送告警。",
  "Whether to store historical CPU, RAM, and disk usage.":
    "是否存储历史 CPU、内存和磁盘使用率。",
  "Whitelist": "白名单",
  "Will the dockerfile contents be defined in UI, stored on the server, or pulled from a git repo?":
    "Dockerfile 内容将在界面中定义、存储在服务器上，还是从 Git 仓库拉取？",
  "Will the file contents be defined in UI, stored on the server, or pulled from a git repo?":
    "文件内容将在界面中定义、存储在服务器上，还是从 Git 仓库拉取？",
  "Working Directory": "工作目录",
  "Wrapper": "包装器",
  "Write these variables to a .env-formatted file at the specified path before on_clone / on_pull are run.":
    "在运行 on_clone / on_pull 之前，将这些变量写入指定路径的 .env 格式文件。",
  "custom-public-key": "自定义公钥",
  "image name": "镜像名称",
  "ms": "毫秒",
  "seconds": "秒",
  "stage \"{name}\"": "阶段 \"{name}\"",
  "uid:gid or user (Optional)": "uid:gid 或用户（可选）",
  "{type} (JSON)": "{type}（JSON）",
};
