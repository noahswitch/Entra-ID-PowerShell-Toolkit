import type { Command } from "../types";

export const intuneDeviceCommands: Command[] = [
  {
    id: "get-managed-devices",
    title: "List all Intune managed devices",
    category: "Intune · Devices",
    description: "Inventory every device enrolled in Intune with key compliance data.",
    details:
      "Returns all managed devices with OS, ownership, compliance state, and last check-in. The primary inventory query for Intune administrators and the basis for most device reports.",
    module: "Microsoft.Graph.DeviceManagement",
    scopes: ["DeviceManagementManagedDevices.Read.All"],
    tags: ["intune", "devices", "inventory", "compliance", "read"],
    template:
      "Get-MgDeviceManagementManagedDevice -All | Select-Object DeviceName, OperatingSystem, OSVersion, ComplianceState, ManagedDeviceOwnerType, LastSyncDateTime, UserPrincipalName",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.devicemanagement/get-mgdevicemanagementmanageddevice",
  },
  {
    id: "get-managed-devices-noncompliant",
    title: "List non-compliant devices",
    category: "Intune · Devices",
    description: "Filter Intune devices to only those failing compliance.",
    details:
      "Server-side filters managed devices to ComplianceState = noncompliant so you can target remediation. Feeds compliance dashboards and helpdesk follow-up.",
    module: "Microsoft.Graph.DeviceManagement",
    scopes: ["DeviceManagementManagedDevices.Read.All"],
    tags: ["intune", "devices", "compliance", "report", "read"],
    template:
      "Get-MgDeviceManagementManagedDevice -Filter \"complianceState eq 'noncompliant'\" -All | Select-Object DeviceName, UserPrincipalName, OperatingSystem, LastSyncDateTime",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-list",
  },
  {
    id: "sync-managed-device",
    title: "Force a device to sync (check in) with Intune",
    category: "Intune · Devices",
    description: "Trigger an immediate policy/app sync on a managed device.",
    details:
      "Sends a remote 'sync' action so the device checks in and picks up newly assigned policies and apps without waiting for the next scheduled cycle. The most common day-to-day remote action.",
    module: "Microsoft.Graph.DeviceManagement.Actions",
    scopes: ["DeviceManagementManagedDevices.PrivilegedOperations.All"],
    tags: ["intune", "devices", "sync", "remote-action", "write"],
    template: "Sync-MgDeviceManagementManagedDevice -ManagedDeviceId {{ManagedDeviceId}}",
    parameters: [
      {
        name: "ManagedDeviceId",
        label: "-ManagedDeviceId",
        description: "The Intune managed device ID (from Get-MgDeviceManagementManagedDevice).",
        type: "string",
        required: true,
        placeholder: "1a2b3c4d-....",
        example: "1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-syncdevice",
  },
  {
    id: "reboot-managed-device",
    title: "Remotely reboot a device",
    category: "Intune · Devices",
    description: "Send a remote restart command to a managed device.",
    details:
      "Forces a managed Windows device to reboot remotely — useful after installing updates or applying configuration that requires a restart.",
    module: "Microsoft.Graph.DeviceManagement.Actions",
    scopes: ["DeviceManagementManagedDevices.PrivilegedOperations.All"],
    tags: ["intune", "devices", "reboot", "remote-action", "write"],
    template: "Restart-MgDeviceManagementManagedDevice -ManagedDeviceId {{ManagedDeviceId}}",
    parameters: [
      {
        name: "ManagedDeviceId",
        label: "-ManagedDeviceId",
        description: "The Intune managed device ID to reboot.",
        type: "string",
        required: true,
        placeholder: "1a2b3c4d-....",
        example: "1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-rebootnow",
  },
  {
    id: "wipe-managed-device",
    title: "Wipe a device (factory reset)",
    category: "Intune · Devices",
    description: "Remotely wipe a lost or retired device back to factory settings.",
    details:
      "Erases a device and returns it to out-of-box state. A critical security action for lost/stolen hardware. Optionally keep the enrollment or user data with the switches. Highly destructive — verify the target device ID.",
    module: "Microsoft.Graph.DeviceManagement.Actions",
    scopes: ["DeviceManagementManagedDevices.PrivilegedOperations.All"],
    tags: ["intune", "devices", "wipe", "security", "remote-action", "destructive", "write"],
    template:
      "Clear-MgDeviceManagementManagedDevice -ManagedDeviceId {{ManagedDeviceId}} {{KeepUserData}}",
    parameters: [
      {
        name: "ManagedDeviceId",
        label: "-ManagedDeviceId",
        description: "The Intune managed device ID of the device to wipe.",
        type: "string",
        required: true,
        placeholder: "1a2b3c4d-....",
        example: "1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d",
      },
      {
        name: "KeepUserData",
        label: "-KeepUserData",
        description:
          "Preserve user data during the wipe (Windows Autopilot reset style). Leave off for a full factory reset of lost/stolen devices.",
        type: "boolean",
        required: false,
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-wipe",
    notes: "Destructive and irreversible. Double-check the device ID before running.",
  },
  {
    id: "retire-managed-device",
    title: "Retire a device (remove company data)",
    category: "Intune · Devices",
    description: "Remove company data and management while leaving personal data intact.",
    details:
      "Unenrolls a device and removes managed apps, policies, and company data, but keeps the user's personal content. The correct action for BYOD offboarding, as opposed to a full wipe.",
    module: "Microsoft.Graph.DeviceManagement.Actions",
    scopes: ["DeviceManagementManagedDevices.PrivilegedOperations.All"],
    tags: ["intune", "devices", "retire", "byod", "offboarding", "write"],
    template: "Invoke-MgRetireDeviceManagementManagedDevice -ManagedDeviceId {{ManagedDeviceId}}",
    parameters: [
      {
        name: "ManagedDeviceId",
        label: "-ManagedDeviceId",
        description: "The Intune managed device ID to retire.",
        type: "string",
        required: true,
        placeholder: "1a2b3c4d-....",
        example: "1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-retire",
  },
  {
    id: "get-device-primaryuser",
    title: "Get a device's primary user",
    category: "Intune · Devices",
    description: "Show which user is set as the primary user of a managed device.",
    details:
      "Returns the primary user associated with a device. Primary user drives company-portal experience and per-user app targeting. Useful when reassigning shared or reassigned hardware.",
    module: "Microsoft.Graph.DeviceManagement",
    scopes: ["DeviceManagementManagedDevices.Read.All"],
    tags: ["intune", "devices", "user", "read"],
    template:
      "Get-MgDeviceManagementManagedDeviceUser -ManagedDeviceId {{ManagedDeviceId}} | Select-Object DisplayName, UserPrincipalName, Id",
    parameters: [
      {
        name: "ManagedDeviceId",
        label: "-ManagedDeviceId",
        description: "The Intune managed device ID whose primary user you want.",
        type: "string",
        required: true,
        placeholder: "1a2b3c4d-....",
        example: "1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-list",
  },
  {
    id: "get-device-encryption",
    title: "Report device BitLocker / encryption state",
    category: "Intune · Devices",
    description: "List managed devices and whether they are encrypted.",
    details:
      "Reports the encryption state of each managed device so you can confirm BitLocker/FileVault coverage across the fleet — a common compliance and audit requirement.",
    module: "Microsoft.Graph.DeviceManagement",
    scopes: ["DeviceManagementManagedDevices.Read.All"],
    tags: ["intune", "devices", "bitlocker", "encryption", "compliance", "read"],
    template:
      "Get-MgDeviceManagementManagedDevice -All | Select-Object DeviceName, OperatingSystem, IsEncrypted, UserPrincipalName | Sort-Object IsEncrypted",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-get",
  },
];
