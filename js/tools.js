// Interactive Utilities: Command Anatomy Decoder, Cron Builder, Regex Tester, Focus Trap, Exports

import { COMMON_TOKEN_MEANINGS } from './data/enhancements.js';

function tokenizeCommand(cmd) {
  const tokens = [];
  let cur = '';
  let quote = null;
  for (let i = 0; i < cmd.length; i++) {
    const ch = cmd[i];
    if (quote) {
      cur += ch;
      if (ch === quote) { quote = null; }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (/\s/.test(ch)) {
      if (cur) { tokens.push(cur); cur = ''; }
      continue;
    }
    cur += ch;
  }
  if (cur) tokens.push(cur);
  return tokens;
}

export function decodeCommandAnatomy(cmdStr, commandMap) {
  const rawTokens = tokenizeCommand(cmdStr);
  let activeCmd = null;
  let expectingCmd = true;

  return rawTokens.map((tok, idx) => {
    if (tok === '|' || tok === '&&' || tok === '||' || tok === '>' || tok === '>>' || tok === '<' || tok === '2>/dev/null' || tok === '2>&1' || tok === '&') {
      if (tok === '|' || tok === '&&' || tok === '||') expectingCmd = true;
      return { token: tok, kind: 'op', meaning: COMMON_TOKEN_MEANINGS[tok] || 'Shell control operator.' };
    }
    if (tok === 'sudo') {
      return { token: tok, kind: 'op', meaning: COMMON_TOKEN_MEANINGS.sudo };
    }
    if (expectingCmd) {
      expectingCmd = false;
      activeCmd = commandMap.get(tok) || null;
      return {
        token: tok,
        kind: 'cmd',
        meaning: activeCmd ? `${activeCmd.name}: ${activeCmd.summary}` : `Executable or command "${tok}".`
      };
    }
    if (tok.startsWith('-')) {
      let meaning = 'Option / flag modifying command behavior.';
      if (activeCmd?.flags?.length) {
        const match = activeCmd.flags.find((f) => {
          const parts = f.flag.split(/[,\s/]+/).filter(Boolean);
          if (parts.includes(tok)) return true;
          if (tok.startsWith('-') && !tok.startsWith('--') && tok.length > 2) {
            return parts.some((p) => p === `-${tok[1]}`);
          }
          return false;
        });
        if (match) meaning = match.desc;
        else if (tok.startsWith('-') && !tok.startsWith('--') && tok.length > 2) {
          const hits = tok
            .slice(1)
            .split('')
            .map((ch) => {
              const fm = activeCmd.flags.find((f) => f.flag.split(/[,\s/]+/).includes(`-${ch}`));
              return fm ? `-${ch}: ${fm.desc}` : null;
            })
            .filter(Boolean);
          if (hits.length) meaning = hits.join(' · ');
        }
      }
      return { token: tok, kind: 'flag', meaning };
    }
    if ((tok.startsWith('"') && tok.endsWith('"')) || (tok.startsWith("'") && tok.endsWith("'"))) {
      return {
        token: tok,
        kind: 'str',
        meaning: tok.startsWith("'")
          ? 'Single-quoted literal text (variables like $HOME are NOT expanded).'
          : 'Double-quoted string (preserves spaces while allowing $VAR expansion).'
      };
    }
    if (tok.includes('$')) {
      return { token: tok, kind: 'var', meaning: 'Shell variable or command substitution evaluated before running.' };
    }
    return {
      token: tok,
      kind: 'arg',
      meaning: idx === rawTokens.length - 1 ? 'Operand / target file, directory, or pattern.' : 'Argument passed to the command.'
    };
  });
}

// ==================== Cron Expression Parser & Next Runs ====================
function matchCronField(expr, value, min, max) {
  if (expr === '*') return true;
  const parts = expr.split(',');
  for (const part of parts) {
    const stepSplit = part.split('/');
    const rangeStr = stepSplit[0];
    const step = stepSplit[1] ? parseInt(stepSplit[1], 10) : 1;
    if (!Number.isFinite(step) || step <= 0) return false;
    if (rangeStr === '*') {
      if ((value - min) % step === 0) return true;
      continue;
    }
    if (rangeStr.includes('-')) {
      const [loS, hiS] = rangeStr.split('-');
      const lo = parseInt(loS, 10);
      const hi = parseInt(hiS, 10);
      if (value >= lo && value <= hi && (value - lo) % step === 0) return true;
      continue;
    }
    const exact = parseInt(rangeStr, 10);
    if (exact === value || (value === 0 && max === 6 && exact === 7)) return true;
  }
  return false;
}

const MONTH_NAMES = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function describeCron(min, hour, dom, mon, dow) {
  const fields = [min, hour, dom, mon, dow].map((s) => String(s ?? '').trim() || '*');
  const [mi, hr, dm, mo, dw] = fields;
  const expr = fields.join(' ');

  if (/\/0\b/.test(expr)) return 'Invalid step value /0 (step must be 1 or greater).';
  if (/^\d+$/.test(mi) && (Number(mi) < 0 || Number(mi) > 59)) return 'Invalid minute (expected 0–59).';
  if (/^\d+$/.test(hr) && (Number(hr) < 0 || Number(hr) > 23)) return 'Invalid hour (expected 0–23).';
  if (/^\d+$/.test(dm) && (Number(dm) < 1 || Number(dm) > 31)) return 'Invalid day of month (expected 1–31).';
  if (/^\d+$/.test(mo) && (Number(mo) < 1 || Number(mo) > 12)) return 'Invalid month (expected 1–12).';
  if (/^\d+$/.test(dw) && (Number(dw) < 0 || Number(dw) > 7)) return 'Invalid weekday (expected 0–7).';

  if (expr === '* * * * *') return 'Runs every single minute.';
  const parts = [];
  if (mi.startsWith('*/')) parts.push(`Every ${mi.slice(2)} minutes`);
  else if (mi === '*') parts.push('Every minute');
  else if (hr.startsWith('*/')) parts.push(`At minute ${mi} past every ${hr.slice(2)} hours`);
  else if (hr === '*') parts.push(`At minute ${mi} of every hour`);
  else parts.push(`At ${hr.padStart(2, '0')}:${mi.padStart(2, '0')}`);

  if (dm !== '*') parts.push(`on day ${dm} of the month`);
  if (mo !== '*') parts.push(`in ${MONTH_NAMES[+mo] || `month ${mo}`}`);
  if (dw !== '*') {
    if (dw === '1-5') parts.push('Monday through Friday');
    else if (dw === '0,6' || dw === '6,0') parts.push('on weekends');
    else parts.push(`on ${DOW_NAMES[+dw] || `weekday ${dw}`}`);
  }
  return `${parts.join(' ')}.`;
}

export function getNextCronRuns(expr, count = 5) {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) return [];
  const [mi, hr, dm, mo, dw] = parts;
  const runs = [];
  const cur = new Date();
  cur.setSeconds(0, 0);
  cur.setMinutes(cur.getMinutes() + 1);

  const maxSteps = 525600; // up to 1 year ahead
  for (let i = 0; i < maxSteps && runs.length < count; i++) {
    const valid =
      matchCronField(mi, cur.getMinutes(), 0, 59) &&
      matchCronField(hr, cur.getHours(), 0, 23) &&
      matchCronField(dm, cur.getDate(), 1, 31) &&
      matchCronField(mo, cur.getMonth() + 1, 1, 12) &&
      matchCronField(dw, cur.getDay(), 0, 6);
    if (valid) {
      runs.push(cur.toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }));
    }
    cur.setMinutes(cur.getMinutes() + 1);
  }
  return runs;
}

// ==================== Accessible Modal Focus Trap ====================
const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function trapFocus(container, event) {
  if (event.key !== 'Tab' || !container) return;
  const els = [...container.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
  if (!els.length) return;
  const first = els[0];
  const last = els[els.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

// ==================== Download Helpers ====================
export function downloadFile(filename, content, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildMarkdownCheatsheet(commands) {
  const lines = [
    '# My Saved Linux Commands — Linux For All',
    '',
    `Exported on ${new Date().toLocaleDateString()} (${commands.length} commands)`,
    ''
  ];
  commands.forEach((c) => {
    lines.push(`## \`${c.name}\` (${c.level} · ${c.category})`);
    lines.push(c.summary, '');
    lines.push(`**Syntax:** \`${c.syntax}\``, '');
    if (c.flags.length) {
      lines.push('**Key Flags:**');
      c.flags.slice(0, 5).forEach((f) => lines.push(`- \`${f.flag}\` — ${f.desc}`));
      lines.push('');
    }
    if (c.examples[0]) {
      lines.push('**Example:**', '```bash', c.examples[0].cmd, '```', '');
    }
  });
  return lines.join('\n');
}

export function buildSetupScript(distro, apps) {
  const pkgApps = apps.filter((a) => !(a.customInstall && a.customInstall[distro.id]));
  const customApps = apps.filter((a) => a.customInstall && a.customInstall[distro.id]);
  const lines = [
    '#!/usr/bin/env bash',
    'set -euo pipefail',
    '',
    `# Linux For All — Automated Setup Script (${distro.label})`,
    `# Generated on ${new Date().toISOString().slice(0, 10)}`,
    ''
  ];
  if (pkgApps.length) {
    const pkgs = [...new Set(pkgApps.map((a) => a.packages?.[distro.id] || a.id))];
    lines.push(`echo "Installing ${pkgs.length} ${pkgs.length === 1 ? 'package' : 'packages'} via ${distro.short}..."`);
    lines.push(`${distro.prefix} ${pkgs.join(' ')}`);
    lines.push('');
  }
  customApps.forEach((a) => {
    lines.push(`# ${a.name}`);
    lines.push(a.customInstall[distro.id]);
    lines.push('');
  });
  lines.push('echo "All done! Enjoy your upgraded Linux shell."');
  return `${lines.join('\n')}\n`;
}
