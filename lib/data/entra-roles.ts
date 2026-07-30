import type { Command } from "../types";

export const entraRoleCommands: Command[] = [
  {
    id: "get-mgdirectoryrole",
    title: "List active directory roles",
    category: "Entra ID · Roles & RBAC",
    description: "Show the administrative roles currently activated in the tenant.",
    details:
      "Directory roles (e.g. Global Administrator, Intune Administrator) grant admin privileges. This lists roles that are active, so you can then enumerate their members for a privilege audit.",
    module: "Microsoft.Graph.Identity.DirectoryManagement",
    scopes: ["RoleManagement.Read.Directory"],
    tags: ["roles", "rbac", "audit", "read"],
    template: "Get-MgDirectoryRole -All | Select-Object DisplayName, Id, RoleTemplateId",
    parameters: [],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.directorymanagement/get-mgdirectoryrole",
  },
  {
    id: "get-mgdirectoryrole-members",
    title: "List members of a directory role",
    category: "Entra ID · Roles & RBAC",
    description: "See who holds a given admin role — a core privileged-access audit.",
    details:
      "Enumerates every principal assigned to a directory role. Regularly reviewing members of high-privilege roles (Global Admin, Privileged Role Admin) is a security best practice.",
    module: "Microsoft.Graph.Identity.DirectoryManagement",
    scopes: ["RoleManagement.Read.Directory"],
    tags: ["roles", "rbac", "audit", "privileged", "read"],
    template:
      "Get-MgDirectoryRoleMember -DirectoryRoleId {{RoleId}} | Select-Object -ExpandProperty AdditionalProperties",
    parameters: [
      {
        name: "RoleId",
        label: "-DirectoryRoleId",
        description:
          "The object ID of the directory role (from Get-MgDirectoryRole) whose members you want.",
        type: "string",
        required: true,
        placeholder: "dddd4444-....",
        example: "dddd4444-5555-6666-7777-888899990000",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.directorymanagement/get-mgdirectoryrolemember",
  },
  {
    id: "new-mgdirectoryrole-assignment",
    title: "Assign a user to a directory role",
    category: "Entra ID · Roles & RBAC",
    description: "Grant an admin role to a user via a role assignment.",
    details:
      "Creates a unified role assignment binding a principal to a role definition at directory scope. This is the modern RBAC way to grant admin rights (e.g. Helpdesk Administrator) without PIM activation.",
    module: "Microsoft.Graph.Identity.Governance",
    scopes: ["RoleManagement.ReadWrite.Directory"],
    tags: ["roles", "rbac", "assign", "grant", "write"],
    template:
      "New-MgRoleManagementDirectoryRoleAssignment -PrincipalId {{PrincipalId}} -RoleDefinitionId {{RoleDefinitionId}} -DirectoryScopeId '/'",
    parameters: [
      {
        name: "PrincipalId",
        label: "-PrincipalId",
        description: "The object ID of the user (or service principal) to grant the role to.",
        type: "string",
        required: true,
        placeholder: "eeee5555-....",
        example: "eeee5555-6666-7777-8888-999900001111",
      },
      {
        name: "RoleDefinitionId",
        label: "-RoleDefinitionId",
        description:
          "The template ID of the role to grant (e.g. Helpdesk Administrator = 729827e3-9c14-49f7-bb1b-9608f156bbb8).",
        type: "string",
        required: true,
        placeholder: "729827e3-9c14-49f7-bb1b-9608f156bbb8",
        example: "729827e3-9c14-49f7-bb1b-9608f156bbb8",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.identity.governance/new-mgrolemanagementdirectoryroleassignment",
    notes: "Prefer Privileged Identity Management (PIM) eligible assignments for high-privilege roles.",
  },
];
