// 24 Essential Advanced Linux Commands — Complete Reference Data (6 examples each)

export const ADVANCED_COMMANDS = [
  {
    "id": "sed",
    "name": "sed",
    "level": "advanced",
    "category": "Stream Engineering",
    "summary": "Stream editor for automated find-and-replace, line deletion, and text transforms.",
    "description": "sed transforms text line by line without opening an interactive editor. It excels at bulk search-and-replace across config files, extracting specific line ranges, removing blank lines, and automating refactors in CI/CD pipelines.",
    "syntax": "sed [OPTION]... SCRIPT [FILE]...",
    "arguments": [
      {
        "token": "SCRIPT",
        "desc": "Editing expression such as s/old/new/g, /pattern/d, or 10,20p."
      },
      {
        "token": "[FILE]...",
        "desc": "Input file(s). Reads stdin if omitted."
      }
    ],
    "flags": [
      {
        "flag": "-i[SUFFIX]",
        "desc": "Edit files in place. Use -i.bak to automatically save a backup copy!"
      },
      {
        "flag": "-E / -r",
        "desc": "Enable extended regular expressions (avoids backslash clutter)."
      },
      {
        "flag": "-n",
        "desc": "Suppress automatic printing; pair with p to print only selected lines."
      },
      {
        "flag": "-e SCRIPT",
        "desc": "Apply multiple editing scripts in sequence."
      }
    ],
    "examples": [
      {
        "title": "Replace every occurrence on every line",
        "cmd": "sed \"s/editor/maintainer/g\" data/users.csv",
        "output": "id,name,role,active\n1,alex,admin,true\n2,sam,maintainer,true\n3,maya,viewer,false\n4,leo,maintainer,true",
        "explanation": "The trailing g (\"global\") replaces all matches per line, not just the first.",
        "sandbox": true
      },
      {
        "title": "Use alternate delimiter | when editing paths/URLs",
        "cmd": "sed -i.bak \"s|http://old.local|https://api.prod|g\" config.env",
        "output": "(updates config.env and creates config.env.bak)",
        "explanation": "Any delimiter works after s — avoiding ugly \\/\\/ escaping."
      },
      {
        "title": "Print only lines 20 through 35 of a giant log",
        "cmd": "sed -n \"20,35p\" /var/log/syslog",
        "output": "(prints strictly lines 20 to 35)",
        "explanation": "-n silences normal output and p prints the matched range cleanly."
      },
      {
        "title": "Delete all blank lines and # comments from a config file",
        "cmd": "sed -E \"/^\\s*(#|$)/d\" app.conf",
        "output": "PORT=8080\nLOG_LEVEL=info",
        "explanation": "Shows only active directives cleanly — ideal before comparing configs with diff."
      },
      {
        "title": "Replace text ONLY on lines containing a specific keyword",
        "cmd": "sed \"/debug/s/false/true/\" data/config.json",
        "output": "{\n  \"app\": \"linux-for-all\",\n  \"port\": 8080,\n  \"debug\": true\n}",
        "explanation": "Scoped address matching avoids accidentally flipping unrelated \"false\" values.",
        "sandbox": true
      },
      {
        "title": "Apply multiple transformations in a single pass with -e",
        "cmd": "sed -e \"s/admin/owner/g\" -e \"s/viewer/guest/g\" data/users.csv",
        "output": "id,name,role,active\n1,alex,owner,true\n2,sam,editor,true\n3,maya,guest,false\n4,leo,editor,true",
        "explanation": "Chains clean edits without spawning multiple sed processes.",
        "sandbox": true
      }
    ],
    "tips": [
      "Run sed without -i first to preview changes safely before modifying real files."
    ],
    "pitfalls": [
      "macOS BSD sed requires an explicit empty string for in-place edits without backups: sed -i \"\" ... whereas GNU sed uses sed -i ... (no space)."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Success."
      },
      {
        "code": 1,
        "meaning": "Invalid sed command syntax."
      },
      {
        "code": 2,
        "meaning": "Input file could not be opened."
      }
    ],
    "related": [
      "awk",
      "grep",
      "tr",
      "xargs"
    ]
  },
  {
    "id": "awk",
    "name": "awk",
    "level": "advanced",
    "category": "Stream Engineering",
    "summary": "Powerful pattern-scanning language for columns, calculations, and formatted reports.",
    "description": "awk processes input record by record and automatically splits each line into fields ($1, $2, … $NF). Unlike cut, awk handles variable whitespace, arithmetic, conditionals, associative arrays, and BEGIN/END summary blocks — making it a tiny Swiss Army knife for logs and metrics.",
    "syntax": "awk [OPTION]... 'PROGRAM' [FILE]...",
    "arguments": [
      {
        "token": "'PROGRAM'",
        "desc": "Pairs of pattern { action } rules executed on each line."
      },
      {
        "token": "[FILE]...",
        "desc": "Files to scan; defaults to stdin."
      }
    ],
    "flags": [
      {
        "flag": "-F SEP",
        "desc": "Set input field separator (e.g., -F \",\" or -F \":\")."
      },
      {
        "flag": "-v var=val",
        "desc": "Pass a shell variable safely into the awk program."
      },
      {
        "flag": "NR / NF",
        "desc": "Built-in variables: NR is current line number, NF is number of fields on the line."
      }
    ],
    "examples": [
      {
        "title": "Filter CSV rows by column value",
        "cmd": "awk -F \",\" '$4 == \"true\" { print $2, \"(\"$3\")\" }' data/users.csv",
        "output": "alex (admin)\nsam (editor)\nleo (editor)",
        "explanation": "Prints name and role only for active users where column 4 equals \"true\"."
      },
      {
        "title": "Sum a column of numbers (e.g., HTTP bytes transferred)",
        "cmd": "awk '{ sum += $10 } END { print sum / 1048576, \"MB\" }' access.log",
        "output": "42.85 MB",
        "explanation": "END runs once after all lines are processed — perfect for totals and averages."
      },
      {
        "title": "Show only HTTP 500+ responses with URLs",
        "cmd": "awk '$9 >= 500 { print $9, $7 }' access.log",
        "output": "502 /api/checkout\n500 /api/profile",
        "explanation": "Replaces chains of grep + cut + arithmetic in one super-fast pass."
      },
      {
        "title": "Count how many lines match each role in a CSV",
        "cmd": "awk -F \",\" 'NR>1 { count[$3]++ } END { for (r in count) print r, count[r] }' data/users.csv",
        "output": "admin 1\neditor 2\nviewer 1",
        "explanation": "Associative arrays let awk build histograms in a single pass without sort | uniq."
      },
      {
        "title": "Print the last column of every line using $NF",
        "cmd": "awk '{ print $NF }' logs/error.log",
        "output": "timeout\nfailed\nquota\nreset",
        "explanation": "$NF always refers to the final field on each line regardless of line length."
      },
      {
        "title": "Print formatted aligned columns with printf",
        "cmd": "awk -F \",\" 'NR>1 { printf \"%-8s %-8s %s\\n\", $2, $3, $4 }' data/users.csv",
        "output": "alex     admin    true\nsam      editor   true\nmaya     viewer   false\nleo      editor   true",
        "explanation": "Turns raw CSV logs into crisp, human-readable terminal tables."
      }
    ],
    "tips": [
      "Pass external shell variables via awk -v name=\"$USER\" '$1 == name' instead of breaking out of single quotes."
    ],
    "pitfalls": [
      "Always wrap awk programs in single quotes so Bash does not prematurely expand $1, $2, or $NF!"
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Program finished."
      },
      {
        "code": 1,
        "meaning": "Syntax error or missing input file."
      }
    ],
    "related": [
      "sed",
      "cut",
      "grep",
      "sort",
      "jq"
    ]
  },
  {
    "id": "xargs",
    "name": "xargs",
    "level": "advanced",
    "category": "Stream Engineering",
    "summary": "Convert standard input items into argument lists for commands (even in parallel).",
    "description": "Many commands (like rm, chmod, or curl) accept filenames as arguments rather than reading stdin. xargs bridges the gap — batching piped items efficiently, respecting OS argument length limits, and even running worker processes in parallel with -P.",
    "syntax": "xargs [OPTION]... [COMMAND [INITIAL-ARGS]]",
    "arguments": [
      {
        "token": "COMMAND",
        "desc": "Command to invoke with the incoming arguments (defaults to echo)."
      }
    ],
    "flags": [
      {
        "flag": "-0, --null",
        "desc": "Split input on null bytes (\\0) — pair with find -print0 or grep -lZ for safe spaces handling!"
      },
      {
        "flag": "-n NUM",
        "desc": "Pass at most NUM arguments per command execution."
      },
      {
        "flag": "-I {}",
        "desc": "Replace placeholder {} inside COMMAND once per input line."
      },
      {
        "flag": "-P PROCS",
        "desc": "Run up to PROCS commands simultaneously in parallel."
      },
      {
        "flag": "-r, --no-run-if-empty",
        "desc": "Do not run COMMAND if stdin is empty (avoids errors)."
      },
      {
        "flag": "-p, --interactive",
        "desc": "Prompt the user before executing each command."
      }
    ],
    "examples": [
      {
        "title": "Safely delete matched files even with spaces in names",
        "cmd": "find . -name \"*.tmp\" -print0 | xargs -0 -r rm -v",
        "output": "removed './old draft.tmp'",
        "explanation": "-print0 + -0 is the gold standard for filename safety in Linux pipelines."
      },
      {
        "title": "Run parallel downloads using 4 workers",
        "cmd": "xargs -n 1 -P 4 curl -fLO < urls.txt",
        "output": "(downloads up to 4 URLs concurrently)",
        "explanation": "Adds instant concurrency to single-threaded CLI tools."
      },
      {
        "title": "Insert each argument in the middle of a command",
        "cmd": "cat files.txt | xargs -I {} cp {} {}.bak",
        "output": "(creates .bak copy of every listed file)",
        "explanation": "-I {} lets you position the piped token anywhere in the command template."
      },
      {
        "title": "Batch-change permissions only on matched .sh scripts",
        "cmd": "find projects/ -name \"*.sh\" -print0 | xargs -0 -r chmod +x",
        "output": "(marks every .sh file executable safely)",
        "explanation": "-r avoids running chmod with zero arguments if no scripts match."
      },
      {
        "title": "Run a dry-run preview before executing destructive actions",
        "cmd": "printf \"a.tmp\\nb.tmp\\n\" | xargs -n 1 echo rm",
        "output": "rm a.tmp\nrm b.tmp",
        "explanation": "Inserting echo shows the exact commands xargs will execute line by line."
      },
      {
        "title": "Turn space-separated lines into a clean comma-separated list",
        "cmd": "printf \"web\\napi\\ndb\\n\" | xargs | tr \" \" \",\"",
        "output": "web,api,db",
        "explanation": "Plain xargs collapses multi-line input neatly onto one single space-separated line."
      }
    ],
    "tips": [
      "Prefix with echo (xargs echo cmd) to dry-run and inspect exactly what commands would execute."
    ],
    "pitfalls": [
      "Without -0, whitespace or quotes inside filenames break xargs and can act on unintended paths."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "All invocations succeeded."
      },
      {
        "code": 123,
        "meaning": "Any invocation exited with status 1–125."
      },
      {
        "code": 127,
        "meaning": "Specified command was not found."
      }
    ],
    "related": [
      "find",
      "grep",
      "sed",
      "awk"
    ]
  },
  {
    "id": "jq",
    "name": "jq",
    "level": "advanced",
    "category": "Stream Engineering",
    "summary": "Slice, filter, transform, and pretty-print JSON directly in the terminal.",
    "description": "jq is like sed and awk built specifically for JSON. Pair it with curl, AWS/Kubernetes CLIs, or structured JSON logs to safely extract nested fields, filter arrays, construct new objects, and output raw shell-friendly strings.",
    "syntax": "jq [OPTION]... FILTER [FILE]...",
    "arguments": [
      {
        "token": "FILTER",
        "desc": "jq expression like .items[].name, select(.active), or keys."
      },
      {
        "token": "[FILE]...",
        "desc": "JSON file(s). Reads stdin if omitted."
      }
    ],
    "flags": [
      {
        "flag": "-r, --raw-output",
        "desc": "Strip surrounding quotes from string outputs for clean use in Bash variables/pipes."
      },
      {
        "flag": "-c, --compact-output",
        "desc": "Print each JSON value on a single compact line."
      },
      {
        "flag": "-e, --exit-status",
        "desc": "Exit non-zero if the result is false or null (great in health checks)."
      },
      {
        "flag": "-S, --sort-keys",
        "desc": "Sort object keys alphabetically (ideal before diff-ing JSON files)."
      },
      {
        "flag": "--arg k v",
        "desc": "Bind a safe string variable $k inside the jq query."
      }
    ],
    "examples": [
      {
        "title": "Pretty-print and colorize a JSON config file",
        "cmd": "jq . data/config.json",
        "output": "{\n  \"app\": \"linux-for-all\",\n  \"port\": 8080,\n  \"debug\": false,\n  \"features\": [\"sandbox\", \"quizzes\", \"paths\"]\n}",
        "explanation": "The identity filter . validates and formats JSON cleanly."
      },
      {
        "title": "Extract a list of names as plain text",
        "cmd": "curl -s https://api.example.com/users | jq -r \".[] | select(.active) | .name\"",
        "output": "alex\nsam\nleo",
        "explanation": "-r removes quotes so each name can flow straight into a while read loop or xargs."
      },
      {
        "title": "Safely update a key and write back via temp file",
        "cmd": "jq '.debug = true' config.json > config.tmp && mv config.tmp config.json",
        "output": "(safely updates config.json without corrupting it)",
        "explanation": "Always write to a temp file and atomically mv it into place."
      },
      {
        "title": "Print all top-level keys of a JSON object",
        "cmd": "jq \"keys\" data/config.json",
        "output": "[\n  \"app\",\n  \"debug\",\n  \"port\"\n]",
        "explanation": "Instant way to explore unfamiliar API payloads before drilling down."
      },
      {
        "title": "Check a health endpoint inside a script with -e",
        "cmd": "curl -s https://api.example.com/health | jq -e \".status == \\\"ok\\\"\"",
        "output": "true",
        "explanation": "-e makes jq exit non-zero if status is missing, null, or false — perfect for CI gates."
      },
      {
        "title": "Convert JSON array objects into CSV rows",
        "cmd": "jq -r \".[] | [.id, .name, .role] | @csv\" users.json",
        "output": "1,\"alex\",\"admin\"\n2,\"sam\",\"editor\"",
        "explanation": "Built-in @csv formatter handles commas and quoting accurately for spreadsheets."
      }
    ],
    "tips": [
      "Use .foo? (optional chaining) to avoid errors when an optional JSON field is missing or null."
    ],
    "pitfalls": [
      "Remember jq .key config.json > config.json truncates config.json before reading it — always use a temp file!"
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Filter ran cleanly."
      },
      {
        "code": 1,
        "meaning": "With -e, last output was false/null."
      },
      {
        "code": 5,
        "meaning": "Invalid JSON input."
      }
    ],
    "related": [
      "curl",
      "awk",
      "sed",
      "tee"
    ]
  },
  {
    "id": "tee",
    "name": "tee",
    "level": "advanced",
    "category": "Stream Engineering",
    "summary": "Split a stream so output appears on screen AND writes to one or more files.",
    "description": "Named after a T-shaped pipe fitting, tee reads stdin and sends an identical copy to stdout and every specified file. It is also the classic trick for writing to root-owned files with sudo (since shell > redirection runs without sudo!).",
    "syntax": "tee [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "One or more destination files to write to."
      }
    ],
    "flags": [
      {
        "flag": "-a, --append",
        "desc": "Append to files instead of overwriting them."
      },
      {
        "flag": "-i, --ignore-interrupts",
        "desc": "Ignore Ctrl+C so logs finish flushing cleanly."
      }
    ],
    "examples": [
      {
        "title": "Watch a build live while also saving the full log",
        "cmd": "npm run build 2>&1 | tee build.log",
        "output": "(streams output live AND records everything in build.log)",
        "explanation": "2>&1 merges errors into stdout so failures are captured too."
      },
      {
        "title": "Append to a root-owned config file with sudo",
        "cmd": "echo \"127.0.0.1 demo.local\" | sudo tee -a /etc/hosts > /dev/null",
        "output": "(safely appends to /etc/hosts)",
        "explanation": "Fixes \"Permission denied\" when running sudo echo ... >> /etc/hosts."
      },
      {
        "title": "Write output to TWO log files at the same time while viewing it",
        "cmd": "echo \"Deploy finished\" | tee -a deploy.log audit.log",
        "output": "Deploy finished",
        "explanation": "tee accepts any number of destination files in one command."
      },
      {
        "title": "Fork a pipeline mid-stream with process substitution",
        "cmd": "curl -s https://example.com/data.json | tee >(jq \".id\" > ids.txt) | jq \"length\"",
        "output": "42",
        "explanation": ">(...) lets you save a transformed branch while continuing the main pipeline!"
      },
      {
        "title": "Overwrite a root-owned sysctl setting safely",
        "cmd": "echo \"vm.swappiness=10\" | sudo tee /etc/sysctl.d/99-swap.conf > /dev/null",
        "output": "(writes file cleanly with root privileges)",
        "explanation": "Suppresses duplicate stdout with > /dev/null while writing securely via sudo."
      },
      {
        "title": "Keep flushing logs even if user presses Ctrl+C",
        "cmd": "long-job.sh | tee -ia run.log",
        "output": "(captures final shutdown output cleanly into run.log)",
        "explanation": "-i ignores SIGINT so tee stays alive long enough to record graceful teardown lines."
      }
    ],
    "tips": [
      "Add > /dev/null at the end of sudo tee when you do not want the line echoed back to your terminal."
    ],
    "pitfalls": [
      "Forgetting -a overwrites the entire file — disastrous on /etc/hosts or /etc/fstab!"
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Stream written to stdout and all files."
      },
      {
        "code": 1,
        "meaning": "Failed to open or write one of the target files."
      }
    ],
    "related": [
      "echo",
      "cat",
      "jq",
      "tail"
    ]
  },
  {
    "id": "rsync",
    "name": "rsync",
    "level": "advanced",
    "category": "Sync & Networking",
    "summary": "Fast incremental file synchronization over local paths or SSH with resume support.",
    "description": "Unlike cp or scp, rsync checks timestamps and checksums so only changed blocks are transferred. It supports compression, bandwidth limits, deletion mirroring, exclude lists, and dry-run previews — making it the king of backups and deployments.",
    "syntax": "rsync [OPTION]... SRC DEST",
    "arguments": [
      {
        "token": "SRC",
        "desc": "Source file or directory (local or user@host:/path). Trailing slash matters!"
      },
      {
        "token": "DEST",
        "desc": "Destination directory (local or remote)."
      }
    ],
    "flags": [
      {
        "flag": "-a, --archive",
        "desc": "Archive mode: recursive, preserves symlinks, permissions, timestamps, owner, group."
      },
      {
        "flag": "-v, --verbose",
        "desc": "List files being transferred."
      },
      {
        "flag": "-z, --compress",
        "desc": "Compress data during transfer (great over slow networks)."
      },
      {
        "flag": "-h, --human-readable",
        "desc": "Print transfer sizes in readable units."
      },
      {
        "flag": "-n, --dry-run",
        "desc": "Simulate everything without modifying a single file!"
      },
      {
        "flag": "--delete",
        "desc": "Delete files in DEST that no longer exist in SRC (true mirror)."
      },
      {
        "flag": "--progress / -P",
        "desc": "Show live progress bar and keep partial files for resuming."
      },
      {
        "flag": "--exclude=PAT",
        "desc": "Skip matching files or directories."
      }
    ],
    "examples": [
      {
        "title": "Deploy a built website to a remote server over SSH",
        "cmd": "rsync -avz --delete --dry-run dist/ deploy@prod:/var/www/site/",
        "output": "sending incremental file list\nindex.html\nassets/app.js",
        "explanation": "Always run with --dry-run first when using --delete; remove it once satisfied."
      },
      {
        "title": "Resumable backup of a large folder",
        "cmd": "rsync -aPh --exclude=\".cache\" ~/Documents/ /mnt/backup/Documents/",
        "output": "photos.zip\n  1.24G 100%  118MB/s  0:00:10",
        "explanation": "-P allows resuming cleanly if a drive disconnects or SSH drops."
      },
      {
        "title": "Sync over a non-standard SSH port",
        "cmd": "rsync -avz -e \"ssh -p 2222\" dist/ deploy@prod:/var/www/app/",
        "output": "sending incremental file list\nindex.html",
        "explanation": "-e passes custom SSH flags such as port, identity key, or ProxyJump."
      },
      {
        "title": "Limit upload bandwidth so backups do not saturate your connection",
        "cmd": "rsync -av --bwlimit=5000 /srv/backups/ remote:/archive/",
        "output": "(caps transfer speed at ~5 MB/s)",
        "explanation": "--bwlimit is specified in KB/s — lifesaver on shared office or production links."
      },
      {
        "title": "Use checksum comparison instead of timestamps",
        "cmd": "rsync -avcn src/ dest/",
        "output": "(lists files whose actual content differs, dry-run)",
        "explanation": "-c catches subtle content edits when timestamps were altered by git or cp."
      },
      {
        "title": "Exclude multiple build artifacts cleanly",
        "cmd": "rsync -avz --exclude={\"node_modules\",\".git\",\"dist\"} ./ deploy@prod:/srv/app/",
        "output": "(syncs source code cleanly without bulky caches)",
        "explanation": "Brace expansion generates separate --exclude flags automatically."
      }
    ],
    "tips": [
      "Remember trailing slash rules: src/ copies the CONTENTS inside src; src (no slash) copies the src folder itself into dest/src."
    ],
    "pitfalls": [
      "Combining --delete with a typo in DEST can wipe unrelated files immediately — always preview with -n!"
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Sync completed cleanly."
      },
      {
        "code": 12,
        "meaning": "Protocol error (often rsync is missing on the remote server)."
      },
      {
        "code": 23,
        "meaning": "Partial transfer due to errors (e.g., unreadable files)."
      }
    ],
    "related": [
      "scp",
      "ssh",
      "tar",
      "cp"
    ]
  },
  {
    "id": "scp",
    "name": "scp",
    "level": "advanced",
    "category": "Sync & Networking",
    "summary": "Copy files and directories securely between machines over SSH.",
    "description": "scp (\"Secure Copy\") transfers files straight across an encrypted SSH connection using syntax similar to cp. It is quick and effortless for single-file transfers; for large incremental syncs, prefer rsync.",
    "syntax": "scp [OPTION]... SOURCE DEST",
    "arguments": [
      {
        "token": "SOURCE / DEST",
        "desc": "Local path or remote spec formatted as [user@]host:path."
      }
    ],
    "flags": [
      {
        "flag": "-r",
        "desc": "Copy directories recursively."
      },
      {
        "flag": "-P PORT",
        "desc": "Uppercase -P sets the SSH port (note: ssh uses lowercase -p!)."
      },
      {
        "flag": "-i KEYFILE",
        "desc": "Specify the SSH private key."
      },
      {
        "flag": "-p",
        "desc": "Lowercase -p preserves modification times and permissions."
      },
      {
        "flag": "-C",
        "desc": "Enable gzip compression during transfer."
      }
    ],
    "examples": [
      {
        "title": "Download a log file from a remote server",
        "cmd": "scp deploy@prod:/var/log/app.log ./app.log",
        "output": "app.log   100%  420KB  2.1MB/s  00:00",
        "explanation": "Pulls the remote log onto your local machine for inspection."
      },
      {
        "title": "Upload a folder using a custom SSH port and key",
        "cmd": "scp -r -P 2222 -i ~/.ssh/id_ed25519 ./build deploy@prod:/srv/app",
        "output": "(uploads recursively over encrypted SSH tunnel)",
        "explanation": "Notice uppercase -P 2222 for the port."
      },
      {
        "title": "Copy a remote directory recursively to your laptop",
        "cmd": "scp -r deploy@prod:/etc/nginx/sites-available ./nginx-backup/",
        "output": "(downloads entire folder tree over SSH)",
        "explanation": "-r handles nested subdirectories and preserves file structure."
      },
      {
        "title": "Preserve original timestamps and file permissions",
        "cmd": "scp -p config.env deploy@prod:/srv/app/",
        "output": "config.env   100%   482B  12.4KB/s  00:00",
        "explanation": "Lowercase -p preserves metadata; uppercase -P sets the SSH port!"
      },
      {
        "title": "Copy directly through a bastion host with -J",
        "cmd": "scp -J bastion@pub.example.com dump.sql app@10.0.1.15:/tmp/",
        "output": "(transfers straight through the jump host encrypted)",
        "explanation": "Avoids staging sensitive database dumps on the public bastion server."
      },
      {
        "title": "Download multiple files using wildcard quoting",
        "cmd": "scp \"deploy@prod:/var/log/app-*.log\" ./logs/",
        "output": "app-2026-12-24.log  100%\napp-2026-12-25.log  100%",
        "explanation": "Quoting the remote glob stops your LOCAL shell from expanding it prematurely."
      }
    ],
    "tips": [
      "Modern OpenSSH uses the SFTP protocol under the hood for scp, improving filename security."
    ],
    "pitfalls": [
      "Mixing up -p (preserve modes) and -P (port) is one of the most common scp mistakes."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Transfer completed."
      },
      {
        "code": 1,
        "meaning": "Permission denied, missing remote file, or connection error."
      }
    ],
    "related": [
      "ssh",
      "rsync",
      "tar"
    ]
  },
  {
    "id": "ss",
    "name": "ss",
    "level": "advanced",
    "category": "Sync & Networking",
    "summary": "Inspect listening ports, active TCP/UDP sockets, and owning processes.",
    "description": "ss (\"socket statistics\") is the fast, modern replacement for deprecated netstat. It queries kernel socket tables directly to answer critical questions like \"Is nginx listening on 443?\" or \"Which process is hogging port 3000?\".",
    "syntax": "ss [OPTION]...",
    "arguments": [
      {
        "token": "[FILTER]",
        "desc": "Optional socket expression such as sport = :80 or dst 10.0.0.5."
      }
    ],
    "flags": [
      {
        "flag": "-t, --tcp",
        "desc": "Show TCP sockets."
      },
      {
        "flag": "-u, --udp",
        "desc": "Show UDP sockets."
      },
      {
        "flag": "-l, --listening",
        "desc": "Show only listening server sockets."
      },
      {
        "flag": "-n, --numeric",
        "desc": "Show numeric IPs/ports instead of slow DNS/service lookups."
      },
      {
        "flag": "-p, --processes",
        "desc": "Show which process name and PID owns each socket (needs sudo for others)."
      },
      {
        "flag": "-s, --summary",
        "desc": "Print aggregate socket state counts (ESTABLISHED, TIME-WAIT, etc.)."
      }
    ],
    "examples": [
      {
        "title": "List all listening TCP/UDP ports with owning processes",
        "cmd": "sudo ss -tulpn",
        "output": "Netid State  Local Address:Port  Process\ntcp   LISTEN 0.0.0.0:22          users:((\"sshd\",pid=812,fd=3))\ntcp   LISTEN 127.0.0.1:5432      users:((\"postgres\",pid=1142,fd=5))",
        "explanation": "The classic muscle-memory combo: TCP, UDP, Listening, Processes, Numeric."
      },
      {
        "title": "Check what is bound to port 8080",
        "cmd": "sudo ss -ltnp \"sport = :8080\"",
        "output": "LISTEN 0 128 *:8080 *:* users:((\"node\",pid=4821,fd=19))",
        "explanation": "Kernel-side filtering instantly isolates port conflicts."
      },
      {
        "title": "Show aggregate socket state summary (spot TIME-WAIT storms)",
        "cmd": "ss -s",
        "output": "TCP:   148 (estab 32, closed 94, orphaned 0, timewait 86)",
        "explanation": "Fast one-glance health snapshot during high-traffic incidents."
      },
      {
        "title": "List all established connections to remote HTTPS (443) hosts",
        "cmd": "ss -tnp state established \"( dport = :443 )\"",
        "output": "Recv-Q Send-Q Local:Port      Peer:Port          Process\n0      0      10.0.0.5:48210  93.184.216.34:443  users:((\"curl\",pid=5312))",
        "explanation": "Shows exact external IPs and owning processes for active outbound traffic."
      },
      {
        "title": "Inspect local Unix domain sockets (Docker, PostgreSQL, systemd)",
        "cmd": "ss -xl | grep -E \"docker|postgres\"",
        "output": "u_str LISTEN 0 4096 /run/docker.sock 22410 * 0",
        "explanation": "-x checks local IPC sockets used heavily by containers and databases."
      },
      {
        "title": "Filter out only listening IPv4 TCP ports",
        "cmd": "ss -4 -ltn",
        "output": "State  Recv-Q Send-Q Local Address:Port Peer Address:Port\nLISTEN 0      128    0.0.0.0:22         0.0.0.0:*",
        "explanation": "-4 restricts output to IPv4 sockets for clean firewall audits."
      }
    ],
    "tips": [
      "A socket bound to 127.0.0.1:5432 is reachable ONLY locally; 0.0.0.0:5432 or :::5432 accepts external traffic."
    ],
    "pitfalls": [
      "Without sudo, -p hides the process name/PID for sockets owned by other users or root."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Sockets displayed."
      },
      {
        "code": 1,
        "meaning": "Invalid filter expression."
      }
    ],
    "related": [
      "lsof",
      "nc",
      "systemctl",
      "curl"
    ]
  },
  {
    "id": "dig",
    "name": "dig",
    "level": "advanced",
    "category": "Sync & Networking",
    "summary": "Query DNS records (A, AAAA, CNAME, MX, TXT) and debug name resolution.",
    "description": "dig (\"Domain Information Groper\") speaks directly to DNS resolvers and authoritative nameservers. It is the go-to diagnostic tool for verifying domain migrations, TTL values, SSL verification TXT records, and email SPF/DKIM setups.",
    "syntax": "dig [@SERVER] DOMAIN [TYPE] [+OPTION]",
    "arguments": [
      {
        "token": "@SERVER",
        "desc": "Optional DNS resolver to query directly (e.g., @1.1.1.1 or @8.8.8.8)."
      },
      {
        "token": "DOMAIN",
        "desc": "Domain name to look up."
      },
      {
        "token": "TYPE",
        "desc": "Record type: A, AAAA, CNAME, MX, TXT, NS (default A)."
      }
    ],
    "flags": [
      {
        "flag": "+short",
        "desc": "Output only the concise answer value (perfect for scripts)."
      },
      {
        "flag": "+trace",
        "desc": "Walk the entire DNS delegation chain from root servers down."
      },
      {
        "flag": "+noall +answer",
        "desc": "Show only the ANSWER section with TTL and record type."
      },
      {
        "flag": "-x IP",
        "desc": "Reverse DNS lookup (IP address → hostname)."
      }
    ],
    "examples": [
      {
        "title": "Get a clean IP address for a domain",
        "cmd": "dig +short example.com A",
        "output": "93.184.216.34",
        "explanation": "Strips verbose headers so you can capture the result inside scripts."
      },
      {
        "title": "Check mail routing (MX) records against Cloudflare DNS",
        "cmd": "dig @1.1.1.1 example.com MX +noall +answer",
        "output": "example.com.  300  IN  MX  10 mail.example.com.",
        "explanation": "Bypasses your local DNS cache to verify propagation."
      },
      {
        "title": "Inspect TXT records (SPF, verification tokens)",
        "cmd": "dig +short example.com TXT",
        "output": "\"v=spf1 include:_spf.google.com ~all\"",
        "explanation": "Essential for diagnosing email delivery or TLS challenge failures."
      },
      {
        "title": "Trace DNS delegation step by step from root servers",
        "cmd": "dig +trace example.com A",
        "output": ".            IN NS a.root-servers.net.\ncom.         IN NS a.gtld-servers.net.\nexample.com. IN A  93.184.216.34",
        "explanation": "Pinpoints whether a DNS outage sits at your resolver, registrar, or authoritative nameserver."
      },
      {
        "title": "Perform a reverse DNS lookup on an IP address",
        "cmd": "dig -x 1.1.1.1 +short",
        "output": "one.one.one.one.",
        "explanation": "Maps raw server IPs seen in logs back to recognizable hostnames."
      },
      {
        "title": "Check authoritative nameservers and TTL values",
        "cmd": "dig example.com NS +noall +answer",
        "output": "example.com.  86400  IN  NS  a.iana-servers.net.",
        "explanation": "Confirms DNS migrations have propagated to the expected DNS provider."
      }
    ],
    "tips": [
      "If dig shows the right IP but your browser still connects to the old one, check TTL caching or /etc/hosts overrides."
    ],
    "pitfalls": [
      "dig bypasses /etc/hosts and mDNS — use getent hosts example.com to see what apps actually resolve."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "DNS query received a response."
      },
      {
        "code": 9,
        "meaning": "No reply from DNS server (timeout or firewall)."
      }
    ],
    "related": [
      "ping",
      "curl",
      "nc",
      "ss"
    ]
  },
  {
    "id": "nc",
    "name": "nc",
    "level": "advanced",
    "category": "Sync & Networking",
    "summary": "Netcat utility to test open TCP/UDP ports, inspect banners, and send raw data.",
    "description": "nc (\"netcat\") is the networking Swiss Army knife. It opens raw TCP or UDP connections, scans whether a firewall blocks a specific port, checks database reachability without installing heavy clients, and can spin up quick one-off listeners for debugging.",
    "syntax": "nc [OPTION]... HOST PORT",
    "arguments": [
      {
        "token": "HOST",
        "desc": "Target IP or hostname."
      },
      {
        "token": "PORT",
        "desc": "Port number or range (e.g., 443 or 80-85)."
      }
    ],
    "flags": [
      {
        "flag": "-z",
        "desc": "Zero-I/O mode: check if the port is open without sending data."
      },
      {
        "flag": "-v",
        "desc": "Verbose output reporting success/refusal/timeout."
      },
      {
        "flag": "-w SECS",
        "desc": "Set connection timeout in seconds."
      },
      {
        "flag": "-l",
        "desc": "Listen mode: accept an incoming connection."
      },
      {
        "flag": "-u",
        "desc": "Use UDP instead of TCP."
      }
    ],
    "examples": [
      {
        "title": "Test whether a remote PostgreSQL port is reachable",
        "cmd": "nc -zv -w 3 db.internal 5432",
        "output": "Connection to db.internal (10.0.1.25) 5432 port [tcp/postgresql] succeeded!",
        "explanation": "Works even when ping/ICMP is completely blocked by cloud security groups."
      },
      {
        "title": "Quick temporary listener to verify firewall routing",
        "cmd": "nc -l -p 9000",
        "output": "(waits for incoming TCP connection on port 9000)",
        "explanation": "From another host, connect with nc host 9000 and type to confirm two-way traffic."
      },
      {
        "title": "Scan a small range of TCP ports quickly",
        "cmd": "nc -zv -w 2 10.0.1.25 22 80 443 5432",
        "output": "Connection to 10.0.1.25 22 port [tcp/ssh] succeeded!\nnc: connect to 10.0.1.25 port 80 (tcp) failed: Connection refused",
        "explanation": "Verifies multiple firewall rules in one shot without installing nmap."
      },
      {
        "title": "Send a raw HTTP/1.1 request by hand to debug headers",
        "cmd": "printf \"HEAD / HTTP/1.1\\r\\nHost: example.com\\r\\nConnection: close\\r\\n\\r\\n\" | nc example.com 80",
        "output": "HTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8",
        "explanation": "Zero-dependency HTTP debugging when even curl is unavailable."
      },
      {
        "title": "Test whether a UDP port (like DNS 53) accepts traffic",
        "cmd": "nc -zvu -w 2 1.1.1.1 53",
        "output": "Connection to 1.1.1.1 53 port [udp/domain] succeeded!",
        "explanation": "Adds -u to test UDP services (DNS, NTP, syslog, WireGuard)."
      },
      {
        "title": "Transfer a quick file directly between two LAN hosts",
        "cmd": "# Receiver: nc -l 9000 > file.tar\n# Sender:   nc 192.168.1.20 9000 < file.tar",
        "output": "(streams raw bytes across LAN at full link speed)",
        "explanation": "Handy emergency fallback on trusted internal networks (unencrypted!)."
      }
    ],
    "tips": [
      "Use nc -zv for healthchecks inside minimal Docker images that lack curl."
    ],
    "pitfalls": [
      "Netcat traffic is completely unencrypted — never send credentials or secrets over plain nc."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Port open / connection succeeded."
      },
      {
        "code": 1,
        "meaning": "Connection refused, timed out, or error."
      }
    ],
    "related": [
      "ss",
      "curl",
      "ping",
      "dig"
    ]
  },
  {
    "id": "systemctl",
    "name": "systemctl",
    "level": "advanced",
    "category": "System & Debugging",
    "summary": "Start, stop, reload, inspect, and enable systemd background services.",
    "description": "On almost every modern Linux distribution (Ubuntu, Debian, Fedora, RHEL, Arch), systemd manages boot and background daemons. systemctl is your control plane for starting services, checking crash status, enabling boot persistence, and reloading configurations.",
    "syntax": "systemctl [COMMAND] [UNIT]",
    "arguments": [
      {
        "token": "COMMAND",
        "desc": "Action: status, start, stop, restart, reload, enable, disable, list-units."
      },
      {
        "token": "[UNIT]",
        "desc": "Service name (e.g., nginx or ssh.service — .service is optional)."
      }
    ],
    "flags": [
      {
        "flag": "--now",
        "desc": "With enable/disable, also start or stop the service immediately."
      },
      {
        "flag": "--failed",
        "desc": "Show only services currently in a failed state."
      },
      {
        "flag": "--user",
        "desc": "Manage user-level services without needing sudo."
      },
      {
        "flag": "-l, --full",
        "desc": "Do not truncate long status/log lines."
      }
    ],
    "examples": [
      {
        "title": "Inspect health, PID, memory, and recent logs of a service",
        "cmd": "systemctl status nginx",
        "output": "● nginx.service - A high performance web server\n   Active: active (running) since Wed 2026-12-25 08:00:00 UTC\n   Main PID: 1024 (nginx)",
        "explanation": "Always check status first before blindly restarting a broken daemon."
      },
      {
        "title": "Enable a service on boot AND start it right now",
        "cmd": "sudo systemctl enable --now docker",
        "output": "Created symlink .../docker.service",
        "explanation": "--now saves running a separate systemctl start command."
      },
      {
        "title": "Find every failed unit on a server",
        "cmd": "systemctl --failed",
        "output": "UNIT            LOAD   ACTIVE SUB    DESCRIPTION\n● app.service   loaded failed failed Web API",
        "explanation": "Fastest post-reboot or post-incident triage command."
      },
      {
        "title": "Reload config safely without dropping active connections",
        "cmd": "sudo systemctl reload nginx",
        "output": "(signals nginx to re-read config with zero downtime)",
        "explanation": "Always check syntax first (nginx -t), then prefer reload over restart."
      },
      {
        "title": "List all currently running services",
        "cmd": "systemctl list-units --type=service --state=running",
        "output": "UNIT          LOAD   ACTIVE SUB     DESCRIPTION\nnginx.service loaded active running A high performance web server",
        "explanation": "Great audit command when taking over an unfamiliar Linux server."
      },
      {
        "title": "Apply edits after changing a .service unit file",
        "cmd": "sudo systemctl daemon-reload && sudo systemctl restart app.service",
        "output": "(reloads unit definitions and restarts service)",
        "explanation": "Without daemon-reload, systemd keeps executing the old cached unit file."
      }
    ],
    "tips": [
      "After editing any .service unit file, always run sudo systemctl daemon-reload so systemd reads your changes.",
      "Prefer reload over restart when supported (nginx, sshd) to avoid dropping live users."
    ],
    "pitfalls": [
      "Remember systemctl enable alone does NOT start the service right away unless you add --now."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Action succeeded / service is active."
      },
      {
        "code": 3,
        "meaning": "Service is inactive (stopped)."
      },
      {
        "code": 4,
        "meaning": "No such unit found."
      }
    ],
    "related": [
      "journalctl",
      "ps",
      "kill",
      "ss"
    ]
  },
  {
    "id": "journalctl",
    "name": "journalctl",
    "level": "advanced",
    "category": "System & Debugging",
    "summary": "Query, filter, and tail structured systemd logs across services and boots.",
    "description": "journalctl searches the binary systemd journal with rich filtering by service unit, time window, severity level, and boot cycle. It makes debugging crashes across reboots dramatically cleaner than digging through scattered text logs.",
    "syntax": "journalctl [OPTION]...",
    "arguments": [
      {
        "token": "No arguments",
        "desc": "Opens the entire journal inside a pager starting from the oldest entry."
      }
    ],
    "flags": [
      {
        "flag": "-u UNIT",
        "desc": "Show logs strictly from the named systemd unit (e.g., -u nginx)."
      },
      {
        "flag": "-f, --follow",
        "desc": "Stream new log entries live as they arrive."
      },
      {
        "flag": "-n N",
        "desc": "Show the last N log entries."
      },
      {
        "flag": "-p err",
        "desc": "Filter by priority: emerg, alert, crit, err, warning, notice, info, debug."
      },
      {
        "flag": "--since \"TIME\"",
        "desc": "Filter by relative or absolute time (e.g., \"1 hour ago\", \"today\")."
      },
      {
        "flag": "-b / -b -1",
        "desc": "Current boot (-b) or previous boot (-b -1, huge for crash diagnosis!)."
      },
      {
        "flag": "-xe",
        "desc": "Jump to the end with extra explanatory troubleshooting text."
      }
    ],
    "examples": [
      {
        "title": "Tail recent logs for a single service",
        "cmd": "journalctl -u nginx -n 50 -f",
        "output": "Dec 25 09:20:11 prod systemd[1]: Started nginx.service.",
        "explanation": "Combines unit filter, last 50 lines, and live follow."
      },
      {
        "title": "Investigate errors from the previous boot after a crash",
        "cmd": "journalctl -b -1 -p err",
        "output": "Dec 24 23:58:42 prod kernel: Out of memory: Killed process 2910",
        "explanation": "Reveals why a server rebooted or panicked before it came back up."
      },
      {
        "title": "See everything logged in the last 15 minutes",
        "cmd": "journalctl --since \"15 min ago\" --no-pager",
        "output": "(prints plain timestamped logs without paging)",
        "explanation": "--no-pager is great when piping journal output into grep or jq."
      },
      {
        "title": "Filter logs inside an exact date/time window",
        "cmd": "journalctl --since \"2026-12-25 09:00\" --until \"2026-12-25 10:00\"",
        "output": "Dec 25 09:12:04 prod app[4821]: ERROR DB timeout",
        "explanation": "Pairs seamlessly with incident alerts to isolate the exact outage window."
      },
      {
        "title": "Export logs as structured JSON for jq filtering",
        "cmd": "journalctl -u nginx -n 5 -o json-pretty",
        "output": "{\n  \"UNIT\": \"nginx.service\",\n  \"MESSAGE\": \"Started nginx.service.\"\n}",
        "explanation": "Lets you query systemd metadata (_PID, PRIORITY, _HOSTNAME) accurately."
      },
      {
        "title": "Reclaim disk space by pruning old journal logs",
        "cmd": "sudo journalctl --vacuum-time=14d",
        "output": "Vacuuming done, freed 1.8G of archived journals.",
        "explanation": "Safely trims archived journals older than 14 days (also supports --vacuum-size=500M)."
      }
    ],
    "tips": [
      "Check how much disk the journal consumes with journalctl --disk-usage."
    ],
    "pitfalls": [
      "Non-admin users only see their own logs unless added to the systemd-journal or adm group (or using sudo)."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Logs displayed."
      },
      {
        "code": 1,
        "meaning": "Invalid option or unreadable journal."
      }
    ],
    "related": [
      "systemctl",
      "tail",
      "grep",
      "dmesg"
    ]
  },
  {
    "id": "lsof",
    "name": "lsof",
    "level": "advanced",
    "category": "System & Debugging",
    "summary": "List open files, listening network ports, and which process holds a lock.",
    "description": "In Linux, \"everything is a file\" — regular files, directories, sockets, and pipes. lsof reveals which process is locking a file, preventing a USB unmount, holding a deleted multi-GB log open, or listening on a specific TCP port.",
    "syntax": "lsof [OPTION]...",
    "arguments": [
      {
        "token": "[FILE]",
        "desc": "List every process currently holding that specific file open."
      }
    ],
    "flags": [
      {
        "flag": "-i :PORT",
        "desc": "Find processes using a specific TCP/UDP port (e.g., -i :3000)."
      },
      {
        "flag": "-u USER",
        "desc": "Show open files belonging to USER."
      },
      {
        "flag": "-p PID",
        "desc": "Show every file and socket opened by PID."
      },
      {
        "flag": "+D DIR",
        "desc": "Recursively find processes holding files open inside DIR."
      },
      {
        "flag": "+L1",
        "desc": "Show unlinked (deleted) files still taking disk space because a process keeps them open!"
      },
      {
        "flag": "-nP",
        "desc": "Skip DNS and port-name resolution for instant speed."
      }
    ],
    "examples": [
      {
        "title": "Find what is blocking port 3000",
        "cmd": "sudo lsof -nP -i :3000",
        "output": "COMMAND  PID USER   FD   TYPE DEVICE SIZE/OFF NODE NAME\nnode    4821 alex   19u  IPv6  41234      0t0  TCP *:3000 (LISTEN)",
        "explanation": "Quickly gives you the PID so you can inspect or stop it."
      },
      {
        "title": "Hunt down \"ghost\" disk space from deleted open logs",
        "cmd": "sudo lsof +L1",
        "output": "nginx  1024 www-data  7w  REG  8,1  12845056000  0  /var/log/access.log (deleted)",
        "explanation": "Restarting or reloading that process immediately frees the hidden 12 GB!"
      },
      {
        "title": "Find which process prevents unmounting a USB drive or volume",
        "cmd": "sudo lsof +D /mnt/usb",
        "output": "COMMAND  PID USER  FD   TYPE DEVICE NAME\nbash    3102 alex  cwd  DIR  8,17   /mnt/usb",
        "explanation": "Usually a shell or background app still has cwd or an open file inside the mount."
      },
      {
        "title": "Show every file and socket held open by one specific PID",
        "cmd": "sudo lsof -nP -p 4821",
        "output": "node 4821 alex 19u IPv6 TCP *:3000 (LISTEN)\nnode 4821 alex 20w REG /var/log/app.log",
        "explanation": "Reveals config files, logs, and remote TCP peers of a single process."
      },
      {
        "title": "List all listening TCP ports without needing netstat",
        "cmd": "sudo lsof -nP -iTCP -sTCP:LISTEN",
        "output": "sshd  812 root  3u  IPv4 TCP *:22 (LISTEN)",
        "explanation": "Cross-platform alternative to ss -ltnp that works identically on macOS too!"
      },
      {
        "title": "Check open files belonging to a specific user",
        "cmd": "sudo lsof -u www-data | head -n 10",
        "output": "nginx 1024 www-data 7w REG /var/log/nginx/access.log",
        "explanation": "Helps audit what resources a service account actively touches."
      }
    ],
    "tips": [
      "Always include -nP to prevent lsof from hanging while resolving slow reverse DNS lookups."
    ],
    "pitfalls": [
      "Running lsof with no filters prints thousands of lines — always narrow with -i, -p, -u, or a path."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Matches found and listed."
      },
      {
        "code": 1,
        "meaning": "No matching open files found."
      }
    ],
    "related": [
      "ss",
      "ps",
      "kill",
      "du"
    ]
  },
  {
    "id": "strace",
    "name": "strace",
    "level": "advanced",
    "category": "System & Debugging",
    "summary": "Trace every system call and signal a program makes to the Linux kernel.",
    "description": "When logs are empty and an app crashes mysteriously with no clue, strace gives you X-ray vision. It logs every file opened, permission check failed, network socket connected, and signal received — letting you diagnose closed-source binaries in seconds.",
    "syntax": "strace [OPTION]... COMMAND | -p PID",
    "arguments": [
      {
        "token": "COMMAND",
        "desc": "Program to launch and trace from startup."
      },
      {
        "token": "-p PID",
        "desc": "Attach to an already running process (Ctrl+C detaches cleanly)."
      }
    ],
    "flags": [
      {
        "flag": "-e trace=SPEC",
        "desc": "Filter syscall groups: file, network, process, openat, read,write."
      },
      {
        "flag": "-f",
        "desc": "Follow forked child processes and threads too."
      },
      {
        "flag": "-c",
        "desc": "Print a summary table of syscall counts and time spent."
      },
      {
        "flag": "-T",
        "desc": "Show the exact time taken by each individual syscall."
      },
      {
        "flag": "-s N",
        "desc": "Capture up to N characters of string arguments (default 32)."
      },
      {
        "flag": "-o FILE",
        "desc": "Write trace output to FILE so it does not mix with app stdout."
      }
    ],
    "examples": [
      {
        "title": "Discover which config file a program is trying to open",
        "cmd": "strace -e trace=openat ls /nonexistent",
        "output": "openat(AT_FDCWD, \"/nonexistent\", O_RDONLY|O_NONBLOCK|O_CLOEXEC|O_DIRECTORY) = -1 ENOENT",
        "explanation": "Instantly surfaces missing paths (ENOENT) and permission errors (EACCES)."
      },
      {
        "title": "Profile which syscalls eat the most time",
        "cmd": "strace -c find . -maxdepth 2 > /dev/null",
        "output": "% time   seconds  usecs/call  calls  syscall\n 42.10  0.001204          12    100  getdents64",
        "explanation": "Great starting point for diagnosing unexpectedly slow CLI tools."
      },
      {
        "title": "Trace only network syscalls (connect, send, recv)",
        "cmd": "strace -e trace=network curl -s https://example.com > /dev/null",
        "output": "socket(AF_INET, SOCK_STREAM, IPPROTO_TCP) = 3\nconnect(3, {sa_family=AF_INET, sin_port=htons(443)...}, 16) = 0",
        "explanation": "Quickly reveals DNS failures, firewall drops, and IPv4/IPv6 fallback delays."
      },
      {
        "title": "Follow child processes spawned by a launcher script",
        "cmd": "strace -f -e trace=execve ./start.sh",
        "output": "[pid 5412] execve(\"/usr/bin/node\", [\"node\", \"server.js\"], ...)",
        "explanation": "-f follows forks and execve shows every binary launched under the hood."
      },
      {
        "title": "Capture full string contents instead of truncating at 32 chars",
        "cmd": "strace -s 256 -e trace=write -p 4821",
        "output": "write(2, \"Error: ECONNREFUSED 127.0.0.1:5432\\n\", 36) = 36",
        "explanation": "-s 256 lets you read complete error messages written by silent or stuck daemons."
      },
      {
        "title": "Save a noisy trace cleanly into a file for analysis",
        "cmd": "strace -o /tmp/app.trace -T my-command",
        "output": "(writes full timed syscall trace to /tmp/app.trace)",
        "explanation": "Keeps app stdout clean while recording microsecond timing for every kernel call."
      }
    ],
    "tips": [
      "Attach to a hung process with strace -p PID -T to see the exact syscall it is stuck waiting on."
    ],
    "pitfalls": [
      "strace adds significant runtime overhead — never leave it attached indefinitely on high-throughput production services."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Traced command exited normally."
      },
      {
        "code": 1,
        "meaning": "Attach error or insufficient ptrace permissions."
      }
    ],
    "related": [
      "lsof",
      "ps",
      "journalctl",
      "systemctl"
    ]
  },
  {
    "id": "crontab",
    "name": "crontab",
    "level": "advanced",
    "category": "Automation & Sessions",
    "summary": "Schedule recurring background scripts using classic 5-field cron expressions.",
    "description": "crontab manages per-user scheduled tasks run automatically by the cron daemon. Every entry uses five time fields — minute, hour, day-of-month, month, day-of-week — followed by the command to run.",
    "syntax": "crontab [-u USER] [-e | -l | -r]",
    "arguments": [
      {
        "token": "5 time fields",
        "desc": "min(0-59) hour(0-23) dom(1-31) mon(1-12) dow(0-7, 0/7=Sun) command"
      }
    ],
    "flags": [
      {
        "flag": "-e",
        "desc": "Edit your crontab in your default editor ($EDITOR) with syntax validation on save."
      },
      {
        "flag": "-l",
        "desc": "List all currently scheduled cron jobs."
      },
      {
        "flag": "-r",
        "desc": "REMOVE your entire crontab! (Use with extreme caution.)"
      },
      {
        "flag": "-u USER",
        "desc": "View or edit another user’s crontab (requires sudo)."
      }
    ],
    "examples": [
      {
        "title": "Run a backup every night at 02:30 AM and log output",
        "cmd": "30 2 * * * /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1",
        "output": "(scheduled inside crontab -e)",
        "explanation": "Redirecting both stdout and stderr ensures failures are never lost."
      },
      {
        "title": "Run a health check every 5 minutes",
        "cmd": "*/5 * * * * /home/alex/scripts/healthcheck.sh",
        "output": "(runs at :00, :05, :10, :15, ...)",
        "explanation": "*/5 means \"every 5th minute\". Also supports @daily, @hourly, and @reboot."
      },
      {
        "title": "Safely inspect existing cron jobs",
        "cmd": "crontab -l",
        "output": "0 9 * * 1-5 /usr/local/bin/daily-report.sh",
        "explanation": "Always back up with crontab -l > cron.bak before major edits."
      },
      {
        "title": "Run a cleanup task once on every server reboot",
        "cmd": "@reboot /usr/local/bin/warm-cache.sh",
        "output": "(executes automatically after boot)",
        "explanation": "Human-friendly shortcuts include @reboot, @daily, @hourly, @weekly, and @monthly."
      },
      {
        "title": "Run a report every weekday morning at 9:00 AM",
        "cmd": "0 9 * * 1-5 /home/alex/scripts/report.sh",
        "output": "(runs Mon–Fri at 09:00)",
        "explanation": "Ranges like 1-5 (Mon–Fri) or lists like 1,15 (1st and 15th) keep schedules expressive."
      },
      {
        "title": "Back up your crontab before making edits",
        "cmd": "crontab -l > ~/crontab.bak",
        "output": "(saves full copy safely to ~/crontab.bak)",
        "explanation": "Protects against accidentally typing crontab -r instead of crontab -e!"
      }
    ],
    "tips": [
      "Use full absolute paths (like /usr/bin/python3) in cron jobs because cron runs with a minimal $PATH."
    ],
    "pitfalls": [
      "-r is right next to -e on the keyboard and deletes your entire crontab without asking! Always back it up first.",
      "Percent signs (%) inside cron commands are treated as newlines unless escaped as \\%."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Crontab updated or listed."
      },
      {
        "code": 1,
        "meaning": "No crontab for user or syntax error."
      }
    ],
    "related": [
      "systemctl",
      "rsync",
      "tee",
      "date"
    ]
  },
  {
    "id": "tmux",
    "name": "tmux",
    "level": "advanced",
    "category": "Automation & Sessions",
    "summary": "Multiplex persistent terminal sessions, split panes, and survive SSH disconnects.",
    "description": "tmux lets you keep long-running commands alive on a remote server even if your laptop sleeps or Wi-Fi drops. Organize work into named sessions, tabbed windows, and split panes — detach anytime and reattach right where you left off.",
    "syntax": "tmux [new -s NAME | attach -t NAME | ls | kill-session -t NAME]",
    "arguments": [
      {
        "token": "new -s NAME",
        "desc": "Start a new named session."
      },
      {
        "token": "attach -t NAME",
        "desc": "Reconnect to an existing detached session."
      },
      {
        "token": "ls",
        "desc": "List all active tmux sessions."
      }
    ],
    "flags": [
      {
        "flag": "Ctrl+b d",
        "desc": "Detach from current session (keeps everything running in background!)."
      },
      {
        "flag": "Ctrl+b c",
        "desc": "Create a new window (tab)."
      },
      {
        "flag": "Ctrl+b % / \"",
        "desc": "Split pane vertically (%) or horizontally (\")."
      },
      {
        "flag": "Ctrl+b Arrows",
        "desc": "Move focus between panes."
      },
      {
        "flag": "Ctrl+b [",
        "desc": "Enter scroll/copy mode (press q to exit)."
      },
      {
        "flag": "Ctrl+b z",
        "desc": "Zoom/unzoom the active pane to full screen."
      }
    ],
    "examples": [
      {
        "title": "Start a named session for a database migration",
        "cmd": "tmux new -s migrate",
        "output": "(opens persistent tmux session named \"migrate\")",
        "explanation": "Press Ctrl+b then d to detach safely while the migration keeps running."
      },
      {
        "title": "List and reattach after reconnecting over SSH",
        "cmd": "tmux ls && tmux attach -t migrate",
        "output": "migrate: 1 windows (created Wed Dec 25 10:00:00 2026)",
        "explanation": "Brings back your exact terminal state, scrollback, and running processes."
      },
      {
        "title": "Kill a finished or stuck tmux session cleanly",
        "cmd": "tmux kill-session -t migrate",
        "output": "(terminates session \"migrate\" and its panes)",
        "explanation": "Keeps your session list tidy once maintenance tasks finish."
      },
      {
        "title": "Rename an active session or window for clarity",
        "cmd": "tmux rename-session -t 0 api-logs",
        "output": "(renames default session \"0\" to \"api-logs\")",
        "explanation": "Descriptive names make switching between multiple servers effortless."
      },
      {
        "title": "Attach if a session exists, or create it automatically if not",
        "cmd": "tmux new -A -s work",
        "output": "(resumes \"work\" or starts it fresh)",
        "explanation": "The -A flag is ideal for SSH login aliases so you land inside one persistent workspace."
      },
      {
        "title": "Send a command straight into an existing tmux session",
        "cmd": "tmux send-keys -t api-logs \"tail -f logs/error.log\" Enter",
        "output": "(types and executes command remotely in pane 0)",
        "explanation": "Handy for scripting multi-pane dev environments automatically."
      }
    ],
    "tips": [
      "Prefix key defaults to Ctrl+b (release both keys, then press the action key like d or %).",
      "Enable mouse scrolling by adding \"set -g mouse on\" to ~/.tmux.conf."
    ],
    "pitfalls": [
      "Typing exit closes the active pane/shell permanently; use Ctrl+b then d to detach without stopping processes."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Session action succeeded."
      },
      {
        "code": 1,
        "meaning": "No server running or target session not found."
      }
    ],
    "related": [
      "ssh",
      "ps",
      "tail"
    ]
  },
  {
    "id": "dd",
    "name": "dd",
    "level": "advanced",
    "category": "Automation & Sessions",
    "summary": "Perform low-level block-by-block copying for disk images, ISOs, and test files.",
    "description": "dd copies raw bytes between files or block devices without interpreting filesystem structures. Use it to flash bootable Linux ISOs to USB drives, benchmark disk write speed, generate random key material, or create fixed-size swap/test files.",
    "syntax": "dd if=INPUT of=OUTPUT [bs=SIZE] [count=N] [status=progress]",
    "arguments": [
      {
        "token": "if=FILE",
        "desc": "Input file or device (defaults to stdin)."
      },
      {
        "token": "of=FILE",
        "desc": "Output file or device (defaults to stdout)."
      },
      {
        "token": "bs=BYTES",
        "desc": "Block size read/written per operation (e.g., 4M for USB drives)."
      },
      {
        "token": "count=N",
        "desc": "Stop after copying N blocks."
      }
    ],
    "flags": [
      {
        "flag": "status=progress",
        "desc": "Show live bytes copied and transfer speed."
      },
      {
        "flag": "conv=fsync",
        "desc": "Ensure all cached writes are physically flushed to disk before exiting."
      },
      {
        "flag": "oflag=direct",
        "desc": "Bypass OS page cache for realistic disk write benchmarks."
      }
    ],
    "examples": [
      {
        "title": "Create a 100 MB empty test file quickly",
        "cmd": "dd if=/dev/zero of=testfile.bin bs=1M count=100 status=progress",
        "output": "104857600 bytes (105 MB) copied, 0.11 s, 950 MB/s",
        "explanation": "Useful for testing upload limits or network throughput."
      },
      {
        "title": "Flash a Linux ISO to a USB stick (triple-check /dev/sdX!)",
        "cmd": "sudo dd if=ubuntu.iso of=/dev/sdX bs=4M status=progress conv=fsync",
        "output": "(writes bootable ISO directly to block device)",
        "explanation": "Always confirm the exact target drive with lsblk first!"
      },
      {
        "title": "Benchmark sequential disk write speed",
        "cmd": "dd if=/dev/zero of=bench.tmp bs=64M count=8 oflag=direct status=progress && rm bench.tmp",
        "output": "536870912 bytes (537 MB) copied, 0.92 s, 584 MB/s",
        "explanation": "oflag=direct bypasses RAM cache so you measure real storage throughput."
      },
      {
        "title": "Generate 32 bytes of random data for a secret/key file",
        "cmd": "dd if=/dev/urandom of=secret.bin bs=32 count=1 status=none",
        "output": "(writes 32 cryptographically strong random bytes)",
        "explanation": "/dev/urandom draws from the kernel entropy pool safely without blocking."
      },
      {
        "title": "Back up a disk partition into a compressed image",
        "cmd": "sudo dd if=/dev/sdX1 bs=4M status=progress | gzip > partition.img.gz",
        "output": "(streams raw partition blocks directly through gzip)",
        "explanation": "Piping into gzip cuts backup image size drastically on drives with free space."
      },
      {
        "title": "Zero out the first 1 MB of a USB stick to wipe old partition tables",
        "cmd": "sudo dd if=/dev/zero of=/dev/sdX bs=1M count=1 conv=fsync",
        "output": "(clears MBR/GPT header; triple-check /dev/sdX with lsblk!)",
        "explanation": "Useful before re-partitioning a stubborn USB drive."
      }
    ],
    "tips": [
      "dd is nicknamed \"disk destroyer\" for a reason — always double-check if= vs of= with lsblk before running with sudo."
    ],
    "pitfalls": [
      "Writing to /dev/sda instead of /dev/sdb immediately wipes your OS drive with zero confirmation prompt!"
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Copy completed cleanly."
      },
      {
        "code": 1,
        "meaning": "I/O error, missing input, or permission denied."
      }
    ],
    "related": [
      "df",
      "du",
      "cp"
    ]
  },
  {
    "id": "trap",
    "name": "trap",
    "level": "advanced",
    "category": "Automation & Sessions",
    "summary": "Catch shell signals (EXIT, INT, TERM) to run automatic cleanup in Bash scripts.",
    "description": "trap is a shell builtin that registers a cleanup command whenever a script receives a signal or exits — whether cleanly, from an error, or via Ctrl+C. It prevents leftover temporary files, dangling lockfiles, and broken partial states.",
    "syntax": "trap [COMMAND] [SIGNAL...]",
    "arguments": [
      {
        "token": "COMMAND",
        "desc": "Function name or command string to run when SIGNAL arrives."
      },
      {
        "token": "SIGNAL...",
        "desc": "Signals such as EXIT, ERR, INT (Ctrl+C), or TERM."
      }
    ],
    "flags": [
      {
        "flag": "-p",
        "desc": "Display currently registered signal traps."
      },
      {
        "flag": "-l",
        "desc": "List all signal names recognized by your shell."
      }
    ],
    "examples": [
      {
        "title": "Auto-delete a temp directory on exit or Ctrl+C",
        "cmd": "tmpdir=$(mktemp -d)\ntrap 'rm -rf \"$tmpdir\"' EXIT",
        "output": "(tmpdir is guaranteed to be removed when script ends)",
        "explanation": "EXIT fires for normal completion, set -e errors, and most interruptions."
      },
      {
        "title": "Gracefully handle Ctrl+C inside a long loop",
        "cmd": "trap 'echo \"Stopping cleanly...\"; exit 130' INT",
        "output": "^CStopping cleanly...",
        "explanation": "Lets scripts flush state and exit with standard status 130 (128 + SIGINT=2)."
      },
      {
        "title": "Combine with strict mode for resilient Bash scripts",
        "cmd": "set -euo pipefail\ntrap 'echo \"Failed at line $LINENO\" >&2' ERR",
        "output": "Failed at line 14",
        "explanation": "Immediately tells you which line failed when an automated job breaks."
      },
      {
        "title": "Remove a lockfile automatically to prevent stuck cron jobs",
        "cmd": "lock=/tmp/job.lock\ntrap 'rm -f \"$lock\"' EXIT INT TERM",
        "output": "(lockfile removed on clean exit, Ctrl+C, or kill)",
        "explanation": "Ensures the next scheduled run never stays blocked by a stale lock."
      },
      {
        "title": "Inspect all currently registered traps",
        "cmd": "trap -p",
        "output": "trap -- 'rm -rf \"$tmpdir\"' EXIT",
        "explanation": "Helpful when debugging sourced scripts or shell initialization files."
      },
      {
        "title": "Reset a trap back to default behavior",
        "cmd": "trap - INT",
        "output": "(restores standard Ctrl+C termination)",
        "explanation": "Passing - clears a custom handler once a critical section completes."
      }
    ],
    "tips": [
      "Use single quotes around the trap action when you want variables like $LINENO evaluated at failure time, not registration time."
    ],
    "pitfalls": [
      "SIGKILL (kill -9) can never be trapped by any program or script."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Trap registered or listed."
      },
      {
        "code": 1,
        "meaning": "Invalid signal name."
      }
    ],
    "related": [
      "kill",
      "rm",
      "echo",
      "crontab"
    ]
  },
  {
    "id": "ip",
    "name": "ip",
    "level": "advanced",
    "category": "Sync & Networking",
    "summary": "Inspect and manage network interfaces, IP addresses, routes, and ARP tables.",
    "description": "ip (from iproute2) is the modern Linux replacement for deprecated ifconfig and route commands. It gives crisp, color-coded, JSON-capable control over network cards, IPv4/IPv6 addresses, default gateways, and virtual Docker/VPN interfaces.",
    "syntax": "ip [OPTION] OBJECT {COMMAND}",
    "arguments": [
      {
        "token": "OBJECT",
        "desc": "Subsystem: addr (a), link (l), route (r), neigh (n)."
      },
      {
        "token": "COMMAND",
        "desc": "Action: show, add, del, set (defaults to show)."
      }
    ],
    "flags": [
      {
        "flag": "-br, --brief",
        "desc": "Compact one-line-per-interface summary table (super clean!)."
      },
      {
        "flag": "-c, --color",
        "desc": "Highlight interface states (UP/DOWN) and IP addresses in color."
      },
      {
        "flag": "-4 / -6",
        "desc": "Show only IPv4 or IPv6 addresses and routes."
      },
      {
        "flag": "-j, --json",
        "desc": "Output structured JSON (pipe directly into jq!)."
      }
    ],
    "examples": [
      {
        "title": "Quick compact overview of all interfaces and IPs",
        "cmd": "ip -br -c addr",
        "output": "lo     UNKNOWN  127.0.0.1/8 ::1/128\neth0   UP       192.168.1.42/24",
        "explanation": "Cleaner and easier to scan than the old ifconfig wall of text."
      },
      {
        "title": "Check your default gateway and routing table",
        "cmd": "ip route show",
        "output": "default via 192.168.1.1 dev eth0 proto dhcp\n192.168.1.0/24 dev eth0 proto kernel src 192.168.1.42",
        "explanation": "Immediately shows which interface and router handle outbound traffic."
      },
      {
        "title": "Ask Linux which interface and IP will reach a destination",
        "cmd": "ip route get 1.1.1.1",
        "output": "1.1.1.1 via 192.168.1.1 dev eth0 src 192.168.1.42",
        "explanation": "Invaluable when debugging dual-NIC servers, VPNs, or Docker bridges."
      },
      {
        "title": "Inspect link status, MTU, and MAC addresses",
        "cmd": "ip -br link",
        "output": "lo     UNKNOWN  00:00:00:00:00:00\neth0   UP       52:54:00:12:34:56",
        "explanation": "Reveals if a cable is unplugged or interface is administratively DOWN."
      },
      {
        "title": "Extract all IPv4 addresses cleanly as JSON via jq",
        "cmd": "ip -j -4 addr | jq -r \".[].addr_info[].local\"",
        "output": "127.0.0.1\n192.168.1.42",
        "explanation": "No fragile grep/awk parsing required!"
      },
      {
        "title": "View the local ARP/neighbor cache",
        "cmd": "ip neigh show",
        "output": "192.168.1.1 dev eth0 lladdr aa:bb:cc:dd:ee:ff REACHABLE",
        "explanation": "Confirms Layer-2 reachability to your router or nearby LAN hosts."
      }
    ],
    "tips": [
      "Short abbreviations work everywhere: ip a (addr), ip r (route), ip l (link), ip n (neigh)."
    ],
    "pitfalls": [
      "Changes made with ip addr add or ip route add are temporary and reset on reboot — persist via Netplan, NetworkManager, or systemd-networkd."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Command succeeded."
      },
      {
        "code": 1,
        "meaning": "Syntax error or invalid object/device."
      },
      {
        "code": 2,
        "meaning": "Kernel rejected the requested operation (e.g., missing sudo)."
      }
    ],
    "related": [
      "ss",
      "ping",
      "dig",
      "nc"
    ]
  },
  {
    "id": "lsblk",
    "name": "lsblk",
    "level": "advanced",
    "category": "System & Debugging",
    "summary": "List all block devices, partitions, sizes, filesystems, and mount points as a tree.",
    "description": "lsblk (\"list block devices\") gives a crystal-clear tree of every physical SSD/NVMe, USB stick, partition, LVM volume, and loop device — including unmounted drives that df hides. Always run it before formatting, mounting, or running dd!",
    "syntax": "lsblk [OPTION]... [DEVICE]",
    "arguments": [
      {
        "token": "[DEVICE]",
        "desc": "Optional device path (e.g., /dev/nvme0n1) to inspect exclusively."
      }
    ],
    "flags": [
      {
        "flag": "-f, --fs",
        "desc": "Show filesystem type (ext4, vfat), label, UUID, and available space."
      },
      {
        "flag": "-o COLS",
        "desc": "Pick custom columns (NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT,MODEL)."
      },
      {
        "flag": "-J, --json",
        "desc": "Emit JSON output for scripting with jq."
      },
      {
        "flag": "-d, --nodeps",
        "desc": "Show only whole physical disks without nested partitions."
      }
    ],
    "examples": [
      {
        "title": "Show disks, partitions, filesystems, and UUIDs",
        "cmd": "lsblk -f",
        "output": "NAME        FSTYPE LABEL UUID                                 MOUNTPOINTS\nnvme0n1\n├─nvme0n1p1 vfat         A1B2-C3D4                            /boot/efi\n└─nvme0n1p2 ext4         8c4f...                              /",
        "explanation": "Gives you the exact UUID needed when editing /etc/fstab."
      },
      {
        "title": "Identify a newly plugged USB drive safely",
        "cmd": "lsblk -o NAME,SIZE,MODEL,TRAN,MOUNTPOINTS",
        "output": "NAME  SIZE MODEL          TRAN MOUNTPOINTS\nsdb  29.3G SanDisk Ultra  usb  /media/usb",
        "explanation": "Seeing TRAN=usb and MODEL saves you from wiping the wrong disk with dd!"
      },
      {
        "title": "Show physical disks only (hide partitions)",
        "cmd": "lsblk -d -o NAME,SIZE,ROTA,MODEL",
        "output": "NAME    SIZE ROTA MODEL\nnvme0n1 512G    0 Samsung SSD\nsda       2T    1 WD Red",
        "explanation": "ROTA=0 indicates SSD/NVMe; ROTA=1 indicates spinning HDD."
      },
      {
        "title": "Inspect a single drive in detail",
        "cmd": "lsblk /dev/nvme0n1",
        "output": "(displays only nvme0n1 and its child partitions)",
        "explanation": "Filters out snap loop devices and unrelated storage."
      },
      {
        "title": "Exclude noisy squashfs loop mounts",
        "cmd": "lsblk -e7",
        "output": "(hides major device 7 — loop devices)",
        "explanation": "Super useful on Ubuntu systems with many Snap packages."
      },
      {
        "title": "Export disk layout as JSON for inventory scripts",
        "cmd": "lsblk -J -d -o NAME,SIZE,MODEL | jq \".blockdevices\"",
        "output": "[{\"name\":\"nvme0n1\",\"size\":\"512G\",\"model\":\"Samsung SSD\"}]",
        "explanation": "Clean structured hardware inventory in one line."
      }
    ],
    "tips": [
      "Always run lsblk -e7 right before using mount, mkfs, or dd so you never mix up /dev/sda and /dev/sdb."
    ],
    "pitfalls": [
      "Remember lsblk shows device sizes and mount points — for file-level folder sizes inside a disk, use du."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Block devices listed."
      },
      {
        "code": 1,
        "meaning": "Specified device not found."
      }
    ],
    "related": [
      "mount",
      "df",
      "dd",
      "du"
    ]
  },
  {
    "id": "mount",
    "name": "mount",
    "level": "advanced",
    "category": "System & Debugging",
    "summary": "Attach disks, partitions, ISOs, or network shares into the Linux directory tree.",
    "description": "Linux has no drive letters like C: or D:. Instead, mount attaches any storage device or filesystem image onto an empty directory (mount point). Always unmount cleanly with umount before removing physical drives.",
    "syntax": "mount [OPTION] DEVICE MOUNTPOINT",
    "arguments": [
      {
        "token": "DEVICE",
        "desc": "Block device (/dev/sdb1), ISO file, or UUID=... to attach."
      },
      {
        "token": "MOUNTPOINT",
        "desc": "Existing directory where the filesystem will appear."
      }
    ],
    "flags": [
      {
        "flag": "-t TYPE",
        "desc": "Specify filesystem type (ext4, vfat, ntfs, iso9660, nfs)."
      },
      {
        "flag": "-o OPTS",
        "desc": "Comma-separated mount options (ro, loop, noexec, uid=1000)."
      },
      {
        "flag": "-a",
        "desc": "Mount everything listed in /etc/fstab (great test after editing fstab!)."
      },
      {
        "flag": "--bind",
        "desc": "Mirror one directory into a second path without copying data."
      }
    ],
    "examples": [
      {
        "title": "List all currently mounted real filesystems cleanly",
        "cmd": "findmnt -t ext4,xfs,vfat",
        "output": "TARGET    SOURCE         FSTYPE OPTIONS\n/         /dev/nvme0n1p2 ext4   rw,relatime",
        "explanation": "findmnt presents the same info as plain mount in a far cleaner tree."
      },
      {
        "title": "Mount a USB partition read/write",
        "cmd": "sudo mount /dev/sdb1 /mnt/usb",
        "output": "(USB files now accessible inside /mnt/usb)",
        "explanation": "Create /mnt/usb first with sudo mkdir -p /mnt/usb."
      },
      {
        "title": "Mount a disk or ISO image read-only to inspect contents",
        "cmd": "sudo mount -o ro,loop ubuntu.iso /mnt/iso",
        "output": "(exposes ISO contents cleanly at /mnt/iso)",
        "explanation": "ro guarantees zero accidental writes."
      },
      {
        "title": "Test /etc/fstab safely before rebooting",
        "cmd": "sudo mount -a",
        "output": "(exits silently if every fstab entry is valid)",
        "explanation": "Catching an fstab typo now prevents an emergency boot shell later!"
      },
      {
        "title": "Unmount a drive safely",
        "cmd": "sudo umount /mnt/usb",
        "output": "(flushes buffers and detaches /mnt/usb)",
        "explanation": "Note the spelling: umount (no \"n\" after u!)."
      },
      {
        "title": "Bind-mount a folder to another location",
        "cmd": "sudo mount --bind /srv/media /var/www/media",
        "output": "(both paths expose the exact same live directory)",
        "explanation": "Handy for chroots, SFTP jails, and exposing assets across paths."
      }
    ],
    "tips": [
      "Always use UUID=... from lsblk -f inside /etc/fstab instead of /dev/sdb1, because device names can shift across reboots!"
    ],
    "pitfalls": [
      "If umount says \"target is busy\", cd out of /mnt/usb and run sudo lsof +D /mnt/usb to see which process holds it open."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Filesystem mounted cleanly."
      },
      {
        "code": 32,
        "meaning": "Mount failure (wrong filesystem type, missing mountpoint, or bad options)."
      }
    ],
    "related": [
      "lsblk",
      "df",
      "lsof",
      "dd"
    ]
  },
  {
    "id": "watch",
    "name": "watch",
    "level": "advanced",
    "category": "Automation & Sessions",
    "summary": "Execute any command repeatedly at a set interval and highlight output changes live.",
    "description": "watch turns any static snapshot command (like ls, df, ss, or kubectl get pods) into a real-time live dashboard. With -d it visually highlights the exact characters that changed since the previous tick.",
    "syntax": "watch [OPTION]... COMMAND",
    "arguments": [
      {
        "token": "COMMAND",
        "desc": "Command (wrap pipelines in quotes so the whole pipeline re-runs)."
      }
    ],
    "flags": [
      {
        "flag": "-n SECS",
        "desc": "Refresh interval in seconds (default 2; supports decimals like -n 0.5)."
      },
      {
        "flag": "-d, --differences",
        "desc": "Highlight differences between consecutive updates."
      },
      {
        "flag": "-t, --no-title",
        "desc": "Hide the top header line showing interval and timestamp."
      },
      {
        "flag": "-g, --chgexit",
        "desc": "Exit automatically as soon as the output changes!"
      }
    ],
    "examples": [
      {
        "title": "Watch disk space updates with changed digits highlighted",
        "cmd": "watch -n 2 -d df -h /",
        "output": "(live refreshing full-screen df view; Ctrl+C to exit)",
        "explanation": "-d makes shrinking free space jump off the screen immediately."
      },
      {
        "title": "Monitor a pipeline (must quote the whole command!)",
        "cmd": "watch -n 1 \"ls -lh logs/ | tail -n 5\"",
        "output": "(re-runs the entire ls | tail pipeline every second)",
        "explanation": "Without quotes, only ls runs inside watch while tail runs once outside!"
      },
      {
        "title": "Wait for a file or status change and exit automatically",
        "cmd": "watch -g -n 2 \"ss -ltn | grep :8080\"",
        "output": "(exits the moment port 8080 starts or stops listening)",
        "explanation": "Great lightweight notification trigger during deploys."
      },
      {
        "title": "Track live memory usage cleanly without header clutter",
        "cmd": "watch -tn 1 free -h",
        "output": "(clean minimal refreshing RAM dashboard)",
        "explanation": "-t removes the top bar for compact tmux panes."
      },
      {
        "title": "Watch a growing file copy in real time",
        "cmd": "watch -n 1 -d ls -lh backup.tar.gz",
        "output": "(highlights exact byte size increase each second)",
        "explanation": "Handy when a command lacks its own progress bar."
      },
      {
        "title": "Monitor active TCP socket states",
        "cmd": "watch -n 2 \"ss -s\"",
        "output": "(tracks live established and timewait socket counts)",
        "explanation": "Instant incident dashboard without installing extra monitoring agents."
      }
    ],
    "tips": [
      "Combine watch inside a small tmux split pane to monitor logs/metrics while typing commands in another pane."
    ],
    "pitfalls": [
      "Always wrap commands containing pipes (|), &&, or redirection (>) in quotes so watch runs them on every refresh."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Exited cleanly (e.g., Ctrl+C or -g change triggered)."
      },
      {
        "code": 1,
        "meaning": "Invalid interval or option."
      }
    ],
    "related": [
      "tmux",
      "free",
      "df",
      "ss"
    ]
  },
  {
    "id": "nohup",
    "name": "nohup",
    "level": "advanced",
    "category": "Automation & Sessions",
    "summary": "Launch background jobs immune to hangup signals when you close your terminal or SSH.",
    "description": "Normal background commands die with SIGHUP when your SSH connection drops. nohup (\"no hang up\") disconnects the process from SIGHUP and redirects stdout/stderr to a log file so long-running scripts finish safely after you log out.",
    "syntax": "nohup COMMAND [ARG]... [&]",
    "arguments": [
      {
        "token": "COMMAND",
        "desc": "Command or script to keep running after logout."
      },
      {
        "token": "&",
        "desc": "Trailing ampersand puts the command into the background immediately."
      }
    ],
    "flags": [
      {
        "flag": "> app.log 2>&1",
        "desc": "Explicitly redirect stdout and stderr instead of using default nohup.out."
      },
      {
        "flag": "< /dev/null",
        "desc": "Detach stdin cleanly so SSH closes immediately without hanging."
      }
    ],
    "examples": [
      {
        "title": "Run a long script safely in the background with custom log",
        "cmd": "nohup ./backup.sh > backup.log 2>&1 < /dev/null &",
        "output": "[1] 5820",
        "explanation": "Detaches stdin, merges stderr into backup.log, and survives SSH disconnect."
      },
      {
        "title": "Capture the PID immediately for later monitoring",
        "cmd": "nohup python3 train.py > train.log 2>&1 & echo $! > train.pid",
        "output": "(saves background PID to train.pid)",
        "explanation": "$! expands to the PID of the most recently backgrounded process."
      },
      {
        "title": "Default invocation writing to nohup.out",
        "cmd": "nohup ./long-task.sh &",
        "output": "nohup: ignoring input and appending output to 'nohup.out'",
        "explanation": "If you skip redirection, all output lands in ./nohup.out automatically."
      },
      {
        "title": "Check whether your nohup job is still running",
        "cmd": "ps -p \"$(cat train.pid)\" -o pid,etime,cmd",
        "output": "  PID  ELAPSED CMD\n 5820 00:14:22 python3 train.py",
        "explanation": "Shows elapsed runtime cleanly from the saved PID."
      },
      {
        "title": "Follow live progress of a detached job",
        "cmd": "tail -f backup.log",
        "output": "(streams log lines written by the backgrounded process)",
        "explanation": "Press Ctrl+C anytime — stopping tail does NOT stop backup.sh!"
      },
      {
        "title": "Discard output entirely for silent daemons",
        "cmd": "nohup ./worker.sh >/dev/null 2>&1 &",
        "output": "(runs quietly without creating a huge nohup.out)",
        "explanation": "Use only when the app writes its own logs elsewhere."
      }
    ],
    "tips": [
      "For interactive long-lived sessions you want to reconnect to, prefer tmux; for permanent production services, use systemd!"
    ],
    "pitfalls": [
      "Forgetting the trailing & leaves nohup blocking your current terminal prompt."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Command completed (when run in foreground)."
      },
      {
        "code": 126,
        "meaning": "Command found but not executable."
      },
      {
        "code": 127,
        "meaning": "Command not found."
      }
    ],
    "related": [
      "tmux",
      "ps",
      "kill",
      "systemctl"
    ]
  },
  {
    "id": "openssl",
    "name": "openssl",
    "level": "advanced",
    "category": "System & Debugging",
    "summary": "Inspect SSL/TLS certificates, generate strong secrets, encrypt files, and hash data.",
    "description": "openssl is the ubiquitous cryptography toolkit preinstalled on nearly every Linux server. Even without memorizing its giant API, five everyday commands let you inspect remote HTTPS expiry dates, generate secure API keys, verify checksums, and check certificate chains.",
    "syntax": "openssl SUBCOMMAND [OPTION]...",
    "arguments": [
      {
        "token": "SUBCOMMAND",
        "desc": "Tool such as s_client, x509, rand, dgst, enc, or req."
      }
    ],
    "flags": [
      {
        "flag": "s_client -connect HOST:443",
        "desc": "Connect to a live TLS endpoint to inspect its certificate chain and protocol."
      },
      {
        "flag": "x509 -noout -dates",
        "desc": "Display certificate valid-from and expiration dates cleanly."
      },
      {
        "flag": "rand -hex N / -base64 N",
        "desc": "Generate N cryptographically random bytes encoded as hex or base64."
      },
      {
        "flag": "dgst -sha256",
        "desc": "Compute SHA-256 hash digests for verifying file integrity."
      }
    ],
    "examples": [
      {
        "title": "Check when a website’s HTTPS certificate expires",
        "cmd": "echo | openssl s_client -servername example.com -connect example.com:443 2>/dev/null | openssl x509 -noout -dates",
        "output": "notBefore=Jan 15 00:00:00 2026 GMT\nnotAfter=Jan 15 23:59:59 2027 GMT",
        "explanation": "Fastest way to audit TLS renewals from any server or CI check."
      },
      {
        "title": "Generate a strong 32-byte random API secret (hex)",
        "cmd": "openssl rand -hex 32",
        "output": "9f4a7c2e8b1d03f6... (64 hex chars)",
        "explanation": "Cryptographically secure — perfect for JWT secrets or webhook tokens."
      },
      {
        "title": "Generate a URL/env-friendly base64 password",
        "cmd": "openssl rand -base64 24",
        "output": "k8Q+3vR9mX2pL7wN1cT5yB4z...",
        "explanation": "Produces 24 bytes of randomness encoded as a compact password."
      },
      {
        "title": "Inspect details of a local PEM certificate file",
        "cmd": "openssl x509 -in cert.pem -noout -subject -issuer -enddate",
        "output": "subject=CN = example.com\nissuer=C = US, O = Let's Encrypt\nnotAfter=Jan 15 23:59:59 2027 GMT",
        "explanation": "Confirms domain name, issuer CA, and expiry before deploying."
      },
      {
        "title": "Compute a SHA-256 digest to verify a download",
        "cmd": "openssl dgst -sha256 backup.tar.gz",
        "output": "SHA256(backup.tar.gz)= e3b0c442...",
        "explanation": "Compare against published checksums to detect tampered files."
      },
      {
        "title": "Encrypt and decrypt a sensitive backup with AES-256",
        "cmd": "openssl enc -aes-256-cbc -pbkdf2 -salt -in secrets.txt -out secrets.enc",
        "output": "(prompts for passphrase and writes AES-256 encrypted file)",
        "explanation": "Add -d to decrypt back; -pbkdf2 uses modern secure key derivation."
      }
    ],
    "tips": [
      "Always pass -servername HOST (SNI) to s_client so multi-tenant servers return the right domain’s certificate!"
    ],
    "pitfalls": [
      "Never omit -pbkdf2 when encrypting with openssl enc — legacy key derivation is deprecated and weaker."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Operation succeeded."
      },
      {
        "code": 1,
        "meaning": "Verification, handshake, or syntax error."
      }
    ],
    "related": [
      "curl",
      "ssh",
      "ss",
      "dig"
    ]
  }
];
