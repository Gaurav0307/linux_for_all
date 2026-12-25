// Guided Learning Paths, Shell Concepts, Quizzes & Sandbox Challenges

import { EXTRA_SANDBOX_CHALLENGES, EXTRA_QUIZ_QUESTIONS } from './enhancements.js';

export const LEARNING_TRACKS = [
  {
    level: 'beginner',
    title: 'Beginner Foundations',
    duration: '1–2 hours',
    description: 'Build rock-solid confidence moving around directories, managing files, inspecting text, and reading built-in manuals.',
    modules: [
      { title: '1. Navigation Basics', commands: ['pwd', 'ls', 'cd'] },
      { title: '2. Creating & Organizing Files', commands: ['mkdir', 'touch', 'cp', 'mv', 'rm', 'rmdir'] },
      { title: '3. Reading & Counting Text', commands: ['cat', 'less', 'head', 'tail', 'echo', 'wc'] },
      { title: '4. System Info & Self-Help', commands: ['history', 'man', 'which', 'whoami', 'id', 'date', 'cal', 'uname', 'clear'] }
    ]
  },
  {
    level: 'intermediate',
    title: 'Intermediate Workflows',
    duration: '3–5 hours',
    description: 'Search massive logs, control permissions, compress archives, manage processes, and interact with remote servers.',
    modules: [
      { title: '1. Search & Text Pipelines', commands: ['grep', 'find', 'sort', 'uniq', 'cut', 'tr', 'diff'] },
      { title: '2. Permissions & Shortcuts', commands: ['chmod', 'chown', 'alias'] },
      { title: '3. Archives & Links', commands: ['tar', 'gzip', 'ln'] },
      { title: '4. Processes, Memory & Disk', commands: ['ps', 'kill', 'pkill', 'free', 'uptime', 'du', 'df'] },
      { title: '5. Networking & Downloads', commands: ['curl', 'wget', 'ssh', 'ping'] }
    ]
  },
  {
    level: 'advanced',
    title: 'Advanced Shell Mastery',
    duration: '5–8 hours',
    description: 'Transform structured data, debug production services and sockets, automate jobs, and write resilient shell scripts.',
    modules: [
      { title: '1. Stream & JSON Engineering', commands: ['sed', 'awk', 'xargs', 'jq', 'tee'] },
      { title: '2. Sync, Interfaces & Net Debug', commands: ['rsync', 'scp', 'ip', 'ss', 'dig', 'nc'] },
      { title: '3. Systemd, Storage & Security', commands: ['systemctl', 'journalctl', 'lsof', 'strace', 'lsblk', 'mount', 'openssl'] },
      { title: '4. Automation & Resilience', commands: ['crontab', 'tmux', 'watch', 'nohup', 'dd', 'trap'] }
    ]
  }
];

export const SHELL_CONCEPTS = {
  redirection: [
    {
      token: 'cmd > file',
      title: 'Redirect stdout (Overwrite)',
      desc: 'Sends normal output (file descriptor 1) into a file, erasing any previous contents first.',
      example: 'ls -la > directory-list.txt'
    },
    {
      token: 'cmd >> file',
      title: 'Redirect stdout (Append)',
      desc: 'Adds normal output to the end of a file without deleting existing lines.',
      example: 'echo "Deployed v2" >> deploy.log'
    },
    {
      token: 'cmd < file',
      title: 'Redirect stdin',
      desc: 'Feeds a file directly into a command’s standard input stream.',
      example: 'tr -d "\\r" < win.txt > unix.txt'
    },
    {
      token: 'cmd 2> err.log',
      title: 'Redirect stderr only',
      desc: 'Captures error messages (file descriptor 2) separately from normal output.',
      example: 'find /var -name "*.log" 2>/dev/null'
    },
    {
      token: 'cmd > out 2>&1',
      title: 'Merge stderr into stdout',
      desc: 'Saves both standard output and errors into the same log file. (Bash shorthand: &>).',
      example: 'backup.sh > backup.log 2>&1'
    },
    {
      token: 'cmd1 | cmd2',
      title: 'Pipe stdout to next command',
      desc: 'Connects the output stream of one tool directly into the input stream of the next.',
      example: 'grep ERROR logs/error.log | wc -l'
    },
    {
      token: 'cmd1 && cmd2',
      title: 'Run next ONLY on success',
      desc: 'Executes cmd2 only when cmd1 exits with status 0 (ideal for safe chained commands).',
      example: 'mkdir -p dist && cp index.html dist/'
    },
    {
      token: 'cmd1 || cmd2',
      title: 'Run fallback on failure',
      desc: 'Executes cmd2 only if cmd1 fails (non-zero exit code).',
      example: 'ping -c 1 example.com || echo "Offline!"'
    }
  ],
  quoting: [
    {
      token: "'single quotes'",
      title: 'Literal Text (No Expansion)',
      desc: 'Everything inside single quotes stays untouched — $VARS, backslashes, and spaces are literal.',
      example: "echo '$HOME stays literal'  →  $HOME stays literal"
    },
    {
      token: '"double quotes"',
      title: 'Weak Quoting (Allows Expansion)',
      desc: 'Protects spaces from word-splitting while still expanding $VAR and $(command).',
      example: 'echo "Hello $USER"  →  Hello alex'
    },
    {
      token: '$(command)',
      title: 'Command Substitution',
      desc: 'Runs the command inside parentheses and substitutes its stdout inline.',
      example: 'echo "Today is $(date +%F)"'
    },
    {
      token: '$VAR / ${VAR:-def}',
      title: 'Variable & Default Value',
      desc: 'Reads an environment variable; ${VAR:-fallback} uses fallback if unset or empty.',
      example: 'echo "Port: ${PORT:-8080}"'
    },
    {
      token: '* and ? and [abc]',
      title: 'Filename Globs (Wildcards)',
      desc: '* matches any characters, ? matches one character, [0-9] matches a character range.',
      example: 'ls logs/*.log'
    },
    {
      token: '{a,b,c}',
      title: 'Brace Expansion',
      desc: 'Generates multiple strings before the command executes (do not add spaces after commas!).',
      example: 'cp config.json config.{dev,prod}.json'
    }
  ],
  shortcuts: [
    {
      token: 'Tab / Tab×2',
      title: 'Autocomplete Commands & Paths',
      desc: 'Press once to complete uniquely; press twice to list all matching options.',
      example: 'cd pro[Tab] → cd projects/'
    },
    {
      token: 'Ctrl + R',
      title: 'Reverse History Search',
      desc: 'Interactively search every command you previously ran; press Ctrl+R again for older matches.',
      example: '(reverse-i-search)`grep`: grep -in ERROR logs/error.log'
    },
    {
      token: 'Ctrl + C',
      title: 'Interrupt / Cancel Process',
      desc: 'Sends SIGINT to stop a running command (like ping or tail -f) immediately.',
      example: 'Stop infinite ping or cancel current line'
    },
    {
      token: 'Ctrl + D',
      title: 'End of Input (EOF) / Logout',
      desc: 'Signals end-of-file to programs reading stdin, or closes an idle shell session cleanly.',
      example: 'Faster alternative to typing exit'
    },
    {
      token: 'Ctrl + L',
      title: 'Clear Terminal Screen',
      desc: 'Clears the visible terminal viewport without erasing your typed command or scrollback.',
      example: 'Equivalent to running clear'
    },
    {
      token: 'Ctrl + A / Ctrl + E',
      title: 'Jump to Start / End of Line',
      desc: 'Move the cursor instantly to the beginning (A) or end (E) of the command line.',
      example: 'Add sudo at the start in 1 second'
    },
    {
      token: 'Ctrl + W / Ctrl + U',
      title: 'Delete Word / Delete to Start',
      desc: 'Ctrl+W deletes the previous word; Ctrl+U clears everything left of the cursor.',
      example: 'Quickly retype a mistyped password or flag'
    },
    {
      token: '!!  and  !$',
      title: 'History Bang Shortcuts',
      desc: '!! repeats your entire previous command; !$ expands to the last argument of the previous command.',
      example: 'sudo !!   |   mkdir lab && cd !$'
    }
  ],
  fhs: [
    {
      token: '/',
      title: 'Root Directory',
      desc: 'Top of the entire single unified Linux filesystem tree — every drive mounts beneath /.',
      example: 'ls /'
    },
    {
      token: '/home & /root',
      title: 'User Home Directories',
      desc: 'Personal files, dotfiles (.bashrc, .ssh), and projects live in /home/<user>. Root’s home is /root.',
      example: 'cd ~  (same as cd /home/alex)'
    },
    {
      token: '/etc',
      title: 'System Configuration',
      desc: 'Plain-text config files for system services, users, networking, SSH, and cron jobs.',
      example: '/etc/hosts, /etc/ssh/sshd_config'
    },
    {
      token: '/var/log',
      title: 'Logs & Variable Data',
      desc: 'Application logs, databases (/var/lib), caches (/var/cache), and mail spools.',
      example: 'tail -f /var/log/syslog'
    },
    {
      token: '/bin & /usr/bin',
      title: 'User & System Executables',
      desc: 'Where commands like ls, grep, python3, and git live (usually in your $PATH).',
      example: 'which python3 → /usr/bin/python3'
    },
    {
      token: '/tmp',
      title: 'Temporary Scratch Space',
      desc: 'World-writable directory for short-lived files; commonly wiped on reboot.',
      example: 'mktemp /tmp/job.XXXXXX'
    },
    {
      token: '/proc & /sys',
      title: 'Virtual Kernel Interfaces',
      desc: 'Not real files on disk — live views into CPU, memory, PIDs, and hardware drivers.',
      example: 'cat /proc/cpuinfo'
    },
    {
      token: '/dev',
      title: 'Device Files',
      desc: 'Block devices (/dev/sda), terminals (/dev/tty), and special sinks like /dev/null and /dev/zero.',
      example: 'noisy_cmd 2>/dev/null'
    }
  ]
};

export const SANDBOX_CHALLENGES = [
  {
    id: 'ch-list-hidden',
    level: 'beginner',
    title: 'Spot the hidden files',
    task: 'List all files in your home directory including hidden dotfiles (.bashrc, .env).',
    hint: 'ls -la',
    check: ({ cmd }) => /^ls\s+(-[a-zA-Z]*a[a-zA-Z]*|--all)/.test(cmd.trim())
  },
  {
    id: 'ch-mkdir-nested',
    level: 'beginner',
    title: 'Build a nested folder',
    task: 'Create the nested directory path practice/day1/notes in a single command.',
    hint: 'mkdir -p practice/day1/notes',
    check: ({ fs }) => fs.exists('/home/alex/practice/day1/notes', 'dir')
  },
  {
    id: 'ch-cat-file',
    level: 'beginner',
    title: 'Read with line numbers',
    task: 'Display notes.txt with line numbers turned on.',
    hint: 'cat -n notes.txt',
    check: ({ cmd }) => /^cat\s+(-[a-zA-Z]*n|--number)\s+/.test(cmd.trim()) && cmd.includes('notes.txt')
  },
  {
    id: 'ch-grep-error',
    level: 'intermediate',
    title: 'Hunt errors with line numbers',
    task: 'Search logs/error.log for lines containing "ERROR" and display their line numbers.',
    hint: 'grep -n ERROR logs/error.log',
    check: ({ cmd }) => /^grep\s+/.test(cmd.trim()) && /-([a-zA-Z]*n)/.test(cmd) && /error/i.test(cmd) && cmd.includes('error.log')
  },
  {
    id: 'ch-find-logs',
    level: 'intermediate',
    title: 'Find every .log file',
    task: 'Use find to locate all files ending in .log inside your home directory.',
    hint: 'find . -name "*.log"',
    check: ({ cmd }) => /^find\s+/.test(cmd.trim()) && cmd.includes('-name') && cmd.includes('.log')
  },
  {
    id: 'ch-chmod-script',
    level: 'intermediate',
    title: 'Make a script executable',
    task: 'Grant execute permission (+x) to projects/scripts/deploy.sh.',
    hint: 'chmod +x projects/scripts/deploy.sh',
    check: ({ fs }) => {
      const node = fs.getNode('/home/alex/projects/scripts/deploy.sh');
      return node && node.mode && node.mode.includes('x');
    }
  },
  {
    id: 'ch-pipe-wc',
    level: 'advanced',
    title: 'Count errors using a pipe',
    task: 'Pipe grep output into wc -l to count how many ERROR lines exist in logs/error.log.',
    hint: 'grep ERROR logs/error.log | wc -l',
    check: ({ cmd, output }) => cmd.includes('|') && cmd.includes('grep') && cmd.includes('wc') && output.trim() === '4'
  },
  {
    id: 'ch-role-freq',
    level: 'advanced',
    title: 'Build a frequency histogram',
    task: 'Count unique roles in data/users.csv using cut, sort, and uniq -c.',
    hint: 'tail -n +2 data/users.csv | cut -d "," -f 3 | sort | uniq -c',
    check: ({ cmd }) => cmd.includes('cut') && cmd.includes('sort') && cmd.includes('uniq') && cmd.includes('users.csv')
  },
  {
    id: 'ch-sed-redirect',
    level: 'advanced',
    title: 'Transform & save with sed',
    task: 'Replace "editor" with "maintainer" in data/users.csv and redirect the output to updated_users.csv.',
    hint: 'sed "s/editor/maintainer/g" data/users.csv > updated_users.csv',
    check: ({ fs }) => {
      const node = fs.getNode('/home/alex/updated_users.csv');
      return node && node.type === 'file' && node.content.includes('maintainer') && !node.content.includes('editor');
    }
  }
];

SANDBOX_CHALLENGES.push(...EXTRA_SANDBOX_CHALLENGES);

export const QUIZ_QUESTIONS = [
  // Beginner
  {
    level: 'beginner',
    q: 'Which command prints your exact absolute path starting from root (/)?',
    options: ['cd ~', 'pwd', 'ls -l', 'whoami'],
    answer: 1,
    explanation: 'pwd stands for "Print Working Directory" and outputs the full path of your current location.'
  },
  {
    level: 'beginner',
    q: 'Which flag makes ls reveal hidden dotfiles such as .env and .bashrc?',
    options: ['-h', '-l', '-a', '-t'],
    answer: 2,
    explanation: 'ls -a (--all) includes entries whose names start with a dot (.).'
  },
  {
    level: 'beginner',
    q: 'What does mkdir -p app/src/utils do?',
    options: [
      'Prompts before creating each folder',
      'Creates missing parent folders automatically without error if they exist',
      'Prints directory permissions',
      'Creates a private folder readable only by root'
    ],
    answer: 1,
    explanation: '-p (--parents) builds the entire nested path safely and stays idempotent in scripts.'
  },
  {
    level: 'beginner',
    q: 'How do you return directly to the previous directory you were in?',
    options: ['cd ..', 'cd -', 'cd /', 'pwd -P'],
    answer: 1,
    explanation: 'cd - switches back to $OLDPWD, acting like an undo toggle between two directories.'
  },
  {
    level: 'beginner',
    q: 'What is the safest command to watch new lines appear at the bottom of a log file live?',
    options: ['head -f app.log', 'cat -n app.log', 'tail -F app.log', 'wc -l app.log'],
    answer: 2,
    explanation: 'tail -F follows appended lines in real time and seamlessly recovers if the log file rotates.'
  },
  // Intermediate
  {
    level: 'intermediate',
    q: 'Why must you usually run sort before uniq -c?',
    options: [
      'uniq only accepts alphabetical input',
      'uniq only collapses ADJACENT duplicate lines',
      'sort automatically counts words',
      'uniq cannot read from a pipe without sort'
    ],
    answer: 1,
    explanation: 'uniq compares each line only with the immediately preceding line, so unsorted duplicates are missed.'
  },
  {
    level: 'intermediate',
    q: 'Which chmod value gives Owner full rights (rwx) and Group/Others read+execute (r-x)?',
    options: ['644', '600', '755', '775'],
    answer: 2,
    explanation: 'r=4, w=2, x=1: Owner 4+2+1=7, Group 4+0+1=5, Others 4+0+1=5 → 755.'
  },
  {
    level: 'intermediate',
    q: 'Which exit code does grep return when ZERO lines match the pattern?',
    options: ['0', '1', '2', '127'],
    answer: 1,
    explanation: 'grep exits 0 for match found, 1 for no match found, and 2 for actual errors (bad regex/missing file).'
  },
  {
    level: 'intermediate',
    q: 'What does tar -czf backup.tar.gz projects/ do?',
    options: [
      'Extracts backup.tar.gz into projects/',
      'Lists files inside backup.tar.gz',
      'Creates a gzip-compressed archive named backup.tar.gz from projects/',
      'Copies projects/ over SSH'
    ],
    answer: 2,
    explanation: '-c creates, -z compresses with gzip, and -f names the resulting archive file.'
  },
  {
    level: 'intermediate',
    q: 'Why should you try plain kill PID before kill -9 PID?',
    options: [
      'kill -9 only works on root processes',
      'Plain kill sends SIGTERM, allowing graceful shutdown and cleanup',
      'Plain kill is faster than kill -9',
      'kill -9 restarts the process instead of stopping it'
    ],
    answer: 1,
    explanation: 'SIGTERM (15) lets an app flush data and close sockets cleanly; SIGKILL (9) terminates immediately with no cleanup.'
  },
  // Advanced
  {
    level: 'advanced',
    q: 'Why does echo "line" | sudo tee -a /etc/hosts work when sudo echo "line" >> /etc/hosts fails?',
    options: [
      'echo is banned for root users',
      'Shell redirection (>>) runs as your unprivileged user, whereas tee runs under sudo',
      'tee compresses the output first',
      '/etc/hosts only accepts piped input'
    ],
    answer: 1,
    explanation: 'The shell opens >> before sudo even executes; piping to sudo tee -a performs the write with elevated privileges.'
  },
  {
    level: 'advanced',
    q: 'In rsync, what is the critical difference between rsync -a src/ dest/ and rsync -a src dest/?',
    options: [
      'No difference at all',
      'src/ copies the CONTENTS of src; src copies the src directory itself into dest/src',
      'src/ enables compression automatically',
      'src/ deletes missing files in dest/'
    ],
    answer: 1,
    explanation: 'The trailing slash on the source tells rsync whether to sync the folder contents or nest the folder itself.'
  },
  {
    level: 'advanced',
    q: 'Which command best checks if df reports 100% full while du shows plenty of free space?',
    options: ['chmod +x /', 'sudo lsof +L1', 'dig +short localhost', 'uname -a'],
    answer: 1,
    explanation: 'lsof +L1 lists unlinked (deleted) files still held open by running processes, consuming hidden disk blocks.'
  },
  {
    level: 'advanced',
    q: 'Which flag combination in ss lists all listening TCP and UDP ports with numeric ports and owning PIDs?',
    options: ['ss -aux', 'sudo ss -tulpn', 'ss -rf', 'ss -s --failed'],
    answer: 1,
    explanation: '-t (TCP), -u (UDP), -l (listening), -p (process/PID), -n (numeric) is the standard modern replacement for netstat.'
  },
  {
    level: 'advanced',
    q: 'What does trap \'rm -rf "$tmpdir"\' EXIT guarantee in a Bash script?',
    options: [
      'Deletes tmpdir only if the user presses Ctrl+C',
      'Runs cleanup when the script exits normally or via error/caught signals',
      'Prevents kill -9 from stopping the script',
      'Exports tmpdir to cron jobs'
    ],
    answer: 1,
    explanation: 'The EXIT pseudo-signal executes your cleanup handler whenever the shell terminates (except uncatchable SIGKILL).'
  }
];

QUIZ_QUESTIONS.push(...EXTRA_QUIZ_QUESTIONS);
