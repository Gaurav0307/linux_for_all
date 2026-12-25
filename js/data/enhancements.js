// Enhancements Data: Task Finder, Command-to-App Links, Extra Challenges,
// Extra Quizzes (incl. Spot-the-Bug & Fill-in-the-Command), and Milestone Badges

export const COMMAND_TO_APP = {
  grep: [{ appId: 'ripgrep', note: 'Need blazing-fast code search that ignores .gitignore?' }],
  cat: [{ appId: 'bat', note: 'Want syntax highlighting, line numbers, and paging?' }],
  find: [{ appId: 'fd', note: 'Prefer a simpler, faster, colorful file finder?' }],
  ls: [{ appId: 'eza', note: 'Want Git status, icons, and built-in tree listings?' }],
  cd: [{ appId: 'zoxide', note: 'Jump to frequent folders with just z project?' }],
  man: [{ appId: 'tldr', note: 'Want concise 5-second example cheat sheets?' }],
  history: [{ appId: 'fzf', note: 'Supercharge Ctrl+R with interactive fuzzy search.' }],
  ps: [
    { appId: 'btop', note: 'Want live visual CPU/RAM/network graphs?' },
    { appId: 'htop', note: 'Need a fast interactive server process viewer?' }
  ],
  free: [{ appId: 'btop', note: 'Monitor RAM, swap, CPU, and disks live in btop.' }],
  du: [{ appId: 'ncdu', note: 'Interactively drill into huge folders with ncdu.' }],
  uname: [{ appId: 'fastfetch', note: 'Get a clean full system spec overview.' }],
  curl: [{ appId: 'curl', note: 'Install curl on minimal servers or containers.' }],
  tmux: [{ appId: 'tmux', note: 'Install tmux to keep SSH sessions persistent.' }],
  jq: [{ appId: 'jq', note: 'Install jq for terminal JSON slicing and formatting.' }],
  less: [{ appId: 'bat', note: 'Combine highlighting and paging automatically.' }],
  tar: [{ appId: 'unzip', note: 'Also install unzip for handling .zip archives.' }]
};

export const TASK_FINDER = [
  { goal: 'Find files larger than 100 MB', category: 'Files & Disk', cmd: 'find / -type f -size +100M 2>/dev/null', cmdId: 'find', level: 'intermediate' },
  { goal: 'Find which folder is eating all disk space', category: 'Files & Disk', cmd: 'sudo du -h --max-depth=1 /var | sort -hr', cmdId: 'du', level: 'intermediate' },
  { goal: 'Check free disk space and mount points', category: 'Files & Disk', cmd: 'df -hT -x tmpfs -x devtmpfs', cmdId: 'df', level: 'intermediate' },
  { goal: 'Find deleted open files hiding disk space', category: 'Files & Disk', cmd: 'sudo lsof +L1', cmdId: 'lsof', level: 'advanced' },
  { goal: 'Check if inodes are 100% exhausted', category: 'Files & Disk', cmd: 'df -i /', cmdId: 'df', level: 'intermediate' },
  { goal: 'Find and list hidden dotfiles in a folder', category: 'Files & Disk', cmd: 'ls -lah', cmdId: 'ls', level: 'beginner' },
  { goal: 'Create nested folders safely in one step', category: 'Files & Disk', cmd: 'mkdir -p app/src/components', cmdId: 'mkdir', level: 'beginner' },
  { goal: 'Extract a .tar.gz archive into a specific directory', category: 'Files & Disk', cmd: 'tar -xf backup.tar.gz -C /tmp/restore/', cmdId: 'tar', level: 'intermediate' },
  { goal: 'Sync folders over SSH with dry-run preview', category: 'Files & Disk', cmd: 'rsync -avz --dry-run dist/ user@host:/var/www/', cmdId: 'rsync', level: 'advanced' },
  { goal: 'Watch a live server log file as errors arrive', category: 'Logs & Text', cmd: 'tail -F /var/log/nginx/error.log', cmdId: 'tail', level: 'beginner' },
  { goal: 'Search all files recursively for a keyword', category: 'Logs & Text', cmd: 'grep -rn "TODO" projects/', cmdId: 'grep', level: 'intermediate' },
  { goal: 'Count how many lines match ERROR in a log', category: 'Logs & Text', cmd: 'grep -c "ERROR" logs/error.log', cmdId: 'grep', level: 'intermediate' },
  { goal: 'Replace text across a file and keep a backup', category: 'Logs & Text', cmd: 'sed -i.bak "s/old/new/g" config.env', cmdId: 'sed', level: 'advanced' },
  { goal: 'Find the top 5 most frequent values in a column', category: 'Logs & Text', cmd: 'cut -d "," -f 3 data/users.csv | sort | uniq -c | sort -nr | head -n 5', cmdId: 'uniq', level: 'intermediate' },
  { goal: 'Pretty-print and query JSON from an API', category: 'Logs & Text', cmd: 'curl -s https://api.example.com/users | jq ".[].name"', cmdId: 'jq', level: 'advanced' },
  { goal: 'Strip Windows CRLF (^M) line endings from a script', category: 'Logs & Text', cmd: 'tr -d "\\r" < win.sh > unix.sh', cmdId: 'tr', level: 'intermediate' },
  { goal: 'Compare two config files cleanly', category: 'Logs & Text', cmd: 'diff -u nginx.conf.bak nginx.conf', cmdId: 'diff', level: 'intermediate' },
  { goal: 'Save live output to a log while still viewing it', category: 'Logs & Text', cmd: 'npm run build 2>&1 | tee build.log', cmdId: 'tee', level: 'advanced' },
  { goal: 'See what process is using port 3000 or 8080', category: 'Processes & Net', cmd: 'sudo ss -tulpn | grep :3000', cmdId: 'ss', level: 'advanced' },
  { goal: 'Find top 5 memory-hungry running processes', category: 'Processes & Net', cmd: 'ps aux --sort=-%mem | head -n 6', cmdId: 'ps', level: 'intermediate' },
  { goal: 'Stop a stuck process safely by name', category: 'Processes & Net', cmd: 'pgrep -af node && pkill -f "node worker.js"', cmdId: 'pkill', level: 'intermediate' },
  { goal: 'Test whether a remote TCP port is open', category: 'Processes & Net', cmd: 'nc -zv -w 3 db.internal 5432', cmdId: 'nc', level: 'advanced' },
  { goal: 'Check HTTP response headers and redirects', category: 'Processes & Net', cmd: 'curl -ILsS https://example.com', cmdId: 'curl', level: 'intermediate' },
  { goal: 'Check when a website HTTPS certificate expires', category: 'Processes & Net', cmd: 'echo | openssl s_client -servername example.com -connect example.com:443 2>/dev/null | openssl x509 -noout -dates', cmdId: 'openssl', level: 'advanced' },
  { goal: 'Look up DNS A / MX / TXT records quickly', category: 'Processes & Net', cmd: 'dig +short example.com A', cmdId: 'dig', level: 'advanced' },
  { goal: 'Check my local IP addresses and default gateway', category: 'Processes & Net', cmd: 'ip -br -c addr && ip route show', cmdId: 'ip', level: 'advanced' },
  { goal: 'Forward a remote database port safely over SSH', category: 'Processes & Net', cmd: 'ssh -N -L 5432:127.0.0.1:5432 prod', cmdId: 'ssh', level: 'intermediate' },
  { goal: 'Make a shell script executable', category: 'Permissions & System', cmd: 'chmod +x deploy.sh', cmdId: 'chmod', level: 'intermediate' },
  { goal: 'Fix permission errors on an SSH private key', category: 'Permissions & System', cmd: 'chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_ed25519', cmdId: 'chmod', level: 'intermediate' },
  { goal: 'Read errors from the previous boot after a crash', category: 'Permissions & System', cmd: 'journalctl -b -1 -p err', cmdId: 'journalctl', level: 'advanced' },
  { goal: 'Restart or check status of a systemd service', category: 'Permissions & System', cmd: 'systemctl status nginx', cmdId: 'systemctl', level: 'advanced' },
  { goal: 'Check available RAM and swap usage', category: 'Permissions & System', cmd: 'free -h', cmdId: 'free', level: 'intermediate' },
  { goal: 'Keep a long command alive after closing SSH', category: 'Permissions & System', cmd: 'tmux new -s work', cmdId: 'tmux', level: 'advanced' },
  { goal: 'Identify a USB drive before running mount or dd', category: 'Permissions & System', cmd: 'lsblk -o NAME,SIZE,MODEL,TRAN,MOUNTPOINTS', cmdId: 'lsblk', level: 'advanced' },
  { goal: 'Generate a strong 32-byte random API secret', category: 'Permissions & System', cmd: 'openssl rand -hex 32', cmdId: 'openssl', level: 'advanced' }
];

export const EXTRA_SANDBOX_CHALLENGES = [
  {
    id: 'ch-check-id',
    level: 'beginner',
    title: 'Inspect user ID & groups',
    task: 'Check your numeric UID, GID, and supplementary groups using id.',
    hint: 'id',
    check: ({ cmd }) => /^id(\s|$)/.test(cmd.trim())
  },
  {
    id: 'ch-date-uname',
    level: 'beginner',
    title: 'Print kernel details',
    task: 'Display full Linux kernel and architecture details using uname -a.',
    hint: 'uname -a',
    check: ({ cmd }) => /^uname\s+-[a-zA-Z]*a/.test(cmd.trim())
  },
  {
    id: 'ch-echo-append',
    level: 'beginner',
    title: 'Append safely with >>',
    task: 'Append a new line containing "Backup verified" to todo.md without overwriting it.',
    hint: 'echo "Backup verified" >> todo.md',
    check: ({ fs }) => {
      const node = fs.getNode('/home/alex/todo.md');
      return node && node.content.includes('Linux Checklist') && /backup verified/i.test(node.content);
    }
  },
  {
    id: 'ch-head-tail-slice',
    level: 'intermediate',
    title: 'Slice middle lines',
    task: 'Use head and tail together to inspect lines 2–3 of notes.txt.',
    hint: 'head -n 3 notes.txt | tail -n 2',
    check: ({ cmd }) => cmd.includes('head') && cmd.includes('tail') && cmd.includes('notes.txt')
  },
  {
    id: 'ch-check-mem-disk',
    level: 'intermediate',
    title: 'Check RAM & disk health',
    task: 'Inspect memory with free -h and free disk space with df -h in one chained command.',
    hint: 'free -h && df -h',
    check: ({ cmd }) => cmd.includes('free') && cmd.includes('df')
  },
  {
    id: 'ch-tar-backup',
    level: 'intermediate',
    title: 'Create a backup archive',
    task: 'Bundle projects/ into backup.tar.gz using tar -czf.',
    hint: 'tar -czf backup.tar.gz projects/',
    check: ({ fs }) => fs.exists('/home/alex/backup.tar.gz', 'file')
  },
  {
    id: 'ch-symlink',
    level: 'intermediate',
    title: 'Create a symbolic link',
    task: 'Create a symlink named latest-log pointing to logs/error.log.',
    hint: 'ln -s logs/error.log latest-log',
    check: ({ fs }) => {
      const node = fs.getNode('/home/alex/latest-log');
      return node && node.type === 'symlink';
    }
  },
  {
    id: 'ch-ps-debug',
    level: 'advanced',
    title: 'Incident: Find runaway node PID',
    task: 'Inspect running processes with ps aux and filter for "node" to find the API server PID.',
    hint: 'ps aux | grep node',
    check: ({ cmd, output }) => cmd.includes('ps') && cmd.includes('node') && output.includes('4821')
  },
  {
    id: 'ch-du-sort',
    level: 'advanced',
    title: 'Incident: Rank largest folders',
    task: 'Use du -sh on items and pipe into sort -hr to spot the biggest directory.',
    hint: 'du -sh * | sort -hr',
    check: ({ cmd }) => cmd.includes('du') && cmd.includes('sort')
  },
  {
    id: 'ch-awk-csv',
    level: 'advanced',
    title: 'Extract CSV columns with awk',
    task: 'Use awk -F "," to print column 2 (usernames) from data/users.csv.',
    hint: 'awk -F "," \'{print $2}\' data/users.csv',
    check: ({ cmd, output }) => cmd.includes('awk') && cmd.includes('users.csv') && output.includes('alex') && output.includes('maya')
  },
  {
    id: 'ch-kill-stale',
    level: 'advanced',
    title: 'Incident: Stop rogue worker',
    task: 'Gracefully terminate the runaway worker process (PID 5012) found in ps aux.',
    hint: 'kill 5012',
    check: ({ fs }) => !fs.processes.some((p) => p.pid === 5012)
  },
  {
    id: 'ch-save-report',
    level: 'advanced',
    title: 'Incident: Export error summary',
    task: 'Filter ERROR lines from logs/error.log and redirect them to incident.txt.',
    hint: 'grep ERROR logs/error.log > incident.txt',
    check: ({ fs }) => {
      const node = fs.getNode('/home/alex/incident.txt');
      return node && node.type === 'file' && node.content.includes('DB timeout');
    }
  }
];

export const EXTRA_QUIZ_QUESTIONS = [
  // Beginner extra (10)
  { level: 'beginner', type: 'mcq', q: 'Which command deletes a directory ONLY if it is completely empty?', options: ['rm -rf dir', 'rmdir dir', 'touch -d dir', 'mv dir /dev/null'], answer: 1, explanation: 'rmdir refuses to delete non-empty folders, providing a built-in safety check.' },
  { level: 'beginner', type: 'mcq', q: 'What keyboard shortcut clears the visible terminal screen even while typing a command?', options: ['Ctrl+Z', 'Ctrl+L', 'Ctrl+K', 'Ctrl+S'], answer: 1, explanation: 'Ctrl+L clears the screen without losing your typed command line.' },
  { level: 'beginner', type: 'mcq', q: 'Which command displays your numeric UID, GID, and all group memberships?', options: ['whoami', 'id', 'uname', 'pwd'], answer: 1, explanation: 'id shows UID, primary GID, and supplementary groups like sudo and docker.' },
  { level: 'beginner', type: 'mcq', q: 'Which date format option produces a clean sortable YYYY-MM-DD string?', options: ['date +%F', 'date +%s', 'date -u', 'date +%Y'], answer: 0, explanation: '%F is shorthand for %Y-%m-%d (ISO date format), ideal for backup filenames.' },
  { level: 'beginner', type: 'mcq', q: 'What does uname -m tell you?', options: ['Memory size', 'CPU hardware architecture (e.g., x86_64 or aarch64)', 'Ubuntu version', 'Mount points'], answer: 1, explanation: 'Use uname -m before downloading architecture-specific binaries.' },
  { level: 'beginner', type: 'mcq', q: 'What does echo \'$HOME\' print in Bash?', options: ['/home/alex', '$HOME (literally)', 'An empty line', 'Permission denied'], answer: 1, explanation: 'Single quotes prevent all variable expansion and keep text strictly literal.' },
  { level: 'beginner', type: 'mcq', q: 'Which operator APPENDS output to a file without wiping its existing content?', options: ['>', '>>', '<', '|'], answer: 1, explanation: '>> appends safely; single > immediately truncates/overwrites the file.' },
  { level: 'beginner', type: 'bug', q: 'Spot the Bug: mkdir app/src/utils fails with "No such file or directory". What flag fixes it?', options: ['-r', '-p', '-f', '-a'], answer: 1, explanation: 'mkdir -p creates any missing parent directories along the path.' },
  { level: 'beginner', type: 'type', q: 'Type the exact command to display the first 5 lines of data/users.csv:', acceptable: ['head -n 5 data/users.csv', 'head -n5 data/users.csv', 'head -5 data/users.csv'], displayAnswer: 'head -n 5 data/users.csv', explanation: 'head -n 5 prints the top 5 lines of a file cleanly.' },
  { level: 'beginner', type: 'type', q: 'Type the command to count only the number of lines in notes.txt:', acceptable: ['wc -l notes.txt'], displayAnswer: 'wc -l notes.txt', explanation: 'wc -l counts newline-delimited lines.' },

  // Intermediate extra (10)
  { level: 'intermediate', type: 'bug', q: 'Spot the Bug: Why does `sort users.txt > users.txt` wipe the entire file?', options: ['sort requires sudo', 'Shell redirection truncates users.txt before sort starts reading it', 'sort only works on CSV files', '> appends instead of reading'], answer: 1, explanation: 'Always use sort users.txt -o users.txt or write to a temp file first!' },
  { level: 'intermediate', type: 'bug', q: 'Spot the Bug: Why does `find . -name *.log` miss files in subfolders?', options: ['find cannot search recursively', 'Unquoted *.log is expanded by the shell before find receives it', 'Logs must use -iname', 'find requires -r'], answer: 1, explanation: 'Always quote globs like find . -name "*.log" so find evaluates the pattern itself.' },
  { level: 'intermediate', type: 'mcq', q: 'In `free -h`, which column tells you how much memory apps can actually use right now?', options: ['free', 'shared', 'available', 'total'], answer: 2, explanation: 'Linux uses spare RAM for disk caching (buff/cache), so "available" is the true headroom metric.' },
  { level: 'intermediate', type: 'mcq', q: 'Which flag keeps the original file when compressing with gzip?', options: ['-r', '-k', '-d', '-z'], answer: 1, explanation: 'gzip -k (--keep) leaves the original uncompressed file intact.' },
  { level: 'intermediate', type: 'mcq', q: 'Which command previews processes matching a pattern BEFORE using pkill?', options: ['pgrep -af pattern', 'ps -k pattern', 'kill -l pattern', 'which pattern'], answer: 0, explanation: 'Always verify matches with pgrep -af so pkill never hits unintended processes.' },
  { level: 'intermediate', type: 'mcq', q: 'Which chmod value locks down an SSH private key (~/.ssh/id_ed25519) securely?', options: ['777', '644', '600', '755'], answer: 2, explanation: '600 grants read/write strictly to the owner (-rw-------); SSH rejects looser permissions.' },
  { level: 'intermediate', type: 'mcq', q: 'Why does `du -sh *` sometimes miss gigabytes of used disk space?', options: ['du skips hidden folders like .cache and .git unless matched', 'du only counts text files', 'du measures RAM, not disk', 'du requires -z'], answer: 0, explanation: 'Glob * ignores dotfiles — check du -sh .[^.]* * or use ncdu.' },
  { level: 'intermediate', type: 'mcq', q: 'Which wget flag resumes an interrupted large file download?', options: ['-r', '-c', '-q', '-O'], answer: 1, explanation: 'wget -c (--continue) picks up right where the partial download stopped.' },
  { level: 'intermediate', type: 'type', q: 'Type the command to make deploy.sh executable for the owner/all:', acceptable: ['chmod +x deploy.sh', 'chmod u+x deploy.sh', 'chmod a+x deploy.sh', 'chmod 755 deploy.sh'], displayAnswer: 'chmod +x deploy.sh', explanation: 'chmod +x adds the execute bit so you can run ./deploy.sh.' },
  { level: 'intermediate', type: 'type', q: 'Type the command to search case-insensitively with line numbers for "error" in app.log:', acceptable: ['grep -in error app.log', 'grep -ni error app.log', 'grep -in "error" app.log', 'grep -ni "error" app.log'], displayAnswer: 'grep -in "error" app.log', explanation: '-i ignores case and -n prefixes line numbers.' },

  // Advanced extra (10)
  { level: 'advanced', type: 'bug', q: 'Spot the Bug: `rm -rf / tmp/build` is catastrophic because:', options: ['rm cannot delete two folders', 'The stray space makes rm target root (/) AND tmp/build!', '-f disables -r', 'tmp requires sudo'], answer: 1, explanation: 'A single accidental space turns a cleanup path into wiping the entire filesystem.' },
  { level: 'advanced', type: 'bug', q: 'Spot the Bug: Why does `watch -n 1 ls -lh | tail -n 5` NOT re-run tail every second?', options: ['watch ignores -n', 'Without quotes, the shell pipes watch itself into tail once', 'tail cannot read pipes', 'ls needs -R'], answer: 1, explanation: 'Wrap pipelines in quotes: watch -n 1 "ls -lh | tail -n 5".' },
  { level: 'advanced', type: 'bug', q: 'Spot the Bug: Why does `jq ".debug = true" config.json > config.json` empty the file?', options: ['jq rejects booleans', 'Shell > truncates config.json before jq reads it — use a temp file and mv', 'jq needs -r', 'config.json needs chmod +x'], answer: 1, explanation: 'Write to config.tmp first, then atomically mv config.tmp config.json.' },
  { level: 'advanced', type: 'mcq', q: 'Which modern command replaces deprecated `ifconfig` and `route`?', options: ['ping', 'ip', 'nc', 'dig'], answer: 1, explanation: 'ip (iproute2) manages addresses (ip a), links (ip l), and routes (ip r).' },
  { level: 'advanced', type: 'mcq', q: 'What command should you ALWAYS run before flashing a USB drive with `dd`?', options: ['chmod 777 /dev/sda', 'lsblk -o NAME,SIZE,MODEL,TRAN', 'df -i', 'tar -tf'], answer: 1, explanation: 'lsblk confirms the exact target disk model and USB transport so you never wipe your OS drive.' },
  { level: 'advanced', type: 'mcq', q: 'Why should you add `-servername HOST` when inspecting HTTPS certs with `openssl s_client`?', options: ['It disables TLS verification', 'It sends SNI so multi-domain servers return the right certificate', 'It compresses the output', 'It forces HTTP/1.0'], answer: 1, explanation: 'Without SNI, shared hosting/CDN endpoints often return a default or wrong certificate.' },
  { level: 'advanced', type: 'mcq', q: 'Which `xargs` + `find` flag pair safely handles filenames containing spaces or quotes?', options: ['find -name + xargs -n', 'find -print0 | xargs -0', 'find -exec + xargs -r', 'find -s | xargs -s'], answer: 1, explanation: 'Null-byte delimiters (\\0) never collide with spaces, quotes, or newlines inside filenames.' },
  { level: 'advanced', type: 'mcq', q: 'Which flag makes `nohup ./job.sh` return your prompt immediately and survive SSH logout?', options: ['Trailing & (and redirecting stdin/stdout/stderr)', 'Adding -r', 'Adding -p', 'Using cd -'], answer: 0, explanation: 'Example: nohup ./job.sh > job.log 2>&1 < /dev/null &' },
  { level: 'advanced', type: 'type', q: 'Type the classic command to view all listening TCP & UDP ports with numeric IPs and PIDs:', acceptable: ['sudo ss -tulpn', 'ss -tulpn', 'sudo ss -ltupn', 'sudo ss -tunlp'], displayAnswer: 'sudo ss -tulpn', explanation: '-t TCP, -u UDP, -l listening, -p process/PID, -n numeric.' },
  { level: 'advanced', type: 'type', q: 'Type the command to check logs for the nginx service from the last 50 lines:', acceptable: ['journalctl -u nginx -n 50', 'journalctl -n 50 -u nginx', 'sudo journalctl -u nginx -n 50'], displayAnswer: 'journalctl -u nginx -n 50', explanation: '-u filters by systemd unit and -n 50 prints the latest 50 lines.' }
];

export const BADGE_DEFS = [
  { id: 'first-cmd', icon: '⚡', title: 'First Step', desc: 'Mark your first command as learned', check: (s) => s.learned.length >= 1 },
  { id: 'beginner-pro', icon: '🌱', title: 'Beginner Complete', desc: 'Learn all 24 Beginner commands', check: (s, all) => all.filter((c) => c.level === 'beginner').every((c) => s.learned.includes(c.id)) },
  { id: 'intermediate-pro', icon: '🔥', title: 'Intermediate Pro', desc: 'Learn all 24 Intermediate commands', check: (s, all) => all.filter((c) => c.level === 'intermediate').every((c) => s.learned.includes(c.id)) },
  { id: 'advanced-pro', icon: '🚀', title: 'Shell Architect', desc: 'Learn all 24 Advanced commands', check: (s, all) => all.filter((c) => c.level === 'advanced').every((c) => s.learned.includes(c.id)) },
  { id: 'master', icon: '🏆', title: 'Shell Master', desc: 'Master all 72 Linux commands', check: (s, all) => s.learned.length >= all.length },
  { id: 'lab-explorer', icon: '💻', title: 'Lab Explorer', desc: 'Complete 5+ sandbox challenges', check: (s) => s.challengesDone.length >= 5 },
  { id: 'incident-hero', icon: '🛠️', title: 'Incident Responder', desc: 'Complete 12+ sandbox challenges', check: (s) => s.challengesDone.length >= 12 },
  { id: 'quiz-ace', icon: '🎯', title: 'Quiz Ace', desc: 'Score 90%+ on any skill quiz', check: (s) => Object.values(s.bestQuizScore).some((v) => v >= 90) },
  { id: 'streak-3', icon: '📅', title: '3-Day Streak', desc: 'Practice 3 days in a row', check: (s) => (s.streak?.count || 0) >= 3 }
];

// Brief token explanations for the interactive Command Anatomy strip
export const COMMON_TOKEN_MEANINGS = {
  '|': 'Pipe: sends stdout of the left command into stdin of the right command.',
  '>': 'Redirect stdout: writes output to a file (overwriting previous content).',
  '>>': 'Redirect stdout (append): adds output to the end of a file.',
  '<': 'Redirect stdin: feeds the file contents as input to the command.',
  '2>/dev/null': 'Discard stderr: hides error messages by sending file descriptor 2 to the null device.',
  '2>&1': 'Merge stderr into stdout so errors go to the same stream/file.',
  '&&': 'Logical AND: runs the next command ONLY if the previous command succeeded (exit 0).',
  '||': 'Logical OR: runs the fallback command ONLY if the previous command failed.',
  '&': 'Background: launches the command asynchronously without blocking your prompt.',
  'sudo': 'Runs the command with elevated superuser (root) privileges.'
};
