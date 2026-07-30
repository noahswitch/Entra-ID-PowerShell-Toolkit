export type ParameterType =
  | "string"
  | "multiline"
  | "boolean"
  | "number"
  | "select";

export interface CommandParameter {
  /** Token used inside the command template as {{name}} */
  name: string;
  /** Human friendly label, usually the real PowerShell parameter, e.g. "-UserId" */
  label: string;
  /** Plain-language explanation of what the parameter means / does */
  description: string;
  type: ParameterType;
  required: boolean;
  /** Placeholder shown in the input */
  placeholder?: string;
  /** A realistic example value */
  example?: string;
  /** Default value pre-filled in the builder */
  default?: string;
  /** Allowed values when type === "select" */
  options?: string[];
}

export interface Command {
  id: string;
  title: string;
  category: string;
  subcategory?: string;
  /** One-line summary */
  description: string;
  /** Longer explanation of when / why to use it */
  details: string;
  /** PowerShell module(s) required, e.g. "Microsoft.Graph" */
  module: string;
  /** Microsoft Graph permission scopes required, when relevant */
  scopes?: string[];
  tags: string[];
  /** Template with {{Token}} placeholders that map to parameter names */
  template: string;
  parameters: CommandParameter[];
  /** Link to official documentation */
  reference?: string;
  /** Extra operational notes / warnings */
  notes?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  count: number;
}
