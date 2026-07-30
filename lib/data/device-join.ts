import type { Command } from "../types";

export const deviceJoinCommands: Command[] = [
  {
    id: "dsregcmd-status",
    title: "Check Entra ID join status (dsregcmd)",
    category: "Local Device · Join & Identity",
    description: "Show whether a Windows device is Entra joined, hybrid joined, or registered.",
    details:
      "dsregcmd /status is the definitive local diagnostic for device identity. It reports AzureAdJoined, DomainJoined, and WorkplaceJoined states plus SSO and MDM URLs — the first thing to run when troubleshooting join or Conditional Access issues.",
    module: "Windows built-in (dsregcmd.exe)",
    tags: ["join", "entra", "hybrid", "diagnostics", "local"],
    template: "dsregcmd /status",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-device-dsregcmd",
    notes: "Run in a normal or elevated prompt on the device itself.",
  },
  {
    id: "dsregcmd-join-debug",
    title: "Force Entra ID join / debug registration",
    category: "Local Device · Join & Identity",
    description: "Trigger and debug automatic Entra ID join for a device.",
    details:
      "Runs the automatic device registration task and prints detailed debug output. Use when a device that should auto-join Entra ID (via the scheduled task) is not registering.",
    module: "Windows built-in (dsregcmd.exe)",
    tags: ["join", "entra", "registration", "troubleshoot", "local"],
    template: "dsregcmd /debug /join",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-device-dsregcmd",
    notes: "Requires an elevated session. Sign out/in afterward for changes to fully apply.",
  },
  {
    id: "add-computer-domain",
    title: "Join a computer to an Active Directory domain",
    category: "Local Device · Join & Identity",
    description: "Join a Windows device to an on-prem AD domain and restart.",
    details:
      "Classic domain join using Add-Computer. For hybrid Entra join, the domain-joined device is then synced to Entra ID by Entra Connect. Prompts for domain credentials.",
    module: "Microsoft.PowerShell.Management",
    tags: ["join", "domain", "active-directory", "hybrid", "local"],
    template:
      "Add-Computer -DomainName {{DomainName}} -Credential (Get-Credential) {{OUPath}} -Restart",
    parameters: [
      {
        name: "DomainName",
        label: "-DomainName",
        description: "The FQDN of the Active Directory domain to join.",
        type: "string",
        required: true,
        placeholder: '"corp.contoso.com"',
        example: '"corp.contoso.com"',
      },
      {
        name: "OUPath",
        label: "-OUPath",
        description:
          "Optional distinguished name of the OU to create the computer object in. Omit to use the default Computers container.",
        type: "string",
        required: false,
        placeholder: '"OU=Workstations,DC=corp,DC=contoso,DC=com"',
        example: '"OU=Workstations,DC=corp,DC=contoso,DC=com"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/add-computer",
    notes: "Requires elevation and an account permitted to join the domain.",
  },
  {
    id: "get-mdm-enrollment-status",
    title: "Check local MDM enrollment status",
    category: "Local Device · Join & Identity",
    description: "Report the device's MDM (Intune) enrollment from the local registry.",
    details:
      "Reads the enrollment entries under the Enrollments registry key to confirm the device is enrolled in an MDM authority (Intune) and shows the enrollment UPN and server.",
    module: "Windows built-in (registry)",
    tags: ["mdm", "intune", "enrollment", "diagnostics", "local"],
    template:
      "Get-ChildItem 'HKLM:\\SOFTWARE\\Microsoft\\Enrollments' -Recurse -ErrorAction SilentlyContinue | Get-ItemProperty | Where-Object { $_.UPN } | Select-Object UPN, ProviderID, EnrollmentState",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/mem/intune/enrollment/windows-enrollment-methods",
  },
  {
    id: "start-mdm-sync-local",
    title: "Trigger MDM/Intune sync locally (deviceenroller)",
    category: "Local Device · Join & Identity",
    description: "Kick off an Intune policy sync from the device itself.",
    details:
      "Runs the device enroller to force an immediate MDM sync so the device pulls new policies and apps — the local equivalent of clicking 'Sync' in the Company Portal. Handy in remote sessions.",
    module: "Windows built-in (deviceenroller.exe)",
    tags: ["mdm", "intune", "sync", "local", "troubleshoot"],
    template:
      "Get-ScheduledTask | Where-Object { $_.TaskName -eq 'PushLaunch' } | Start-ScheduledTask",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/mem/intune/user-help/sync-your-device-manually-windows",
    notes: "The PushLaunch task lives under \\Microsoft\\Windows\\EnterpriseMgmt\\{EnrollmentGUID}.",
  },
];
