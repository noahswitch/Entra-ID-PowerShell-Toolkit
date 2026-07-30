"use client";

import { useMemo, useState, useEffect } from "react";
import type { Command } from "@/lib/types";
import { buildCommand, defaultValues } from "@/lib/commands";
import { highlightPowerShell } from "@/lib/highlight";
import { Icon } from "./Icons";

export default function ParameterBuilder({ command }: { command: Command }) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    defaultValues(command)
  );
  const [copied, setCopied] = useState(false);

  // Reset the form whenever a different command is selected.
  useEffect(() => {
    setValues(defaultValues(command));
    setCopied(false);
  }, [command]);

  const generated = useMemo(
    () => buildCommand(command.template, command.parameters, values),
    [command, values]
  );

  const highlighted = useMemo(() => highlightPowerShell(generated), [generated]);

  const set = (name: string, value: string) =>
    setValues((v) => ({ ...v, [name]: value }));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(generated);
    } catch {
      // Fallback for environments without the async clipboard API.
      const ta = document.createElement("textarea");
      ta.value = generated;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const reset = () => setValues(defaultValues(command));

  return (
    <div>
      {command.parameters.length === 0 ? (
        <p className="details-text" style={{ marginTop: 4 }}>
          This command takes no parameters — copy and run it as-is.
        </p>
      ) : (
        command.parameters.map((p) => (
          <div className="param" key={p.name}>
            <div className="param-head">
              <span className="param-label">{p.label || p.name}</span>
              {p.required ? (
                <span className="param-req">Required</span>
              ) : (
                <span className="param-opt">Optional</span>
              )}
              <span className="param-type">{p.type}</span>
            </div>
            <div className="param-desc">{p.description}</div>

            {p.type === "boolean" ? (
              <label className="switch">
                <input
                  type="checkbox"
                  checked={values[p.name] === "true"}
                  onChange={(e) => set(p.name, e.target.checked ? "true" : "false")}
                />
                <span>{values[p.name] === "true" ? "Included" : "Not included"}</span>
              </label>
            ) : p.type === "select" ? (
              <select
                value={values[p.name] ?? ""}
                onChange={(e) => set(p.name, e.target.value)}
              >
                {!p.required && <option value="">— none —</option>}
                {(p.options ?? []).map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : p.type === "multiline" ? (
              <textarea
                value={values[p.name] ?? ""}
                placeholder={p.placeholder}
                onChange={(e) => set(p.name, e.target.value)}
              />
            ) : (
              <input
                type={p.type === "number" ? "number" : "text"}
                value={values[p.name] ?? ""}
                placeholder={p.placeholder}
                onChange={(e) => set(p.name, e.target.value)}
              />
            )}

            {p.example && p.type !== "boolean" && (
              <div className="example">
                e.g.{" "}
                <button type="button" onClick={() => set(p.name, p.example!)}>
                  {p.example}
                </button>{" "}
                <span style={{ color: "var(--text-faint)" }}>(click to use)</span>
              </div>
            )}
          </div>
        ))
      )}

      <div className="output">
        <div className="output-head">
          <h4 style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1, color: "var(--text-faint)" }}>
            Generated command
          </h4>
          <div style={{ display: "flex", gap: 8 }}>
            {command.parameters.length > 0 && (
              <button className="btn ghost" onClick={reset} type="button">
                Reset
              </button>
            )}
            <button
              className={`btn primary ${copied ? "copied" : ""}`}
              onClick={copy}
              type="button"
            >
              <Icon name={copied ? "check" : "copy"} size={15} />
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
        <pre
          className="codeblock"
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />
      </div>
    </div>
  );
}
