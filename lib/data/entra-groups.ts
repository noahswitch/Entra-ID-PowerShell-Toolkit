import type { Command } from "../types";

export const entraGroupCommands: Command[] = [
  {
    id: "get-mggroup",
    title: "List groups",
    category: "Entra ID · Groups",
    description: "Retrieve directory groups, optionally filtered by name.",
    details:
      "Enumerates security and Microsoft 365 groups. Combine with -Filter to find a specific group by display name. Groups are the backbone of licensing, app assignment, and Intune targeting.",
    module: "Microsoft.Graph.Groups",
    scopes: ["Group.Read.All"],
    tags: ["groups", "list", "read"],
    template:
      "Get-MgGroup -All {{Filter}} | Select-Object DisplayName, Id, GroupTypes, SecurityEnabled, MailEnabled",
    parameters: [
      {
        name: "Filter",
        label: "-Filter",
        description:
          "OData filter to narrow results, e.g. by display name prefix. Omit to list all groups.",
        type: "string",
        required: false,
        placeholder: "\"startswith(displayName,'IT-')\"",
        example: "\"startswith(displayName,'IT-')\"",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.groups/get-mggroup",
  },
  {
    id: "new-mggroup-security",
    title: "Create a security group",
    category: "Entra ID · Groups",
    description: "Create an assigned security group for app, license, or Intune targeting.",
    details:
      "Creates a non-mail-enabled security group with manually assigned membership. Security groups are the standard target for Conditional Access, license assignment, and Intune policy deployment.",
    module: "Microsoft.Graph.Groups",
    scopes: ["Group.ReadWrite.All"],
    tags: ["groups", "create", "security", "write"],
    template:
      "New-MgGroup -DisplayName {{DisplayName}} -MailNickname {{MailNickname}} -SecurityEnabled -MailEnabled:$false {{Description}}",
    parameters: [
      {
        name: "DisplayName",
        label: "-DisplayName",
        description: "The name of the group as shown in the portal and PowerShell.",
        type: "string",
        required: true,
        placeholder: '"IT-Admins"',
        example: '"IT-Admins"',
      },
      {
        name: "MailNickname",
        label: "-MailNickname",
        description: "A unique alias for the group (no spaces). Required even for security groups.",
        type: "string",
        required: true,
        placeholder: '"itadmins"',
        example: '"itadmins"',
      },
      {
        name: "Description",
        label: "-Description",
        description: "Optional description explaining the group's purpose.",
        type: "string",
        required: false,
        placeholder: '"Members of the IT administration team"',
        example: '"Members of the IT administration team"',
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.groups/new-mggroup",
  },
  {
    id: "new-mggroup-dynamic",
    title: "Create a dynamic membership group",
    category: "Entra ID · Groups",
    description: "Create a group whose membership is defined by a rule (e.g. department).",
    details:
      "Dynamic groups automatically add/remove members based on a membership rule evaluated against user or device attributes. Ideal for automatically scoping policies to a department, location, or device type. Requires Entra ID P1.",
    module: "Microsoft.Graph.Groups",
    scopes: ["Group.ReadWrite.All"],
    tags: ["groups", "dynamic", "automation", "write"],
    template:
      "New-MgGroup -DisplayName {{DisplayName}} -MailNickname {{MailNickname}} -SecurityEnabled -MailEnabled:$false -GroupTypes 'DynamicMembership' -MembershipRule {{MembershipRule}} -MembershipRuleProcessingState 'On'",
    parameters: [
      {
        name: "DisplayName",
        label: "-DisplayName",
        description: "The name of the dynamic group.",
        type: "string",
        required: true,
        placeholder: '"All-Finance-Users"',
        example: '"All-Finance-Users"',
      },
      {
        name: "MailNickname",
        label: "-MailNickname",
        description: "Unique alias for the group (no spaces).",
        type: "string",
        required: true,
        placeholder: '"allfinance"',
        example: '"allfinance"',
      },
      {
        name: "MembershipRule",
        label: "-MembershipRule",
        description:
          "The membership rule expression. Users matching this rule are added automatically. Reference attributes with user.<attribute>.",
        type: "string",
        required: true,
        placeholder: "\"(user.department -eq 'Finance')\"",
        example: "\"(user.department -eq 'Finance') -and (user.accountEnabled -eq true)\"",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership",
  },
  {
    id: "add-mggroupmember",
    title: "Add a member to a group",
    category: "Entra ID · Groups",
    description: "Add a user or device to an assigned group.",
    details:
      "Adds a directory object (user, device, or group) as a member of an assigned group. This is how you grant access, licenses, or policies that are targeted at the group.",
    module: "Microsoft.Graph.Groups",
    scopes: ["GroupMember.ReadWrite.All"],
    tags: ["groups", "membership", "add", "write"],
    template:
      "New-MgGroupMember -GroupId {{GroupId}} -DirectoryObjectId {{MemberId}}",
    parameters: [
      {
        name: "GroupId",
        label: "-GroupId",
        description: "The object ID of the target group.",
        type: "string",
        required: true,
        placeholder: "aaaa1111-....",
        example: "aaaa1111-2222-3333-4444-555566667777",
      },
      {
        name: "MemberId",
        label: "-DirectoryObjectId",
        description: "The object ID of the user, device, or group to add as a member.",
        type: "string",
        required: true,
        placeholder: "bbbb2222-....",
        example: "bbbb2222-3333-4444-5555-666677778888",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.groups/new-mggroupmember",
  },
  {
    id: "get-mggroupmember",
    title: "List members of a group",
    category: "Entra ID · Groups",
    description: "Enumerate all members of a specific group.",
    details:
      "Returns every member object of a group. Useful for auditing who has access, exporting membership, or validating dynamic group rules.",
    module: "Microsoft.Graph.Groups",
    scopes: ["GroupMember.Read.All"],
    tags: ["groups", "membership", "audit", "read"],
    template:
      "Get-MgGroupMember -GroupId {{GroupId}} -All | Select-Object -ExpandProperty AdditionalProperties",
    parameters: [
      {
        name: "GroupId",
        label: "-GroupId",
        description: "The object ID of the group whose members you want to list.",
        type: "string",
        required: true,
        placeholder: "aaaa1111-....",
        example: "aaaa1111-2222-3333-4444-555566667777",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.groups/get-mggroupmember",
  },
  {
    id: "remove-mggroupmember",
    title: "Remove a member from a group",
    category: "Entra ID · Groups",
    description: "Remove a user or device from an assigned group.",
    details:
      "Detaches a member from a group, revoking any access, licenses, or policies inherited through that group. Common in offboarding and access reviews.",
    module: "Microsoft.Graph.Groups",
    scopes: ["GroupMember.ReadWrite.All"],
    tags: ["groups", "membership", "remove", "write"],
    template:
      "Remove-MgGroupMemberByRef -GroupId {{GroupId}} -DirectoryObjectId {{MemberId}}",
    parameters: [
      {
        name: "GroupId",
        label: "-GroupId",
        description: "The object ID of the group.",
        type: "string",
        required: true,
        placeholder: "aaaa1111-....",
        example: "aaaa1111-2222-3333-4444-555566667777",
      },
      {
        name: "MemberId",
        label: "-DirectoryObjectId",
        description: "The object ID of the member to remove.",
        type: "string",
        required: true,
        placeholder: "bbbb2222-....",
        example: "bbbb2222-3333-4444-5555-666677778888",
      },
    ],
    reference:
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.groups/remove-mggroupmemberbyref",
  },
];
