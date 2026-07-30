import type { Command } from "../types";

export const enrollmentAutopilotCommands: Command[] = [
  {
    id: "get-autopilot-devices",
    title: "List Windows Autopilot devices",
    category: "Intune · Enrollment & Autopilot",
    description: "Show all devices registered for Windows Autopilot.",
    details:
      "Autopilot lets new Windows devices provision themselves into Entra ID and Intune out of the box. This lists all registered Autopilot device identities, including serial number and group tag.",
    module: "Microsoft.Graph.DeviceManagement.Enrollment",
    scopes: ["DeviceManagementServiceConfig.Read.All"],
    tags: ["intune", "autopilot", "enrollment", "provisioning", "read"],
    template:
      "Get-MgDeviceManagementWindowsAutopilotDeviceIdentity -All | Select-Object SerialNumber, Model, Manufacturer, GroupTag, EnrollmentState",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-enrollment-windowsautopilotdeviceidentity-list",
  },
  {
    id: "collect-autopilot-hash-local",
    title: "Collect the Autopilot hardware hash (on device)",
    category: "Intune · Enrollment & Autopilot",
    description: "Export a device's hardware hash to a CSV for Autopilot registration.",
    details:
      "Run locally on a Windows device to capture its hardware identifier (4K HH). The resulting CSV is uploaded to Intune to register the device for Autopilot. The standard first step of Autopilot onboarding.",
    module: "Get-WindowsAutopilotInfo (PSGallery script)",
    tags: ["autopilot", "enrollment", "local", "hardware-hash", "onboarding"],
    template:
      "Install-Script -Name Get-WindowsAutopilotInfo -Force\nSet-ExecutionPolicy -Scope Process RemoteSigned -Force\nGet-WindowsAutopilotInfo -OutputFile {{OutputFile}} {{GroupTag}}",
    parameters: [
      {
        name: "OutputFile",
        label: "-OutputFile",
        description: "Path to write the hardware-hash CSV that you will upload to Intune.",
        type: "string",
        required: true,
        placeholder: '"C:\\Temp\\AutopilotHash.csv"',
        example: '"C:\\Temp\\AutopilotHash.csv"',
      },
      {
        name: "GroupTag",
        label: "-GroupTag",
        description:
          "Optional group tag written into the CSV to categorize the device (e.g. by department or deployment profile).",
        type: "string",
        required: false,
        placeholder: '"Finance-Laptops"',
        example: '"Finance-Laptops"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/autopilot/add-devices",
    notes: "Run in an elevated PowerShell session on the target device.",
  },
  {
    id: "get-enrollment-configurations",
    title: "List enrollment status page / restrictions",
    category: "Intune · Enrollment & Autopilot",
    description: "Enumerate device enrollment configurations (ESP, restrictions).",
    details:
      "Enrollment configurations include the Enrollment Status Page (ESP) and enrollment restrictions that control platform limits and per-user device caps. This lists them for review.",
    module: "Microsoft.Graph.DeviceManagement.Enrollment",
    scopes: ["DeviceManagementServiceConfig.Read.All"],
    tags: ["intune", "enrollment", "esp", "restrictions", "read"],
    template:
      "Get-MgDeviceManagementDeviceEnrollmentConfiguration -All | Select-Object DisplayName, Id, '@odata.type', Priority",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-onboarding-deviceenrollmentconfiguration-list",
  },
  {
    id: "get-autopilot-profiles",
    title: "List Autopilot deployment profiles",
    category: "Intune · Enrollment & Autopilot",
    description: "Show configured Windows Autopilot deployment profiles.",
    details:
      "Deployment profiles define the out-of-box experience for Autopilot devices (user-driven vs self-deploying, naming template, hidden prompts). Listing them helps document your provisioning setup.",
    module: "Microsoft.Graph.DeviceManagement.Enrollment",
    scopes: ["DeviceManagementServiceConfig.Read.All"],
    tags: ["intune", "autopilot", "profile", "provisioning", "read"],
    template:
      "Get-MgDeviceManagementWindowsAutopilotDeploymentProfile -All | Select-Object DisplayName, Id, DeviceNameTemplate, EnrollmentStatusScreenSettings",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/graph/api/intune-enrollment-windowsautopilotdeploymentprofile-list",
  },
];
