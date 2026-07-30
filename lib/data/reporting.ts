import type { Command } from "../types";

export const reportingCommands: Command[] = [
  {
    id: "get-signin-logs",
    title: "Export Entra ID sign-in logs",
    category: "Reporting & Data Export",
    description: "Pull recent interactive sign-in events for auditing.",
    details:
      "Retrieves sign-in logs with user, app, status, and location. Filter by user or date to investigate suspicious activity or failed logins. Requires Entra ID P1 and AuditLog.Read.All.",
    module: "Microsoft.Graph.Reports",
    scopes: ["AuditLog.Read.All", "Directory.Read.All"],
    tags: ["reporting", "signin", "audit", "security", "read"],
    template:
      "Get-MgAuditLogSignIn -Filter {{Filter}} -Top {{Top}} | Select-Object CreatedDateTime, UserPrincipalName, AppDisplayName, @{n='Status';e={$_.Status.ErrorCode}}, IpAddress",
    parameters: [
      {
        name: "Filter",
        label: "-Filter",
        description:
          "OData filter to scope the logs, e.g. by user or by date range. Use a recent time window to keep the query fast.",
        type: "string",
        required: true,
        placeholder: "\"createdDateTime ge 2026-07-01T00:00:00Z\"",
        example: "\"userPrincipalName eq 'jsmith@contoso.com'\"",
      },
      {
        name: "Top",
        label: "-Top",
        description: "Maximum number of records to return.",
        type: "number",
        required: true,
        placeholder: "100",
        example: "100",
        default: "100",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.reports/get-mgauditlogsignin",
  },
  {
    id: "get-directory-audit",
    title: "Export directory audit logs",
    category: "Reporting & Data Export",
    description: "Retrieve who changed what in the directory (config changes).",
    details:
      "Directory audit logs record administrative changes — user/group edits, role assignments, policy changes. Essential for change tracking and forensic investigation.",
    module: "Microsoft.Graph.Reports",
    scopes: ["AuditLog.Read.All"],
    tags: ["reporting", "audit", "change-tracking", "security", "read"],
    template:
      "Get-MgAuditLogDirectoryAudit -Top {{Top}} | Select-Object ActivityDateTime, ActivityDisplayName, @{n='Initiator';e={$_.InitiatedBy.User.UserPrincipalName}}, Result",
    parameters: [
      {
        name: "Top",
        label: "-Top",
        description: "Maximum number of audit records to return.",
        type: "number",
        required: true,
        placeholder: "100",
        example: "100",
        default: "100",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.reports/get-mgauditlogdirectoryaudit",
  },
  {
    id: "get-license-report",
    title: "Report assigned licenses (SKU usage)",
    category: "Reporting & Data Export",
    description: "Show consumed vs available license units per SKU.",
    details:
      "Get-MgSubscribedSku reports each licensing SKU with enabled, consumed, and warning unit counts — the go-to query for license true-ups and capacity planning.",
    module: "Microsoft.Graph.Identity.DirectoryManagement",
    scopes: ["Organization.Read.All"],
    tags: ["reporting", "licensing", "cost", "read"],
    template:
      "Get-MgSubscribedSku | Select-Object SkuPartNumber, @{n='Enabled';e={$_.PrepaidUnits.Enabled}}, ConsumedUnits",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.directorymanagement/get-mgsubscribedsku",
  },
  {
    id: "export-users-csv",
    title: "Export all users to CSV",
    category: "Reporting & Data Export",
    description: "Save a full user directory export to a CSV file.",
    details:
      "Combines Get-MgUser with Export-Csv to produce an offline directory report for audits, migrations, or HR reconciliation. Adjust the selected properties to fit your report.",
    module: "Microsoft.Graph.Users",
    scopes: ["User.Read.All"],
    tags: ["reporting", "users", "export", "csv", "read"],
    template:
      "Get-MgUser -All -Property DisplayName,UserPrincipalName,Department,JobTitle,AccountEnabled | Select-Object DisplayName, UserPrincipalName, Department, JobTitle, AccountEnabled | Export-Csv -Path {{Path}} -NoTypeInformation -Encoding UTF8",
    parameters: [
      {
        name: "Path",
        label: "-Path",
        description: "The file path to write the CSV report to.",
        type: "string",
        required: true,
        placeholder: '"C:\\Reports\\Users.csv"',
        example: '"C:\\Reports\\Users.csv"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/export-csv",
  },
  {
    id: "export-devices-csv",
    title: "Export Intune device inventory to CSV",
    category: "Reporting & Data Export",
    description: "Save the full managed-device inventory to a CSV file.",
    details:
      "Exports every Intune managed device with compliance and check-in data to CSV for reporting, asset reconciliation, or handing to management.",
    module: "Microsoft.Graph.DeviceManagement",
    scopes: ["DeviceManagementManagedDevices.Read.All"],
    tags: ["reporting", "intune", "devices", "export", "csv", "read"],
    template:
      "Get-MgDeviceManagementManagedDevice -All | Select-Object DeviceName, UserPrincipalName, OperatingSystem, OSVersion, ComplianceState, LastSyncDateTime | Export-Csv -Path {{Path}} -NoTypeInformation -Encoding UTF8",
    parameters: [
      {
        name: "Path",
        label: "-Path",
        description: "The file path to write the device inventory CSV to.",
        type: "string",
        required: true,
        placeholder: '"C:\\Reports\\IntuneDevices.csv"',
        example: '"C:\\Reports\\IntuneDevices.csv"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/export-csv",
  },
  {
    id: "invoke-mggraphrequest",
    title: "Call any Graph endpoint directly (Invoke-MgGraphRequest)",
    category: "Reporting & Data Export",
    description: "Run a raw GET against any Microsoft Graph URL for custom data.",
    details:
      "When no purpose-built cmdlet exists, Invoke-MgGraphRequest lets you call any Graph REST endpoint using your existing session token — the escape hatch for beta endpoints and custom reports.",
    module: "Microsoft.Graph.Authentication",
    scopes: ["(depends on endpoint)"],
    tags: ["reporting", "graph", "rest", "advanced", "read"],
    template:
      "Invoke-MgGraphRequest -Method GET -Uri {{Uri}} -OutputType PSObject | Select-Object -ExpandProperty value",
    parameters: [
      {
        name: "Uri",
        label: "-Uri",
        description:
          "The full Graph endpoint URL to call (v1.0 or beta). The session's granted scopes must cover this endpoint.",
        type: "string",
        required: true,
        placeholder: '"https://graph.microsoft.com/v1.0/deviceManagement/managedDevices"',
        example:
          '"https://graph.microsoft.com/beta/deviceManagement/managedDevices?$select=deviceName,model"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.authentication/invoke-mggraphrequest",
  },
];
