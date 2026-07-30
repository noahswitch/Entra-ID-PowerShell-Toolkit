import type { Command } from "../types";

export const intunePolicyCommands: Command[] = [
  {
    id: "get-compliance-policies",
    title: "List device compliance policies",
    category: "Intune · Policies",
    description: "Enumerate all Intune compliance policies in the tenant.",
    details:
      "Compliance policies define the rules a device must meet (encryption, OS version, password) to be marked compliant. Listing them is the first step to auditing or documenting your compliance baseline.",
    module: "Microsoft.Graph.DeviceManagement",
    scopes: ["DeviceManagementConfiguration.Read.All"],
    tags: ["intune", "compliance", "policy", "audit", "read"],
    template:
      "Get-MgDeviceManagementDeviceCompliancePolicy -All | Select-Object DisplayName, Id, '@odata.type', LastModifiedDateTime",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-deviceconfig-devicecompliancepolicy-list",
  },
  {
    id: "get-config-profiles",
    title: "List device configuration profiles",
    category: "Intune · Policies",
    description: "Enumerate configuration profiles applied to managed devices.",
    details:
      "Device configuration profiles push settings (Wi-Fi, VPN, restrictions, endpoint protection) to devices. This inventory helps you audit what settings are being deployed and to whom.",
    module: "Microsoft.Graph.DeviceManagement",
    scopes: ["DeviceManagementConfiguration.Read.All"],
    tags: ["intune", "configuration", "policy", "audit", "read"],
    template:
      "Get-MgDeviceManagementDeviceConfiguration -All | Select-Object DisplayName, Id, '@odata.type', LastModifiedDateTime",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-deviceconfig-deviceconfiguration-list",
  },
  {
    id: "new-compliance-policy-windows",
    title: "Create a Windows compliance policy",
    category: "Intune · Policies",
    description: "Create a baseline Windows 10/11 compliance policy requiring BitLocker.",
    details:
      "Creates a Windows compliance policy enforcing BitLocker, Secure Boot, and a minimum OS version. Assign it to a group afterward. Non-compliant devices can be blocked by Conditional Access.",
    module: "Microsoft.Graph.DeviceManagement",
    scopes: ["DeviceManagementConfiguration.ReadWrite.All"],
    tags: ["intune", "compliance", "windows", "bitlocker", "create", "write"],
    template:
      "$params = @{\n  '@odata.type' = '#microsoft.graph.windows10CompliancePolicy'\n  DisplayName = {{DisplayName}}\n  BitLockerEnabled = $true\n  SecureBootEnabled = $true\n  OsMinimumVersion = {{OsMinimumVersion}}\n  PasswordRequired = $true\n}\nNew-MgDeviceManagementDeviceCompliancePolicy -BodyParameter $params",
    parameters: [
      {
        name: "DisplayName",
        label: "DisplayName",
        description: "Name of the compliance policy.",
        type: "string",
        required: true,
        placeholder: '"Windows - Baseline Compliance"',
        example: '"Windows - Baseline Compliance"',
      },
      {
        name: "OsMinimumVersion",
        label: "OsMinimumVersion",
        description:
          "Minimum acceptable OS build. Devices below this version are marked non-compliant (e.g. 10.0.22000.0 for Windows 11).",
        type: "string",
        required: true,
        placeholder: '"10.0.19045.0"',
        example: '"10.0.22621.0"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-deviceconfig-windows10compliancepolicy-create",
  },
  {
    id: "assign-compliance-policy",
    title: "Assign a compliance policy to a group",
    category: "Intune · Policies",
    description: "Target a compliance policy at a security group.",
    details:
      "Deploys an existing compliance policy to the members of a group. Assignment is what actually makes a policy take effect; a policy with no assignments does nothing.",
    module: "Microsoft.Graph.DeviceManagement",
    scopes: ["DeviceManagementConfiguration.ReadWrite.All"],
    tags: ["intune", "compliance", "assign", "deploy", "write"],
    template:
      "$assignment = @{\n  Assignments = @(\n    @{ Target = @{ '@odata.type' = '#microsoft.graph.groupAssignmentTarget'; GroupId = {{GroupId}} } }\n  )\n}\nSet-MgDeviceManagementDeviceCompliancePolicy -DeviceCompliancePolicyId {{PolicyId}} -BodyParameter $assignment",
    parameters: [
      {
        name: "PolicyId",
        label: "-DeviceCompliancePolicyId",
        description: "The ID of the compliance policy to assign.",
        type: "string",
        required: true,
        placeholder: "policy-guid",
        example: "b1c2d3e4-f5a6-7b8c-9d0e-1f2a3b4c5d6e",
      },
      {
        name: "GroupId",
        label: "GroupId",
        description: "The object ID of the Entra ID group to target the policy at.",
        type: "string",
        required: true,
        placeholder: "'aaaa1111-....'",
        example: "'aaaa1111-2222-3333-4444-555566667777'",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-deviceconfig-devicecompliancepolicy-assign",
  },
  {
    id: "get-config-profile-assignments",
    title: "Report configuration profile assignments",
    category: "Intune · Policies",
    description: "Show which groups a configuration profile is deployed to.",
    details:
      "Lists the assignment targets of a configuration profile so you can confirm scope and troubleshoot why devices are (or are not) receiving settings.",
    module: "Microsoft.Graph.DeviceManagement",
    scopes: ["DeviceManagementConfiguration.Read.All"],
    tags: ["intune", "configuration", "assignment", "troubleshoot", "read"],
    template:
      "Get-MgDeviceManagementDeviceConfigurationAssignment -DeviceConfigurationId {{ConfigurationId}} | Select-Object Id, Target",
    parameters: [
      {
        name: "ConfigurationId",
        label: "-DeviceConfigurationId",
        description: "The ID of the device configuration profile to inspect.",
        type: "string",
        required: true,
        placeholder: "config-guid",
        example: "c1d2e3f4-a5b6-7c8d-9e0f-1a2b3c4d5e6f",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-deviceconfig-deviceconfigurationassignment-list",
  },
];
