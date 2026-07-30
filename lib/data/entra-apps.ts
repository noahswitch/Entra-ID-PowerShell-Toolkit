import type { Command } from "../types";

export const entraAppCommands: Command[] = [
  {
    id: "get-mgapplication",
    title: "List app registrations",
    category: "Entra ID · Applications",
    description: "Enumerate application registrations in the tenant.",
    details:
      "App registrations define applications and their permissions. Listing them supports security reviews of credentials, redirect URIs, and API permissions.",
    module: "Microsoft.Graph.Applications",
    scopes: ["Application.Read.All"],
    tags: ["applications", "app-registration", "audit", "read"],
    template:
      "Get-MgApplication -All | Select-Object DisplayName, AppId, Id, SignInAudience, PublisherDomain",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.applications/get-mgapplication",
  },
  {
    id: "get-mgserviceprincipal",
    title: "List service principals (enterprise apps)",
    category: "Entra ID · Applications",
    description: "Enumerate service principals / enterprise applications.",
    details:
      "Service principals are the tenant-local identity of an app. Reviewing them surfaces third-party apps with granted permissions — important for supply-chain and consent-grant security reviews.",
    module: "Microsoft.Graph.Applications",
    scopes: ["Application.Read.All"],
    tags: ["applications", "service-principal", "enterprise-app", "audit", "read"],
    template:
      "Get-MgServicePrincipal -All | Select-Object DisplayName, AppId, Id, AccountEnabled, AppOwnerOrganizationId",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.applications/get-mgserviceprincipal",
  },
  {
    id: "get-app-expiring-secrets",
    title: "Find app registrations with expiring secrets",
    category: "Entra ID · Applications",
    description: "Report client secrets/certs expiring within N days.",
    details:
      "Scans app registrations for password and certificate credentials nearing expiry so you can rotate them before integrations break — a frequently automated hygiene report.",
    module: "Microsoft.Graph.Applications",
    scopes: ["Application.Read.All"],
    tags: ["applications", "secrets", "expiry", "security", "report", "read"],
    template:
      "$limit = (Get-Date).AddDays({{Days}})\nGet-MgApplication -All | ForEach-Object {\n  foreach ($c in $_.PasswordCredentials) {\n    if ($c.EndDateTime -lt $limit) {\n      [pscustomobject]@{ App = $_.DisplayName; SecretEnds = $c.EndDateTime }\n    }\n  }\n}",
    parameters: [
      {
        name: "Days",
        label: "days",
        description:
          "Look-ahead window in days. Secrets expiring within this many days are reported.",
        type: "number",
        required: true,
        placeholder: "30",
        example: "30",
        default: "30",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.applications/get-mgapplication",
  },
];
