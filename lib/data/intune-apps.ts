import type { Command } from "../types";

export const intuneAppCommands: Command[] = [
  {
    id: "get-mobile-apps",
    title: "List all Intune apps",
    category: "Intune · Applications",
    description: "Inventory every application managed through Intune.",
    details:
      "Returns all mobile/desktop apps in Intune (Win32, MSI, Store, iOS/Android). The basis for app inventory reporting and identifying unassigned or duplicate apps.",
    module: "Microsoft.Graph.Devices.CorporateManagement",
    scopes: ["DeviceManagementApps.Read.All"],
    tags: ["intune", "apps", "inventory", "read"],
    template:
      "Get-MgDeviceAppManagementMobileApp -All | Select-Object DisplayName, Id, '@odata.type', Publisher",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-apps-mobileapp-list",
  },
  {
    id: "assign-app-to-group",
    title: "Assign an app to a group (Required install)",
    category: "Intune · Applications",
    description: "Deploy an app as a required install to a security group.",
    details:
      "Creates an app assignment with intent 'required', pushing the app to all members of a group automatically. Change the intent to 'available' to publish it in Company Portal instead.",
    module: "Microsoft.Graph.Devices.CorporateManagement",
    scopes: ["DeviceManagementApps.ReadWrite.All"],
    tags: ["intune", "apps", "assign", "deploy", "write"],
    template:
      "$body = @{\n  MobileAppAssignments = @(\n    @{\n      '@odata.type' = '#microsoft.graph.mobileAppAssignment'\n      Intent = {{Intent}}\n      Target = @{ '@odata.type' = '#microsoft.graph.groupAssignmentTarget'; GroupId = {{GroupId}} }\n    }\n  )\n}\nSet-MgDeviceAppManagementMobileApp -MobileAppId {{AppId}} -BodyParameter $body",
    parameters: [
      {
        name: "AppId",
        label: "-MobileAppId",
        description: "The ID of the Intune app to assign.",
        type: "string",
        required: true,
        placeholder: "app-guid",
        example: "d1e2f3a4-b5c6-7d8e-9f0a-1b2c3d4e5f6a",
      },
      {
        name: "Intent",
        label: "Intent",
        description:
          "How the app is deployed: 'required' installs automatically, 'available' offers it in Company Portal, 'uninstall' removes it.",
        type: "select",
        required: true,
        options: ["'required'", "'available'", "'uninstall'"],
        default: "'required'",
      },
      {
        name: "GroupId",
        label: "GroupId",
        description: "The object ID of the group to target the app assignment at.",
        type: "string",
        required: true,
        placeholder: "'aaaa1111-....'",
        example: "'aaaa1111-2222-3333-4444-555566667777'",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-apps-mobileapp-assign",
  },
  {
    id: "get-app-install-status",
    title: "Report app installation status",
    category: "Intune · Applications",
    description: "See install success/failure counts for a deployed app.",
    details:
      "Summarizes how many devices installed, failed, or are pending for a given app deployment. Key for validating rollouts and chasing failures.",
    module: "Microsoft.Graph.Devices.CorporateManagement",
    scopes: ["DeviceManagementApps.Read.All"],
    tags: ["intune", "apps", "report", "troubleshoot", "read"],
    template:
      "Get-MgDeviceAppManagementMobileApp -MobileAppId {{AppId}} -ExpandProperty installSummary | Select-Object DisplayName -ExpandProperty InstallSummary",
    parameters: [
      {
        name: "AppId",
        label: "-MobileAppId",
        description: "The ID of the app whose install summary you want.",
        type: "string",
        required: true,
        placeholder: "app-guid",
        example: "d1e2f3a4-b5c6-7d8e-9f0a-1b2c3d4e5f6a",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-apps-mobileappinstallsummary-get",
  },
  {
    id: "get-app-protection-policies",
    title: "List app protection (MAM) policies",
    category: "Intune · Applications",
    description: "Enumerate iOS and Android app protection policies.",
    details:
      "App protection policies (MAM) control how corporate data is handled inside apps on unmanaged/BYOD devices (copy-paste limits, encryption, PIN). This lists both iOS and Android policies for review.",
    module: "Microsoft.Graph.Devices.CorporateManagement",
    scopes: ["DeviceManagementApps.Read.All"],
    tags: ["intune", "apps", "mam", "byod", "protection", "read"],
    template:
      "Get-MgDeviceAppManagementiOSManagedAppProtection -All | Select-Object DisplayName, Id\nGet-MgDeviceAppManagementAndroidManagedAppProtection -All | Select-Object DisplayName, Id",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-mam-iosmanagedappprotection-list",
  },
];
