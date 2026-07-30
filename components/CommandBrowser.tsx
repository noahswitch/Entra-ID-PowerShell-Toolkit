"use client";

import { useMemo, useState } from "react";
import type { Command } from "@/lib/types";
import type { CategorySummary } from "@/lib/commands";
import { searchCommands } from "@/lib/search";
import { Icon } from "./Icons";
import ParameterBuilder from "./ParameterBuilder";

function riskBadge(cmd: Command): { label: string; cls: string } {
  if (cmd.tags.includes("destructive")) return { label: "Destructive", cls: "destructive" };
  if (cmd.tags.includes("write")) return { label: "Write", cls: "write" };
  return { label: "Read-only", cls: "read" };
}

function firstLine(template: string): string {
  return template.split("\n")[0];
}

export default function CommandBrowser({
  commands,
  categories,
}: {
  commands: Command[];
  categories: CategorySummary[];
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let list = commands;
    if (activeCategory) list = list.filter((c) => c.category === activeCategory);
    if (query.trim()) list = searchCommands(list, query);
    return list;
  }, [commands, activeCategory, query]);

  const selected = useMemo(
    () => commands.find((c) => c.id === selectedId) ?? null,
    [commands, selectedId]
  );

  // Group categories by their high-level group for the sidebar.
  const grouped = useMemo(() => {
    const map = new Map<string, CategorySummary[]>();
    for (const c of categories) {
      const arr = map.get(c.group) ?? [];
      arr.push(c);
      map.set(c.group, arr);
    }
    return Array.from(map.entries());
  }, [categories]);

  const totalCount = commands.length;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">PS</div>
          <div>
            <div className="brand-title">Intune &amp; Entra Toolkit</div>
            <div className="brand-sub">PowerShell Console</div>
          </div>
        </div>

        <button
          className={`cat-item ${activeCategory === null ? "active" : ""}`}
          onClick={() => setActiveCategory(null)}
        >
          <Icon name="grid" size={16} className="icon" />
          <span className="cat-name">All commands</span>
          <span className="cat-count">{totalCount}</span>
        </button>

        {grouped.map(([group, cats]) => (
          <div key={group}>
            <div className="cat-group-label">{group}</div>
            {cats.map((cat) => (
              <button
                key={cat.name}
                className={`cat-item ${activeCategory === cat.name ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.name)}
                title={cat.description}
              >
                <Icon name={cat.icon} size={16} className="icon" />
                <span className="cat-name">{cat.name.replace(/^.*·\s*/, "")}</span>
                <span className="cat-count">{cat.count}</span>
              </button>
            ))}
          </div>
        ))}
      </aside>

      <div className="main">
        <div className="topbar">
          <div className="search">
            <span className="search-icon">
              <Icon name="search" size={16} />
            </span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search commands, cmdlets, parameters, scopes… (e.g. wipe, MFA, Connect-MgGraph)"
              aria-label="Search commands"
            />
            {query && (
              <button className="clear" onClick={() => setQuery("")} aria-label="Clear search">
                <Icon name="x" size={15} />
              </button>
            )}
          </div>
          <div className="topbar-meta">
            <strong>{filtered.length}</strong> of {totalCount} commands
          </div>
        </div>

        <div className="content">
          <div className="list-pane">
            <div className="list-header">
              <h2>{activeCategory ?? "All commands"}</h2>
              {query && <span className="muted">results for “{query}”</span>}
            </div>

            {filtered.length === 0 ? (
              <div className="empty">
                <p>No commands match your search.</p>
                <button className="reset-link" onClick={() => setQuery("")}>
                  Clear search
                </button>
              </div>
            ) : (
              filtered.map((cmd) => {
                const badge = riskBadge(cmd);
                return (
                  <button
                    key={cmd.id}
                    className={`card ${selectedId === cmd.id ? "active" : ""}`}
                    onClick={() => setSelectedId(cmd.id)}
                  >
                    <div className="card-top">
                      <span className="card-cat">{cmd.category}</span>
                      <span className={`badge ${badge.cls}`} style={{ marginLeft: "auto" }}>
                        {badge.label}
                      </span>
                    </div>
                    <h3>{cmd.title}</h3>
                    <p>{cmd.description}</p>
                    <div className="card-code">{firstLine(cmd.template)}</div>
                  </button>
                );
              })
            )}
          </div>

          <div className="detail-pane">
            {selected ? (
              <CommandDetail command={selected} />
            ) : (
              <div className="detail-empty">
                <div>
                  <div className="big-icon">
                    <Icon name="terminal" size={56} />
                  </div>
                  <h3>Select a command to get started</h3>
                  <p>
                    Browse a category on the left or search above. Each command comes with an
                    interactive parameter builder, plain-language explanations, and a one-click
                    copy button.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CommandDetail({ command }: { command: Command }) {
  const badge = riskBadge(command);
  return (
    <div>
      <div className="detail-cat">{command.category}</div>
      <h1 className="detail-title">{command.title}</h1>
      <p className="detail-desc">{command.description}</p>

      <div className="detail-row">
        <span className={`badge ${badge.cls}`}>{badge.label}</span>
        {command.tags.slice(0, 6).map((t) => (
          <span className="tag" key={t}>
            #{t}
          </span>
        ))}
      </div>

      <div className="detail-section">
        <h4>
          <Icon name="book" size={14} /> About this command
        </h4>
        <p className="details-text">{command.details}</p>
      </div>

      <div className="detail-section">
        <h4>
          <Icon name="grid" size={14} /> Requirements
        </h4>
        <dl className="meta-grid">
          <dt>Module</dt>
          <dd>
            <code>{command.module}</code>
          </dd>
          {command.scopes && command.scopes.length > 0 && (
            <>
              <dt>Graph scopes</dt>
              <dd>
                {command.scopes.map((s) => (
                  <span className="scope-pill" key={s}>
                    {s}
                  </span>
                ))}
              </dd>
            </>
          )}
          {command.reference && (
            <>
              <dt>Documentation</dt>
              <dd>
                <a href={command.reference} target="_blank" rel="noreferrer">
                  Official Microsoft Learn reference ↗
                </a>
              </dd>
            </>
          )}
        </dl>
      </div>

      {command.notes && (
        <div className="detail-section">
          <div className="note">
            <strong>Note:</strong> {command.notes}
          </div>
        </div>
      )}

      <div className="detail-section">
        <h4>
          <Icon name="sliders" size={14} /> Interactive parameter builder
        </h4>
        <ParameterBuilder command={command} />
      </div>
    </div>
  );
}
