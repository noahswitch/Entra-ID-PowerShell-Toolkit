import type { Command } from "../types";

export const entraDeviceCommands: Command[] = [
  {
    id: "get-mgdevice-all",
    title: "List all Entra ID registered devices",
    category: "Entra ID · Devices",
    description: "Enumerate every device object registered or joined to the directory.",
    details:
      "Returns all device objects, including their join type (Azure AD joined, hybrid joined, registered), OS, and trust type. The foundation for device inventory and stale-device cleanup reporting.",
    module: "Microsoft.Graph.Identity.DirectoryManagement",
    scopes: ["Device.Read.All"],
    tags: ["devices", "inventory", "list", "read"],
    template:
      "Get-MgDevice -All | Select-Object DisplayName, DeviceId, OperatingSystem, TrustType, IsCompliant, ApproximateLastSignInDateTime",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.directorymanagement/get-mgdevice",
  },
  {
    id: "get-mgdevice-stale",
    title: "Find stale devices (no recent sign-in)",
    category: "Entra ID · Devices",
    description: "List devices that have not signed in since a chosen cutoff date.",
    details:
      "Identifies devices whose ApproximateLastSignInDateTime is older than a threshold so you can disable or delete stale objects. Reducing stale devices tightens Conditional Access and improves inventory accuracy.",
    module: "Microsoft.Graph.Identity.DirectoryManagement",
    scopes: ["Device.Read.All"],
    tags: ["devices", "stale", "cleanup", "report", "read"],
    template:
      "$cutoff = (Get-Date).AddDays(-{{Days}})\nGet-MgDevice -All | Where-Object { $_.ApproximateLastSignInDateTime -lt $cutoff } | Select-Object DisplayName, DeviceId, OperatingSystem, ApproximateLastSignInDateTime",
    parameters: [
      {
        name: "Days",
        label: "days",
        description:
          "Number of days of inactivity that marks a device as stale. Devices with no sign-in in this many days are returned.",
        type: "number",
        required: true,
        placeholder: "90",
        example: "90",
        default: "90",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/entra/identity/devices/manage-stale-devices",
  },
  {
    id: "update-mgdevice-disable",
    title: "Disable an Entra ID device",
    category: "Entra ID · Devices",
    description: "Block a device object so it can no longer be used to access resources.",
    details:
      "Sets AccountEnabled to false on the device object. A disabled device fails Conditional Access device checks. Use as a safer intermediate step before deleting stale or lost devices.",
    module: "Microsoft.Graph.Identity.DirectoryManagement",
    scopes: ["Device.ReadWrite.All"],
    tags: ["devices", "disable", "security", "write"],
    template: "Update-MgDevice -DeviceId {{DeviceObjectId}} -AccountEnabled:$false",
    parameters: [
      {
        name: "DeviceObjectId",
        label: "-DeviceId",
        description:
          "The directory object ID of the device (the 'Id' property, not the hardware DeviceId GUID).",
        type: "string",
        required: true,
        placeholder: "cccc3333-....",
        example: "cccc3333-4444-5555-6666-777788889999",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.directorymanagement/update-mgdevice",
  },
  {
    id: "remove-mgdevice",
    title: "Delete an Entra ID device object",
    category: "Entra ID · Devices",
    description: "Remove a stale or retired device from the directory.",
    details:
      "Deletes the device object from Entra ID. Typically the last step of stale-device cleanup after disabling and confirming the device is no longer in use.",
    module: "Microsoft.Graph.Identity.DirectoryManagement",
    scopes: ["Device.ReadWrite.All"],
    tags: ["devices", "delete", "cleanup", "write", "destructive"],
    template: "Remove-MgDevice -DeviceId {{DeviceObjectId}}",
    parameters: [
      {
        name: "DeviceObjectId",
        label: "-DeviceId",
        description: "The directory object ID of the device to delete.",
        type: "string",
        required: true,
        placeholder: "cccc3333-....",
        example: "cccc3333-4444-5555-6666-777788889999",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.directorymanagement/remove-mgdevice",
    notes: "Destructive. In hybrid environments, delete from Intune/AD first to avoid re-sync.",
  },
];
