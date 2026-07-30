import type { Command } from "../types";

// Template convention used across every command:
//   * Each parameter maps to a standalone {{Name}} token in the template.
//   * A value parameter renders as "<label> <value>" (e.g. "-Scopes ...").
//   * A switch (boolean) parameter renders as just "<label>" when enabled.
//   * Empty optional parameters render to nothing; extra spaces are collapsed.

export const connectionCommands: Command[] = [
  {
    id: "install-graph-sdk",
    title: "Install the Microsoft Graph PowerShell SDK",
    category: "Connection & Setup",
    description: "Install the Microsoft.Graph module used for Entra ID and Intune automation.",
    details:
      "The Microsoft Graph PowerShell SDK is the modern, supported way to manage Entra ID (Azure AD) and Intune. It replaces the deprecated AzureAD and MSOnline modules. Install it once per machine.",
    module: "PowerShellGet",
    tags: ["setup", "install", "graph", "module"],
    template: "Install-Module Microsoft.Graph {{Scope}} -Repository PSGallery -Force {{AllowClobber}}",
    parameters: [
      {
        name: "Scope",
        label: "-Scope",
        description:
          "Where the module is installed. 'CurrentUser' does not require admin rights; 'AllUsers' installs machine-wide and needs an elevated session.",
        type: "select",
        required: true,
        options: ["CurrentUser", "AllUsers"],
        default: "CurrentUser",
      },
      {
        name: "AllowClobber",
        label: "-AllowClobber",
        description:
          "Allow the new module to overwrite command names that already exist from other modules. Useful when older Graph/AzureAD modules are present.",
        type: "boolean",
        required: false,
        default: "true",
      },
    ],
    reference: "https://learn.microsoft.com/en-us/powershell/microsoftgraph/installation",
    notes:
      "Microsoft.Graph is a large meta-module. To keep sessions fast, install only the sub-modules you need, e.g. Microsoft.Graph.Users, Microsoft.Graph.DeviceManagement.",
  },
  {
    id: "connect-mggraph-interactive",
    title: "Connect to Microsoft Graph (interactive sign-in)",
    category: "Connection & Setup",
    description: "Sign in to Microsoft Graph interactively with delegated permission scopes.",
    details:
      "Opens a browser window for interactive authentication. Request only the scopes you need — Graph prompts for consent the first time. This is the starting point for almost every Entra ID or Intune task.",
    module: "Microsoft.Graph.Authentication",
    scopes: ["User.Read.All", "Device.Read.All", "DeviceManagementManagedDevices.Read.All"],
    tags: ["connect", "authentication", "sign-in", "scopes"],
    template: "Connect-MgGraph {{Scopes}} {{TenantId}}",
    parameters: [
      {
        name: "Scopes",
        label: "-Scopes",
        description:
          "Comma-separated list of delegated permission scopes to request. Only granted scopes are usable in the session. Ask for the minimum needed.",
        type: "string",
        required: true,
        placeholder: '"User.Read.All","Group.Read.All"',
        example: '"User.Read.All","DeviceManagementManagedDevices.Read.All"',
        default: '"User.Read.All","Device.Read.All"',
      },
      {
        name: "TenantId",
        label: "-TenantId",
        description:
          "Specific tenant (directory) ID or verified domain to sign in to. Useful for guest / multi-tenant accounts. Leave blank to use your home tenant.",
        type: "string",
        required: false,
        placeholder: "contoso.onmicrosoft.com",
        example: "contoso.onmicrosoft.com",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.authentication/connect-mggraph",
    notes: "Run Get-MgContext to confirm the account, tenant and granted scopes after connecting.",
  },
  {
    id: "connect-mggraph-app",
    title: "Connect to Microsoft Graph (app-only / unattended)",
    category: "Connection & Setup",
    description: "Authenticate non-interactively with an app registration and certificate.",
    details:
      "For scheduled tasks and automation runbooks that cannot sign in interactively. Uses an Entra ID app registration granted application permissions, authenticated with a certificate thumbprint (more secure than a client secret).",
    module: "Microsoft.Graph.Authentication",
    tags: ["connect", "automation", "app-only", "certificate", "unattended"],
    template: "Connect-MgGraph {{ClientId}} {{TenantId}} {{Thumbprint}}",
    parameters: [
      {
        name: "ClientId",
        label: "-ClientId",
        description: "Application (client) ID of the Entra ID app registration used for automation.",
        type: "string",
        required: true,
        placeholder: "11112222-3333-4444-5555-666677778888",
        example: "11112222-3333-4444-5555-666677778888",
      },
      {
        name: "TenantId",
        label: "-TenantId",
        description: "Directory (tenant) ID or verified domain of your organization.",
        type: "string",
        required: true,
        placeholder: "contoso.onmicrosoft.com",
        example: "aaaabbbb-cccc-dddd-eeee-ffff00001111",
      },
      {
        name: "Thumbprint",
        label: "-CertificateThumbprint",
        description:
          "Thumbprint of a certificate installed in the local certificate store and uploaded to the app registration. Preferred over client secrets.",
        type: "string",
        required: true,
        placeholder: "A1B2C3D4E5F6...",
        example: "9B74F26E8A0C4D...",
      },
    ],
    reference: "https://learn.microsoft.com/en-us/powershell/microsoftgraph/app-only-access",
    notes:
      "The app registration must be granted the required *application* permissions with admin consent (not delegated).",
  },
  {
    id: "get-mgcontext",
    title: "Show current Graph connection context",
    category: "Connection & Setup",
    description: "Display the signed-in account, tenant, and granted permission scopes.",
    details:
      "Confirms who you are connected as and which scopes are available before running privileged operations. Handy for troubleshooting 'insufficient privileges' errors.",
    module: "Microsoft.Graph.Authentication",
    tags: ["context", "diagnostics", "scopes", "whoami"],
    template: "Get-MgContext | Select-Object Account, TenantId, Scopes",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.authentication/get-mgcontext",
  },
  {
    id: "disconnect-mggraph",
    title: "Disconnect from Microsoft Graph",
    category: "Connection & Setup",
    description: "Sign out and clear the current Microsoft Graph session.",
    details:
      "Cleanly ends the session and removes cached tokens. Good practice at the end of automation scripts or when switching tenants/accounts.",
    module: "Microsoft.Graph.Authentication",
    tags: ["disconnect", "sign-out", "cleanup"],
    template: "Disconnect-MgGraph",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.authentication/disconnect-mggraph",
  },
  {
    id: "install-az-module",
    title: "Install and connect the Az PowerShell module",
    category: "Connection & Setup",
    description: "Install the Azure Az module and sign in to manage Azure resources.",
    details:
      "The Az module manages Azure subscriptions and resources (VMs, storage, networking) — complementary to Graph, which handles the directory. Connect-AzAccount signs you in interactively.",
    module: "Az",
    tags: ["azure", "az", "install", "connect"],
    template:
      "Install-Module -Name Az {{Scope}} -Repository PSGallery -Force; Connect-AzAccount {{Tenant}}",
    parameters: [
      {
        name: "Scope",
        label: "-Scope",
        description: "Install scope. 'CurrentUser' avoids needing admin rights.",
        type: "select",
        required: true,
        options: ["CurrentUser", "AllUsers"],
        default: "CurrentUser",
      },
      {
        name: "Tenant",
        label: "-Tenant",
        description:
          "Optional tenant ID to sign in to when your account has access to multiple directories.",
        type: "string",
        required: false,
        placeholder: "contoso.onmicrosoft.com",
        example: "contoso.onmicrosoft.com",
      },
    ],
    reference: "https://learn.microsoft.com/en-us/powershell/azure/install-azure-powershell",
  },
];
