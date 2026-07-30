// Minimal PowerShell syntax highlighter that returns safe HTML.
// Escapes first, then wraps tokens in <span> classes styled by globals.css.
// Strings are highlighted before any <span> exists so the regex can never
// accidentally match the quotes inside a generated class="..." attribute.

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function highlightPowerShell(code: string): string {
  let html = escapeHtml(code);

  // Quoted strings (single and double).
  html = html.replace(/("[^"]*"|'[^']*')/g, '<span class="ps-str">$1</span>');

  // Cmdlets: Verb-Noun at a token boundary.
  html = html.replace(
    /(^|[\s;|(])([A-Z][a-z]+-[A-Za-z][A-Za-z0-9]*)/g,
    '$1<span class="ps-cmd">$2</span>'
  );

  // Parameters: -Something (preceded by whitespace or an opening paren).
  html = html.replace(/(^|[\s(])(-[A-Za-z][A-Za-z0-9]*)/g, '$1<span class="ps-param">$2</span>');

  // Variables: $name
  html = html.replace(/(\$[A-Za-z_][A-Za-z0-9_]*)/g, '<span class="ps-var">$1</span>');

  // Unfilled placeholders like &lt;UserId&gt; — done last so nothing else touches them.
  html = html.replace(/&lt;([A-Za-z0-9_]+)&gt;/g, '<span class="ps-ph">&lt;$1&gt;</span>');

  return html;
}
