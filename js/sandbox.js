// Client-side Virtual Linux Filesystem & Shell Emulator
// Zero network dependencies, safe sandboxed execution for learning.

const USER = 'alex';
const HOME = '/home/alex';

function createInitialTree() {
  return {
    type: 'dir',
    mode: 'drwxr-xr-x',
    children: {
      etc: {
        type: 'dir',
        mode: 'drwxr-xr-x',
        children: {
          hosts: {
            type: 'file',
            mode: '-rw-r--r--',
            content: '127.0.0.1 localhost\n::1 localhost ip6-localhost\n10.0.1.25 db.internal'
          },
          passwd: {
            type: 'file',
            mode: '-rw-r--r--',
            content: 'root:x:0:0:root:/root:/bin/bash\nalex:x:1000:1000:Alex:/home/alex:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin'
          }
        }
      },
      var: {
        type: 'dir',
        mode: 'drwxr-xr-x',
        children: {
          log: {
            type: 'dir',
            mode: 'drwxr-xr-x',
            children: {
              syslog: {
                type: 'file',
                mode: '-rw-r-----',
                content: 'Dec 25 09:00:01 linux systemd[1]: Started nginx.service.\nDec 25 09:12:04 linux app[4821]: ERROR DB timeout\nDec 25 09:15:30 linux cron[812]: Backup completed cleanly.'
              }
            }
          }
        }
      },
      home: {
        type: 'dir',
        mode: 'drwxr-xr-x',
        children: {
          alex: {
            type: 'dir',
            mode: 'drwxr-xr-x',
            children: {
              '.bashrc': {
                type: 'file',
                mode: '-rw-r--r--',
                content: '# ~/.bashrc\nexport EDITOR=nano\nalias ll="ls -lah"\nalias gs="git status"'
              },
              '.env': {
                type: 'file',
                mode: '-rw-------',
                content: 'APP_ENV=development\nPORT=8080'
              },
              'notes.txt': {
                type: 'file',
                mode: '-rw-r--r--',
                content: 'Learn pwd, ls, and cd first\nPractice grep and pipes daily\nAlways preview find before -delete\nBack up config files before editing'
              },
              'draft.txt': {
                type: 'file',
                mode: '-rw-r--r--',
                content: 'First draft of release notes'
              },
              'temp.txt': {
                type: 'file',
                mode: '-rw-r--r--',
                content: 'Temporary scratch file safe to remove'
              },
              'todo.md': {
                type: 'file',
                mode: '-rw-r--r--',
                content: '# Linux Checklist\n- [x] Master navigation\n- [ ] Practice grep and wc\n- [ ] Automate with sed and awk'
              },
              logs: {
                type: 'dir',
                mode: 'drwxr-xr-x',
                children: {
                  'app.log': {
                    type: 'file',
                    mode: '-rw-r--r--',
                    content: '2026-12-25 09:01:00 INFO Server started on :8080\n2026-12-25 09:05:12 INFO GET /index.html 200\n2026-12-25 09:08:44 WARN Slow query 420ms\n2026-12-25 09:12:04 INFO Retrying database pool'
                  },
                  'error.log': {
                    type: 'file',
                    mode: '-rw-r--r--',
                    content: '2026-12-25 09:12:04 ERROR DB timeout\n2026-12-25 09:14:22 ERROR Retry failed\n2026-12-25 09:18:55 ERROR Disk quota\n2026-12-25 09:20:11 ERROR Connection reset'
                  }
                }
              },
              data: {
                type: 'dir',
                mode: 'drwxr-xr-x',
                children: {
                  'users.csv': {
                    type: 'file',
                    mode: '-rw-r--r--',
                    content: 'id,name,role,active\n1,alex,admin,true\n2,sam,editor,true\n3,maya,viewer,false\n4,leo,editor,true'
                  },
                  'config.json': {
                    type: 'file',
                    mode: '-rw-r--r--',
                    content: '{\n  "app": "linux-for-all",\n  "port": 8080,\n  "debug": false\n}'
                  }
                }
              },
              projects: {
                type: 'dir',
                mode: 'drwxr-xr-x',
                children: {
                  web: {
                    type: 'dir',
                    mode: 'drwxr-xr-x',
                    children: {
                      'index.html': {
                        type: 'file',
                        mode: '-rw-r--r--',
                        content: '<!doctype html>\n<html>\n  <body><h1>Hello Linux</h1></body>\n</html>'
                      },
                      'app.js': {
                        type: 'file',
                        mode: '-rw-r--r--',
                        content: '// TODO: add keyboard shortcuts\nconsole.log("Ready!");'
                      }
                    }
                  },
                  scripts: {
                    type: 'dir',
                    mode: 'drwxr-xr-x',
                    children: {
                      'deploy.sh': {
                        type: 'file',
                        mode: '-rw-r--r--',
                        content: '#!/bin/bash\n# TODO: add health check\necho "Deploying linux-for-all..."'
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  };
}

function tokenize(str, expandFn = null) {
  const tokens = [];
  let cur = '';
  let quote = null;
  let escaped = false;
  let hasToken = false;

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (escaped) {
      cur += (quote === '"' && (ch === 'n' || ch === 't' || ch === 'r')) ? `\\${ch}` : ch;
      escaped = false;
      hasToken = true;
      continue;
    }
    if (ch === '\\' && quote !== "'") {
      escaped = true;
      hasToken = true;
      continue;
    }
    if (quote) {
      if (ch === quote) quote = null;
      else if (ch === '$' && quote === '"' && expandFn) {
        const rest = str.slice(i);
        const m = rest.match(/^\$([A-Z_]+)/);
        if (m) {
          cur += expandFn(m[0]);
          i += m[0].length - 1;
        } else {
          cur += ch;
        }
      } else {
        cur += ch;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      hasToken = true;
      continue;
    }
    if (ch === '$' && expandFn) {
      const rest = str.slice(i);
      const m = rest.match(/^\$([A-Z_]+)/);
      if (m) {
        cur += expandFn(m[0]);
        i += m[0].length - 1;
        hasToken = true;
        continue;
      }
    }
    if (/\s/.test(ch)) {
      if (hasToken) {
        tokens.push(cur);
        cur = '';
        hasToken = false;
      }
      continue;
    }
    cur += ch;
    hasToken = true;
  }
  if (hasToken) tokens.push(cur);
  return tokens;
}

function splitAndChains(input) {
  const parts = [];
  let cur = '';
  let quote = null;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quote) {
      cur += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '&' && input[i + 1] === '&') {
      parts.push(cur.trim());
      cur = '';
      i += 1;
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function splitPipes(input) {
  const segments = [];
  let cur = '';
  let quote = null;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quote) {
      cur += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '|') {
      segments.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) segments.push(cur.trim());
  return segments;
}

function parseRedirect(segment) {
  let quote = null;
  for (let i = 0; i < segment.length; i++) {
    const ch = segment[i];
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === '>') {
      const append = segment[i + 1] === '>';
      const left = segment.slice(0, i).trim();
      const right = segment.slice(i + (append ? 2 : 1)).trim();
      return { cmdStr: left, redirect: { file: tokenize(right)[0] || '', append } };
    }
  }
  return { cmdStr: segment, redirect: null };
}

function cloneNode(node) {
  if (node.type === 'file') return { ...node };
  const children = {};
  for (const [k, v] of Object.entries(node.children)) {
    children[k] = cloneNode(v);
  }
  return { ...node, children };
}

function globToRegex(glob) {
  const escaped = glob.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.');
  return new RegExp(`^${escaped}$`);
}

function humanSize(bytes) {
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)}K`;
  return `${bytes}`;
}

export class ShellSandbox {
  constructor(commandsList = []) {
    this.commandsMap = new Map(commandsList.map((c) => [c.name, c]));
    this.reset();
  }

  reset() {
    this.root = createInitialTree();
    this.cwd = HOME;
    this.prevDir = HOME;
    this.history = [];
    this.processes = [
      { user: 'root', pid: 1, cpu: '0.1', mem: '0.4', cmd: '/sbin/init' },
      { user: 'root', pid: 812, cpu: '0.0', mem: '0.3', cmd: '/usr/sbin/sshd -D' },
      { user: 'www-data', pid: 1024, cpu: '0.4', mem: '1.1', cmd: 'nginx: worker process' },
      { user: 'alex', pid: 4821, cpu: '1.8', mem: '3.2', cmd: 'node server.js' },
      { user: 'alex', pid: 5012, cpu: '84.3', mem: '6.8', cmd: 'node worker.js' }
    ];
    this.env = {
      USER,
      HOME,
      SHELL: '/bin/bash',
      PATH: '/usr/local/bin:/usr/bin:/bin',
      PWD: HOME
    };
  }

  getPromptPath() {
    return this.cwd.startsWith(HOME) ? `~${this.cwd.slice(HOME.length)}` || '~' : this.cwd;
  }

  getPrompt() {
    return `${USER}@linux:${this.getPromptPath()}$`;
  }

  resolvePath(raw = '.') {
    let p = raw.replace(/^~(?=\/|$)/, HOME);
    if (!p.startsWith('/')) p = `${this.cwd}/${p}`;
    const parts = p.split('/');
    const stack = [];
    for (const part of parts) {
      if (!part || part === '.') continue;
      if (part === '..') stack.pop();
      else stack.push(part);
    }
    return `/${stack.join('/')}`;
  }

  getNode(rawPath) {
    const abs = this.resolvePath(rawPath);
    if (abs === '/') return this.root;
    const parts = abs.slice(1).split('/');
    let cur = this.root;
    for (const part of parts) {
      if (!cur || cur.type !== 'dir') return null;
      cur = cur.children[part];
    }
    return cur || null;
  }

  exists(rawPath, type = null) {
    const node = this.getNode(rawPath);
    if (!node) return false;
    return type ? node.type === type : true;
  }

  getParentAndName(rawPath) {
    const abs = this.resolvePath(rawPath);
    if (abs === '/') return { parent: null, name: '', abs: '/' };
    const idx = abs.lastIndexOf('/');
    const parentPath = idx === 0 ? '/' : abs.slice(0, idx);
    const name = abs.slice(idx + 1);
    return { parent: this.getNode(parentPath), parentPath, name, abs };
  }

  ensureDir(rawPath) {
    const abs = this.resolvePath(rawPath);
    if (abs === '/') return this.root;
    const parts = abs.slice(1).split('/');
    let cur = this.root;
    for (const part of parts) {
      if (!cur.children[part]) {
        cur.children[part] = { type: 'dir', mode: 'drwxr-xr-x', children: {} };
      } else if (cur.children[part].type !== 'dir') {
        return null;
      }
      cur = cur.children[part];
    }
    return cur;
  }

  writeFile(rawPath, content, append = false) {
    const { parent, name } = this.getParentAndName(rawPath);
    if (!parent || parent.type !== 'dir') return `No such directory for: ${rawPath}`;
    if (parent.children[name] && parent.children[name].type === 'dir') {
      return `${rawPath}: Is a directory`;
    }
    if (append && parent.children[name]) {
      const existing = parent.children[name].content;
      parent.children[name].content = existing ? `${existing}\n${content}` : content;
    } else {
      parent.children[name] = { type: 'file', mode: '-rw-r--r--', content };
    }
    return null;
  }

  expandVars(str) {
    return str.replace(/\$([A-Z_]+)/g, (_, k) => this.env[k] ?? '');
  }

  listCompletions(input) {
    const parts = input.split(/\s+/);
    const last = parts[parts.length - 1] || '';
    if (parts.length <= 1) {
      const builtins = [
        'pwd', 'ls', 'cd', 'mkdir', 'rmdir', 'touch', 'cp', 'mv', 'rm', 'cat', 'head', 'tail',
        'echo', 'wc', 'grep', 'sort', 'uniq', 'cut', 'tr', 'sed', 'awk', 'find', 'chmod',
        'tar', 'ln', 'ps', 'kill', 'df', 'du', 'free', 'uptime', 'id', 'cal',
        'whoami', 'history', 'man', 'which', 'tree', 'date', 'uname', 'clear', 'help'
      ];
      return builtins.filter((b) => b.startsWith(last));
    }
    const slash = last.lastIndexOf('/');
    const dirPart = slash >= 0 ? last.slice(0, slash + 1) : '';
    const prefix = slash >= 0 ? last.slice(slash + 1) : last;
    const targetDir = this.getNode(dirPart || '.');
    if (!targetDir || targetDir.type !== 'dir') return [];
    return Object.keys(targetDir.children)
      .filter((name) => name.startsWith(prefix))
      .map((name) => `${dirPart}${name}${targetDir.children[name].type === 'dir' ? '/' : ''}`);
  }

  run(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return { output: '', error: '', clear: false };

    this.history.push(trimmed);
    const chains = splitAndChains(trimmed);
    const outputs = [];
    let lastError = '';

    for (const chain of chains) {
      const segments = splitPipes(chain);
      let stdin = null;
      let chainError = '';

      for (let i = 0; i < segments.length; i++) {
        const { cmdStr, redirect } = parseRedirect(segments[i]);
        const rawTokens = tokenize(cmdStr, (v) => this.expandVars(v));
        if (!rawTokens.length) continue;

        const [cmd, ...args] = rawTokens;
        const result = this.execSingle(cmd, args, stdin);

        if (result.clear) return { output: '', error: '', clear: true };
        if (result.error) chainError = chainError ? `${chainError}\n${result.error}` : result.error;

        if (redirect) {
          if (!redirect.file) {
            chainError = chainError ? `${chainError}\nbash: syntax error near unexpected token 'newline'` : `bash: syntax error near unexpected token 'newline'`;
            stdin = '';
            break;
          }
          const wErr = this.writeFile(redirect.file, result.output, redirect.append);
          if (wErr) chainError = chainError ? `${chainError}\n${wErr}` : wErr;
          stdin = '';
        } else {
          stdin = result.output;
        }
      }

      if (stdin) outputs.push(stdin);
      if (chainError) {
        lastError = lastError ? `${lastError}\n${chainError}` : chainError;
        break;
      }
    }

    return { output: outputs.join('\n'), error: lastError, clear: false };
  }

  execSingle(cmd, args, stdin) {
    switch (cmd) {
      case 'clear':
        return { output: '', error: '', clear: true };

      case 'help':
        return {
          output: [
            'Available sandbox commands:',
            '  Navigation : pwd, ls (-la, -h), cd, tree, ln -s',
            '  Files      : mkdir (-p), rmdir, touch, cp (-r), mv, rm (-r/-f), chmod, tar',
            '  Reading    : cat (-n), head (-n), tail (-n), echo, wc (-l/-w/-c)',
            '  Text/Pipes : grep (-i/-n/-v/-c/-r), sort (-r/-n/-u/-h), uniq (-c), cut, tr, sed, awk, find',
            '  System     : ps aux, kill, df -h, du -sh, free -h, uptime, id, cal, date, uname, whoami, history, man, which, clear',
            '',
            'Supports pipes (|), && chaining, redirection (> and >>), Up/Down history, and Tab completion.'
          ].join('\n'),
          error: ''
        };

      case 'pwd':
        return { output: this.cwd, error: '' };

      case 'whoami':
        return { output: USER, error: '' };

      case 'id':
        return { output: 'uid=1000(alex) gid=1000(alex) groups=1000(alex),27(sudo),999(docker)', error: '' };

      case 'cal':
        return {
          output: '   December 2026\nSu Mo Tu We Th Fr Sa\n       1  2  3  4  5\n 6  7  8  9 10 11 12\n13 14 15 16 17 18 19\n20 21 22 23 24 25 26\n27 28 29 30 31',
          error: ''
        };

      case 'uptime':
        return { output: ' 20:22:01 up 42 days,  6:18,  2 users,  load average: 0.48, 0.35, 0.29', error: '' };

      case 'free':
        return {
          output: '               total        used        free      shared  buff/cache   available\nMem:            15Gi       4.2Gi       6.1Gi       380Mi       5.2Gi        10Gi\nSwap:          4.0Gi          0B       4.0Gi',
          error: ''
        };

      case 'df':
        return {
          output: 'Filesystem      Size  Used Avail Use% Mounted on\n/dev/nvme0n1p2  234G   89G  133G  41% /\ntmpfs           7.8G   12M  7.8G   1% /dev/shm',
          error: ''
        };

      case 'du': {
        const targets = args.filter((a) => !a.startsWith('-'));
        const list = targets.length ? targets : Object.keys(this.getNode('.').children).sort();
        const calcSize = (node) => {
          if (!node) return 0;
          if (node.type === 'file') return node.content.length;
          if (node.type === 'symlink') return node.target.length;
          return Object.values(node.children).reduce((s, ch) => s + calcSize(ch), 4096);
        };
        const human = args.some((a) => a.includes('h'));
        const lines = [];
        const errs = [];
        for (const t of list) {
          const n = this.getNode(t);
          if (!n) { errs.push(`du: cannot access '${t}': No such file or directory`); continue; }
          const b = calcSize(n);
          const sz = human ? (b >= 1024 ? `${(b / 1024).toFixed(1)}K` : `${b}B`) : String(Math.ceil(b / 1024));
          lines.push(`${sz}\t${t}`);
        }
        return { output: lines.join('\n'), error: errs.join('\n') };
      }

      case 'ps': {
        const header = 'USER       PID %CPU %MEM COMMAND';
        const rows = this.processes.map(
          (p) => `${p.user.padEnd(8)} ${String(p.pid).padStart(5)} ${p.cpu.padStart(4)} ${p.mem.padStart(4)} ${p.cmd}`
        );
        return { output: [header, ...rows].join('\n'), error: '' };
      }

      case 'kill': {
        const pidStr = args.filter((a) => !a.startsWith('-'))[0];
        const pid = parseInt(pidStr, 10);
        if (!pid) return { output: '', error: 'kill: usage: kill [-s sig] pid' };
        const idx = this.processes.findIndex((p) => p.pid === pid);
        if (idx < 0) return { output: '', error: `kill: (${pid}) - No such process` };
        if (this.processes[idx].user !== USER) return { output: '', error: `kill: (${pid}) - Operation not permitted` };
        const removed = this.processes.splice(idx, 1)[0];
        return { output: `[stopped PID ${removed.pid}: ${removed.cmd}]`, error: '' };
      }

      case 'rmdir': {
        const dirs = args.filter((a) => !a.startsWith('-'));
        if (!dirs.length) return { output: '', error: 'rmdir: missing operand' };
        const errs = [];
        for (const d of dirs) {
          const { parent, name } = this.getParentAndName(d);
          const node = parent?.children?.[name];
          if (!node) errs.push(`rmdir: failed to remove '${d}': No such file or directory`);
          else if (node.type !== 'dir') errs.push(`rmdir: failed to remove '${d}': Not a directory`);
          else if (Object.keys(node.children).length) errs.push(`rmdir: failed to remove '${d}': Directory not empty`);
          else delete parent.children[name];
        }
        return { output: '', error: errs.join('\n') };
      }

      case 'ln': {
        const sym = args.includes('-s') || args.includes('--symbolic');
        const paths = args.filter((a) => !a.startsWith('-'));
        if (paths.length < 2) return { output: '', error: 'ln: missing file operand' };
        const [target, linkName] = paths;
        const { parent, name } = this.getParentAndName(linkName);
        if (!parent || parent.type !== 'dir') return { output: '', error: `ln: failed to create link '${linkName}': No such directory` };
        if (sym) {
          parent.children[name] = { type: 'symlink', mode: 'lrwxrwxrwx', target };
          return { output: '', error: '' };
        }
        const tNode = this.getNode(target);
        if (!tNode) return { output: '', error: `ln: failed to access '${target}': No such file` };
        parent.children[name] = cloneNode(tNode);
        return { output: '', error: '' };
      }

      case 'tar': {
        const flags = args.find((a) => a.startsWith('-') && !a.startsWith('--')) || '';
        const clean = args.filter((a) => !a.startsWith('-'));
        if (flags.includes('c')) {
          const archive = clean[0];
          const src = clean[1];
          if (!archive || !src) return { output: '', error: 'tar: expected -czf <archive> <path>' };
          const srcNode = this.getNode(src);
          if (!srcNode) return { output: '', error: `tar: ${src}: Cannot stat: No such file or directory` };
          const entries = [];
          const walk = (n, p) => {
            entries.push(p);
            if (n.type === 'dir') Object.entries(n.children).forEach(([k, v]) => walk(v, `${p}/${k}`));
          };
          walk(srcNode, src.replace(/\/$/, ''));
          const wErr = this.writeFile(archive, `[tar archive]\n${entries.join('\n')}`, false);
          if (wErr) return { output: '', error: `tar: ${archive}: ${wErr}` };
          return { output: flags.includes('v') ? entries.join('\n') : '', error: '' };
        }
        if (flags.includes('t')) {
          const node = this.getNode(clean[0] || '');
          if (!node) return { output: '', error: `tar: ${clean[0]}: Cannot open` };
          return { output: node.content.replace(/^\[tar archive\]\n/, ''), error: '' };
        }
        const archNode = this.getNode(clean[0] || '');
        if (!archNode) return { output: '', error: `tar: ${clean[0] || '(missing)'}: Cannot open: No such file or directory` };
        return { output: '(simulated tar extract complete)', error: '' };
      }

      case 'awk': {
        let delim = null;
        const pos = [];
        for (let i = 0; i < args.length; i++) {
          if (args[i] === '-F' && args[i + 1]) delim = args[++i];
          else if (args[i].startsWith('-F') && args[i].length > 2) delim = args[i].slice(2);
          else pos.push(args[i]);
        }
        const prog = pos[0] || '';
        const file = pos[1];
        let text = stdin ?? '';
        if (file) {
          const node = this.getNode(file);
          if (!node) return { output: '', error: `awk: cannot open '${file}'` };
          text = node.content;
        }
        const colMatch = prog.match(/print\s+(.+?)(\s*}|$)/);
        if (!colMatch) return { output: '', error: `awk: basic sandbox supports print $1, $2, $NF (got: ${prog})` };
        const skipHeader = /NR\s*>\s*1/.test(prog);
        const lines = (text ? text.split('\n') : []).slice(skipHeader ? 1 : 0);
        const out = lines.map((line) => {
          const fields = delim ? line.split(delim) : line.trim().split(/\s+/);
          const expr = colMatch[1];
          const tokens = expr.match(/\$(\d+|NF)/g) || ['$0'];
          return tokens
            .map((t) => {
              if (t === '$0') return line;
              if (t === '$NF') return fields[fields.length - 1] ?? '';
              return fields[parseInt(t.slice(1), 10) - 1] ?? '';
            })
            .join(' ');
        });
        return { output: out.join('\n'), error: '' };
      }

      case 'date':
        return { output: new Date().toString(), error: '' };

      case 'uname':
        return {
          output: args.includes('-a')
            ? 'Linux linux-for-all 6.8.0-generic #42-Ubuntu SMP x86_64 GNU/Linux'
            : 'Linux',
          error: ''
        };

      case 'which': {
        if (!args.length) return { output: '', error: 'which: missing operand' };
        const supported = ['ls', 'cat', 'grep', 'find', 'sed', 'awk', 'wc', 'sort', 'uniq', 'cut', 'tr', 'chmod', 'tar', 'cp', 'mv', 'rm', 'mkdir', 'touch', 'head', 'tail', 'curl', 'ssh', 'python3', 'node'];
        const out = [];
        for (const name of args) {
          if (supported.includes(name)) out.push(`/usr/bin/${name}`);
          else if (['cd', 'pwd', 'echo', 'history', 'trap'].includes(name)) out.push(`${name}: shell builtin`);
          else return { output: out.join('\n'), error: `which: no ${name} in (${this.env.PATH})` };
        }
        return { output: out.join('\n'), error: '' };
      }

      case 'history':
        return {
          output: this.history.map((c, idx) => `${String(idx + 1).padStart(4)}  ${c}`).join('\n'),
          error: ''
        };

      case 'man': {
        if (!args.length) return { output: '', error: 'What manual page do you want? Try: man grep' };
        const entry = this.commandsMap.get(args[0]);
        if (!entry) return { output: '', error: `No manual entry for ${args[0]}` };
        return {
          output: [
            `${entry.name.toUpperCase()}(1)   Linux For All Manual   ${entry.name.toUpperCase()}(1)`,
            '',
            `NAME\n    ${entry.name} - ${entry.summary}`,
            `\nSYNOPSIS\n    ${entry.syntax}`,
            `\nTOP OPTIONS\n${entry.flags.slice(0, 5).map((f) => `    ${f.flag.padEnd(20)} ${f.desc}`).join('\n')}`
          ].join('\n'),
          error: ''
        };
      }

      case 'echo': {
        const noNewline = args[0] === '-n';
        const interpret = args[0] === '-e';
        const rest = noNewline || interpret ? args.slice(1) : args;
        let text = rest.join(' ');
        if (interpret) text = text.replace(/\\n/g, '\n').replace(/\\t/g, '\t');
        return { output: text, error: '' };
      }

      case 'cd': {
        const target = args[0] || HOME;
        const resolved = target === '-' ? this.prevDir : this.resolvePath(target);
        const node = this.getNode(resolved);
        if (!node) return { output: '', error: `cd: ${target}: No such file or directory` };
        if (node.type !== 'dir') return { output: '', error: `cd: ${target}: Not a directory` };
        this.prevDir = this.cwd;
        this.cwd = resolved;
        this.env.PWD = resolved;
        return { output: target === '-' ? resolved : '', error: '' };
      }

      case 'ls': {
        let showAll = false;
        let longFmt = false;
        let human = false;
        const targets = [];
        for (const a of args) {
          if (a.startsWith('--')) {
            if (a === '--all') showAll = true;
            if (a === '--human-readable') human = true;
          } else if (a.startsWith('-') && a.length > 1) {
            if (a.includes('a') || a.includes('A')) showAll = true;
            if (a.includes('l')) longFmt = true;
            if (a.includes('h')) human = true;
          } else {
            targets.push(a);
          }
        }
        const paths = targets.length ? targets : ['.'];
        const blocks = [];
        const errs = [];
        for (const p of paths) {
          let node = this.getNode(p);
          if (!node) { errs.push(`ls: cannot access '${p}': No such file or directory`); continue; }
          if (node.type === 'symlink') {
            if (longFmt) {
              blocks.push(`${node.mode} 1 ${USER} ${USER} ${String(node.target.length).padStart(4)} Dec 25 10:00 ${p} -> ${node.target}`);
              continue;
            }
            const resolved = this.getNode(node.target);
            if (!resolved) { errs.push(`ls: cannot access '${p}': Broken symlink`); continue; }
            node = resolved;
          }
          if (node.type === 'file') {
            blocks.push(longFmt ? `${node.mode} 1 ${USER} ${USER} ${String(node.content.length).padStart(4)} Dec 25 10:00 ${p}` : p);
            continue;
          }
          let names = Object.keys(node.children).sort();
          if (!showAll) names = names.filter((n) => !n.startsWith('.'));
          else names = ['.', '..', ...names];
          if (longFmt) {
            const lines = names.map((n) => {
              const child = n === '.' || n === '..' ? node : node.children[n];
              const size = child.type === 'dir' ? 4096 : child.content.length;
              const sizeStr = human ? humanSize(size).padStart(4) : String(size).padStart(4);
              return `${child.mode} 1 ${USER} ${USER} ${sizeStr} Dec 25 10:00 ${n}`;
            });
            blocks.push(paths.length > 1 ? `${p}:\n${lines.join('\n')}` : lines.join('\n'));
          } else {
            blocks.push(paths.length > 1 ? `${p}:\n${names.join('  ')}` : names.join('  '));
          }
        }
        return { output: blocks.join('\n\n'), error: errs.join('\n') };
      }

      case 'tree': {
        const rootPath = args[0] || '.';
        const node = this.getNode(rootPath);
        if (!node) return { output: '', error: `tree: ${rootPath}: No such directory` };
        const lines = [rootPath];
        const walk = (dir, prefix) => {
          const entries = Object.keys(dir.children).filter((n) => !n.startsWith('.')).sort();
          entries.forEach((name, idx) => {
            const isLast = idx === entries.length - 1;
            const child = dir.children[name];
            lines.push(`${prefix}${isLast ? '└── ' : '├── '}${name}${child.type === 'dir' ? '/' : ''}`);
            if (child.type === 'dir') walk(child, `${prefix}${isLast ? '    ' : '│   '}`);
          });
        };
        if (node.type === 'dir') walk(node, '');
        return { output: lines.join('\n'), error: '' };
      }

      case 'mkdir': {
        let parents = false;
        const dirs = [];
        for (const a of args) {
          if (a === '-p' || a === '--parents') parents = true;
          else if (!a.startsWith('-')) dirs.push(a);
        }
        if (!dirs.length) return { output: '', error: 'mkdir: missing operand' };
        const errs = [];
        for (const d of dirs) {
          if (parents) {
            if (!this.ensureDir(d)) errs.push(`mkdir: cannot create directory '${d}': File exists`);
          } else {
            const { parent, name } = this.getParentAndName(d);
            if (!parent || parent.type !== 'dir') errs.push(`mkdir: cannot create directory '${d}': No such file or directory`);
            else if (parent.children[name]) errs.push(`mkdir: cannot create directory '${d}': File exists`);
            else parent.children[name] = { type: 'dir', mode: 'drwxr-xr-x', children: {} };
          }
        }
        return { output: '', error: errs.join('\n') };
      }

      case 'touch': {
        const files = args.filter((a) => !a.startsWith('-'));
        if (!files.length) return { output: '', error: 'touch: missing file operand' };
        const errs = [];
        for (const f of files) {
          const { parent, name } = this.getParentAndName(f);
          if (!parent || parent.type !== 'dir') errs.push(`touch: cannot touch '${f}': No such file or directory`);
          else if (!parent.children[name]) parent.children[name] = { type: 'file', mode: '-rw-r--r--', content: '' };
        }
        return { output: '', error: errs.join('\n') };
      }

      case 'cat': {
        let number = false;
        const files = [];
        for (const a of args) {
          if (a === '-n' || a === '--number') number = true;
          else if (!a.startsWith('-')) files.push(a);
        }
        let text = '';
        const errs = [];
        if (!files.length) {
          text = stdin ?? '';
        } else {
          const parts = [];
          for (const f of files) {
            let node = this.getNode(f);
            if (node?.type === 'symlink') node = this.getNode(node.target);
            if (!node) errs.push(`cat: ${f}: No such file or directory`);
            else if (node.type === 'dir') errs.push(`cat: ${f}: Is a directory`);
            else parts.push(node.content);
          }
          text = parts.join('\n');
        }
        if (number && text) {
          text = text.split('\n').map((line, i) => `${String(i + 1).padStart(6)}\t${line}`).join('\n');
        }
        return { output: text, error: errs.join('\n') };
      }

      case 'head':
      case 'tail': {
        let count = 10;
        let fromStart = false;
        let fromEndMinus = false;
        const files = [];
        for (let i = 0; i < args.length; i++) {
          const a = args[i];
          if (a === '-n' && args[i + 1] !== undefined) {
            const v = args[++i];
            if (v.startsWith('+')) { fromStart = true; count = Math.max(1, parseInt(v.slice(1), 10) || 1); }
            else if (v.startsWith('-')) { fromEndMinus = true; count = Math.max(0, parseInt(v.slice(1), 10) || 0); }
            else { const parsed = parseInt(v, 10); count = Number.isNaN(parsed) ? 10 : Math.max(0, parsed); }
          } else if (a.startsWith('-n') && a.length > 2) {
            const v = a.slice(2);
            if (v.startsWith('+')) { fromStart = true; count = Math.max(1, parseInt(v.slice(1), 10) || 1); }
            else if (v.startsWith('-')) { fromEndMinus = true; count = Math.max(0, parseInt(v.slice(1), 10) || 0); }
            else { const parsed = parseInt(v, 10); count = Number.isNaN(parsed) ? 10 : Math.max(0, parsed); }
          } else if (!a.startsWith('-')) {
            files.push(a);
          }
        }
        let content = '';
        if (!files.length) content = stdin ?? '';
        else {
          const node = this.getNode(files[0]);
          if (!node) return { output: '', error: `${cmd}: cannot open '${files[0]}': No such file or directory` };
          if (node.type === 'dir') return { output: '', error: `${cmd}: error reading '${files[0]}': Is a directory` };
          content = node.content;
        }
        const lines = content ? content.split('\n') : [];
        let sliced;
        if (cmd === 'head') {
          sliced = fromEndMinus ? (count === 0 ? lines : lines.slice(0, Math.max(0, lines.length - count))) : lines.slice(0, count);
        } else {
          sliced = fromStart ? lines.slice(Math.max(0, count - 1)) : (count === 0 ? [] : lines.slice(-count));
        }
        return { output: sliced.join('\n'), error: '' };
      }

      case 'cp':
      case 'mv': {
        let recursive = false;
        const paths = [];
        for (const a of args) {
          if (a.startsWith('-') && a.length > 1) {
            if (a.includes('r') || a.includes('R') || a.includes('a')) recursive = true;
          } else {
            paths.push(a);
          }
        }
        if (paths.length < 2) return { output: '', error: `${cmd}: missing destination file operand` };
        const [src, dest] = paths;
        const srcInfo = this.getParentAndName(src);
        const srcNode = this.getNode(src);
        if (!srcNode) return { output: '', error: `${cmd}: cannot stat '${src}': No such file or directory` };
        if (cmd === 'cp' && srcNode.type === 'dir' && !recursive) {
          return { output: '', error: `cp: -r not specified; omitting directory '${src}'` };
        }
        const srcAbs = this.resolvePath(src);
        const destAbs = this.resolvePath(dest);
        if (srcNode.type === 'dir' && (destAbs === srcAbs || destAbs.startsWith(`${srcAbs}/`))) {
          return { output: '', error: `${cmd}: cannot copy/move a directory, '${src}', into itself, '${dest}'` };
        }
        const destNode = this.getNode(dest);
        if (destNode && destNode.type === 'dir') {
          if (cmd === 'mv' && destAbs === srcInfo.parentPath) return { output: '', error: '' };
          destNode.children[srcInfo.name] = cmd === 'cp' ? cloneNode(srcNode) : srcNode;
        } else {
          if (srcAbs === destAbs) return { output: '', error: `${cmd}: '${src}' and '${dest}' are the same file` };
          const destInfo = this.getParentAndName(dest);
          if (!destInfo.parent || destInfo.parent.type !== 'dir') {
            return { output: '', error: `${cmd}: cannot move/copy to '${dest}': No such directory` };
          }
          destInfo.parent.children[destInfo.name] = cmd === 'cp' ? cloneNode(srcNode) : srcNode;
        }
        if (cmd === 'mv' && srcInfo.parent) delete srcInfo.parent.children[srcInfo.name];
        return { output: '', error: '' };
      }

      case 'rm': {
        let recursive = false;
        let force = false;
        const paths = [];
        for (const a of args) {
          if (a.startsWith('-') && a.length > 1) {
            if (a.includes('r') || a.includes('R')) recursive = true;
            if (a.includes('f')) force = true;
          } else {
            paths.push(a);
          }
        }
        if (!paths.length) return { output: '', error: 'rm: missing operand' };
        const errs = [];
        for (const p of paths) {
          const abs = this.resolvePath(p);
          if (abs === '/' || abs === HOME) {
            errs.push(`rm: refusing to remove protected path '${p}'`);
            continue;
          }
          const { parent, name } = this.getParentAndName(p);
          const node = parent?.children?.[name];
          if (!node) {
            if (!force) errs.push(`rm: cannot remove '${p}': No such file or directory`);
            continue;
          }
          if (node.type === 'dir' && !recursive) {
            errs.push(`rm: cannot remove '${p}': Is a directory`);
            continue;
          }
          delete parent.children[name];
        }
        return { output: '', error: errs.join('\n') };
      }

      case 'chmod': {
        const clean = args.filter((a) => !a.startsWith('-') || /^\+[rwx]+$/.test(a) || /^-[rwx]+$/.test(a));
        if (clean.length < 2) return { output: '', error: 'chmod: missing operand' };
        const [modeStr, target] = clean;
        const node = this.getNode(target);
        if (!node) return { output: '', error: `chmod: cannot access '${target}': No such file or directory` };
        if (/^[0-7]{3}$/.test(modeStr)) {
          const bits = (d) => `${d & 4 ? 'r' : '-'}${d & 2 ? 'w' : '-'}${d & 1 ? 'x' : '-'}`;
          const prefix = node.type === 'dir' ? 'd' : '-';
          node.mode = prefix + bits(+modeStr[0]) + bits(+modeStr[1]) + bits(+modeStr[2]);
          return { output: '', error: '' };
        }
        if (modeStr.includes('+x')) {
          const arr = node.mode.split('');
          arr[3] = 'x';
          arr[6] = 'x';
          arr[9] = 'x';
          node.mode = arr.join('');
          return { output: '', error: '' };
        }
        if (modeStr.includes('-x')) {
          const arr = node.mode.split('');
          arr[3] = '-';
          arr[6] = '-';
          arr[9] = '-';
          node.mode = arr.join('');
          return { output: '', error: '' };
        }
        return { output: '', error: `chmod: invalid mode: '${modeStr}'` };
      }

      case 'wc': {
        let linesFlag = false;
        let wordsFlag = false;
        let bytesFlag = false;
        const files = [];
        for (const a of args) {
          if (a.startsWith('-') && a.length > 1) {
            if (a.includes('l')) linesFlag = true;
            if (a.includes('w')) wordsFlag = true;
            if (a.includes('c')) bytesFlag = true;
          } else {
            files.push(a);
          }
        }
        const measure = (text) => {
          const l = text ? text.split('\n').length : 0;
          const w = text.trim() ? text.trim().split(/\s+/).length : 0;
          const c = text.length;
          if (linesFlag && !wordsFlag && !bytesFlag) return `${l}`;
          if (wordsFlag && !linesFlag && !bytesFlag) return `${w}`;
          if (bytesFlag && !linesFlag && !wordsFlag) return `${c}`;
          return `${String(l).padStart(4)} ${String(w).padStart(4)} ${String(c).padStart(4)}`;
        };
        if (!files.length) return { output: measure(stdin ?? ''), error: '' };
        const out = [];
        const errs = [];
        for (const f of files) {
          const node = this.getNode(f);
          if (!node) errs.push(`wc: ${f}: No such file or directory`);
          else if (node.type === 'dir') errs.push(`wc: ${f}: Is a directory`);
          else out.push(`${measure(node.content)} ${f}`);
        }
        return { output: out.join('\n'), error: errs.join('\n') };
      }

      case 'grep': {
        let icase = false;
        let lineNum = false;
        let invert = false;
        let countOnly = false;
        let recursive = false;
        const pos = [];
        for (const a of args) {
          if (a.startsWith('-') && a.length > 1 && !a.startsWith('--')) {
            if (a.includes('i')) icase = true;
            if (a.includes('n')) lineNum = true;
            if (a.includes('v')) invert = true;
            if (a.includes('c')) countOnly = true;
            if (a.includes('r') || a.includes('R')) recursive = true;
          } else {
            pos.push(a);
          }
        }
        if (!pos.length) return { output: '', error: 'grep: missing pattern' };
        const pattern = pos[0];
        const files = pos.slice(1);
        let regex;
        try {
          regex = new RegExp(pattern, icase ? 'i' : '');
        } catch {
          return { output: '', error: `grep: invalid regular expression: ${pattern}` };
        }
        const scanText = (text, label) => {
          const lines = text ? text.split('\n') : [];
          const matches = [];
          lines.forEach((line, idx) => {
            const hit = regex.test(line);
            if (invert ? !hit : hit) {
              const prefix = label ? `${label}:` : '';
              matches.push(`${prefix}${lineNum ? `${idx + 1}:` : ''}${line}`);
            }
          });
          return countOnly ? [`${label ? `${label}:` : ''}${matches.length}`] : matches;
        };
        if (!files.length) return { output: scanText(stdin ?? '', '').join('\n'), error: '' };
        const results = [];
        const errs = [];
        const walkDir = (dir, prefix) => {
          for (const [k, v] of Object.entries(dir.children)) {
            const full = `${prefix}/${k}`.replace(/^\.\//, '');
            if (v.type === 'dir') walkDir(v, full);
            else results.push(...scanText(v.content, full));
          }
        };
        for (const f of files) {
          const node = this.getNode(f);
          if (!node) { errs.push(`grep: ${f}: No such file or directory`); continue; }
          if (node.type === 'dir') {
            if (recursive) walkDir(node, f.replace(/\/$/, ''));
            else errs.push(`grep: ${f}: Is a directory`);
          } else {
            results.push(...scanText(node.content, files.length > 1 ? f : ''));
          }
        }
        return { output: results.join('\n'), error: errs.join('\n') };
      }

      case 'sort': {
        let rev = false;
        let num = false;
        let human = false;
        let uniq = false;
        let delim = null;
        let keyCol = null;
        const files = [];
        for (let i = 0; i < args.length; i++) {
          const a = args[i];
          if (a === '-t' && args[i + 1]) delim = args[++i];
          else if (a === '-k' && args[i + 1]) keyCol = parseInt(args[++i], 10) - 1;
          else if (a.startsWith('-') && a.length > 1) {
            if (a.includes('r')) rev = true;
            if (a.includes('n')) num = true;
            if (a.includes('h')) human = true;
            if (a.includes('u')) uniq = true;
          } else files.push(a);
        }
        let text = stdin ?? '';
        if (files.length) {
          const node = this.getNode(files[0]);
          if (!node) return { output: '', error: `sort: cannot read: ${files[0]}: No such file or directory` };
          text = node.content;
        }
        let lines = text ? text.split('\n') : [];
        const pick = (line) => (delim !== null && keyCol !== null ? (line.split(delim)[keyCol] ?? '') : line);
        const parseHuman = (s) => {
          const m = String(s).trim().match(/^([\d.]+)([BKMGT]?)/i);
          if (!m) return 0;
          const mult = { '': 1, B: 1, K: 1024, M: 1024 ** 2, G: 1024 ** 3, T: 1024 ** 4 };
          return parseFloat(m[1]) * (mult[m[2].toUpperCase()] || 1);
        };
        lines.sort((a, b) => {
          const va = pick(a);
          const vb = pick(b);
          const cmp = human ? parseHuman(va) - parseHuman(vb) : (num ? (parseFloat(va) || 0) - (parseFloat(vb) || 0) : va.localeCompare(vb));
          return rev ? -cmp : cmp;
        });
        if (uniq) lines = [...new Set(lines)];
        return { output: lines.join('\n'), error: '' };
      }

      case 'uniq': {
        const count = args.includes('-c');
        const files = args.filter((a) => !a.startsWith('-'));
        let text = stdin ?? '';
        if (files.length) {
          const node = this.getNode(files[0]);
          if (!node) return { output: '', error: `uniq: ${files[0]}: No such file or directory` };
          text = node.content;
        }
        const lines = text ? text.split('\n') : [];
        const out = [];
        let i = 0;
        while (i < lines.length) {
          let j = i + 1;
          while (j < lines.length && lines[j] === lines[i]) j++;
          const n = j - i;
          out.push(count ? `${String(n).padStart(7)} ${lines[i]}` : lines[i]);
          i = j;
        }
        return { output: out.join('\n'), error: '' };
      }

      case 'cut': {
        let delim = '\t';
        let fieldSpec = '';
        const files = [];
        for (let i = 0; i < args.length; i++) {
          const a = args[i];
          if (a === '-d' && args[i + 1]) delim = args[++i];
          else if (a.startsWith('-d') && a.length > 2) delim = a.slice(2);
          else if (a === '-f' && args[i + 1]) fieldSpec = args[++i];
          else if (a.startsWith('-f') && a.length > 2) fieldSpec = a.slice(2);
          else if (!a.startsWith('-')) files.push(a);
        }
        let text = stdin ?? '';
        if (files.length) {
          const node = this.getNode(files[0]);
          if (!node) return { output: '', error: `cut: ${files[0]}: No such file or directory` };
          text = node.content;
        }
        const lines = text ? text.split('\n') : [];
        const indices = [];
        for (const token of fieldSpec.split(',')) {
          const rng = token.match(/^(\d+)-(\d+)?$/);
          if (rng) {
            const start = Math.max(1, parseInt(rng[1], 10));
            const end = rng[2] ? parseInt(rng[2], 10) : null;
            indices.push({ start: start - 1, end: end ? end - 1 : null });
          } else {
            const n = parseInt(token, 10);
            if (!Number.isNaN(n) && n >= 1) indices.push({ start: n - 1, end: n - 1 });
          }
        }
        const out = lines.map((line) => {
          const cols = line.split(delim);
          const picked = [];
          for (const r of indices) {
            const hi = r.end === null ? cols.length - 1 : Math.min(r.end, cols.length - 1);
            for (let idx = r.start; idx <= hi; idx++) picked.push(cols[idx] ?? '');
          }
          return picked.join(delim);
        });
        return { output: out.join('\n'), error: '' };
      }

      case 'tr': {
        const del = args[0] === '-d';
        const set1 = args[del ? 1 : 0] || '';
        const set2 = args[del ? 2 : 1] || '';
        const expandSet = (s) => s.replace(/\\n/g, '\n').replace(/\\t/g, '\t');
        let text = stdin ?? '';
        if (del) {
          const s = expandSet(set1);
          const expandedRanges = s.replace(/([a-zA-Z0-9])-([a-zA-Z0-9])/g, (_, a, b) => {
            let out = '';
            for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++) out += String.fromCharCode(c);
            return out;
          });
          const escaped = expandedRanges.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          if (escaped) text = text.replace(new RegExp(`[${escaped}]`, 'g'), '');
        } else if (set1 === 'a-z' && set2 === 'A-Z') {
          text = text.toUpperCase();
        } else if (set1 === 'A-Z' && set2 === 'a-z') {
          text = text.toLowerCase();
        } else if (set1 && set2) {
          const from = expandSet(set1);
          const to = expandSet(set2);
          text = text.split(from).join(to);
        }
        return { output: text, error: '' };
      }

      case 'sed': {
        const inPlace = args.some((a) => a === '-i' || a.startsWith('-i'));
        const exprs = [];
        const files = [];
        for (let i = 0; i < args.length; i++) {
          if (args[i] === '-e' && args[i + 1]) exprs.push(args[++i]);
          else if (!args[i].startsWith('-')) files.push(args[i]);
        }
        if (!exprs.length) {
          if (!files.length) return { output: '', error: 'sed: missing expression' };
          exprs.push(files.shift());
        }
        let text = stdin ?? '';
        if (files.length) {
          const node = this.getNode(files[0]);
          if (!node) return { output: '', error: `sed: can't read ${files[0]}: No such file or directory` };
          text = node.content;
        }
        const compiled = [];
        for (const expr of exprs) {
          try {
            const scoped = expr.match(/^\/([^/]+)\/s(.)(.*?)\2(.*?)\2([gi]*)$/);
            if (scoped) {
              const [, addr, , pat, rep, flags] = scoped;
              compiled.push({ addrRx: new RegExp(addr), rx: new RegExp(pat, flags), rep });
              continue;
            }
            const plain = expr.match(/^s(.)(.*?)\1(.*?)\1([gi]*)$/);
            if (plain) {
              const [, , pat, rep, flags] = plain;
              compiled.push({ addrRx: null, rx: new RegExp(pat, flags), rep });
              continue;
            }
          } catch (err) {
            return { output: '', error: `sed: invalid regex in '${expr}': ${err.message}` };
          }
          return { output: '', error: `sed: unsupported expression '${expr}' (try s/old/new/g)` };
        }
        let lines = text.split('\n');
        for (const rule of compiled) {
          lines = lines.map((line) => (!rule.addrRx || rule.addrRx.test(line) ? line.replace(rule.rx, rule.rep) : line));
        }
        const out = lines.join('\n');
        if (inPlace && files.length) {
          this.writeFile(files[0], out, false);
          return { output: '', error: '' };
        }
        return { output: out, error: '' };
      }

      case 'find': {
        const start = args[0] && !args[0].startsWith('-') ? args[0] : '.';
        let nameGlob = null;
        let typeFilter = null;
        for (let i = 0; i < args.length; i++) {
          if ((args[i] === '-name' || args[i] === '-iname') && args[i + 1]) {
            nameGlob = { rx: globToRegex(args[++i]), icase: args[i - 1] === '-iname' };
          }
          if (args[i] === '-type' && args[i + 1]) typeFilter = args[++i];
        }
        const startNode = this.getNode(start);
        if (!startNode) return { output: '', error: `find: '${start}': No such file or directory` };
        const out = [];
        const walk = (node, relPath, name) => {
          const typeOk = !typeFilter || (typeFilter === 'f' && node.type === 'file') || (typeFilter === 'd' && node.type === 'dir');
          const nameOk = !nameGlob || (nameGlob.icase ? new RegExp(nameGlob.rx.source, 'i').test(name) : nameGlob.rx.test(name));
          if (typeOk && nameOk) out.push(relPath);
          if (node.type === 'dir') {
            for (const [k, v] of Object.entries(node.children).sort()) {
              const nextRel = relPath === '/' ? `/${k}` : `${relPath.replace(/\/$/, '')}/${k}`;
              walk(v, nextRel, k);
            }
          }
        };
        walk(startNode, start, start.split('/').pop() || start);
        return { output: out.join('\n'), error: '' };
      }

      default:
        return {
          output: '',
          error: `${cmd}: command not simulated in this browser sandbox. Type 'help' to see available commands, or explore full docs in the Commands tab!`
        };
    }
  }
}
