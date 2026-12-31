// stachette 4.1.0. Copyright the stachette authors.
// Licensed under the GNU Affero General Public License version 3 only (AGPL-3.0-only).

const FILTERS = {
  upper: (value) => String(value).toUpperCase(),
  // Local change for Lanes (pull request #212): print a lesson start such as
  // "2026-12-10T17:30" as "17:30", the way the pools write it.
  time: (value) => String(value).slice(11, 16),
};

export function render(template, values) {
  return template.replace(/\{\{\s*(\w+)(?:\|(\w+))?\s*\}\}/g, (_, key, filter) => {
    const value = values[key] ?? "";
    return filter ? FILTERS[filter](value) : String(value);
  });
}
