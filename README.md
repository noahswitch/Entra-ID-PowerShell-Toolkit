# Intune &amp; Entra ID PowerShell Toolkit

An interactive, full-stack **Next.js** web application that catalogs the PowerShell
commands an **Intune / Microsoft Entra ID / Windows system administrator** uses every
day — from joining devices to Entra ID and Intune, to running remote actions, to
pulling data out of Microsoft Graph.

Every command comes with:

- 📖 A plain-language explanation of **what it does and when to use it**
- 🧩 An **interactive parameter builder** — fill in the blanks and the final command
  is generated live
- 💬 A **description for every parameter** (what it means, with an example you can
  click to insert)
- 🔎 A **fuzzy search** across command names, cmdlets, parameters, tags, and Graph
  scopes
- 🔐 The **required module** and **Microsoft Graph permission scopes** for each command
- 🏷️ Risk badges (**Read-only / Write / Destructive**) so you know what a command does
  before you run it
- 📋 One-click **copy to clipboard**
- 🔗 A link to the **official Microsoft Learn documentation**

![Toolkit screenshot](docs/screenshot.png)

> ⚠️ **Safety first.** This app never connects to your tenant, never signs in, and
> never executes anything. It is a reference and command-builder only. You copy the
> generated command and run it yourself in a PowerShell session you control. Always
> review a command — especially **Write** and **Destructive** ones — before running it.

---

## Table of contents

- [What's inside](#whats-inside)
- [Command categories](#command-categories)
- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [The command data model](#the-command-data-model)
- [How the parameter builder works](#how-the-parameter-builder-works)
- [REST API](#rest-api)
- [Adding or editing commands](#adding-or-editing-commands)
- [PowerShell prerequisites](#powershell-prerequisites)
- [Tech stack](#tech-stack)
- [Disclaimer](#disclaimer)

---

## What's inside

**79+ curated commands** spanning the full admin lifecycle:

- **Joining Entra ID & Intune** — interactive and app-only `Connect-MgGraph`, module
  installation, `dsregcmd` join diagnostics, domain join, Autopilot hardware-hash
  collection.
- **Device join & identity** — check/force Entra ID join, verify MDM enrollment, trigger
  a local Intune sync.
- **Getting data for admins** — user/group/device inventories, sign-in and audit logs,
  license usage, BitLocker/encryption reports, CSV exports, and a raw
  `Invoke-MgGraphRequest` escape hatch for any Graph endpoint.
- **Remote shell for admins** — enable PS Remoting, interactive `Enter-PSSession`, bulk
  `Invoke-Command`, remote CIM queries, connectivity tests.
- **Adding policies** — compliance policies, configuration profiles, Conditional Access
  (including a baseline MFA policy), app deployment, and app-protection (MAM) policies.
- **Day-to-day operations** — remote sync / reboot / wipe / retire, password resets,
  session revocation, group membership changes, stale-device cleanup, and role/RBAC
  auditing.

## Command categories

| Group | Categories |
| --- | --- |
| **Foundations** | Connection &amp; Setup |
| **Microsoft Entra ID** | Users · Groups · Devices · Roles &amp; RBAC · Applications · Conditional Access |
| **Microsoft Intune** | Devices · Policies · Applications · Enrollment &amp; Autopilot |
| **Local &amp; Remote** | Local Join &amp; Identity · Local Administration · Remote Management · Reporting &amp; Data Export |

---

## Quick start

**Prerequisites:** [Node.js](https://nodejs.org/) 18.18+ (Node 20 or 22 recommended).

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
# open http://localhost:3000

# 3. Or build and run the production server
npm run build
npm run start
```

That's it — no environment variables, no database, no external services.

### Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js dev server with hot reload |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run Next.js / ESLint checks |

---

## Project structure

```
intune-entra-toolkit/
├─ app/
│  ├─ layout.tsx              # Root layout + metadata
│  ├─ page.tsx                # Home page (server component) → renders the browser
│  ├─ globals.css             # All styling (custom, no CSS framework)
│  ├─ icon.svg                # Favicon
│  └─ api/
│     ├─ commands/route.ts        # GET /api/commands  (list + search + filter)
│     ├─ commands/[id]/route.ts   # GET /api/commands/:id (single command)
│     └─ categories/route.ts      # GET /api/categories (category metadata + counts)
├─ components/
│  ├─ CommandBrowser.tsx      # Main interactive shell (sidebar, search, list, detail)
│  ├─ ParameterBuilder.tsx    # Live command builder with copy button
│  └─ Icons.tsx               # Inline SVG icon set
├─ lib/
│  ├─ types.ts                # Command / CommandParameter / Category types
│  ├─ commands.ts             # Aggregates all commands + build/substitution helpers
│  ├─ search.ts               # Weighted client-side search
│  ├─ highlight.ts            # Minimal PowerShell syntax highlighter
│  └─ data/                   # The command catalog, one file per topic
│     ├─ connection.ts
│     ├─ entra-users.ts
│     ├─ entra-groups.ts
│     ├─ entra-devices.ts
│     ├─ entra-roles.ts
│     ├─ entra-apps.ts
│     ├─ conditional-access.ts
│     ├─ intune-devices.ts
│     ├─ intune-policies.ts
│     ├─ intune-apps.ts
│     ├─ enrollment-autopilot.ts
│     ├─ device-join.ts
│     ├─ local-admin.ts
│     ├─ remote.ts
│     └─ reporting.ts
└─ README.md
```

---

## The command data model

Every command is a typed object (`lib/types.ts`):

```ts
interface Command {
  id: string;              // unique slug, used in the API route
  title: string;           // human-friendly name
  category: string;        // e.g. "Intune · Devices"
  description: string;     // one-line summary (shown on the card)
  details: string;         // longer "when/why to use it" explanation
  module: string;          // required PowerShell module
  scopes?: string[];       // Microsoft Graph permission scopes
  tags: string[];          // searchable tags + risk (read/write/destructive)
  template: string;        // command text with {{Token}} placeholders
  parameters: CommandParameter[];
  reference?: string;      // Microsoft Learn documentation link
  notes?: string;          // operational warnings / tips
}

interface CommandParameter {
  name: string;            // token used in the template as {{name}}
  label: string;           // the real PowerShell flag, e.g. "-UserId"
  description: string;     // what the parameter means, in plain language
  type: "string" | "multiline" | "boolean" | "number" | "select";
  required: boolean;
  placeholder?: string;
  example?: string;        // click-to-insert example value
  default?: string;
  options?: string[];      // choices when type === "select"
}
```

## How the parameter builder works

The `template` string contains `{{Token}}` placeholders that map to parameter names.
`buildCommand()` in `lib/commands.ts` substitutes user input following a small,
predictable set of rules:

- **Switch (`boolean`)** → the flag is emitted only when the toggle is on
  (e.g. `-KeepUserData`).
- **Value parameter whose flag is already in the template** → only the value is inserted.
- **Value parameter whose flag is _not_ in the template** → the flag from `label` is
  prepended (`-UserId "jsmith@contoso.com"`).
- **Empty optional parameter** → nothing is emitted.
- **Empty required parameter** → a visible `<Name>` placeholder is left in, so the
  generated command still reads clearly.

This lets each command define its template naturally while the builder always produces
valid, non-duplicated PowerShell.

---

## REST API

The app ships a small JSON API (App Router route handlers) so the catalog can be
consumed programmatically or by other tools.

| Method &amp; path | Description |
| --- | --- |
| `GET /api/commands` | All commands. Supports `?q=<search>` and `?category=<name>`. |
| `GET /api/commands/:id` | A single command by its `id`. |
| `GET /api/categories` | Category metadata with live command counts. |

Examples:

```bash
curl http://localhost:3000/api/commands
curl "http://localhost:3000/api/commands?q=wipe"
curl "http://localhost:3000/api/commands?category=Intune%20%C2%B7%20Devices"
curl http://localhost:3000/api/commands/connect-mggraph-interactive
curl http://localhost:3000/api/categories
```

---

## Adding or editing commands

1. Open the relevant file in `lib/data/` (or create a new one).
2. Add a `Command` object to the exported array. Give it a unique `id`.
3. If you created a new file, import and spread its array in `lib/commands.ts`.
4. If you introduced a new **category**, add an entry to `categoryMeta` in
   `lib/commands.ts` (name, group, description, and an icon key from `components/Icons.tsx`).

The UI, search, category counts, and API pick up the change automatically — no other
wiring required.

**Conventions**

- Use `{{Token}}` placeholders that match each parameter's `name`.
- Set `label` to the real PowerShell flag (`-UserId`). For hashtable keys or positional
  values that are already spelled out in the template, use an empty `label`.
- Tag destructive commands with `"destructive"` and write operations with `"write"` so
  the correct risk badge shows.
- Always add a `reference` link to Microsoft Learn where possible.

---

## PowerShell prerequisites

Most commands use the **Microsoft Graph PowerShell SDK**. On the machine where you'll
actually run the commands:

```powershell
Install-Module Microsoft.Graph -Scope CurrentUser -Repository PSGallery -Force
Connect-MgGraph -Scopes "User.Read.All","DeviceManagementManagedDevices.Read.All"
```

Native Windows commands (`dsregcmd`, `Get-BitLockerVolume`, `Add-Computer`,
PS Remoting, `Get-WinEvent`, `winget`) require an elevated PowerShell session on the
target device. A handful of reporting commands require **Entra ID P1** (sign-in logs)
and the appropriate admin role.

---

## Tech stack

- **[Next.js 14](https://nextjs.org/)** (App Router) + **React 18**
- **TypeScript** throughout
- **No CSS framework** — hand-written, theme-aware CSS in `app/globals.css`
- **Zero runtime dependencies** beyond Next/React — the catalog is static TypeScript
  data, so the app runs entirely offline

---

## Disclaimer

This project is an independent educational reference. It is **not** affiliated with,
endorsed by, or supported by Microsoft. "Microsoft", "Intune", "Entra ID", "Azure", and
"Microsoft Graph" are trademarks of Microsoft Corporation. Command syntax targets the
Microsoft Graph PowerShell SDK and native Windows tooling as of 2026; always verify
against the linked official documentation before use in production. You are responsible
for any command you choose to run against your tenant or devices.
