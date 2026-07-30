import type { Command } from "../types";

export const entraUserCommands: Command[] = [
  {
    id: "get-mguser-all",
    title: "List all Entra ID users",
    category: "Entra ID · Users",
    description: "Retrieve every user in the directory with common properties.",
    details:
      "Enumerates all user accounts. Use -All to page through the full directory instead of the default first page. Select only the properties you need to keep responses fast.",
    module: "Microsoft.Graph.Users",
    scopes: ["User.Read.All"],
    tags: ["users", "list", "report", "read"],
    template:
      "Get-MgUser -All {{Property}} | Select-Object DisplayName, UserPrincipalName, Id, AccountEnabled",
    parameters: [
      {
        name: "Property",
        label: "-Property",
        description:
          "Extra directory properties to return that are not included by default (e.g. Department, JobTitle, UsageLocation). Comma-separated.",
        type: "string",
        required: false,
        placeholder: "Department,JobTitle,UsageLocation",
        example: "Department,JobTitle,UsageLocation",
      },
    ],
    reference: "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.users/get-mguser",
  },
  {
    id: "get-mguser-filter",
    title: "Find a user by UPN or attribute",
    category: "Entra ID · Users",
    description: "Search for a specific user with a server-side filter.",
    details:
      "Uses an OData -Filter to locate users by UserPrincipalName, mail, department, or any filterable attribute. Server-side filtering is far faster than pulling all users and filtering locally.",
    module: "Microsoft.Graph.Users",
    scopes: ["User.Read.All"],
    tags: ["users", "search", "filter", "lookup"],
    template: "Get-MgUser {{Filter}} {{ConsistencyLevel}} -All",
    parameters: [
      {
        name: "Filter",
        label: "-Filter",
        description:
          "OData filter expression selecting which users to return. Use eq, startswith, and and/or operators.",
        type: "string",
        required: true,
        placeholder: "\"userPrincipalName eq 'jsmith@contoso.com'\"",
        example: "\"startswith(displayName,'John')\"",
        default: "\"userPrincipalName eq 'jsmith@contoso.com'\"",
      },
      {
        name: "ConsistencyLevel",
        label: "-ConsistencyLevel eventual -CountVariable c",
        description:
          "Required for advanced queries (endsWith, $count, not, ne). Add this when your filter uses advanced operators; omit for simple eq/startswith filters.",
        type: "boolean",
        required: false,
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/graph/filter-query-parameter",
  },
  {
    id: "new-mguser",
    title: "Create a new Entra ID user",
    category: "Entra ID · Users",
    description: "Provision a cloud user account with a temporary password.",
    details:
      "Creates a new member user. The password profile forces a change at next sign-in by default. Assign a UsageLocation afterward before licensing the user.",
    module: "Microsoft.Graph.Users",
    scopes: ["User.ReadWrite.All"],
    tags: ["users", "create", "provisioning", "onboarding", "write"],
    template:
      "$pwd = @{ Password = {{Password}}; ForceChangePasswordNextSignIn = $true }\nNew-MgUser -DisplayName {{DisplayName}} -UserPrincipalName {{UserPrincipalName}} -MailNickname {{MailNickname}} -AccountEnabled -PasswordProfile $pwd",
    parameters: [
      {
        name: "DisplayName",
        label: "-DisplayName",
        description: "The full name shown in the directory and address book.",
        type: "string",
        required: true,
        placeholder: '"Jane Smith"',
        example: '"Jane Smith"',
      },
      {
        name: "UserPrincipalName",
        label: "-UserPrincipalName",
        description:
          "The sign-in name / UPN, in email format using a verified domain of your tenant.",
        type: "string",
        required: true,
        placeholder: '"jsmith@contoso.com"',
        example: '"jsmith@contoso.com"',
      },
      {
        name: "MailNickname",
        label: "-MailNickname",
        description: "The alias part of the email address (before the @). No spaces.",
        type: "string",
        required: true,
        placeholder: '"jsmith"',
        example: '"jsmith"',
      },
      {
        name: "Password",
        label: "",
        description:
          "Temporary password meeting your tenant's complexity policy. The user is forced to change it at first sign-in.",
        type: "string",
        required: true,
        placeholder: '"TempP@ssw0rd!23"',
        example: '"TempP@ssw0rd!23"',
      },
    ],
    reference: "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.users/new-mguser",
    notes: "Store passwords securely; never hard-code them in shared scripts. Consider Get-Credential.",
  },
  {
    id: "update-mguser",
    title: "Update user attributes",
    category: "Entra ID · Users",
    description: "Modify properties such as department, job title, or manager data.",
    details:
      "Updates one or more attributes on an existing user. Useful for HR-driven changes, correcting data, or setting the UsageLocation required before license assignment.",
    module: "Microsoft.Graph.Users",
    scopes: ["User.ReadWrite.All"],
    tags: ["users", "update", "edit", "attributes", "write"],
    template:
      "Update-MgUser {{UserId}} {{Department}} {{JobTitle}} {{UsageLocation}}",
    parameters: [
      {
        name: "UserId",
        label: "-UserId",
        description: "The user's object ID or UserPrincipalName to update.",
        type: "string",
        required: true,
        placeholder: '"jsmith@contoso.com"',
        example: '"jsmith@contoso.com"',
      },
      {
        name: "Department",
        label: "-Department",
        description: "The department the user belongs to.",
        type: "string",
        required: false,
        placeholder: '"Finance"',
        example: '"Finance"',
      },
      {
        name: "JobTitle",
        label: "-JobTitle",
        description: "The user's job title.",
        type: "string",
        required: false,
        placeholder: '"Accountant"',
        example: '"Accountant"',
      },
      {
        name: "UsageLocation",
        label: "-UsageLocation",
        description:
          "Two-letter ISO country code (e.g. US, GB, FR). Required before assigning most licenses.",
        type: "string",
        required: false,
        placeholder: "US",
        example: "US",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.users/update-mguser",
  },
  {
    id: "disable-mguser",
    title: "Disable (block sign-in for) a user",
    category: "Entra ID · Users",
    description: "Immediately block a user from signing in — a key offboarding step.",
    details:
      "Sets AccountEnabled to false so the user can no longer authenticate. Common first step when offboarding staff or responding to a compromised account, before revoking sessions and removing licenses.",
    module: "Microsoft.Graph.Users",
    scopes: ["User.ReadWrite.All"],
    tags: ["users", "disable", "offboarding", "security", "write"],
    template: "Update-MgUser {{UserId}} -AccountEnabled:$false",
    parameters: [
      {
        name: "UserId",
        label: "-UserId",
        description: "The object ID or UPN of the user to block from signing in.",
        type: "string",
        required: true,
        placeholder: '"jsmith@contoso.com"',
        example: '"jsmith@contoso.com"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.users/update-mguser",
    notes: "Pair with Revoke-MgUserSignInSession to invalidate existing tokens immediately.",
  },
  {
    id: "revoke-mgusersession",
    title: "Revoke a user's sign-in sessions",
    category: "Entra ID · Users",
    description: "Invalidate all refresh tokens, forcing re-authentication everywhere.",
    details:
      "Immediately revokes issued refresh and session tokens so the user (or an attacker) must sign in again. Essential during incident response and account-compromise remediation.",
    module: "Microsoft.Graph.Users.Actions",
    scopes: ["User.ReadWrite.All"],
    tags: ["users", "security", "revoke", "incident-response", "tokens"],
    template: "Revoke-MgUserSignInSession {{UserId}}",
    parameters: [
      {
        name: "UserId",
        label: "-UserId",
        description: "The object ID or UPN of the user whose sessions should be revoked.",
        type: "string",
        required: true,
        placeholder: '"jsmith@contoso.com"',
        example: '"jsmith@contoso.com"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.users.actions/revoke-mgusersigninsession",
  },
  {
    id: "reset-mguser-password",
    title: "Reset a user's password",
    category: "Entra ID · Users",
    description: "Set a new temporary password and force a change at next sign-in.",
    details:
      "Updates the user's PasswordProfile with a new value. Setting ForceChangePasswordNextSignIn ensures the user chooses their own password on next login. Requires appropriate admin role.",
    module: "Microsoft.Graph.Users",
    scopes: ["User.ReadWrite.All", "Directory.AccessAsUser.All"],
    tags: ["users", "password", "reset", "helpdesk", "write"],
    template:
      "$profile = @{ Password = {{Password}}; ForceChangePasswordNextSignIn = $true }\nUpdate-MgUser {{UserId}} -PasswordProfile $profile",
    parameters: [
      {
        name: "UserId",
        label: "-UserId",
        description: "The object ID or UPN of the user whose password you are resetting.",
        type: "string",
        required: true,
        placeholder: '"jsmith@contoso.com"',
        example: '"jsmith@contoso.com"',
      },
      {
        name: "Password",
        label: "",
        description: "The new temporary password. Must meet tenant complexity requirements.",
        type: "string",
        required: true,
        placeholder: '"NewT3mp!Pass99"',
        example: '"NewT3mp!Pass99"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.users/update-mguser",
  },
  {
    id: "get-mguser-manager",
    title: "Get a user's manager",
    category: "Entra ID · Users",
    description: "Retrieve the manager assigned to a given user.",
    details:
      "Returns the directory object set as the user's manager. Useful for building org charts, approval routing, and reporting on management chains.",
    module: "Microsoft.Graph.Users",
    scopes: ["User.Read.All"],
    tags: ["users", "manager", "org-chart", "read"],
    template:
      "Get-MgUserManager {{UserId}} | Select-Object -ExpandProperty AdditionalProperties",
    parameters: [
      {
        name: "UserId",
        label: "-UserId",
        description: "The object ID or UPN of the user whose manager you want.",
        type: "string",
        required: true,
        placeholder: '"jsmith@contoso.com"',
        example: '"jsmith@contoso.com"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.users/get-mgusermanager",
  },
  {
    id: "remove-mguser",
    title: "Delete a user",
    category: "Entra ID · Users",
    description: "Soft-delete a user account (recoverable for 30 days).",
    details:
      "Removes a user from the directory. Deleted users move to the recycle bin and can be restored within 30 days with Restore-MgDirectoryDeletedItem. A common final offboarding step after license removal.",
    module: "Microsoft.Graph.Users",
    scopes: ["User.ReadWrite.All"],
    tags: ["users", "delete", "offboarding", "write", "destructive"],
    template: "Remove-MgUser {{UserId}}",
    parameters: [
      {
        name: "UserId",
        label: "-UserId",
        description: "The object ID or UPN of the user to delete.",
        type: "string",
        required: true,
        placeholder: '"jsmith@contoso.com"',
        example: '"jsmith@contoso.com"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.users/remove-mguser",
    notes: "Destructive. Confirm you have offboarded mailbox/OneDrive data first if required.",
  },
];
