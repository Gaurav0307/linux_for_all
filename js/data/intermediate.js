// 24 Essential Intermediate Linux Commands — Complete Reference Data (6 examples each)

export const INTERMEDIATE_COMMANDS = [
  {
    "id": "grep",
    "name": "grep",
    "level": "intermediate",
    "category": "Search & Text",
    "summary": "Search files and streams for lines matching text or regular expressions.",
    "description": "grep (\"Global Regular Expression Print\") is one of the highest-leverage tools in Linux. Use it to pinpoint errors inside gigabyte logs, search source code recursively across directories, filter command pipelines, or invert matches to hide noisy output.",
    "syntax": "grep [OPTION]... PATTERN [FILE]...",
    "arguments": [
      {
        "token": "PATTERN",
        "desc": "Literal string or regular expression to match."
      },
      {
        "token": "[FILE]...",
        "desc": "One or more files or directories (with -r). Reads stdin if omitted."
      }
    ],
    "flags": [
      {
        "flag": "-i, --ignore-case",
        "desc": "Match case-insensitively."
      },
      {
        "flag": "-r / -R",
        "desc": "Search directories recursively (-R also follows symlinks)."
      },
      {
        "flag": "-n, --line-number",
        "desc": "Prefix each matching line with its line number."
      },
      {
        "flag": "-v, --invert-match",
        "desc": "Select lines that do NOT match the pattern."
      },
      {
        "flag": "-c, --count",
        "desc": "Print only the count of matching lines per file."
      },
      {
        "flag": "-l, --files-with-matches",
        "desc": "Print only filenames that contain at least one match."
      },
      {
        "flag": "-E, --extended-regexp",
        "desc": "Enable extended regex syntax (+, ?, |, ())."
      },
      {
        "flag": "-F, --fixed-strings",
        "desc": "Treat pattern as literal plain text (faster and avoids regex escaping)."
      },
      {
        "flag": "-w, --word-regexp",
        "desc": "Match whole words only."
      },
      {
        "flag": "-C N / -A N / -B N",
        "desc": "Show N lines of Context, After, or Before each match."
      }
    ],
    "examples": [
      {
        "title": "Search logs with line numbers",
        "cmd": "grep -in \"error\" logs/error.log",
        "output": "1:2026-12-25 09:12:04 ERROR DB timeout\n2:2026-12-25 09:14:22 ERROR Retry failed\n3:2026-12-25 09:18:55 ERROR Disk quota\n4:2026-12-25 09:20:11 ERROR Connection reset",
        "explanation": "Combines -i (case-insensitive) and -n (line numbers) for instant triage.",
        "sandbox": true
      },
      {
        "title": "Exclude comments and blank lines from a config file",
        "cmd": "grep -Ev \"^#|^$\" /etc/ssh/sshd_config",
        "output": "Port 22\nPermitRootLogin no\nPasswordAuthentication no",
        "explanation": "Extended regex + invert (-v) reveals only active configuration directives."
      },
      {
        "title": "Search recursively and list matching filenames only",
        "cmd": "grep -rl \"TODO\" projects/",
        "output": "projects/web/app.js\nprojects/scripts/deploy.sh",
        "explanation": "-l is much cleaner when you only want to know which files mention a keyword."
      },
      {
        "title": "Count matching lines directly without piping to wc -l",
        "cmd": "grep -c \"ERROR\" logs/error.log",
        "output": "4",
        "explanation": "-c is shorter and faster than piping grep into wc -l.",
        "sandbox": true
      },
      {
        "title": "Match either of two keywords using extended regex",
        "cmd": "grep -E \"WARN|ERROR\" logs/app.log",
        "output": "2026-12-25 09:08:44 WARN Slow query 420ms",
        "explanation": "Pipe (|) inside quotes means logical OR under -E extended regex.",
        "sandbox": true
      },
      {
        "title": "Show 2 lines before and after every match for context",
        "cmd": "grep -C 2 \"Timeout\" app.log",
        "output": "09:11:58 INFO Query started\n09:12:04 ERROR Timeout\n09:12:05 INFO Closing socket",
        "explanation": "Context flags (-C, -B before, -A after) reveal what caused an error."
      }
    ],
    "tips": [
      "Use -F when searching for strings full of dots, brackets, or dollar signs (like IP addresses or error codes).",
      "Pass -C 3 around a log match to see the surrounding stack trace context."
    ],
    "pitfalls": [
      "Always quote patterns in single quotes so the shell does not expand *, ?, or $ before grep sees them.",
      "grep returns exit code 1 when no matches are found — not an error, just zero hits!"
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "One or more matching lines were found."
      },
      {
        "code": 1,
        "meaning": "No matching lines were found."
      },
      {
        "code": 2,
        "meaning": "An error occurred (invalid regex, missing file, permission denied)."
      }
    ],
    "related": [
      "find",
      "sed",
      "awk",
      "wc"
    ]
  },
  {
    "id": "find",
    "name": "find",
    "level": "intermediate",
    "category": "Search & Text",
    "summary": "Locate files and directories by name, type, size, age, or permissions.",
    "description": "Unlike grep (which searches inside file contents), find walks directory trees and filters files by metadata. It can also execute commands directly on every matched file using -exec or pipe cleanly into xargs.",
    "syntax": "find [PATH...] [EXPRESSION]",
    "arguments": [
      {
        "token": "[PATH...]",
        "desc": "Starting directory or directories (defaults to .)."
      },
      {
        "token": "EXPRESSION",
        "desc": "Filter tests and actions evaluated for each entry."
      }
    ],
    "flags": [
      {
        "flag": "-name \"GLOB\"",
        "desc": "Match filename case-sensitively (always quote globs!)."
      },
      {
        "flag": "-iname \"GLOB\"",
        "desc": "Match filename case-insensitively."
      },
      {
        "flag": "-type f | d | l",
        "desc": "Filter by regular file (f), directory (d), or symlink (l)."
      },
      {
        "flag": "-size +100M",
        "desc": "Match files larger than 100 MB (use - for smaller)."
      },
      {
        "flag": "-mtime -7",
        "desc": "Modified within the last 7 days (+7 means older than 7 days)."
      },
      {
        "flag": "-maxdepth N",
        "desc": "Limit traversal depth to N directory levels."
      },
      {
        "flag": "-empty",
        "desc": "Find empty files or directories."
      },
      {
        "flag": "-exec CMD {} +",
        "desc": "Run CMD efficiently on batches of matching files."
      },
      {
        "flag": "-delete",
        "desc": "Delete matched items immediately (test without -delete first!)."
      }
    ],
    "examples": [
      {
        "title": "Find all log files inside the current tree",
        "cmd": "find . -name \"*.log\"",
        "output": "./logs/app.log\n./logs/error.log",
        "explanation": "Quoting \"*.log\" ensures find evaluates the pattern recursively instead of the shell expanding it.",
        "sandbox": true
      },
      {
        "title": "Locate files larger than 500 MB",
        "cmd": "find /var -type f -size +500M 2>/dev/null",
        "output": "/var/log/journal/system.journal\n/var/cache/apt/archive.tar",
        "explanation": "Redirecting stderr (2>/dev/null) hides noisy \"Permission denied\" warnings."
      },
      {
        "title": "Remove log files older than 30 days (preview first!)",
        "cmd": "find /var/log/app -type f -name \"*.log\" -mtime +30 -print",
        "output": "/var/log/app/old-2026-11.log",
        "explanation": "Always preview with -print before replacing it with -delete."
      },
      {
        "title": "Find only directories (skip files) in current path",
        "cmd": "find . -type d",
        "output": ".\n./logs\n./data\n./projects\n./projects/web\n./projects/scripts",
        "explanation": "-type d keeps output focused on directory structure.",
        "sandbox": true
      },
      {
        "title": "Limit search depth to avoid crawling deep folders",
        "cmd": "find . -maxdepth 2 -type f",
        "output": "./notes.txt\n./todo.md\n./logs/app.log\n./logs/error.log",
        "explanation": "-maxdepth 2 prevents descending into massive trees like node_modules or .git."
      },
      {
        "title": "Find empty files or folders left behind",
        "cmd": "find /tmp/workspace -empty",
        "output": "/tmp/workspace/stale.lock\n/tmp/workspace/unused-dir",
        "explanation": "Great for cleaning up leftover lock files or aborted build artifacts."
      }
    ],
    "tips": [
      "Prefer -exec cmd {} + over -exec cmd {} \\; — the + form batches filenames together and runs far faster.",
      "Combine -print0 with xargs -0 whenever filenames might contain spaces."
    ],
    "pitfalls": [
      "Always place -delete at the VERY END of the find expression, otherwise it may run before later filters apply!",
      "Forgetting quotes around \"*.js\" breaks find whenever the current directory contains a .js file."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Traversal completed successfully."
      },
      {
        "code": 1,
        "meaning": "One or more directories were inaccessible or an expression error occurred."
      }
    ],
    "related": [
      "grep",
      "xargs",
      "rm",
      "ls"
    ]
  },
  {
    "id": "sort",
    "name": "sort",
    "level": "intermediate",
    "category": "Search & Text",
    "summary": "Sort lines alphabetically, numerically, by human size, or by specific columns.",
    "description": "sort organizes text lines into predictable order. By default it compares text lexicographically (so \"10\" comes before \"2\"), making flags like -n (numeric), -h (human sizes), -r (reverse), and -k (column key) indispensable.",
    "syntax": "sort [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "File(s) to sort. Reads stdin when omitted."
      }
    ],
    "flags": [
      {
        "flag": "-n, --numeric-sort",
        "desc": "Sort numerically so 2 comes before 10."
      },
      {
        "flag": "-r, --reverse",
        "desc": "Reverse the sort order (descending)."
      },
      {
        "flag": "-h, --human-numeric-sort",
        "desc": "Compare human-readable sizes like 2K, 15M, 1G."
      },
      {
        "flag": "-u, --unique",
        "desc": "Output only unique lines (deduplicate while sorting)."
      },
      {
        "flag": "-k N",
        "desc": "Sort by column/field number N (e.g., -k 2,2 for column 2 only)."
      },
      {
        "flag": "-t SEP",
        "desc": "Use SEP as column delimiter (e.g., -t \",\" for CSV)."
      },
      {
        "flag": "-f, --ignore-case",
        "desc": "Fold lowercase into uppercase while sorting."
      },
      {
        "flag": "-o FILE",
        "desc": "Write output safely to FILE (even if sorting the file in place)."
      }
    ],
    "examples": [
      {
        "title": "Sort CSV users by name (column 2)",
        "cmd": "tail -n +2 data/users.csv | sort -t \",\" -k 2",
        "output": "1,alex,admin,true\n4,leo,editor,true\n3,maya,viewer,false\n2,sam,editor,true",
        "explanation": "Uses -t \",\" to split columns and -k 2 to sort alphabetically by username.",
        "sandbox": true
      },
      {
        "title": "Rank disk usage from largest to smallest",
        "cmd": "du -sh * | sort -hr",
        "output": "3.2G\tbackups\n480M\tnode_modules\n12M\tlogs",
        "explanation": "-h understands K/M/G units and -r puts the biggest offenders first."
      },
      {
        "title": "Sort a file in place safely",
        "cmd": "sort -u tags.txt -o tags.txt",
        "output": "(deduplicates and sorts tags.txt safely)",
        "explanation": "Never use sort file > file — shell redirection blanks the file before sort reads it!"
      },
      {
        "title": "Sort numbers properly instead of alphabetically",
        "cmd": "printf \"10\\n2\\n100\\n1\\n\" | sort -n",
        "output": "1\n2\n10\n100",
        "explanation": "Without -n, string sorting puts \"10\" and \"100\" before \"2\"!"
      },
      {
        "title": "Deduplicate and reverse-sort lines in one pass",
        "cmd": "sort -ru names.txt",
        "output": "sam\nmaya\nleo\nalex",
        "explanation": "Combines -r (reverse) and -u (unique) without needing uniq."
      },
      {
        "title": "Check if a large file is already sorted",
        "cmd": "sort -c users.sorted.txt",
        "output": "(exits 0 silently if sorted; prints first out-of-order line if not)",
        "explanation": "Verifies order quickly without consuming extra disk or memory."
      }
    ],
    "tips": [
      "Always sort input before piping into uniq, because uniq only collapses adjacent duplicates."
    ],
    "pitfalls": [
      "Running sort file.txt > file.txt destroys all data in file.txt; use -o file.txt instead."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Sorted output written."
      },
      {
        "code": 2,
        "meaning": "Error occurred (bad option, missing file, failed sort)."
      }
    ],
    "related": [
      "uniq",
      "cut",
      "awk",
      "du"
    ]
  },
  {
    "id": "uniq",
    "name": "uniq",
    "level": "intermediate",
    "category": "Search & Text",
    "summary": "Filter out or count adjacent duplicate lines in sorted text.",
    "description": "uniq detects repeated adjacent lines in text streams. Paired with sort, it forms the classic frequency-counting idiom (sort | uniq -c | sort -nr) used daily for analyzing access logs, IPs, errors, and CSV categories.",
    "syntax": "uniq [OPTION]... [INPUT [OUTPUT]]",
    "arguments": [
      {
        "token": "INPUT",
        "desc": "Input file (defaults to standard input)."
      },
      {
        "token": "OUTPUT",
        "desc": "Output file (defaults to standard output)."
      }
    ],
    "flags": [
      {
        "flag": "-c, --count",
        "desc": "Prefix each line with the number of times it occurred."
      },
      {
        "flag": "-d, --repeated",
        "desc": "Show only lines that appeared more than once."
      },
      {
        "flag": "-u, --unique",
        "desc": "Show only lines that appeared strictly once."
      },
      {
        "flag": "-i, --ignore-case",
        "desc": "Ignore case differences when comparing lines."
      }
    ],
    "examples": [
      {
        "title": "Count unique roles in a CSV file",
        "cmd": "tail -n +2 data/users.csv | cut -d \",\" -f 3 | sort | uniq -c",
        "output": "      1 admin\n      2 editor\n      1 viewer",
        "explanation": "Extracts column 3, sorts to group duplicates, then counts each group.",
        "sandbox": true
      },
      {
        "title": "Find the top 5 IP addresses hitting a web server",
        "cmd": "awk '{print $1}' access.log | sort | uniq -c | sort -nr | head -n 5",
        "output": "  1482 203.0.113.42\n   611 198.51.100.7",
        "explanation": "The canonical Linux frequency histogram pipeline."
      },
      {
        "title": "Print only duplicated entries in a list",
        "cmd": "sort emails.txt | uniq -d",
        "output": "alex@example.com",
        "explanation": "Quickly flags duplicate rows inside exported data."
      },
      {
        "title": "Show only lines that appear strictly once",
        "cmd": "sort users.txt | uniq -u",
        "output": "maya\nleo",
        "explanation": "Opposite of -d: filters out every item that had any duplicate."
      },
      {
        "title": "Deduplicate case-insensitively",
        "cmd": "printf \"Linux\\nlinux\\nLINUX\\nBash\\n\" | uniq -i",
        "output": "Linux\nBash",
        "explanation": "-i treats uppercase and lowercase versions as duplicates when adjacent."
      },
      {
        "title": "Rank the most repeated errors in a log file",
        "cmd": "sort logs/error.log | uniq -c | sort -nr",
        "output": "      1 2026-12-25 09:20:11 ERROR Connection reset\n      1 2026-12-25 09:18:55 ERROR Disk quota",
        "explanation": "The final sort -nr floats the highest frequency offenders to the very top."
      }
    ],
    "tips": [
      "If you only need deduplication without counts, sort -u is shorter and faster than sort | uniq."
    ],
    "pitfalls": [
      "uniq does NOT detect non-adjacent duplicates — running uniq directly on unsorted logs silently misses repeats."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Success."
      },
      {
        "code": 1,
        "meaning": "I/O or option error."
      }
    ],
    "related": [
      "sort",
      "cut",
      "awk",
      "wc"
    ]
  },
  {
    "id": "cut",
    "name": "cut",
    "level": "intermediate",
    "category": "Search & Text",
    "summary": "Extract specific columns, fields, or character ranges from each line.",
    "description": "cut slices structured text horizontally by delimiter-separated fields (like CSV or /etc/passwd) or by character/byte positions. It is lighter and faster than awk when your delimiter is a single consistent character.",
    "syntax": "cut OPTION... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "File(s) to slice. Reads stdin if omitted."
      }
    ],
    "flags": [
      {
        "flag": "-d DELIM",
        "desc": "Use single character DELIM as field separator (default is TAB)."
      },
      {
        "flag": "-f LIST",
        "desc": "Select field numbers: -f 1, -f 1,3, -f 2-4, or -f 3-."
      },
      {
        "flag": "-c LIST",
        "desc": "Select character positions (e.g., -c 1-10 for the first 10 chars)."
      },
      {
        "flag": "--complement",
        "desc": "Keep everything EXCEPT the selected fields/characters."
      },
      {
        "flag": "-s, --only-delimited",
        "desc": "Skip lines that do not contain the delimiter."
      }
    ],
    "examples": [
      {
        "title": "Print all system usernames from /etc/passwd",
        "cmd": "cut -d \":\" -f 1 /etc/passwd | head -n 5",
        "output": "root\ndaemon\nbin\nsys\nsync",
        "explanation": "/etc/passwd uses colons as delimiters, with usernames in column 1."
      },
      {
        "title": "Select columns 2 and 3 from a CSV file",
        "cmd": "cut -d \",\" -f 2,3 data/users.csv",
        "output": "name,role\nalex,admin\nsam,editor\nmaya,viewer\nleo,editor",
        "explanation": "Pulls just the columns you care about cleanly.",
        "sandbox": true
      },
      {
        "title": "Trim long lines to the first 19 characters (timestamps)",
        "cmd": "cut -c 1-19 logs/error.log",
        "output": "2026-12-25 09:12:04\n2026-12-25 09:14:22\n2026-12-25 09:18:55",
        "explanation": "Great for fixed-width log formats."
      },
      {
        "title": "Extract a contiguous range of columns",
        "cmd": "cut -d \",\" -f 1-3 data/users.csv",
        "output": "id,name,role\n1,alex,admin\n2,sam,editor\n3,maya,viewer\n4,leo,editor",
        "explanation": "Range syntax 1-3 grabs columns 1, 2, and 3; 2- grabs everything from column 2 to the end.",
        "sandbox": true
      },
      {
        "title": "Drop a single column using --complement",
        "cmd": "cut -d \",\" -f 4 --complement data/users.csv",
        "output": "id,name,role\n1,alex,admin\n2,sam,editor\n3,maya,viewer\n4,leo,editor",
        "explanation": "--complement keeps every column EXCEPT the ones you list — great for hiding a secret or password column."
      },
      {
        "title": "Skip lines that do not contain the delimiter",
        "cmd": "cut -s -d \"=\" -f 1 .env",
        "output": "APP_ENV\nPORT",
        "explanation": "-s (--only-delimited) ignores comment lines and headers that lack \"=\"."
      }
    ],
    "tips": [
      "When columns are separated by variable numbers of spaces (like ls -l or ps output), use awk instead of cut."
    ],
    "pitfalls": [
      "cut cannot parse quoted CSV fields that contain embedded commas (e.g., \"Smith, Jane\") — use jq or Python for RFC 4180 CSV."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Output written successfully."
      },
      {
        "code": 1,
        "meaning": "Invalid delimiter, field list, or unreadable file."
      }
    ],
    "related": [
      "awk",
      "sort",
      "uniq",
      "tr"
    ]
  },
  {
    "id": "tr",
    "name": "tr",
    "level": "intermediate",
    "category": "Search & Text",
    "summary": "Translate, squeeze, or delete individual characters from standard input.",
    "description": "tr (\"translate\") reads strictly from stdin and maps character sets one-to-one. It excels at changing case, stripping Windows carriage returns (\\r), deleting unwanted punctuation, and collapsing repeated whitespace.",
    "syntax": "tr [OPTION]... SET1 [SET2]",
    "arguments": [
      {
        "token": "SET1",
        "desc": "Source character set (supports ranges like a-z and classes like [:upper:], [:space:])."
      },
      {
        "token": "SET2",
        "desc": "Replacement character set (ignored with -d)."
      }
    ],
    "flags": [
      {
        "flag": "-d, --delete",
        "desc": "Delete every character appearing in SET1."
      },
      {
        "flag": "-s, --squeeze-repeats",
        "desc": "Collapse repeated consecutive characters into a single occurrence."
      },
      {
        "flag": "-c, --complement",
        "desc": "Operate on all characters NOT in SET1."
      }
    ],
    "examples": [
      {
        "title": "Convert text to uppercase",
        "cmd": "echo \"linux for all\" | tr \"a-z\" \"A-Z\"",
        "output": "LINUX FOR ALL",
        "explanation": "Character ranges map cleanly position by position."
      },
      {
        "title": "Strip Windows CRLF line endings from a script",
        "cmd": "tr -d \"\\r\" < win_script.sh > script.sh",
        "output": "(removes all carriage-return bytes)",
        "explanation": "Fixes /bin/bash^M: bad interpreter errors quickly without installing extra tools."
      },
      {
        "title": "Split $PATH onto one line per directory",
        "cmd": "echo \"$PATH\" | tr \":\" \"\\n\"",
        "output": "/usr/local/bin\n/usr/bin\n/bin",
        "explanation": "Makes long colon-separated environment variables instantly readable."
      },
      {
        "title": "Collapse repeated spaces into a single space",
        "cmd": "echo \"too    many     spaces\" | tr -s \" \"",
        "output": "too many spaces",
        "explanation": "-s (--squeeze-repeats) tidies messy column-aligned terminal output."
      },
      {
        "title": "Extract only digits from a mixed string",
        "cmd": "echo \"Order #2026-4819 confirmed\" | tr -cd \"0-9\"",
        "output": "20264819",
        "explanation": "-c complements the set (everything NOT a digit) and -d deletes it."
      },
      {
        "title": "Normalize uppercase text to lowercase",
        "cmd": "echo \"HELLO LINUX\" | tr \"A-Z\" \"a-z\"",
        "output": "hello linux",
        "explanation": "Fastest way to lowercase filenames or environment values inside pipelines.",
        "sandbox": true
      }
    ],
    "tips": [
      "Use POSIX classes like [:lower:] [:upper:] and [:digit:] for locale-safe matching."
    ],
    "pitfalls": [
      "tr does NOT accept a filename argument — you must use redirection (< file) or a pipe (cat file | tr ...).",
      "Never redirect back into the same file you are reading with <."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Translation finished."
      },
      {
        "code": 1,
        "meaning": "Invalid character set or argument count."
      }
    ],
    "related": [
      "sed",
      "cut",
      "echo"
    ]
  },
  {
    "id": "diff",
    "name": "diff",
    "level": "intermediate",
    "category": "Search & Text",
    "summary": "Compare two files or directories line by line and highlight differences.",
    "description": "diff compares files and outputs patch-ready change descriptions. Unified format (-u) is the human-friendly standard used by git diff, showing lines removed (-) and added (+) with surrounding context.",
    "syntax": "diff [OPTION]... FILE1 FILE2",
    "arguments": [
      {
        "token": "FILE1 / FILE2",
        "desc": "Original and modified files (or directories when using -r)."
      }
    ],
    "flags": [
      {
        "flag": "-u, --unified",
        "desc": "Unified output format with 3 lines of context (cleanest to read)."
      },
      {
        "flag": "-r, --recursive",
        "desc": "Compare two directory trees recursively."
      },
      {
        "flag": "-i, --ignore-case",
        "desc": "Ignore uppercase/lowercase differences."
      },
      {
        "flag": "-w, --ignore-all-space",
        "desc": "Ignore whitespace differences when comparing code."
      },
      {
        "flag": "-q, --brief",
        "desc": "Report only whether files differ, without printing changed lines."
      },
      {
        "flag": "-y, --side-by-side",
        "desc": "Display files side by side in two columns."
      },
      {
        "flag": "--color=auto",
        "desc": "Colorize removed/added lines in modern GNU diff."
      }
    ],
    "examples": [
      {
        "title": "Compare two configuration files clearly",
        "cmd": "diff -u nginx.conf.bak nginx.conf",
        "output": "--- nginx.conf.bak\n+++ nginx.conf\n@@ -10,3 +10,3 @@\n-  worker_connections 512;\n+  worker_connections 2048;",
        "explanation": "- lines exist only in the first file; + lines exist only in the second."
      },
      {
        "title": "Quickly check which files differ between two folders",
        "cmd": "diff -rq dir_a/ dir_b/",
        "output": "Files dir_a/config.json and dir_b/config.json differ",
        "explanation": "-r walks both trees and -q keeps the report concise."
      },
      {
        "title": "Ignore whitespace differences when comparing code",
        "cmd": "diff -uw old.js new.js",
        "output": "(shows only logic changes, ignoring indentation/spaces)",
        "explanation": "Saves hours when someone reformatted a file with tabs vs spaces."
      },
      {
        "title": "Compare two files side by side",
        "cmd": "diff -y --suppress-common-lines a.conf b.conf",
        "output": "PORT=3000            | PORT=8080",
        "explanation": "Side-by-side view makes comparing short config files effortless."
      },
      {
        "title": "Ignore capitalization differences",
        "cmd": "diff -iu list1.txt list2.txt",
        "output": "(treats \"Admin\" and \"admin\" as identical)",
        "explanation": "Helpful when reconciling CSV exports generated by different tools."
      },
      {
        "title": "Compare live command outputs without temporary files",
        "cmd": "diff -u <(ls dir_a) <(ls dir_b)",
        "output": "--- /dev/fd/63\n+++ /dev/fd/62\n+new-file.txt",
        "explanation": "Bash process substitution <(...) feeds stdout of any two commands straight into diff!"
      }
    ],
    "tips": [
      "Pipe unified diffs into less -R to scroll comfortably through huge comparisons."
    ],
    "pitfalls": [
      "In CI scripts, remember diff exits with status 1 when files differ — that is normal, not a crash."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Inputs are identical."
      },
      {
        "code": 1,
        "meaning": "Differences were found."
      },
      {
        "code": 2,
        "meaning": "Trouble occurred (missing file or permission error)."
      }
    ],
    "related": [
      "grep",
      "cat",
      "rsync"
    ]
  },
  {
    "id": "chmod",
    "name": "chmod",
    "level": "intermediate",
    "category": "Permissions",
    "summary": "Change read, write, and execute permissions on files and directories.",
    "description": "Every file on Linux grants r (4), w (2), and x (1) permissions separately to Owner (u), Group (g), and Others (o). chmod changes those bits using either octal numbers (755, 644, 600) or symbolic expressions (+x, go-w). Try the interactive Permission Calculator in the Paths tab!",
    "syntax": "chmod [OPTION]... MODE FILE...",
    "arguments": [
      {
        "token": "MODE",
        "desc": "Octal (e.g., 755, 600) or symbolic (e.g., u+x, go-rwx)."
      },
      {
        "token": "FILE...",
        "desc": "Target files or directories."
      }
    ],
    "flags": [
      {
        "flag": "-R, --recursive",
        "desc": "Apply permission changes recursively to directories and contents."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Print a line describing every file whose mode changed."
      },
      {
        "flag": "-c, --changes",
        "desc": "Like -v, but report only when a change actually occurred."
      },
      {
        "flag": "--reference=RFILE",
        "desc": "Copy permissions from RFILE instead of specifying a mode."
      }
    ],
    "examples": [
      {
        "title": "Make a shell script executable",
        "cmd": "chmod +x projects/scripts/deploy.sh",
        "output": "(adds execute bit so you can run ./deploy.sh)",
        "explanation": "Symbolic +x is easy to read and preserves existing r/w permissions.",
        "sandbox": true
      },
      {
        "title": "Lock down an SSH private key",
        "cmd": "chmod 600 ~/.ssh/id_ed25519",
        "output": "(-rw------- owner read/write only)",
        "explanation": "SSH refuses to use a private key if group or others can read it."
      },
      {
        "title": "Standard web directory permissions",
        "cmd": "chmod 755 public/ && chmod 644 public/*.html",
        "output": "(dirs: rwxr-xr-x, files: rw-r--r--)",
        "explanation": "Directories need execute (+x) so users can traverse into them; HTML files do not."
      },
      {
        "title": "Remove write access from group and others",
        "cmd": "chmod go-w shared.sh",
        "output": "(turns rw-rw-rw- into rw-r--r--)",
        "explanation": "Symbolic mode lets you tighten specific bits without recalculating octal numbers."
      },
      {
        "title": "Copy permissions from a reference file",
        "cmd": "chmod --reference=good.conf new.conf",
        "output": "(new.conf receives the exact mode bits of good.conf)",
        "explanation": "Guarantees identical permissions on newly generated config or cert files."
      },
      {
        "title": "Safely add execute to directories only (not plain files)",
        "cmd": "chmod -R u+rwX,go+rX projects/",
        "output": "(dirs get +x for traversal; regular non-exec files stay non-exec)",
        "explanation": "Capital X is one of the smartest permissions tricks in all of Linux."
      }
    ],
    "tips": [
      "Use symbolic uppercase X (chmod -R u+rwX,go+rX dir/) to add execute ONLY to directories and already-executable files!"
    ],
    "pitfalls": [
      "Never run chmod -R 777 to \"fix\" permission errors — it exposes files to write/execute by every user on the system.",
      "Running chmod -R 644 on a folder removes +x from subdirectories, locking everyone out of cd-ing into them."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Permissions updated."
      },
      {
        "code": 1,
        "meaning": "Permission denied (not owner/root) or invalid mode."
      }
    ],
    "related": [
      "chown",
      "ls",
      "whoami"
    ]
  },
  {
    "id": "chown",
    "name": "chown",
    "level": "intermediate",
    "category": "Permissions",
    "summary": "Change the owner and/or group assigned to files and directories.",
    "description": "While chmod controls what owners/groups can do, chown controls WHO the owner and group are. Changing file ownership typically requires root (sudo) privileges and is vital when deploying web apps, containers, or shared team folders.",
    "syntax": "chown [OPTION]... OWNER[:GROUP] FILE...",
    "arguments": [
      {
        "token": "OWNER[:GROUP]",
        "desc": "New owner username/UID, optionally followed by :group. Use :group alone to change only the group."
      },
      {
        "token": "FILE...",
        "desc": "Target files or directories."
      }
    ],
    "flags": [
      {
        "flag": "-R, --recursive",
        "desc": "Change ownership recursively through directory contents."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Report every file processed."
      },
      {
        "flag": "-h, --no-dereference",
        "desc": "Change ownership of a symlink itself rather than the target file it points to."
      },
      {
        "flag": "--from=CUR",
        "desc": "Only change ownership if the file currently belongs to CUR."
      }
    ],
    "examples": [
      {
        "title": "Assign a web directory to nginx/www-data",
        "cmd": "sudo chown -R www-data:www-data /var/www/app",
        "output": "(sets both user and group recursively)",
        "explanation": "Ensures the web server process can read static assets and write cache folders."
      },
      {
        "title": "Change only the group of a shared file",
        "cmd": "sudo chown :developers shared.env",
        "output": "(keeps existing owner, sets group to developers)",
        "explanation": "Leading colon leaves the owner untouched."
      },
      {
        "title": "Change only the file owner while keeping its group",
        "cmd": "sudo chown alex report.pdf",
        "output": "(owner becomes alex; group stays unchanged)",
        "explanation": "Omit the colon and group when you only want to reassign ownership."
      },
      {
        "title": "Fix ownership on a Docker bind-mounted folder using numeric IDs",
        "cmd": "sudo chown -R 1000:1000 ./data",
        "output": "(assigns UID 1000, GID 1000 recursively)",
        "explanation": "Works cleanly even when the container username does not exist on the host OS."
      },
      {
        "title": "Copy owner and group from another file",
        "cmd": "sudo chown --reference=/etc/hosts /etc/hosts.new",
        "output": "(matches owner:group of /etc/hosts)",
        "explanation": "Prevents typos when replacing sensitive system files."
      },
      {
        "title": "Safely migrate only files owned by an old user",
        "cmd": "sudo chown -R --from=olduser newuser /srv/shared/",
        "output": "(updates only files that belonged to olduser)",
        "explanation": "--from avoids accidentally reassigning files owned by unrelated service accounts."
      }
    ],
    "tips": [
      "Use numeric IDs (like 1000:1000) when fixing permissions on Docker bind mounts."
    ],
    "pitfalls": [
      "Avoid chown -R inside / or with an unquoted empty variable — changing ownership of system binaries can break sudo and ssh."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Ownership updated."
      },
      {
        "code": 1,
        "meaning": "Insufficient privileges, unknown user/group, or missing file."
      }
    ],
    "related": [
      "chmod",
      "whoami",
      "ls"
    ]
  },
  {
    "id": "tar",
    "name": "tar",
    "level": "intermediate",
    "category": "Archives & Links",
    "summary": "Bundle multiple files into a single archive and optionally compress with gzip/xz/zstd.",
    "description": "tar (\"tape archive\") preserves directory hierarchies, permissions, and symlinks inside a single .tar file. Pair it with gzip (-z), bzip2 (-j), or xz (-J) to shrink backups and transfer projects cleanly.",
    "syntax": "tar [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "ARCHIVE",
        "desc": "Archive file passed right after -f (e.g., backup.tar.gz)."
      },
      {
        "token": "[FILE]...",
        "desc": "Files or directories to archive (or specific items to extract)."
      }
    ],
    "flags": [
      {
        "flag": "-c, --create",
        "desc": "Create a new archive."
      },
      {
        "flag": "-x, --extract",
        "desc": "Extract files from an archive."
      },
      {
        "flag": "-t, --list",
        "desc": "List archive contents without extracting."
      },
      {
        "flag": "-f FILE",
        "desc": "Archive filename (MUST come right before the archive path)."
      },
      {
        "flag": "-z / -j / -J",
        "desc": "Compress/decompress using gzip (.gz), bzip2 (.bz2), or xz (.xz)."
      },
      {
        "flag": "-v, --verbose",
        "desc": "List filenames as they are archived or extracted."
      },
      {
        "flag": "-C DIR",
        "desc": "Change into DIR before extracting or archiving."
      },
      {
        "flag": "--exclude=GLOB",
        "desc": "Skip matching paths (e.g., --exclude=node_modules)."
      }
    ],
    "examples": [
      {
        "title": "Create a compressed project backup (excluding node_modules)",
        "cmd": "tar --exclude=\"node_modules\" -czvf backup.tar.gz projects/",
        "output": "projects/\nprojects/web/index.html\nprojects/web/app.js",
        "explanation": "Flags mnemonic: Create, gZip, Verbose, File."
      },
      {
        "title": "Peek inside an archive before extracting",
        "cmd": "tar -tf backup.tar.gz",
        "output": "projects/\nprojects/web/index.html\nprojects/web/app.js",
        "explanation": "Prevents \"tarbombs\" that spill hundreds of loose files into your current folder."
      },
      {
        "title": "Extract into a specific destination directory",
        "cmd": "tar -xf backup.tar.gz -C /tmp/restore/",
        "output": "(extracts cleanly inside /tmp/restore/)",
        "explanation": "Modern tar auto-detects compression format during extraction — -z is optional!"
      },
      {
        "title": "Create a smaller archive using xz compression",
        "cmd": "tar -cJf archive.tar.xz projects/",
        "output": "(creates highly compressed .tar.xz bundle)",
        "explanation": "-J (xz) is slower to compress than -z (gzip), but produces noticeably smaller archives."
      },
      {
        "title": "Extract just ONE file from a huge backup archive",
        "cmd": "tar -xf backup.tar.gz projects/web/index.html",
        "output": "(restores only projects/web/index.html)",
        "explanation": "Saves unpacking gigabytes when you only deleted a single config file."
      },
      {
        "title": "Archive files without stripping or adding unwanted parent paths",
        "cmd": "tar -czf web.tar.gz -C projects/ web",
        "output": "(stores web/index.html instead of projects/web/index.html)",
        "explanation": "-C changes into projects/ first so the archive layout stays clean on extraction."
      }
    ],
    "tips": [
      "Remember the order: -f must immediately precede the archive filename (tar -czf out.tar.gz src/)."
    ],
    "pitfalls": [
      "Always pass --exclude BEFORE the source directory list on GNU tar, and verify contents with -t before extracting untrusted archives."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Archive operation succeeded."
      },
      {
        "code": 1,
        "meaning": "Some files differed or changed while being read."
      },
      {
        "code": 2,
        "meaning": "Fatal error (corrupt archive, missing file, bad flags)."
      }
    ],
    "related": [
      "rsync",
      "scp",
      "du"
    ]
  },
  {
    "id": "ln",
    "name": "ln",
    "level": "intermediate",
    "category": "Archives & Links",
    "summary": "Create symbolic (soft) links or hard links to files and directories.",
    "description": "Symbolic links (ln -s) act like smart shortcuts storing a path string — they work across filesystems and on directories. Hard links give a second filename pointing to the exact same inode data on disk.",
    "syntax": "ln [OPTION]... TARGET LINK_NAME",
    "arguments": [
      {
        "token": "TARGET",
        "desc": "The real existing file or directory you want to point to."
      },
      {
        "token": "LINK_NAME",
        "desc": "The name/path of the new shortcut link to create."
      }
    ],
    "flags": [
      {
        "flag": "-s, --symbolic",
        "desc": "Create a symbolic (soft) link instead of a hard link (used 99% of the time)."
      },
      {
        "flag": "-f, --force",
        "desc": "Remove an existing destination file/link before creating the new one."
      },
      {
        "flag": "-n, --no-dereference",
        "desc": "Treat a symlink to a directory as a normal file when replacing it with -sf."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Print the link relationship created."
      }
    ],
    "examples": [
      {
        "title": "Create a symlink pointing to an active release",
        "cmd": "ln -sfn /var/www/releases/v2 /var/www/current",
        "output": "(atomically switches current -> v2)",
        "explanation": "Classic zero-downtime deployment pattern; -n avoids accidentally nesting inside v1!"
      },
      {
        "title": "Symlink a custom script into your PATH",
        "cmd": "ln -s /home/alex/projects/scripts/deploy.sh ~/.local/bin/deploy",
        "output": "(now you can run deploy from anywhere)",
        "explanation": "Lets you keep source scripts in your repo while executing them globally."
      },
      {
        "title": "Check where an existing symbolic link points",
        "cmd": "ls -l /var/www/current",
        "output": "lrwxrwxrwx 1 root root 20 Dec 25 10:00 /var/www/current -> /var/www/releases/v2",
        "explanation": "Leading \"l\" identifies a symlink, and the arrow shows its exact target path."
      },
      {
        "title": "Create a hard link to a large local file",
        "cmd": "ln backup.tar hardlink-copy.tar",
        "output": "(two filenames sharing the exact same data blocks — 0 extra disk space)",
        "explanation": "Even if you delete backup.tar, the file remains intact until the last hard link is removed."
      },
      {
        "title": "Overwrite an existing symlink cleanly with -sf",
        "cmd": "ln -sf /usr/bin/python3.12 ~/.local/bin/python",
        "output": "(updates symlink target without removing parent directory)",
        "explanation": "Add -n (-sfn) whenever linking to a directory."
      },
      {
        "title": "Find broken (dangling) symlinks in a folder",
        "cmd": "find . -xtype l",
        "output": "./old-shortcut",
        "explanation": "Pairs nicely with ln to audit dead shortcuts after refactoring directories."
      }
    ],
    "tips": [
      "Always use absolute paths for TARGET when creating symlinks with ln -s — relative targets resolve relative to the LINK location, not your pwd!"
    ],
    "pitfalls": [
      "Deleting or moving TARGET leaves a broken (dangling) symlink shown in red by ls.",
      "Deleting a symlink with rm link/ (trailing slash) can accidentally remove contents of the real directory! Never add a trailing slash."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Link created."
      },
      {
        "code": 1,
        "meaning": "Link name already exists (without -f) or cross-device hard link."
      }
    ],
    "related": [
      "ls",
      "mv",
      "rm",
      "pwd"
    ]
  },
  {
    "id": "ps",
    "name": "ps",
    "level": "intermediate",
    "category": "Processes & Disk",
    "summary": "Take a snapshot of currently running processes, PIDs, CPU, and memory usage.",
    "description": "ps (\"process status\") reports which programs are running right now, who owns them, their process ID (PID), CPU/memory consumption, and exact launch command. It is the first step before stopping a stuck app with kill.",
    "syntax": "ps [OPTION]...",
    "arguments": [
      {
        "token": "No arguments",
        "desc": "Lists only processes attached to your current terminal session."
      }
    ],
    "flags": [
      {
        "flag": "aux",
        "desc": "BSD style: show ALL processes from every user with CPU/MEM percentages and full command lines."
      },
      {
        "flag": "-ef",
        "desc": "POSIX style: full listing of every process including parent PID (PPID)."
      },
      {
        "flag": "-f / --forest",
        "desc": "Show an ASCII parent-child process tree."
      },
      {
        "flag": "-u USER",
        "desc": "Show only processes owned by USER."
      },
      {
        "flag": "-p PID",
        "desc": "Inspect a specific process ID."
      },
      {
        "flag": "--sort=-%mem",
        "desc": "Sort processes by descending memory usage (use -%cpu for CPU)."
      }
    ],
    "examples": [
      {
        "title": "Find the PID of a running Node or Python server",
        "cmd": "ps aux | grep \"[n]ode\"",
        "output": "alex      4821  1.4  2.8 920412 45210 ?  Ssl  09:10  0:14 node server.js",
        "explanation": "The [n]ode bracket trick prevents grep from matching its own command line!"
      },
      {
        "title": "Show top 5 memory-hungry processes",
        "cmd": "ps aux --sort=-%mem | head -n 6",
        "output": "USER   PID %CPU %MEM COMMAND\nalex  2140  3.1 14.2 firefox",
        "explanation": "Using head -n 6 keeps the header line plus the top 5 processes."
      },
      {
        "title": "View parent-child process relationships",
        "cmd": "ps -ef --forest",
        "output": "root  1  0  /sbin/init\nroot 812 1   \\_ /usr/sbin/sshd",
        "explanation": "Reveals which supervisor or shell spawned a misbehaving child process."
      },
      {
        "title": "List all processes owned by a specific user",
        "cmd": "ps -u alex -o pid,ppid,pcpu,pmem,cmd",
        "output": "  PID  PPID %CPU %MEM CMD\n 4821  4800  1.2  2.4 node server.js",
        "explanation": "-o lets you design a crisp custom table with only the columns you need."
      },
      {
        "title": "Inspect one known process ID quickly",
        "cmd": "ps -p 4821 -o pid,etime,stat,cmd",
        "output": "  PID     ELAPSED STAT CMD\n 4821    01:14:22 Ssl  node server.js",
        "explanation": "etime shows exactly how long the process has been running."
      },
      {
        "title": "Show top 5 CPU-consuming processes",
        "cmd": "ps aux --sort=-%cpu | head -n 6",
        "output": "USER   PID %CPU %MEM COMMAND\nalex  5120 84.3  3.1 ffmpeg -i input.mp4 out.mp4",
        "explanation": "Quickly spots runaway loops or heavy background builds."
      }
    ],
    "tips": [
      "Remember PID is always column 2 in ps aux and ps -ef. For live continuous monitoring, use top or htop."
    ],
    "pitfalls": [
      "ps is a point-in-time snapshot, not a live dashboard — short-lived processes may finish before you notice them."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Processes listed."
      },
      {
        "code": 1,
        "meaning": "No matching processes found (e.g., invalid -p PID)."
      }
    ],
    "related": [
      "kill",
      "lsof",
      "systemctl",
      "strace"
    ]
  },
  {
    "id": "kill",
    "name": "kill",
    "level": "intermediate",
    "category": "Processes & Disk",
    "summary": "Send signals (like graceful TERM or forced KILL) to running processes by PID.",
    "description": "Despite its dramatic name, kill sends POSIX signals to processes. By default it sends SIGTERM (15), politely asking the process to clean up and exit. Only escalate to SIGKILL (-9) when a process is completely frozen and ignores SIGTERM.",
    "syntax": "kill [-SIGNAL] PID...",
    "arguments": [
      {
        "token": "PID...",
        "desc": "One or more numeric Process IDs to signal."
      }
    ],
    "flags": [
      {
        "flag": "-15 / -TERM",
        "desc": "Graceful termination request (default). Allows cleanup, flushing logs, and closing sockets."
      },
      {
        "flag": "-9 / -KILL",
        "desc": "Immediate forced termination by the kernel. Cannot be caught or ignored."
      },
      {
        "flag": "-1 / -HUP",
        "desc": "Hangup — commonly tells daemons like nginx to reload config without dropping connections."
      },
      {
        "flag": "-l",
        "desc": "List all available signal names and numbers."
      },
      {
        "flag": "-0",
        "desc": "Send no signal; simply check whether PID is still alive and reachable."
      }
    ],
    "examples": [
      {
        "title": "Gracefully stop a process",
        "cmd": "kill 4821",
        "output": "(sends SIGTERM to PID 4821)",
        "explanation": "Always try plain kill first so the app can finish writes and remove lockfiles."
      },
      {
        "title": "Force-terminate a frozen process",
        "cmd": "kill -9 4821",
        "output": "(kernel terminates PID 4821 immediately)",
        "explanation": "Last resort when SIGTERM does not work after a few seconds."
      },
      {
        "title": "Reload a daemon configuration cleanly",
        "cmd": "sudo kill -HUP 912",
        "output": "(triggers graceful reload on PID 912)",
        "explanation": "Or even cleaner on systemd distros: sudo systemctl reload nginx."
      },
      {
        "title": "Check if a PID is still alive without harming it",
        "cmd": "kill -0 4821 && echo \"Still running\" || echo \"Exited\"",
        "output": "Still running",
        "explanation": "Signal 0 checks process existence and permissions safely — popular inside health scripts."
      },
      {
        "title": "Pause and resume a CPU-heavy background job",
        "cmd": "kill -STOP 5120 && sleep 10 && kill -CONT 5120",
        "output": "(freezes PID 5120 for 10 seconds, then resumes cleanly)",
        "explanation": "SIGSTOP pauses a runaway compile while you finish something urgent, without losing progress."
      },
      {
        "title": "List every supported signal name and number",
        "cmd": "kill -l",
        "output": " 1) SIGHUP   2) SIGINT   9) SIGKILL  15) SIGTERM  18) SIGCONT  19) SIGSTOP",
        "explanation": "Handy reference when configuring process managers, Docker stop signals, or Bash trap."
      }
    ],
    "tips": [
      "Use pkill -f \"name\" to signal by command name, or kill %1 for a background shell job."
    ],
    "pitfalls": [
      "Overusing kill -9 can corrupt open databases or leave stale PID/lock files behind.",
      "You can only kill processes owned by your user unless you use sudo."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Signal delivered."
      },
      {
        "code": 1,
        "meaning": "No such process or permission denied."
      }
    ],
    "related": [
      "ps",
      "lsof",
      "trap",
      "systemctl"
    ]
  },
  {
    "id": "du",
    "name": "du",
    "level": "intermediate",
    "category": "Processes & Disk",
    "summary": "Estimate how much disk space specific files and directories consume.",
    "description": "When a server disk fills up, df tells you WHICH filesystem is full, and du (\"disk usage\") finds WHICH folders are hogging the space. Use -sh for instant folder summaries.",
    "syntax": "du [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "Directories or files to measure (defaults to current directory)."
      }
    ],
    "flags": [
      {
        "flag": "-h, --human-readable",
        "desc": "Print sizes in K, M, G instead of raw kilobyte blocks."
      },
      {
        "flag": "-s, --summarize",
        "desc": "Display only a single grand total for each argument."
      },
      {
        "flag": "-d N, --max-depth=N",
        "desc": "Show totals down to N directory levels deep."
      },
      {
        "flag": "-a, --all",
        "desc": "Include individual files as well as directories."
      },
      {
        "flag": "-x, --one-file-system",
        "desc": "Skip directories on other mounted disks (like /proc or USB drives)."
      },
      {
        "flag": "-c, --total",
        "desc": "Append a combined grand total row."
      }
    ],
    "examples": [
      {
        "title": "Find the top space hogs inside /var",
        "cmd": "sudo du -h --max-depth=1 /var | sort -hr",
        "output": "4.8G\t/var\n3.9G\t/var/log\n720M\t/var/lib",
        "explanation": "Combining max-depth=1 with sort -hr pinpoints huge folders immediately."
      },
      {
        "title": "Check total size of a project directory",
        "cmd": "du -sh projects/",
        "output": "184M\tprojects/",
        "explanation": "-sh is the single most useful disk-check shorthand in Linux."
      },
      {
        "title": "Include hidden dotfiles and .cache folders in a size check",
        "cmd": "du -sh .[^.]* * | sort -hr | head -n 8",
        "output": "2.1G\t.cache\n840M\t.npm\n320M\tprojects",
        "explanation": "Plain du -sh * skips hidden folders where caches and package stores love to hide!"
      },
      {
        "title": "Stay on the current disk partition while measuring /",
        "cmd": "sudo du -xh --max-depth=1 / | sort -hr",
        "output": "42G\t/\n19G\t/var\n14G\t/usr",
        "explanation": "-x prevents du from scanning /proc, network shares, or secondary USB drives."
      },
      {
        "title": "Show grand total across multiple specific directories",
        "cmd": "du -shc logs/ data/ projects/",
        "output": "8.0K\tlogs/\n8.0K\tdata/\n16K\tprojects/\n32K\ttotal",
        "explanation": "-c adds a combined total row at the bottom."
      },
      {
        "title": "Find the 10 largest individual files in a folder",
        "cmd": "du -ah . | sort -hr | head -n 10",
        "output": "1.4G\t./backups/db.sql\n480M\t./backups/media.tar.gz",
        "explanation": "-a includes regular files instead of rolling sizes up to directories only."
      }
    ],
    "tips": [
      "Check du -sh * .[!.]* if hidden folders like .cache or .git are secretly taking gigabytes."
    ],
    "pitfalls": [
      "If df says a disk is 100% full but du shows lots of free space, a running process is still holding an unlinked deleted file — check lsof +L1!"
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Sizes reported."
      },
      {
        "code": 1,
        "meaning": "Some directories could not be read (permission denied)."
      }
    ],
    "related": [
      "df",
      "sort",
      "find",
      "lsof"
    ]
  },
  {
    "id": "df",
    "name": "df",
    "level": "intermediate",
    "category": "Processes & Disk",
    "summary": "Report free and used disk space (and inodes) on mounted filesystems.",
    "description": "df (\"disk free\") gives a bird’s-eye view of every mounted drive, partition, and virtual filesystem. Check it regularly during deployments and whenever applications fail with \"No space left on device\".",
    "syntax": "df [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "Optional path — prints usage only for the filesystem containing that file."
      }
    ],
    "flags": [
      {
        "flag": "-h, --human-readable",
        "desc": "Display sizes in powers of 1024 (G, M, K)."
      },
      {
        "flag": "-T, --print-type",
        "desc": "Include filesystem type (ext4, xfs, tmpfs, overlay)."
      },
      {
        "flag": "-i, --inodes",
        "desc": "Show inode usage instead of byte usage."
      },
      {
        "flag": "-x TYPE",
        "desc": "Exclude noisy virtual filesystems (e.g., -x tmpfs -x devtmpfs)."
      }
    ],
    "examples": [
      {
        "title": "Check human-readable space and filesystem types",
        "cmd": "df -hT -x tmpfs -x devtmpfs",
        "output": "Filesystem     Type  Size  Used Avail Use% Mounted on\n/dev/nvme0n1p2 ext4  234G   89G  133G  41% /",
        "explanation": "Hides virtual RAM mounts so real disks stand out clearly."
      },
      {
        "title": "Diagnose \"No space left\" when GBs appear free",
        "cmd": "df -i /",
        "output": "Filesystem       Inodes   IUsed IFree IUse% Mounted on\n/dev/nvme0n1p2 15630336 15630336    0  100% /",
        "explanation": "Millions of tiny session/cache files can exhaust inodes even when disk space remains!"
      },
      {
        "title": "Check free space on the filesystem holding the current directory",
        "cmd": "df -h .",
        "output": "Filesystem      Size  Used Avail Use% Mounted on\n/dev/nvme0n1p2  234G   89G  133G  41% /",
        "explanation": "Filters out unrelated mounts so you see only the drive you are currently writing to."
      },
      {
        "title": "Display a combined total row across all real disks",
        "cmd": "df -h --total -x tmpfs -x devtmpfs",
        "output": "Filesystem      Size  Used Avail Use% Mounted on\ntotal           468G  152G  293G  35% -",
        "explanation": "Instant overview of total provisioned capacity on a multi-disk machine."
      },
      {
        "title": "Print clean machine-readable columns for monitoring scripts",
        "cmd": "df -h --output=source,pcent,avail,target /",
        "output": "Filesystem      Use% Avail Mounted on\n/dev/nvme0n1p2   41%  133G /",
        "explanation": "--output selects exact fields without fragile column counting."
      },
      {
        "title": "Show sizes in base-1000 GB (matching drive box labels)",
        "cmd": "df -H /",
        "output": "Filesystem      Size  Used Avail Use% Mounted on\n/dev/nvme0n1p2  251G   95G  143G  41% /",
        "explanation": "Uppercase -H uses 1000-based SI units (GB); lowercase -h uses 1024-based GiB."
      }
    ],
    "tips": [
      "Run df -h . inside any directory to instantly check the space left on that specific partition."
    ],
    "pitfalls": [
      "ext4 reserves 5% for root by default, so Used + Avail is slightly smaller than Size."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Success."
      },
      {
        "code": 1,
        "meaning": "Invalid path or unreadable mount."
      }
    ],
    "related": [
      "du",
      "ls",
      "lsof",
      "dd"
    ]
  },
  {
    "id": "curl",
    "name": "curl",
    "level": "intermediate",
    "category": "Networking",
    "summary": "Transfer data to or from URLs to test APIs, headers, and downloads.",
    "description": "curl is the universal CLI HTTP client. Use it to inspect response headers, test REST APIs with JSON payloads, debug SSL/TLS handshakes, follow redirects, and download files directly inside scripts or servers.",
    "syntax": "curl [OPTION]... URL",
    "arguments": [
      {
        "token": "URL",
        "desc": "Target endpoint (http://, https://, ftp://, etc.)."
      }
    ],
    "flags": [
      {
        "flag": "-I, --head",
        "desc": "Fetch HTTP response headers only (HEAD request)."
      },
      {
        "flag": "-L, --location",
        "desc": "Follow HTTP 301/302 redirects automatically."
      },
      {
        "flag": "-sS",
        "desc": "Silent (hide progress bar) while still Showing real error messages."
      },
      {
        "flag": "-f, --fail",
        "desc": "Return a non-zero exit code on HTTP 4xx/5xx errors (vital in scripts)."
      },
      {
        "flag": "-X METHOD",
        "desc": "Set HTTP method: GET, POST, PUT, PATCH, DELETE."
      },
      {
        "flag": "-H \"Header: Val\"",
        "desc": "Add custom HTTP request header (e.g., Authorization or Content-Type)."
      },
      {
        "flag": "-d DATA",
        "desc": "Send request body data (implies POST unless -X is specified)."
      },
      {
        "flag": "-o FILE / -O",
        "desc": "Save response to FILE (-O keeps the remote filename)."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Show full DNS, TLS, request headers, and response headers."
      }
    ],
    "examples": [
      {
        "title": "Inspect HTTP status and headers",
        "cmd": "curl -ILsS https://example.com",
        "output": "HTTP/2 200\ncontent-type: text/html; charset=UTF-8\ncache-control: max-age=604800",
        "explanation": "Fast way to check redirects, caching headers, and TLS health."
      },
      {
        "title": "Send a JSON POST request to an API",
        "cmd": "curl -fsSL -X POST https://api.example.com/users -H \"Content-Type: application/json\" -d '{\"name\":\"alex\"}'",
        "output": "{\"id\":42,\"name\":\"alex\"}",
        "explanation": "Combine with | jq to pretty-print or extract fields from JSON responses."
      },
      {
        "title": "Download a file safely following redirects",
        "cmd": "curl -fLO https://example.com/releases/app.tar.gz",
        "output": "(saves app.tar.gz locally; fails on 404)",
        "explanation": "-f prevents accidentally saving an HTML 404 page as app.tar.gz!"
      },
      {
        "title": "Measure DNS, TLS, and total request latency",
        "cmd": "curl -s -o /dev/null -w \"HTTP %{http_code} | TTFB: %{time_starttransfer}s | Total: %{time_total}s\\n\" https://example.com",
        "output": "HTTP 200 | TTFB: 0.084s | Total: 0.112s",
        "explanation": "-w prints crisp timing metrics without downloading the HTML body to your screen."
      },
      {
        "title": "Send a Bearer token in an API request",
        "cmd": "curl -fsS -H \"Authorization: Bearer $API_TOKEN\" https://api.example.com/me",
        "output": "{\"id\":1,\"name\":\"alex\"}",
        "explanation": "Store tokens in environment variables instead of hardcoding them in scripts."
      },
      {
        "title": "Resume an interrupted large download",
        "cmd": "curl -C - -fLO https://example.com/huge-image.iso",
        "output": "** Resuming transfer from byte position 42819200",
        "explanation": "-C - automatically detects how many bytes already arrived and continues from there."
      }
    ],
    "tips": [
      "Always pass -sS instead of plain -s in automation so failures are never swallowed silently.",
      "Use -w \"\\nStatus: %{http_code} Time: %{time_total}s\\n\" for quick latency checks."
    ],
    "pitfalls": [
      "Avoid blindly piping curl URL | sudo bash from untrusted sources — download and read the script first!"
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Transfer completed (even on HTTP 404 unless -f is set!)."
      },
      {
        "code": 6,
        "meaning": "Could not resolve host (DNS failure)."
      },
      {
        "code": 7,
        "meaning": "Failed to connect to host/port."
      },
      {
        "code": 22,
        "meaning": "HTTP page returned error code (>=400) with -f."
      }
    ],
    "related": [
      "jq",
      "dig",
      "nc",
      "ss"
    ]
  },
  {
    "id": "ssh",
    "name": "ssh",
    "level": "intermediate",
    "category": "Networking",
    "summary": "Open encrypted remote shell sessions, run remote commands, and tunnel ports.",
    "description": "Secure Shell (ssh) is the backbone of remote Linux administration. Beyond logging in securely with public-key cryptography, SSH lets you run one-off commands remotely, forward local ports to private databases, and jump through bastion hosts.",
    "syntax": "ssh [OPTION]... [USER@]HOST [COMMAND]",
    "arguments": [
      {
        "token": "USER@HOST",
        "desc": "Remote username and hostname or IP address."
      },
      {
        "token": "[COMMAND]",
        "desc": "Optional command to execute remotely before exiting immediately."
      }
    ],
    "flags": [
      {
        "flag": "-i KEYFILE",
        "desc": "Specify the private key identity file (e.g., ~/.ssh/id_ed25519)."
      },
      {
        "flag": "-p PORT",
        "desc": "Connect to a custom SSH port (default 22)."
      },
      {
        "flag": "-L local:host:remote",
        "desc": "Local port forwarding: access a remote private service on localhost."
      },
      {
        "flag": "-J JUMP_HOST",
        "desc": "Connect through an intermediate bastion/jump host."
      },
      {
        "flag": "-v",
        "desc": "Verbose handshake output (use -vvv when debugging key rejection)."
      },
      {
        "flag": "-N",
        "desc": "Do not execute a remote command (useful with -L tunnels)."
      }
    ],
    "examples": [
      {
        "title": "Connect using a specific SSH key",
        "cmd": "ssh -i ~/.ssh/id_ed25519 deploy@203.0.113.10",
        "output": "Welcome to Ubuntu 24.04 LTS\ndeploy@prod-01:~$",
        "explanation": "Key-based auth is far stronger and faster than password logins."
      },
      {
        "title": "Run a single command remotely without opening a shell",
        "cmd": "ssh prod \"uptime && df -h /\"",
        "output": " 16:45:01 up 42 days, load average: 0.12, 0.10, 0.08",
        "explanation": "Great for quick health checks and automated deployment steps."
      },
      {
        "title": "Forward a remote PostgreSQL port securely to your laptop",
        "cmd": "ssh -N -L 5432:127.0.0.1:5432 prod",
        "output": "(localhost:5432 now tunnels securely to prod)",
        "explanation": "Never expose database ports publicly when SSH tunneling is one line."
      },
      {
        "title": "Copy your public key to a server for passwordless login",
        "cmd": "ssh-copy-id -i ~/.ssh/id_ed25519.pub deploy@203.0.113.10",
        "output": "Number of key(s) added: 1",
        "explanation": "Safely appends your public key to remote ~/.ssh/authorized_keys with correct permissions."
      },
      {
        "title": "Debug why SSH rejected your key or timed out",
        "cmd": "ssh -vvv deploy@203.0.113.10",
        "output": "debug1: Offering public key: /home/alex/.ssh/id_ed25519 ED25519",
        "explanation": "Verbose logs reveal bad permissions, wrong usernames, or firewall drops instantly."
      },
      {
        "title": "Hop through a bastion server using ProxyJump",
        "cmd": "ssh -J bastion@pub.example.com app@10.0.1.15",
        "output": "app@private-01:~$",
        "explanation": "Reaches private VPC servers securely without copying private keys onto the bastion host."
      }
    ],
    "tips": [
      "Define friendly shortcuts (Host prod, HostName, User, IdentityFile) inside ~/.ssh/config so you only type ssh prod."
    ],
    "pitfalls": [
      "Key permissions must be strict (chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_ed25519) or SSH refuses the key."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Remote command exited with 0."
      },
      {
        "code": 255,
        "meaning": "SSH itself encountered an error (connection refused, auth failed, host key mismatch)."
      }
    ],
    "related": [
      "scp",
      "rsync",
      "tmux",
      "chmod"
    ]
  },
  {
    "id": "ping",
    "name": "ping",
    "level": "intermediate",
    "category": "Networking",
    "summary": "Verify network reachability and measure round-trip latency with ICMP packets.",
    "description": "ping sends ICMP Echo Request packets to a host and measures whether they come back, how long each round trip takes (RTT), and whether packets are being dropped. It is the fastest first check when diagnosing connectivity issues.",
    "syntax": "ping [OPTION]... HOST",
    "arguments": [
      {
        "token": "HOST",
        "desc": "Hostname or IP address to probe."
      }
    ],
    "flags": [
      {
        "flag": "-c COUNT",
        "desc": "Stop automatically after sending COUNT packets."
      },
      {
        "flag": "-i SECS",
        "desc": "Interval between packets (default 1 second)."
      },
      {
        "flag": "-W SECS",
        "desc": "Timeout waiting for each reply."
      },
      {
        "flag": "-4 / -6",
        "desc": "Force IPv4 or IPv6 resolution."
      },
      {
        "flag": "-q",
        "desc": "Quiet mode: print only start and summary statistics."
      }
    ],
    "examples": [
      {
        "title": "Send 4 test probes and exit cleanly",
        "cmd": "ping -c 4 1.1.1.1",
        "output": "64 bytes from 1.1.1.1: icmp_seq=1 ttl=57 time=14.2 ms\n--- 1.1.1.1 ping statistics ---\n4 packets transmitted, 4 received, 0% packet loss",
        "explanation": "Always add -c on Linux because ping runs infinitely by default."
      },
      {
        "title": "Test IPv4 vs DNS resolution separately",
        "cmd": "ping -c 2 -4 example.com",
        "output": "PING example.com (93.184.216.34) 56(84) bytes of data.",
        "explanation": "If ping 1.1.1.1 succeeds but ping example.com fails, your problem is DNS — check dig!"
      },
      {
        "title": "Send faster probes with a strict timeout for health checks",
        "cmd": "ping -c 3 -i 0.2 -W 1 1.1.1.1",
        "output": "3 packets transmitted, 3 received, 0% packet loss, time 402ms",
        "explanation": "Finishes in under half a second instead of waiting 3+ seconds."
      },
      {
        "title": "Print only the summary statistics (quiet mode)",
        "cmd": "ping -c 5 -q 8.8.8.8",
        "output": "5 packets transmitted, 5 received, 0% packet loss\nrtt min/avg/max = 11.4/12.8/15.1 ms",
        "explanation": "Great for quickly checking average latency and jitter."
      },
      {
        "title": "Check IPv6 connectivity explicitly",
        "cmd": "ping -6 -c 3 example.com",
        "output": "64 bytes from 2606:2800:220:1:248:1893:25c8:1946: icmp_seq=1 time=16.4 ms",
        "explanation": "Helps isolate dual-stack issues where IPv4 works but IPv6 routes fail."
      },
      {
        "title": "Use ping inside a conditional check to wait for a server reboot",
        "cmd": "until ping -c 1 -W 1 10.0.1.10 >/dev/null 2>&1; do sleep 2; done; echo \"Host is back!\"",
        "output": "Host is back!",
        "explanation": "Alerts you the exact moment a rebooting server starts answering again."
      }
    ],
    "tips": [
      "A high packet-loss percentage or wildly fluctuating latency (jitter) points to congestion or faulty Wi-Fi/cables."
    ],
    "pitfalls": [
      "Many cloud servers and firewalls intentionally block ICMP — a failed ping does NOT prove a web server is down! Test TCP ports with nc or curl."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "At least one reply was received."
      },
      {
        "code": 1,
        "meaning": "No replies received (timeout or 100% loss)."
      },
      {
        "code": 2,
        "meaning": "Other error (e.g., unknown host)."
      }
    ],
    "related": [
      "dig",
      "curl",
      "nc",
      "ss"
    ]
  },
  {
    "id": "free",
    "name": "free",
    "level": "intermediate",
    "category": "Processes & Disk",
    "summary": "Inspect total, used, free, cached, and available RAM and swap memory.",
    "description": "free reads /proc/meminfo to show how your system uses memory. The most important column is \"available\" — Linux aggressively uses spare RAM for disk caching, so a low \"free\" column is completely healthy as long as \"available\" is high.",
    "syntax": "free [OPTION]...",
    "arguments": [
      {
        "token": "No arguments",
        "desc": "Displays RAM and swap usage once in kibibytes."
      }
    ],
    "flags": [
      {
        "flag": "-h, --human",
        "desc": "Show automatically scaled human units (Mi, Gi)."
      },
      {
        "flag": "-m / -g",
        "desc": "Force output in mebibytes (-m) or gibibytes (-g)."
      },
      {
        "flag": "-s SECS",
        "desc": "Refresh continuously every SECS seconds (like a mini monitor)."
      },
      {
        "flag": "-t, --total",
        "desc": "Add a combined RAM + swap Total row."
      },
      {
        "flag": "-w, --wide",
        "desc": "Separate buffers and page cache into distinct columns."
      }
    ],
    "examples": [
      {
        "title": "Check readable RAM and swap usage",
        "cmd": "free -h",
        "output": "               total        used        free      shared  buff/cache   available\nMem:            15Gi       4.2Gi       6.1Gi       380Mi       5.2Gi        10Gi\nSwap:          4.0Gi          0B       4.0Gi",
        "explanation": "Focus on \"available\" (10Gi), NOT \"free\" (6.1Gi) — cache is reclaimed instantly when apps need memory."
      },
      {
        "title": "Monitor memory live every 2 seconds",
        "cmd": "free -h -s 2",
        "output": "(updates memory snapshot every 2s; Ctrl+C to stop)",
        "explanation": "Handy while watching a heavy build, database import, or suspected leak."
      },
      {
        "title": "Show RAM + swap combined total",
        "cmd": "free -ht",
        "output": "Total:          19Gi       4.2Gi        14Gi",
        "explanation": "Adds a convenient summary line at the bottom."
      },
      {
        "title": "Print values in megabytes for quick scripting",
        "cmd": "free -m | awk '/^Mem:/ {print $7 \" MB available\"}'",
        "output": "10420 MB available",
        "explanation": "Column 7 of the Mem: row is the exact available memory."
      },
      {
        "title": "Separate buffers and cache columns",
        "cmd": "free -hw",
        "output": "(splits buff/cache into separate buffers and cache columns)",
        "explanation": "Helps diagnose heavy filesystem metadata vs page caching."
      },
      {
        "title": "Watch RAM deltas with 5 quick samples",
        "cmd": "free -h -s 1 -c 5",
        "output": "(prints 5 snapshots, one per second, then exits)",
        "explanation": "Great for short automated diagnostic captures."
      }
    ],
    "tips": [
      "Remember the classic Linux rule: \"unused RAM is wasted RAM\" — high buff/cache means your OS is speeding up disk reads!"
    ],
    "pitfalls": [
      "Heavy swap usage accompanied by slowness means active memory pressure — inspect top consumers with ps aux --sort=-%mem."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Memory summary displayed."
      },
      {
        "code": 1,
        "meaning": "Invalid flag or interval."
      }
    ],
    "related": [
      "uptime",
      "ps",
      "df",
      "watch"
    ]
  },
  {
    "id": "uptime",
    "name": "uptime",
    "level": "intermediate",
    "category": "Processes & Disk",
    "summary": "Show system run duration, logged-in users, and 1/5/15-minute load averages.",
    "description": "uptime gives a one-line pulse check of any server: the current clock, how long since the last boot, how many user sessions are active, and the 1-, 5-, and 15-minute load averages (runnable/waiting tasks).",
    "syntax": "uptime [OPTION]",
    "arguments": [
      {
        "token": "No arguments",
        "desc": "Prints the standard one-line uptime and load summary."
      }
    ],
    "flags": [
      {
        "flag": "-p, --pretty",
        "desc": "Print only a friendly human-readable uptime duration."
      },
      {
        "flag": "-s, --since",
        "desc": "Print the exact timestamp when the system booted (YYYY-MM-DD HH:MM:SS)."
      }
    ],
    "examples": [
      {
        "title": "Quick server health check",
        "cmd": "uptime",
        "output": " 18:04:12 up 42 days,  6:18,  2 users,  load average: 0.48, 0.35, 0.29",
        "explanation": "If 1-min load (0.48) > 15-min (0.29), load is rising; compare against CPU core count (nproc)."
      },
      {
        "title": "Print friendly uptime only",
        "cmd": "uptime -p",
        "output": "up 6 weeks, 6 hours, 18 minutes",
        "explanation": "Cleaner output for dashboards or status messages."
      },
      {
        "title": "Find the exact last boot date and time",
        "cmd": "uptime -s",
        "output": "2026-11-13 11:46:02",
        "explanation": "Helpful to check if an unexpected reboot happened overnight."
      },
      {
        "title": "Compare load average against CPU core count",
        "cmd": "uptime && nproc",
        "output": " 18:04:12 up 42 days, ... load average: 0.48, 0.35, 0.29\n4",
        "explanation": "Load 2.0 on a 4-core CPU is ~50% utilized; load 8.0 means heavy queueing."
      },
      {
        "title": "Check uptime across a remote server",
        "cmd": "ssh prod uptime",
        "output": " 18:04:15 up 120 days,  1:10,  1 user,  load average: 0.12, 0.10, 0.08",
        "explanation": "Fastest one-liner to verify both SSH reachability and server load."
      },
      {
        "title": "Pair with free and df for a 1-second triage report",
        "cmd": "uptime && free -h && df -h /",
        "output": "(displays load, RAM, and root disk space together)",
        "explanation": "Classic first three commands to run on any slow server."
      }
    ],
    "tips": [
      "Linux load average counts CPU-runnable tasks AND uninterruptible disk I/O waiters — high load with low CPU % often means slow disks!"
    ],
    "pitfalls": [
      "A load average of 3.0 is overloaded on a 1-core VM, yet completely relaxed on a 16-core server."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Success."
      },
      {
        "code": 1,
        "meaning": "Failed to read uptime or invalid flag."
      }
    ],
    "related": [
      "free",
      "ps",
      "df",
      "watch"
    ]
  },
  {
    "id": "gzip",
    "name": "gzip",
    "level": "intermediate",
    "category": "Archives & Links",
    "summary": "Compress or decompress single files quickly into .gz format (preserving or replacing).",
    "description": "gzip shrinks individual files (logs, SQL dumps, CSV exports) using fast DEFLATE compression. By default it replaces the original file with file.gz — add -k to keep the original intact. For multiple files/folders, combine with tar (-czf).",
    "syntax": "gzip [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "Files to compress (or decompress with -d). Reads stdin if omitted."
      }
    ],
    "flags": [
      {
        "flag": "-d, --decompress",
        "desc": "Decompress .gz files (same as running gunzip)."
      },
      {
        "flag": "-k, --keep",
        "desc": "Keep the original input file instead of deleting it."
      },
      {
        "flag": "-l, --list",
        "desc": "Show compressed size, uncompressed size, and compression ratio."
      },
      {
        "flag": "-c, --stdout",
        "desc": "Write output to stdout so you can pipe or redirect without altering the file."
      },
      {
        "flag": "-1 / -9",
        "desc": "Compression level: -1 (fastest), -6 (default), -9 (smallest size)."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Print percentage saved for each processed file."
      }
    ],
    "examples": [
      {
        "title": "Compress a large log while keeping the original",
        "cmd": "gzip -kv app.log",
        "output": "app.log:\t 82.4% -- created app.log.gz",
        "explanation": "Without -k, gzip removes app.log after creating app.log.gz."
      },
      {
        "title": "Decompress a .gz file",
        "cmd": "gzip -d backup.sql.gz",
        "output": "(restores backup.sql)",
        "explanation": "Equivalent to gunzip backup.sql.gz."
      },
      {
        "title": "Inspect compression ratio without extracting",
        "cmd": "gzip -l app.log.gz",
        "output": "  compressed  uncompressed  ratio uncompressed_name\n     1842910      10485760  82.4% app.log",
        "explanation": "Checks how much disk space you will need before unzipping."
      },
      {
        "title": "Stream-compress a database dump on the fly",
        "cmd": "pg_dump mydb | gzip -c > mydb.sql.gz",
        "output": "(never writes huge uncompressed .sql to disk)",
        "explanation": "Saves massive disk space and speeds up backup pipelines."
      },
      {
        "title": "Search inside a compressed log without unzipping it",
        "cmd": "zgrep \"ERROR\" /var/log/syslog.2.gz",
        "output": "Dec 23 09:12:04 prod app: ERROR Timeout",
        "explanation": "Companion tools zcat, zless, and zgrep read .gz files transparently!"
      },
      {
        "title": "Use maximum compression for cold archival",
        "cmd": "gzip -9v archive.tar",
        "output": "archive.tar:\t 78.1% -- created archive.tar.gz",
        "explanation": "Trades extra CPU time for a smaller archived file."
      }
    ],
    "tips": [
      "Always use -k while learning so you never accidentally delete an original file prematurely."
    ],
    "pitfalls": [
      "gzip compresses ONE file at a time — it cannot bundle folders on its own (use tar -czf for directories)."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Operation succeeded."
      },
      {
        "code": 1,
        "meaning": "Error (corrupt archive, missing file, already .gz)."
      }
    ],
    "related": [
      "tar",
      "du",
      "dd"
    ]
  },
  {
    "id": "wget",
    "name": "wget",
    "level": "intermediate",
    "category": "Networking",
    "summary": "Download files non-interactively over HTTP/HTTPS with resume, retries, and mirroring.",
    "description": "While curl excels at inspecting APIs and raw headers, wget shines at downloading files reliably over shaky connections — automatically following redirects, retrying failures, resuming interrupted transfers, and mirroring static directories.",
    "syntax": "wget [OPTION]... [URL]...",
    "arguments": [
      {
        "token": "URL...",
        "desc": "One or more HTTP, HTTPS, or FTP URLs to download."
      }
    ],
    "flags": [
      {
        "flag": "-O FILE",
        "desc": "Save download to a specific filename (-O - streams to stdout)."
      },
      {
        "flag": "-c, --continue",
        "desc": "Resume a partially downloaded file instead of restarting."
      },
      {
        "flag": "-q, --quiet",
        "desc": "Suppress progress output (great in scripts/Dockerfiles)."
      },
      {
        "flag": "-P DIR",
        "desc": "Save downloaded files inside target directory DIR."
      },
      {
        "flag": "-i FILE",
        "desc": "Read a list of URLs to download from FILE."
      },
      {
        "flag": "--limit-rate=RATE",
        "desc": "Throttle download speed (e.g., 2m for 2 MB/s)."
      }
    ],
    "examples": [
      {
        "title": "Download a file into your current folder",
        "cmd": "wget https://example.com/releases/app.tar.gz",
        "output": "Saving to: 'app.tar.gz'\napp.tar.gz  100%[=========>] 14.2M  8.4MB/s  in 1.7s",
        "explanation": "Automatically follows redirects and shows a clear progress bar."
      },
      {
        "title": "Resume an interrupted large download",
        "cmd": "wget -c https://example.com/ubuntu.iso",
        "output": "(continues downloading from the remaining byte offset)",
        "explanation": "Essential when downloading multi-GB ISOs over unstable Wi-Fi."
      },
      {
        "title": "Save under a custom filename in a specific folder",
        "cmd": "wget -P /tmp -O latest.json https://api.example.com/status",
        "output": "Saving to: '/tmp/latest.json'",
        "explanation": "Avoids messy query-string filenames like download?id=42&fmt=json."
      },
      {
        "title": "Download quietly inside a script or Dockerfile",
        "cmd": "wget -q https://example.com/config.yml",
        "output": "(downloads silently; exits non-zero on error)",
        "explanation": "Keeps CI build logs crisp and readable."
      },
      {
        "title": "Batch-download every URL listed in a text file",
        "cmd": "wget -i urls.txt -P downloads/",
        "output": "(fetches each URL sequentially into downloads/)",
        "explanation": "Simple zero-loop bulk downloader."
      },
      {
        "title": "Check whether a URL exists without downloading it",
        "cmd": "wget --spider https://example.com/file.zip",
        "output": "HTTP request sent, awaiting response... 200 OK\nRemote file exists.",
        "explanation": "Fast link checker that saves zero bytes to disk."
      }
    ],
    "tips": [
      "For quick JSON API calls and custom POST headers, prefer curl; for resumable file grabs, prefer wget."
    ],
    "pitfalls": [
      "Running wget on the same URL twice without -O creates app.tar.gz.1 instead of overwriting."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Download completed cleanly."
      },
      {
        "code": 4,
        "meaning": "Network failure."
      },
      {
        "code": 8,
        "meaning": "Server issued an error response (e.g., 404 or 500)."
      }
    ],
    "related": [
      "curl",
      "tar",
      "scp"
    ]
  },
  {
    "id": "pkill",
    "name": "pkill",
    "level": "intermediate",
    "category": "Processes & Disk",
    "summary": "Send signals to matching running processes directly by name or command line.",
    "description": "pkill saves you from running ps aux | grep ... and copying PIDs by hand. Paired with its read-only twin pgrep (always preview with pgrep -af first!), it signals processes matching a name, regex, user, or full argument string.",
    "syntax": "pkill [OPTION]... PATTERN",
    "arguments": [
      {
        "token": "PATTERN",
        "desc": "Process name or extended regular expression to match."
      }
    ],
    "flags": [
      {
        "flag": "-f, --full",
        "desc": "Match against the FULL command line (arguments included), not just the short process name."
      },
      {
        "flag": "-i, --ignore-case",
        "desc": "Case-insensitive matching."
      },
      {
        "flag": "-u USER",
        "desc": "Restrict matches to processes owned by USER."
      },
      {
        "flag": "-x, --exact",
        "desc": "Require an exact match of the entire process name."
      },
      {
        "flag": "-SIGNAL",
        "desc": "Signal to send (e.g., -9, -TERM, -HUP)."
      },
      {
        "flag": "-e, --echo",
        "desc": "Print which process names and PIDs were signaled."
      }
    ],
    "examples": [
      {
        "title": "Preview matching processes safely with pgrep first",
        "cmd": "pgrep -af node",
        "output": "4821 node server.js\n5012 node worker.js",
        "explanation": "ALWAYS run pgrep -af before pkill so you confirm exactly what gets stopped!"
      },
      {
        "title": "Stop a specific script by its full command line",
        "cmd": "pkill -f \"node worker.js\"",
        "output": "(sends SIGTERM to PID 5012 only)",
        "explanation": "Without -f, pkill only sees the binary name \"node\" and would hit server.js too."
      },
      {
        "title": "Force-kill a frozen exact process name",
        "cmd": "pkill -9 -x firefox",
        "output": "(terminates exact process \"firefox\")",
        "explanation": "-x prevents accidentally matching firefox-helper or unrelated scripts."
      },
      {
        "title": "Reload nginx gracefully by name",
        "cmd": "sudo pkill -HUP nginx",
        "output": "(sends SIGHUP to nginx)",
        "explanation": "Tells daemons to re-read config without dropping active traffic."
      },
      {
        "title": "Stop all processes owned by a specific test user",
        "cmd": "sudo pkill -u tester",
        "output": "(sends SIGTERM to every process owned by tester)",
        "explanation": "Useful for cleaning up stale sessions or sandbox users."
      },
      {
        "title": "See exactly what pkill matched with -e",
        "cmd": "pkill -ef \"sleep 300\"",
        "output": "sleep killed (pid 5412)",
        "explanation": "-e gives immediate confirmation instead of silent exit."
      }
    ],
    "tips": [
      "Remember: pgrep -af <pattern> shows what matches; once satisfied, switch pgrep -af to pkill -ef!"
    ],
    "pitfalls": [
      "Never run pkill -f inside a script matching its own script name — it can kill itself mid-execution!"
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "One or more processes matched and were signaled."
      },
      {
        "code": 1,
        "meaning": "No matching processes were found."
      }
    ],
    "related": [
      "kill",
      "ps",
      "systemctl",
      "lsof"
    ]
  },
  {
    "id": "alias",
    "name": "alias",
    "level": "intermediate",
    "category": "Help & Basics",
    "summary": "Create short custom shortcuts for long commands you type every day.",
    "description": "alias maps a brief name (like ll, gs, or ports) to a longer command string. Define aliases temporarily in your current terminal or permanently inside ~/.bashrc / ~/.zshrc to dramatically speed up daily workflows.",
    "syntax": "alias [NAME='COMMAND']",
    "arguments": [
      {
        "token": "NAME='COMMAND'",
        "desc": "Alias name and the command it expands to (NO spaces around =!)."
      }
    ],
    "flags": [
      {
        "flag": "No args",
        "desc": "List every alias currently defined in your shell session."
      },
      {
        "flag": "unalias NAME",
        "desc": "Remove a single alias from the current session."
      },
      {
        "flag": "\\cmd",
        "desc": "Prefix with a backslash to temporarily bypass an alias and run the original command."
      }
    ],
    "examples": [
      {
        "title": "List all currently active aliases",
        "cmd": "alias",
        "output": "alias gs='git status'\nalias ll='ls -lah'",
        "explanation": "Many Linux distros ship helpful aliases like ll and grep --color=auto by default."
      },
      {
        "title": "Create a shortcut for detailed human-readable listings",
        "cmd": "alias ll=\"ls -lah\"",
        "output": "(ll now expands to ls -lah)",
        "explanation": "No spaces are allowed before or after the = sign."
      },
      {
        "title": "Add a quick port-inspection shortcut",
        "cmd": "alias ports=\"sudo ss -tulpn\"",
        "output": "(typing ports lists all listening TCP/UDP sockets)",
        "explanation": "Saves memorizing tricky flag combinations."
      },
      {
        "title": "Persist an alias permanently in ~/.bashrc",
        "cmd": "echo 'alias ..=\"cd ..\"' >> ~/.bashrc && source ~/.bashrc",
        "output": "(available in every future terminal session)",
        "explanation": "source ~/.bashrc loads the new alias immediately without restarting your terminal."
      },
      {
        "title": "Temporarily bypass an alias for one command",
        "cmd": "\\ls",
        "output": "(runs raw unaliased /usr/bin/ls)",
        "explanation": "Handy when an alias like ls --color or rm -i interferes with a one-liner."
      },
      {
        "title": "Remove an alias you no longer want",
        "cmd": "unalias ll",
        "output": "(deletes ll from the current shell session)",
        "explanation": "To remove permanently, also delete its line from ~/.bashrc."
      }
    ],
    "tips": [
      "Whenever you need arguments inserted in the middle or logic/loops, write a shell function instead of an alias!"
    ],
    "pitfalls": [
      "Aliases are NOT expanded inside non-interactive shell scripts by default — always write full commands inside scripts."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Alias set or listed."
      },
      {
        "code": 1,
        "meaning": "Requested alias name not found."
      }
    ],
    "related": [
      "which",
      "history",
      "echo",
      "ls"
    ]
  }
];
