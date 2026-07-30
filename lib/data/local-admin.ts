import type { Command } from "../types";

export const localAdminCommands: Command[] = [
  {
    id: "get-computerinfo",
    title: "Get full local computer information",
    category: "Local Device · Administration",
    description: "Dump hardware, OS, BIOS, and domain info for the local machine.",
    details:
      "Get-ComputerInfo returns a rich object covering OS version/build, manufacturer/model, BIOS, memory, and domain/workgroup membership — a one-stop inventory snapshot for a single device.",
    module: "Microsoft.PowerShell.Management",
    tags: ["local", "inventory", "diagnostics", "hardware"],
    template:
      "Get-ComputerInfo | Select-Object CsName, WindowsProductName, OsVersion, OsBuildNumber, CsManufacturer, CsModel, BiosSerialNumber, CsDomain",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-computerinfo",
  },
  {
    id: "get-bitlocker-key",
    title: "Retrieve local BitLocker recovery key",
    category: "Local Device · Administration",
    description: "Show BitLocker protection status and recovery password for a drive.",
    details:
      "Displays encryption status and the numeric recovery password stored locally. Useful for verifying escrow and for emergency recovery. Requires an elevated session.",
    module: "BitLocker",
    tags: ["bitlocker", "encryption", "security", "recovery", "local"],
    template:
      "Get-BitLockerVolume -MountPoint {{MountPoint}} | Select-Object MountPoint, VolumeStatus, ProtectionStatus, EncryptionPercentage -ExpandProperty KeyProtector",
    parameters: [
      {
        name: "MountPoint",
        label: "-MountPoint",
        description: "The drive letter to inspect (e.g. C:).",
        type: "string",
        required: true,
        placeholder: '"C:"',
        example: '"C:"',
        default: '"C:"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/bitlocker/get-bitlockervolume",
    notes: "In Intune-managed environments, recovery keys are also escrowed in Entra ID.",
  },
  {
    id: "get-localgroupmember-admins",
    title: "List local Administrators group members",
    category: "Local Device · Administration",
    description: "Audit who has local admin rights on the device.",
    details:
      "Enumerates members of the local Administrators group — a key local-privilege audit. Combine with LAPS reporting to confirm only intended accounts have admin rights.",
    module: "Microsoft.PowerShell.LocalAccounts",
    tags: ["local", "security", "admin", "audit"],
    template: "Get-LocalGroupMember -Group 'Administrators'",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/get-localgroupmember",
  },
  {
    id: "add-localgroupmember",
    title: "Add a user to a local group",
    category: "Local Device · Administration",
    description: "Grant a domain/Entra user membership in a local group.",
    details:
      "Adds a principal to a local group such as Administrators or Remote Desktop Users. For Entra-joined devices use the AzureAD\\UPN form of the account name.",
    module: "Microsoft.PowerShell.LocalAccounts",
    tags: ["local", "security", "admin", "write"],
    template: "Add-LocalGroupMember -Group {{Group}} -Member {{Member}}",
    parameters: [
      {
        name: "Group",
        label: "-Group",
        description: "The local group to add the member to.",
        type: "string",
        required: true,
        placeholder: '"Administrators"',
        example: '"Remote Desktop Users"',
        default: '"Administrators"',
      },
      {
        name: "Member",
        label: "-Member",
        description:
          "The account to add. Use DOMAIN\\user, AzureAD\\user@contoso.com for Entra-joined devices, or a local user name.",
        type: "string",
        required: true,
        placeholder: '"AzureAD\\jsmith@contoso.com"',
        example: '"AzureAD\\jsmith@contoso.com"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/add-localgroupmember",
  },
  {
    id: "get-service-status",
    title: "Check and restart a Windows service",
    category: "Local Device · Administration",
    description: "Inspect a service and restart it if it is not running.",
    details:
      "Gets a service's status and restarts it. A common remote-support action when an agent (e.g. Intune Management Extension, Defender) has stopped.",
    module: "Microsoft.PowerShell.Management",
    tags: ["local", "services", "troubleshoot", "restart"],
    template:
      "Get-Service -Name {{ServiceName}} | Format-List Status, Name, DisplayName\nRestart-Service -Name {{ServiceName}} -Force",
    parameters: [
      {
        name: "ServiceName",
        label: "-Name",
        description: "The service name (short name, not display name) to check and restart.",
        type: "string",
        required: true,
        placeholder: '"IntuneManagementExtension"',
        example: '"IntuneManagementExtension"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/restart-service",
  },
  {
    id: "get-eventlog-errors",
    title: "Query recent system errors from the event log",
    category: "Local Device · Administration",
    description: "Pull the most recent error-level events from the System log.",
    details:
      "Uses Get-WinEvent with a filter hashtable to efficiently return recent error events — the fast way to triage crashes, service failures, and driver problems during remote support.",
    module: "Microsoft.PowerShell.Diagnostics",
    tags: ["local", "eventlog", "troubleshoot", "diagnostics"],
    template:
      "Get-WinEvent -FilterHashtable @{ LogName = {{LogName}}; Level = 2 } -MaxEvents {{MaxEvents}} | Select-Object TimeCreated, Id, ProviderName, Message",
    parameters: [
      {
        name: "LogName",
        label: "LogName",
        description: "The event log to query (System, Application, Security, etc.).",
        type: "select",
        required: true,
        options: ["'System'", "'Application'", "'Security'", "'Setup'"],
        default: "'System'",
      },
      {
        name: "MaxEvents",
        label: "-MaxEvents",
        description: "How many of the most recent matching events to return.",
        type: "number",
        required: true,
        placeholder: "20",
        example: "20",
        default: "20",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent",
  },
  {
    id: "install-winget-app",
    title: "Install software with winget",
    category: "Local Device · Administration",
    description: "Silently install an application via the Windows Package Manager.",
    details:
      "winget installs and updates apps from the Microsoft/community repositories. Great for quick, scripted installs during provisioning or remote support without hunting for installers.",
    module: "Windows Package Manager (winget)",
    tags: ["local", "software", "install", "winget"],
    template:
      "winget install --id {{PackageId}} --silent --accept-package-agreements --accept-source-agreements",
    parameters: [
      {
        name: "PackageId",
        label: "--id",
        description:
          "The winget package identifier of the app to install (find it with 'winget search <name>').",
        type: "string",
        required: true,
        placeholder: "Microsoft.PowerShell",
        example: "Google.Chrome",
      },
    ],
    reference: "https://learn.microsoft.com/en-us/windows/package-manager/winget/install",
  },
  {
    id: "get-windowsupdate-log",
    title: "Check pending Windows Updates",
    category: "Local Device · Administration",
    description: "List available/pending Windows updates on the local device.",
    details:
      "Uses the PSWindowsUpdate community module to enumerate updates the device is missing — useful when validating update-ring behavior or patching a device manually during support.",
    module: "PSWindowsUpdate",
    tags: ["local", "updates", "patching", "troubleshoot"],
    template:
      "Install-Module PSWindowsUpdate -Scope CurrentUser -Force\nImport-Module PSWindowsUpdate\nGet-WindowsUpdate {{AcceptAll}}",
    parameters: [
      {
        name: "AcceptAll",
        label: "-AcceptAll -Install -AutoReboot",
        description:
          "Also download, install, and auto-reboot for all found updates. Leave off to only list pending updates.",
        type: "boolean",
        required: false,
      },
    ],
    reference: "https://www.powershellgallery.com/packages/PSWindowsUpdate",
    notes: "PSWindowsUpdate is a community module; validate before using on production fleets.",
  },
];
