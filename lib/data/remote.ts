import type { Command } from "../types";

export const remoteCommands: Command[] = [
  {
    id: "enable-psremoting",
    title: "Enable PowerShell Remoting on a device",
    category: "Remote Management",
    description: "Turn on WinRM so the device can accept remote PowerShell sessions.",
    details:
      "Enable-PSRemoting configures the WinRM service and firewall rules so an admin can run Invoke-Command / Enter-PSSession against the device. Required once per target before remote administration.",
    module: "Microsoft.PowerShell.Core",
    tags: ["remote", "winrm", "psremoting", "setup"],
    template: "Enable-PSRemoting -Force {{SkipNetworkProfileCheck}}",
    parameters: [
      {
        name: "SkipNetworkProfileCheck",
        label: "-SkipNetworkProfileCheck",
        description:
          "Allow enabling remoting even when a network connection is set to Public. Use with care.",
        type: "boolean",
        required: false,
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/enable-psremoting",
    notes: "Run elevated on the target device. In cloud-only estates, prefer Intune remote actions over WinRM.",
  },
  {
    id: "enter-pssession",
    title: "Open an interactive remote session",
    category: "Remote Management",
    description: "Start an interactive PowerShell session on a remote computer.",
    details:
      "Enter-PSSession gives you a live remote shell — the admin equivalent of remoting into a machine to run commands interactively. Exit with Exit-PSSession.",
    module: "Microsoft.PowerShell.Core",
    tags: ["remote", "shell", "interactive", "psremoting"],
    template:
      "Enter-PSSession -ComputerName {{ComputerName}} -Credential (Get-Credential) {{UseSSL}}",
    parameters: [
      {
        name: "ComputerName",
        label: "-ComputerName",
        description: "The hostname or IP of the remote computer to connect to.",
        type: "string",
        required: true,
        placeholder: '"WKS-0142"',
        example: '"WKS-0142"',
      },
      {
        name: "UseSSL",
        label: "-UseSSL",
        description: "Connect over HTTPS (WinRM over SSL, port 5986) instead of plain HTTP.",
        type: "boolean",
        required: false,
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/enter-pssession",
  },
  {
    id: "invoke-command-remote",
    title: "Run a command on one or many remote devices",
    category: "Remote Management",
    description: "Execute a script block against remote computers in parallel.",
    details:
      "Invoke-Command fans a script block out to many machines at once — the workhorse for bulk remote administration (collecting data, restarting services, applying fixes across a fleet).",
    module: "Microsoft.PowerShell.Core",
    tags: ["remote", "bulk", "psremoting", "automation"],
    template:
      "Invoke-Command -ComputerName {{ComputerNames}} -Credential (Get-Credential) -ScriptBlock { {{ScriptBlock}} }",
    parameters: [
      {
        name: "ComputerNames",
        label: "-ComputerName",
        description: "Comma-separated list of remote computers to target.",
        type: "string",
        required: true,
        placeholder: '"WKS-01","WKS-02","WKS-03"',
        example: '"WKS-01","WKS-02"',
      },
      {
        name: "ScriptBlock",
        label: "-ScriptBlock",
        description: "The PowerShell commands to execute on each remote computer.",
        type: "multiline",
        required: true,
        placeholder: "Get-Service -Name Spooler | Restart-Service",
        example: "Get-Service -Name Spooler | Restart-Service",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/invoke-command",
  },
  {
    id: "new-cimsession-remote",
    title: "Query remote hardware/OS with CIM",
    category: "Remote Management",
    description: "Pull WMI/CIM data (serial, model, OS) from a remote device.",
    details:
      "Get-CimInstance over a CIM session retrieves structured management data from remote machines using WS-Man. Ideal for scripted inventory without an interactive session.",
    module: "CimCmdlets",
    tags: ["remote", "cim", "wmi", "inventory"],
    template:
      "Get-CimInstance -ComputerName {{ComputerName}} -ClassName {{ClassName}} | Select-Object *",
    parameters: [
      {
        name: "ComputerName",
        label: "-ComputerName",
        description: "The remote computer to query.",
        type: "string",
        required: true,
        placeholder: '"WKS-0142"',
        example: '"WKS-0142"',
      },
      {
        name: "ClassName",
        label: "-ClassName",
        description:
          "The CIM/WMI class to query, e.g. Win32_BIOS (serial), Win32_ComputerSystem (model), Win32_OperatingSystem (OS).",
        type: "select",
        required: true,
        options: [
          "Win32_ComputerSystem",
          "Win32_BIOS",
          "Win32_OperatingSystem",
          "Win32_LogicalDisk",
          "Win32_NetworkAdapterConfiguration",
        ],
        default: "Win32_ComputerSystem",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/cimcmdlets/get-ciminstance",
  },
  {
    id: "test-connection-remote",
    title: "Test connectivity to a remote host",
    category: "Remote Management",
    description: "Ping-style reachability and latency check to a host.",
    details:
      "Test-Connection verifies a device is online and reachable before attempting remote actions, and reports latency. The -Quiet form returns a simple boolean for use in scripts.",
    module: "Microsoft.PowerShell.Management",
    tags: ["remote", "network", "diagnostics", "ping"],
    template: "Test-Connection -TargetName {{TargetName}} -Count {{Count}}",
    parameters: [
      {
        name: "TargetName",
        label: "-TargetName",
        description: "The hostname or IP to test connectivity to.",
        type: "string",
        required: true,
        placeholder: '"WKS-0142"',
        example: '"8.8.8.8"',
      },
      {
        name: "Count",
        label: "-Count",
        description: "Number of echo requests to send.",
        type: "number",
        required: true,
        placeholder: "4",
        example: "4",
        default: "4",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection",
  },
];
