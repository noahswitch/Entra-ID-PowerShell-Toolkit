import type { Command, CommandParameter } from "./types";
import { connectionCommands } from "./data/connection";
import { entraUserCommands } from "./data/entra-users";
import { entraGroupCommands } from "./data/entra-groups";
import { entraDeviceCommands } from "./data/entra-devices";
import { entraRoleCommands } from "./data/entra-roles";
import { entraAppCommands } from "./data/entra-apps";
import { conditionalAccessCommands } from "./data/conditional-access";
import { intuneDeviceCommands } from "./data/intune-devices";
import { intunePolicyCommands } from "./data/intune-policies";
import { intuneAppCommands } from "./data/intune-apps";
import { enrollmentAutopilotCommands } from "./data/enrollment-autopilot";
import { deviceJoinCommands } from "./data/device-join";
import { localAdminCommands } from "./data/local-admin";
import { remoteCommands } from "./data/remote";
import { reportingCommands } from "./data/reporting";

export const commands: Command[] = [
  ...connectionCommands,
  ...entraUserCommands,
  ...entraGroupCommands,
  ...entraDeviceCommands,
  ...entraRoleCommands,
  ...entraAppCommands,
  ...conditionalAccessCommands,
  ...intuneDeviceCommands,
  ...intunePolicyCommands,
  ...intuneAppCommands,
  ...enrollmentAutopilotCommands,
  ...deviceJoinCommands,
  ...localAdminCommands,
  ...remoteCommands,
  ...reportingCommands,
];

export interface CategoryMeta {
  name: string;
  group: "Microsoft Entra ID" | "Microsoft Intune" | "Local & Remote" | "Foundations";
  description: string;
  icon: string;
}

/** Ordered category metadata used to render the sidebar and group headers. */
export const categoryMeta: CategoryMeta[] = [
  {
    name: "Connection & Setup",
    group: "Foundations",
    description: "Install modules and authenticate to Microsoft Graph and Azure.",
    icon: "plug",
  },
  {
    name: "Entra ID · Users",
    group: "Microsoft Entra ID",
    description: "Create, update, disable, and offboard user accounts.",
    icon: "user",
  },
  {
    name: "Entra ID · Groups",
    group: "Microsoft Entra ID",
    description: "Manage security and dynamic groups used for targeting.",
    icon: "users",
  },
  {
    name: "Entra ID · Devices",
    group: "Microsoft Entra ID",
    description: "Inventory, disable, and clean up directory device objects.",
    icon: "monitor",
  },
  {
    name: "Entra ID · Roles & RBAC",
    group: "Microsoft Entra ID",
    description: "Audit and assign administrative directory roles.",
    icon: "shield",
  },
  {
    name: "Entra ID · Applications",
    group: "Microsoft Entra ID",
    description: "Review app registrations, service principals, and secrets.",
    icon: "grid",
  },
  {
    name: "Entra ID · Conditional Access",
    group: "Microsoft Entra ID",
    description: "Create and manage Conditional Access / Zero Trust policies.",
    icon: "lock",
  },
  {
    name: "Intune · Devices",
    group: "Microsoft Intune",
    description: "Inventory managed devices and run remote actions (sync, wipe, retire).",
    icon: "smartphone",
  },
  {
    name: "Intune · Policies",
    group: "Microsoft Intune",
    description: "Compliance and configuration profiles and their assignments.",
    icon: "sliders",
  },
  {
    name: "Intune · Applications",
    group: "Microsoft Intune",
    description: "Deploy apps and app-protection policies; report install status.",
    icon: "package",
  },
  {
    name: "Intune · Enrollment & Autopilot",
    group: "Microsoft Intune",
    description: "Autopilot registration, deployment profiles, and enrollment config.",
    icon: "rocket",
  },
  {
    name: "Local Device · Join & Identity",
    group: "Local & Remote",
    description: "Join devices to Entra ID / AD and diagnose MDM enrollment locally.",
    icon: "link",
  },
  {
    name: "Local Device · Administration",
    group: "Local & Remote",
    description: "On-device inventory, services, BitLocker, updates, and software.",
    icon: "terminal",
  },
  {
    name: "Remote Management",
    group: "Local & Remote",
    description: "PowerShell remoting, remote shells, and bulk fleet actions.",
    icon: "wifi",
  },
  {
    name: "Reporting & Data Export",
    group: "Local & Remote",
    description: "Sign-in/audit logs, license usage, and CSV exports from Graph.",
    icon: "bar-chart",
  },
];

export function getCommandById(id: string): Command | undefined {
  return commands.find((c) => c.id === id);
}

export function getCategoryMeta(name: string): CategoryMeta | undefined {
  return categoryMeta.find((c) => c.name === name);
}

export interface CategorySummary extends CategoryMeta {
  count: number;
}

export function getCategorySummaries(): CategorySummary[] {
  return categoryMeta.map((meta) => ({
    ...meta,
    count: commands.filter((c) => c.category === meta.name).length,
  }));
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Does this parameter's flag (e.g. "-UserId") already appear as a whole token
 * somewhere in the template? If so, the flag must NOT be injected again — only
 * the value is substituted. Otherwise the flag is prepended to the value.
 * Non-flag labels (hashtable keys like "DisplayName", or empty labels) are
 * always value-only because the key/position is already in the template.
 */
function flagAlreadyInTemplate(template: string, label: string): boolean {
  if (!label.startsWith("-")) return false;
  const re = new RegExp(`(^|[^A-Za-z0-9])${escapeRegExp(label)}([^A-Za-z0-9]|$)`);
  return re.test(template);
}

/**
 * Substitute a command template's {{Token}} placeholders with user-supplied
 * values. Rendering rules:
 *   - switch (boolean) -> the label when enabled, else empty
 *   - value param whose flag is already in the template -> value only
 *   - value param whose flag is NOT in the template     -> "<label> <value>"
 *   - empty optional param -> nothing; empty required   -> a <Name> placeholder
 * Extra whitespace produced by empty tokens is collapsed.
 */
export function buildCommand(
  template: string,
  parameters: CommandParameter[],
  values: Record<string, string>
): string {
  let result = template;
  for (const p of parameters) {
    const raw = values[p.name];
    const value = raw === undefined ? "" : raw.trim();
    let fragment = "";

    if (p.type === "boolean") {
      const on = value === "true" || value === "on" || value === "1";
      fragment = on ? p.label : "";
    } else {
      const injectFlag =
        p.label.startsWith("-") && !flagAlreadyInTemplate(template, p.label);

      if (value !== "") {
        fragment = injectFlag ? `${p.label} ${value}` : value;
      } else if (p.required) {
        const placeholder = `<${p.name}>`;
        fragment = injectFlag ? `${p.label} ${placeholder}` : placeholder;
      } else {
        fragment = "";
      }
    }

    result = result.split(`{{${p.name}}}`).join(fragment);
  }

  // Collapse runs of spaces that empty tokens may have left, but preserve
  // newlines and leading indentation inside multi-line templates.
  result = result
    .split("\n")
    .map((line) => line.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, ""))
    .join("\n");

  return result.trim();
}

/** Default values map for a command's parameters (used to seed the builder). */
export function defaultValues(command: Command): Record<string, string> {
  const values: Record<string, string> = {};
  for (const p of command.parameters) {
    if (p.type === "boolean") {
      values[p.name] = p.default === "true" ? "true" : "false";
    } else {
      values[p.name] = p.default ?? "";
    }
  }
  return values;
}
