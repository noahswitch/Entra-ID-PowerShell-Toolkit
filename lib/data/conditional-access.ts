import type { Command } from "../types";

export const conditionalAccessCommands: Command[] = [
  {
    id: "get-mgca-policies",
    title: "List Conditional Access policies",
    category: "Entra ID · Conditional Access",
    description: "Export all Conditional Access policies with their state.",
    details:
      "Enumerates every CA policy and whether it is enabled, disabled, or in report-only mode. Essential for documenting your Zero Trust posture and reviewing coverage.",
    module: "Microsoft.Graph.Identity.SignIns",
    scopes: ["Policy.Read.All"],
    tags: ["conditional-access", "security", "audit", "read"],
    template:
      "Get-MgIdentityConditionalAccessPolicy -All | Select-Object DisplayName, State, Id, ModifiedDateTime",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.signins/get-mgidentityconditionalaccesspolicy",
  },
  {
    id: "new-mgca-mfa",
    title: "Create an MFA Conditional Access policy",
    category: "Entra ID · Conditional Access",
    description: "Require multi-factor authentication for all users accessing all cloud apps.",
    details:
      "Creates a baseline CA policy that enforces MFA. Start it in 'enabledForReportingButNotEnforced' (report-only) to validate impact before flipping to 'enabled'. Always exclude a break-glass account.",
    module: "Microsoft.Graph.Identity.SignIns",
    scopes: ["Policy.ReadWrite.ConditionalAccess"],
    tags: ["conditional-access", "mfa", "security", "zero-trust", "write"],
    template:
      "$params = @{\n  DisplayName = {{DisplayName}}\n  State = {{State}}\n  Conditions = @{\n    Users = @{ IncludeUsers = @('All'); ExcludeUsers = @({{BreakGlassId}}) }\n    Applications = @{ IncludeApplications = @('All') }\n  }\n  GrantControls = @{ Operator = 'OR'; BuiltInControls = @('mfa') }\n}\nNew-MgIdentityConditionalAccessPolicy -BodyParameter $params",
    parameters: [
      {
        name: "DisplayName",
        label: "DisplayName",
        description: "The name of the Conditional Access policy.",
        type: "string",
        required: true,
        placeholder: '"CA001 - Require MFA for all users"',
        example: '"CA001 - Require MFA for all users"',
      },
      {
        name: "State",
        label: "State",
        description:
          "Policy state. Start with report-only, then enable once validated.",
        type: "select",
        required: true,
        options: ["'enabledForReportingButNotEnforced'", "'enabled'", "'disabled'"],
        default: "'enabledForReportingButNotEnforced'",
      },
      {
        name: "BreakGlassId",
        label: "ExcludeUsers",
        description:
          "Object ID of an emergency-access (break-glass) account to exclude, so you cannot lock yourself out.",
        type: "string",
        required: true,
        placeholder: "'ffff6666-....'",
        example: "'ffff6666-7777-8888-9999-000011112222'",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.signins/new-mgidentityconditionalaccesspolicy",
    notes: "Always exclude at least one break-glass account from every CA policy.",
  },
  {
    id: "update-mgca-state",
    title: "Enable or disable a Conditional Access policy",
    category: "Entra ID · Conditional Access",
    description: "Change a policy's state between enabled, report-only, and disabled.",
    details:
      "Flips an existing CA policy's state — for example promoting a validated report-only policy to enforced, or disabling one during an incident.",
    module: "Microsoft.Graph.Identity.SignIns",
    scopes: ["Policy.ReadWrite.ConditionalAccess"],
    tags: ["conditional-access", "security", "update", "write"],
    template:
      "Update-MgIdentityConditionalAccessPolicy -ConditionalAccessPolicyId {{PolicyId}} -State {{State}}",
    parameters: [
      {
        name: "PolicyId",
        label: "-ConditionalAccessPolicyId",
        description: "The ID of the Conditional Access policy to change.",
        type: "string",
        required: true,
        placeholder: "aaaa0000-....",
        example: "aaaa0000-1111-2222-3333-444455556666",
      },
      {
        name: "State",
        label: "-State",
        description: "New state for the policy.",
        type: "select",
        required: true,
        options: ["enabled", "disabled", "enabledForReportingButNotEnforced"],
        default: "enabled",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.signins/update-mgidentityconditionalaccesspolicy",
  },
];
