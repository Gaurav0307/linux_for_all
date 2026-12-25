// 24 Essential Beginner Linux Commands — Complete Reference Data (6 examples each)

export const BEGINNER_COMMANDS = [
  {
    "id": "pwd",
    "name": "pwd",
    "level": "beginner",
    "category": "Navigation",
    "summary": "Print the full absolute path of your current working directory.",
    "description": "Stands for \"Print Working Directory\". Whenever you lose track of where you are inside the Linux filesystem tree, pwd shows your exact location starting from the root directory (/). It is especially valuable before running destructive commands like rm or mv.",
    "syntax": "pwd [OPTION]",
    "arguments": [
      {
        "token": "No arguments",
        "desc": "pwd operates on the current shell directory and accepts no path operands."
      }
    ],
    "flags": [
      {
        "flag": "-L",
        "desc": "Print the logical path from $PWD, preserving symbolic links (default in most shells)."
      },
      {
        "flag": "-P",
        "desc": "Print the physical path, resolving all symbolic links to the real directory on disk."
      },
      {
        "flag": "--help",
        "desc": "Display a brief usage summary and exit."
      }
    ],
    "examples": [
      {
        "title": "Check your current directory",
        "cmd": "pwd",
        "output": "/home/alex/projects/web",
        "explanation": "Shows the exact path from root (/) to where your terminal is currently pointing.",
        "sandbox": true
      },
      {
        "title": "Resolve symlinks to the true physical path",
        "cmd": "pwd -P",
        "output": "/var/www/html/site-v2",
        "explanation": "Useful when /var/www/current is a symlink and you want to verify which real release folder you are editing."
      },
      {
        "title": "Save the current directory inside a script variable",
        "cmd": "project_dir=$(pwd) && echo \"Working in: $project_dir\"",
        "output": "Working in: /home/alex/projects/web",
        "explanation": "Command substitution $(pwd) captures the directory path so scripts can safely reference it later."
      },
      {
        "title": "Compare logical symlink path vs real disk path",
        "cmd": "pwd -L && pwd -P",
        "output": "/home/alex/current-site\n/var/www/releases/v2.4",
        "explanation": "Shows how -L preserves the symlink name you typed with cd, while -P reveals the true physical destination on disk."
      },
      {
        "title": "Verify your location before running a relative delete",
        "cmd": "pwd && ls -la",
        "output": "/home/alex/projects/temp\ntotal 8\ndrwxr-xr-x 2 alex alex 4096 Dec 25 10:02 .\n-rw-r--r-- 1 alex alex  120 Dec 25 10:01 draft.tmp",
        "explanation": "Chaining pwd before ls is a great safety habit whenever you plan to remove or overwrite files.",
        "sandbox": true
      },
      {
        "title": "Print the current directory inside a one-line status message",
        "cmd": "echo \"You are currently in: $(pwd)\"",
        "output": "You are currently in: /home/alex",
        "explanation": "Demonstrates command substitution $(...) feeding pwd output directly into another command."
      }
    ],
    "tips": [
      "Most shells show the current directory in the prompt (like ~/projects), where ~ means your home directory.",
      "In Bash, pwd is a shell builtin, so it runs instantaneously without spawning an external process."
    ],
    "pitfalls": [
      "If another terminal deletes your current directory, pwd still prints the old path until you cd away."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Current working directory printed successfully."
      },
      {
        "code": 1,
        "meaning": "Error occurred (for example, an invalid option or unreadable parent directory)."
      }
    ],
    "related": [
      "cd",
      "ls",
      "mkdir"
    ]
  },
  {
    "id": "ls",
    "name": "ls",
    "level": "beginner",
    "category": "Navigation",
    "summary": "List files and subdirectories with details like size, permissions, and timestamps.",
    "description": "ls is the most frequently run command in Linux. Without options it shows visible entries in the current directory; with flags you can reveal hidden dotfiles (starting with .), view permissions and owners, format sizes for humans, and sort by modification time or file size.",
    "syntax": "ls [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "Zero or more files or directories to list. Defaults to the current directory (.)."
      }
    ],
    "flags": [
      {
        "flag": "-a, --all",
        "desc": "Show hidden files (dotfiles starting with .) as well as . and .."
      },
      {
        "flag": "-A",
        "desc": "Show hidden files, but omit the special . and .. entries."
      },
      {
        "flag": "-l",
        "desc": "Long listing format: permissions, link count, owner, group, size, date, and name."
      },
      {
        "flag": "-h, --human-readable",
        "desc": "With -l, display sizes as 1.2K, 48M, or 2.3G instead of raw bytes."
      },
      {
        "flag": "-t",
        "desc": "Sort entries by modification time, newest first."
      },
      {
        "flag": "-S",
        "desc": "Sort entries by file size, largest first."
      },
      {
        "flag": "-r, --reverse",
        "desc": "Reverse the sorting order (e.g., -ltr puts newest at the bottom)."
      },
      {
        "flag": "-R, --recursive",
        "desc": "List subdirectories recursively."
      },
      {
        "flag": "-d",
        "desc": "List directory names themselves instead of their contents."
      }
    ],
    "examples": [
      {
        "title": "Detailed listing with hidden files and readable sizes",
        "cmd": "ls -lah",
        "output": "drwxr-xr-x 5 alex alex 4.0K Dec 25 10:02 .\n-rw-r--r-- 1 alex alex  214 Dec 20 08:15 .bashrc\n-rw-r--r-- 1 alex alex 1.4K Dec 25 09:44 notes.txt\ndrwxr-xr-x 4 alex alex 4.0K Dec 25 10:00 projects",
        "explanation": "Combines -l (details), -a (hidden files), and -h (human-readable sizes).",
        "sandbox": true
      },
      {
        "title": "Find the most recently modified files at the bottom",
        "cmd": "ls -ltr logs/",
        "output": "-rw-r--r-- 1 alex alex  812 Dec 24 14:20 app.log\n-rw-r--r-- 1 alex alex  390 Dec 25 09:18 error.log",
        "explanation": "Sorting oldest-to-newest keeps the newest files right above your next prompt."
      },
      {
        "title": "Check a directory itself instead of its contents",
        "cmd": "ls -ld projects/",
        "output": "drwxr-xr-x 4 alex alex 4096 Dec 25 10:00 projects/",
        "explanation": "Handy when inspecting permissions on a folder containing hundreds of files."
      },
      {
        "title": "List files sorted by size (largest first)",
        "cmd": "ls -lhS logs/",
        "output": "-rw-r--r-- 1 alex alex  190 Dec 25 09:20 app.log\n-rw-r--r-- 1 alex alex  146 Dec 25 09:20 error.log",
        "explanation": "-S sorts by file size descending; add -r (-lhSr) to put the largest files right at the bottom above your prompt."
      },
      {
        "title": "List files recursively through every subfolder",
        "cmd": "ls -R projects/",
        "output": "projects/:\nscripts  web\n\nprojects/scripts:\ndeploy.sh\n\nprojects/web:\napp.js  index.html",
        "explanation": "Quick built-in way to inspect an entire project tree when tree is not installed."
      },
      {
        "title": "Show only subdirectories in the current folder",
        "cmd": "ls -d */",
        "output": "data/  logs/  projects/",
        "explanation": "The trailing slash in */ tells the shell to match directories only, and -d stops ls from opening them."
      }
    ],
    "tips": [
      "Many distros alias ll=\"ls -alF\" — check yours with type ll.",
      "The first character of -l output shows file type: - (file), d (directory), l (symlink)."
    ],
    "pitfalls": [
      "Never parse the output of ls in shell scripts (filenames can contain spaces or newlines). Use shell globs or find instead.",
      "Forgetting -a makes you think config files like .env or .gitignore do not exist."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Success."
      },
      {
        "code": 1,
        "meaning": "Minor problem (e.g., cannot access a subdirectory due to permissions)."
      },
      {
        "code": 2,
        "meaning": "Serious problem (e.g., specified file does not exist or invalid flag)."
      }
    ],
    "related": [
      "pwd",
      "cd",
      "find",
      "chmod"
    ]
  },
  {
    "id": "cd",
    "name": "cd",
    "level": "beginner",
    "category": "Navigation",
    "summary": "Change your shell’s current working directory.",
    "description": "cd moves you around the filesystem hierarchy. Because it changes the state of your current shell session, it is a shell builtin rather than a standalone binary. Master its shortcuts (., .., ~, -) to navigate effortlessly.",
    "syntax": "cd [-L | -P] [DIRECTORY]",
    "arguments": [
      {
        "token": "DIRECTORY",
        "desc": "Target directory path. If omitted, jumps to your home directory ($HOME)."
      },
      {
        "token": "-",
        "desc": "Switch back to the previous directory ($OLDPWD) and print its path."
      },
      {
        "token": "~",
        "desc": "Shortcut for your home directory (e.g., /home/alex)."
      },
      {
        "token": "..",
        "desc": "Parent directory one level above the current directory."
      }
    ],
    "flags": [
      {
        "flag": "-L",
        "desc": "Follow symbolic links logically (default)."
      },
      {
        "flag": "-P",
        "desc": "Use the physical directory structure without following symbolic links."
      }
    ],
    "examples": [
      {
        "title": "Move into a relative subdirectory",
        "cmd": "cd projects/web",
        "output": "(now in ~/projects/web)",
        "explanation": "Paths not starting with / are resolved relative to your current directory.",
        "sandbox": true
      },
      {
        "title": "Jump straight back to your previous directory",
        "cmd": "cd -",
        "output": "/home/alex",
        "explanation": "Works like an undo button for cd — toggle between two folders instantly."
      },
      {
        "title": "Go up two levels in one command",
        "cmd": "cd ../..",
        "output": "(moves up two parent directories)",
        "explanation": "Chain .. with slashes to climb quickly out of deep directory trees."
      },
      {
        "title": "Return home from anywhere",
        "cmd": "cd",
        "output": "(now in ~)",
        "explanation": "Calling cd with no arguments always returns you to $HOME."
      },
      {
        "title": "Jump directly to a subfolder inside your home directory from anywhere",
        "cmd": "cd ~/projects/scripts",
        "output": "(now in /home/alex/projects/scripts)",
        "explanation": "No matter how deep you are (e.g., /var/log/nginx), ~ always expands to your home directory.",
        "sandbox": true
      },
      {
        "title": "Enter a folder whose name contains spaces",
        "cmd": "cd \"My Linux Notes\"",
        "output": "(now in ~/My Linux Notes)",
        "explanation": "Without quotes (or backslashes like My\\ Linux\\ Notes), cd treats each word as a separate argument and fails."
      }
    ],
    "tips": [
      "Press Tab while typing directory names to autocomplete and avoid typos.",
      "Wrap folder names containing spaces in quotes: cd \"My Documents\"."
    ],
    "pitfalls": [
      "cd requires execute (x) permission on the target directory, not just read (r) permission.",
      "Running cd inside a script only changes the script’s subshell directory, not your terminal’s."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Directory changed successfully."
      },
      {
        "code": 1,
        "meaning": "Target does not exist, is not a directory, or permission denied."
      }
    ],
    "related": [
      "pwd",
      "ls",
      "mkdir"
    ]
  },
  {
    "id": "mkdir",
    "name": "mkdir",
    "level": "beginner",
    "category": "Files & Folders",
    "summary": "Create one or more new directories, including nested parent folders.",
    "description": "mkdir creates directories in the filesystem. With the -p flag, it safely creates any missing parent directories along the path and succeeds silently if the directory already exists — making it a staple in automated setup scripts.",
    "syntax": "mkdir [OPTION]... DIRECTORY...",
    "arguments": [
      {
        "token": "DIRECTORY...",
        "desc": "One or more directory paths to create."
      }
    ],
    "flags": [
      {
        "flag": "-p, --parents",
        "desc": "Create missing parent directories as needed; do not error if the directory already exists."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Print a confirmation message for each created directory."
      },
      {
        "flag": "-m, --mode=MODE",
        "desc": "Set exact file permissions immediately upon creation (e.g., -m 700)."
      }
    ],
    "examples": [
      {
        "title": "Create a nested folder structure in one step",
        "cmd": "mkdir -p app/src/components",
        "output": "(creates app, app/src, and app/src/components)",
        "explanation": "Without -p, mkdir fails if app or app/src does not already exist.",
        "sandbox": true
      },
      {
        "title": "Scaffold multiple sibling folders with brace expansion",
        "cmd": "mkdir -pv project/{docs,src,tests}",
        "output": "mkdir: created directory 'project'\nmkdir: created directory 'project/docs'\nmkdir: created directory 'project/src'\nmkdir: created directory 'project/tests'",
        "explanation": "Bash brace expansion {a,b,c} expands before mkdir runs, creating an entire layout instantly."
      },
      {
        "title": "Create a private directory readable only by you",
        "cmd": "mkdir -m 700 ~/.secrets",
        "output": "(creates directory with drwx------)",
        "explanation": "Prevents a brief window where other users could read files before you run chmod."
      },
      {
        "title": "Create a directory and move straight into it",
        "cmd": "mkdir -p sandbox/demo && cd sandbox/demo",
        "output": "(creates folder and switches into it)",
        "explanation": "Using && ensures cd only runs if mkdir succeeded."
      },
      {
        "title": "Create numbered folders using a numeric range",
        "cmd": "mkdir -p week-{01..04}",
        "output": "(creates week-01, week-02, week-03, week-04)",
        "explanation": "Zero-padded brace ranges keep folders sorted properly in ls and file managers."
      },
      {
        "title": "Verify parent creation quietly without failing on re-run",
        "cmd": "mkdir -p data/backups && mkdir -p data/backups",
        "output": "(exits 0 both times with no error)",
        "explanation": "Shows why -p makes setup scripts safe to run repeatedly (idempotent).",
        "sandbox": true
      }
    ],
    "tips": [
      "Always prefer mkdir -p in scripts so re-running the script is safe (idempotent)."
    ],
    "pitfalls": [
      "Do not put spaces after commas inside brace expansion: {a, b} fails to expand."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "All directories created (or already existed with -p)."
      },
      {
        "code": 1,
        "meaning": "Failed due to existing name, missing parent without -p, or permission denied."
      }
    ],
    "related": [
      "cd",
      "touch",
      "rm",
      "chmod"
    ]
  },
  {
    "id": "touch",
    "name": "touch",
    "level": "beginner",
    "category": "Files & Folders",
    "summary": "Create empty files or update a file’s access and modification timestamps.",
    "description": "Although beginners mostly use touch to create blank files, its original job is updating file timestamps to the current time (or a specified date). If the named file does not exist, touch creates it empty unless -c is given.",
    "syntax": "touch [OPTION]... FILE...",
    "arguments": [
      {
        "token": "FILE...",
        "desc": "One or more file paths to create or update."
      }
    ],
    "flags": [
      {
        "flag": "-c, --no-create",
        "desc": "Do not create any files; only update timestamps of files that already exist."
      },
      {
        "flag": "-a",
        "desc": "Update only the access time."
      },
      {
        "flag": "-m",
        "desc": "Update only the modification time."
      },
      {
        "flag": "-t STAMP",
        "desc": "Set timestamp explicitly using [[CC]YY]MMDDhhmm[.ss]."
      },
      {
        "flag": "-r FILE",
        "desc": "Copy timestamps from a reference file instead of using the current clock."
      }
    ],
    "examples": [
      {
        "title": "Create a new empty file",
        "cmd": "touch readme.md",
        "output": "(creates empty readme.md if it does not exist)",
        "explanation": "Quickest way to create placeholder files before opening them in an editor.",
        "sandbox": true
      },
      {
        "title": "Create multiple files at once",
        "cmd": "touch index.html style.css app.js",
        "output": "(creates all three empty files)",
        "explanation": "Passing multiple filenames creates every missing file in one command."
      },
      {
        "title": "Update timestamp only if the file already exists",
        "cmd": "touch -c build.lock",
        "output": "(no new file created if build.lock is missing)",
        "explanation": "Prevents accidentally polluting a directory when refreshing cache markers."
      },
      {
        "title": "Create a series of numbered placeholder files",
        "cmd": "touch chapter-{1..3}.md",
        "output": "(creates chapter-1.md, chapter-2.md, chapter-3.md)",
        "explanation": "Pairs Bash brace expansion with touch to scaffold structured docs in one second."
      },
      {
        "title": "Set a specific historical timestamp on a file",
        "cmd": "touch -t 202601010930 report.txt",
        "output": "(sets timestamp to Jan 1, 2026 09:30)",
        "explanation": "Format is YYYYMMDDhhmm — handy for testing backup retention or build scripts."
      },
      {
        "title": "Copy the timestamp from one file onto another",
        "cmd": "touch -r notes.txt todo.md",
        "output": "(todo.md now matches notes.txt modification time)",
        "explanation": "Synchronizes file timestamps when preserving exact build or cache ordering."
      }
    ],
    "tips": [
      "touch never erases or overwrites the contents of an existing file."
    ],
    "pitfalls": [
      "The parent directory must already exist; touch cannot create missing folders (use mkdir -p first)."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Timestamps updated or empty files created."
      },
      {
        "code": 1,
        "meaning": "Permission denied or missing parent directory."
      }
    ],
    "related": [
      "mkdir",
      "cat",
      "echo",
      "ls"
    ]
  },
  {
    "id": "cp",
    "name": "cp",
    "level": "beginner",
    "category": "Files & Folders",
    "summary": "Copy files and entire directories from a source location to a destination.",
    "description": "cp duplicates files or directory trees while leaving the original untouched. By default it only copies regular files — add -r (or -a for archive mode) to copy directories recursively.",
    "syntax": "cp [OPTION]... SOURCE... DEST",
    "arguments": [
      {
        "token": "SOURCE...",
        "desc": "One or more source files or directories to copy."
      },
      {
        "token": "DEST",
        "desc": "Destination file path or target directory (if copying multiple sources, DEST must be a directory)."
      }
    ],
    "flags": [
      {
        "flag": "-r, -R, --recursive",
        "desc": "Copy directories and all of their contents recursively."
      },
      {
        "flag": "-a, --archive",
        "desc": "Archive mode: recursive copy preserving permissions, timestamps, owners, and symlinks."
      },
      {
        "flag": "-i, --interactive",
        "desc": "Prompt for confirmation before overwriting an existing file."
      },
      {
        "flag": "-n, --no-clobber",
        "desc": "Never overwrite an existing file at the destination."
      },
      {
        "flag": "-u, --update",
        "desc": "Copy only when SOURCE is newer than DEST or DEST is missing."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Explain each copy operation as it happens."
      },
      {
        "flag": "-p",
        "desc": "Preserve mode, ownership, and timestamps."
      }
    ],
    "examples": [
      {
        "title": "Create a quick backup copy of a config file",
        "cmd": "cp notes.txt notes.txt.bak",
        "output": "(copies notes.txt to notes.txt.bak)",
        "explanation": "Always back up configuration files before making risky edits.",
        "sandbox": true
      },
      {
        "title": "Copy an entire directory while keeping attributes",
        "cmd": "cp -a projects/web projects/web-backup",
        "output": "(recursively copies directory with metadata preserved)",
        "explanation": "-a is generally better than plain -r for backups because timestamps, symlinks, and executable bits stay intact."
      },
      {
        "title": "Safely copy with overwrite prompts",
        "cmd": "cp -iv *.log logs/",
        "output": "'app.log' -> 'logs/app.log'",
        "explanation": "-i asks before replacing existing files and -v shows what was copied."
      },
      {
        "title": "Prevent overwriting an existing file",
        "cmd": "cp -n notes.txt todo.md",
        "output": "(does nothing because todo.md already exists)",
        "explanation": "-n (--no-clobber) guarantees existing destination files are never replaced."
      },
      {
        "title": "Copy only when the source file is newer than the copy",
        "cmd": "cp -uv notes.txt notes.txt.bak",
        "output": "'notes.txt' -> 'notes.txt.bak'",
        "explanation": "-u (--update) skips unchanged older files, saving time on large folders."
      },
      {
        "title": "Create a timestamped backup before editing a file",
        "cmd": "cp data/config.json data/config.json.$(date +%F)",
        "output": "(saves e.g. data/config.json.2026-12-25)",
        "explanation": "Embedding $(date +%F) gives each backup a clean YYYY-MM-DD filename."
      }
    ],
    "tips": [
      "Use cp -a when duplicating project folders or backups locally; for large/remote syncs prefer rsync."
    ],
    "pitfalls": [
      "cp silently overwrites existing destination files unless you pass -i or -n.",
      "Forgetting -r when copying a directory triggers \"omitting directory\" error."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "All items copied successfully."
      },
      {
        "code": 1,
        "meaning": "Source missing, permission denied, or omitted directory without -r."
      }
    ],
    "related": [
      "mv",
      "rm",
      "rsync",
      "scp"
    ]
  },
  {
    "id": "mv",
    "name": "mv",
    "level": "beginner",
    "category": "Files & Folders",
    "summary": "Move or rename files and directories in a single atomic operation.",
    "description": "Linux has no separate \"rename\" command — renaming is simply moving a file to a new name in the same directory. On the same filesystem, mv only updates directory pointers, so moving a 10 GB file finishes in a millisecond.",
    "syntax": "mv [OPTION]... SOURCE... DEST",
    "arguments": [
      {
        "token": "SOURCE...",
        "desc": "One or more files or directories to move or rename."
      },
      {
        "token": "DEST",
        "desc": "New name (for renaming) or target directory (for moving)."
      }
    ],
    "flags": [
      {
        "flag": "-i, --interactive",
        "desc": "Prompt before overwriting an existing destination file."
      },
      {
        "flag": "-n, --no-clobber",
        "desc": "Do not overwrite an existing file."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Print each file or directory moved."
      },
      {
        "flag": "-u, --update",
        "desc": "Move only when SOURCE is newer than DEST or DEST does not exist."
      },
      {
        "flag": "-f, --force",
        "desc": "Do not prompt before overwriting (overrides -i)."
      }
    ],
    "examples": [
      {
        "title": "Rename a file in place",
        "cmd": "mv draft.txt final.txt",
        "output": "(renames draft.txt to final.txt)",
        "explanation": "Same directory, new filename — works for both files and folders.",
        "sandbox": true
      },
      {
        "title": "Move multiple files into a directory",
        "cmd": "mv -v report1.csv report2.csv data/",
        "output": "renamed 'report1.csv' -> 'data/report1.csv'\nrenamed 'report2.csv' -> 'data/report2.csv'",
        "explanation": "When multiple sources are listed, the final argument must be an existing directory."
      },
      {
        "title": "Move without risking accidental overwrites",
        "cmd": "mv -i notes.txt archive/notes.txt",
        "output": "mv: overwrite 'archive/notes.txt'?",
        "explanation": "Always consider -i when moving files into shared directories."
      },
      {
        "title": "Rename a directory safely",
        "cmd": "mv projects/web projects/frontend",
        "output": "(renames projects/web to projects/frontend)",
        "explanation": "Unlike cp, mv does not need -r for directories — it moves the whole folder instantly."
      },
      {
        "title": "Move only when source is newer than destination",
        "cmd": "mv -uv downloads/*.csv data/",
        "output": "renamed 'downloads/export.csv' -> 'data/export.csv'",
        "explanation": "Skips files when a newer version already lives in the target folder."
      },
      {
        "title": "Move hidden dotfiles into a folder without moving . or ..",
        "cmd": "mv .env .bashrc config-backup/",
        "output": "(moves both hidden files explicitly)",
        "explanation": "Avoid mv .* dir/ because .* matches .. (parent directory)! List hidden files explicitly or use .[!.]*."
      }
    ],
    "tips": [
      "Moving across different disks/partitions actually performs a copy followed by delete, which takes longer."
    ],
    "pitfalls": [
      "If you run mv file.txt typo_dir/ and typo_dir does not exist, mv fails with a trailing slash — without the slash, it silently renames file.txt to typo_dir!"
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Move or rename completed."
      },
      {
        "code": 1,
        "meaning": "Source missing, permission denied, or invalid target directory."
      }
    ],
    "related": [
      "cp",
      "rm",
      "ln"
    ]
  },
  {
    "id": "rm",
    "name": "rm",
    "level": "beginner",
    "category": "Files & Folders",
    "summary": "Permanently delete files and directories (there is no Trash bin).",
    "description": "rm unlinks files directly from the filesystem. Unlike desktop file managers, deleted files bypass any Recycle Bin and are immediately unrecoverable with standard tools. Double-check your path — especially when combining -r and -f.",
    "syntax": "rm [OPTION]... FILE...",
    "arguments": [
      {
        "token": "FILE...",
        "desc": "One or more files (or directories when using -r) to permanently remove."
      }
    ],
    "flags": [
      {
        "flag": "-r, -R, --recursive",
        "desc": "Remove directories and all files/subdirectories inside them."
      },
      {
        "flag": "-f, --force",
        "desc": "Ignore nonexistent files and never prompt for confirmation."
      },
      {
        "flag": "-i",
        "desc": "Prompt before every single removal."
      },
      {
        "flag": "-I",
        "desc": "Prompt once before removing more than 3 files or recursively."
      },
      {
        "flag": "-d, --dir",
        "desc": "Remove empty directories only (similar to rmdir)."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Print the path of every removed item."
      }
    ],
    "examples": [
      {
        "title": "Delete a single file",
        "cmd": "rm temp.txt",
        "output": "(permanently deletes temp.txt)",
        "explanation": "No confirmation prompt is shown by default.",
        "sandbox": true
      },
      {
        "title": "Safely delete with a single batch confirmation",
        "cmd": "rm -Iv *.tmp",
        "output": "rm: remove 4 arguments? y",
        "explanation": "-I strikes a great balance between safety and speed when cleaning up wildcards."
      },
      {
        "title": "Delete a directory and everything inside it",
        "cmd": "rm -r old-build/",
        "output": "(deletes old-build and all nested contents)",
        "explanation": "Always run ls on the target path first before executing rm -r."
      },
      {
        "title": "Delete an empty directory safely",
        "cmd": "rm -d empty-folder/",
        "output": "(removes empty-folder only if it contains zero files)",
        "explanation": "Safer than rm -r because Linux refuses to delete the folder if anything is still inside."
      },
      {
        "title": "Delete a file whose name starts with a hyphen",
        "cmd": "rm -- -weird-file.txt",
        "output": "(deletes -weird-file.txt)",
        "explanation": "The double dash (--) tells rm \"stop reading flags; everything after this is a filename\"."
      },
      {
        "title": "Preview wildcard matches before deleting",
        "cmd": "echo *.tmp && rm -i *.tmp",
        "output": "old.tmp test.tmp\nrm: remove regular empty file 'old.tmp'?",
        "explanation": "Printing with echo first lets you spot typos before rm touches disk."
      }
    ],
    "tips": [
      "Before running rm -r some/glob*, run ls some/glob* or echo some/glob* to preview exactly what matches.",
      "To delete a file literally named -badfile, use rm -- -badfile."
    ],
    "pitfalls": [
      "NEVER insert an accidental space in a glob like rm -rf / tmp/ — that attempts to wipe the entire filesystem!",
      "In scripts, always quote variables and guard them: rm -rf \"${BUILD_DIR:?}\" aborts if the variable is empty."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Files removed (or ignored with -f)."
      },
      {
        "code": 1,
        "meaning": "File missing (without -f), directory without -r, or permission denied."
      }
    ],
    "related": [
      "mv",
      "cp",
      "mkdir",
      "find"
    ]
  },
  {
    "id": "cat",
    "name": "cat",
    "level": "beginner",
    "category": "Reading Files",
    "summary": "Concatenate and print file contents straight to standard output.",
    "description": "Short for \"concatenate\", cat reads one or more files sequentially and prints them to your terminal (or pipes them to another command). It is ideal for short config files, joining files together, or quickly creating a small file.",
    "syntax": "cat [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "Files to read. With no file or -, reads from standard input."
      }
    ],
    "flags": [
      {
        "flag": "-n, --number",
        "desc": "Number all output lines starting from 1."
      },
      {
        "flag": "-b, --number-nonblank",
        "desc": "Number only non-empty lines."
      },
      {
        "flag": "-s, --squeeze-blank",
        "desc": "Collapse multiple consecutive empty lines into one."
      },
      {
        "flag": "-A, --show-all",
        "desc": "Reveal hidden tabs (^I), line endings ($), and non-printing characters."
      }
    ],
    "examples": [
      {
        "title": "View a short file with line numbers",
        "cmd": "cat -n notes.txt",
        "output": "     1\tLearn pwd, ls, and cd first\n     2\tPractice grep and pipes\n     3\tBack up config files before editing",
        "explanation": "-n helps pinpoint exact lines when reviewing logs or scripts.",
        "sandbox": true
      },
      {
        "title": "Combine two files into a new file",
        "cmd": "cat header.txt body.txt > full.txt",
        "output": "(writes merged contents into full.txt)",
        "explanation": "Uses output redirection (>) to save the concatenated stream."
      },
      {
        "title": "Spot hidden Windows CRLF line endings",
        "cmd": "cat -A script.sh",
        "output": "#!/bin/bash^M$\necho \"hi\"^M$",
        "explanation": "The ^M$ markers immediately explain why a script copied from Windows fails to execute."
      },
      {
        "title": "Number only non-empty lines",
        "cmd": "cat -b todo.md",
        "output": "     1\t# Linux Checklist\n     2\t- [x] Master navigation\n     3\t- [ ] Practice grep and wc",
        "explanation": "Unlike -n, -b skips blank lines so only real content lines get numbered."
      },
      {
        "title": "Collapse multiple blank lines into a single blank line",
        "cmd": "cat -s messy.txt",
        "output": "Section 1\n\nSection 2",
        "explanation": "-s (--squeeze-blank) cleans up overly spaced notes or auto-generated logs."
      },
      {
        "title": "Create a multi-line file with a heredoc",
        "cmd": "cat << EOF > greeting.txt\nHello Linux!\nLearning shell step by step.\nEOF",
        "output": "(writes both lines cleanly into greeting.txt)",
        "explanation": "Heredocs (<< EOF) are the cleanest way to write config blocks or templates from scripts."
      }
    ],
    "tips": [
      "For large files (thousands of lines), use less instead of cat so you do not flood your terminal scrollback."
    ],
    "pitfalls": [
      "Running cat on a binary file (images, executables) can garble your terminal; run reset if that happens.",
      "Avoid \"useless use of cat\" in pipelines: write grep ERROR file.log instead of cat file.log | grep ERROR."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "All files read and printed."
      },
      {
        "code": 1,
        "meaning": "File missing, is a directory, or permission denied."
      }
    ],
    "related": [
      "less",
      "head",
      "tail",
      "echo"
    ]
  },
  {
    "id": "less",
    "name": "less",
    "level": "beginner",
    "category": "Reading Files",
    "summary": "Browse large files and command output smoothly one screen at a time.",
    "description": "less is an interactive terminal pager designed for huge files — it does not load the entire file into memory, so opening a 5 GB log file is instant. You can scroll forward and backward, search with regex, jump to line numbers, and even watch live updates.",
    "syntax": "less [OPTION]... [FILE]",
    "arguments": [
      {
        "token": "[FILE]",
        "desc": "File to inspect. If omitted, reads piped data from standard input."
      }
    ],
    "flags": [
      {
        "flag": "-N",
        "desc": "Show line numbers along the left margin."
      },
      {
        "flag": "-S",
        "desc": "Chop (disable wrapping of) long lines; scroll sideways with arrow keys."
      },
      {
        "flag": "-i",
        "desc": "Ignore case when searching unless the search term contains uppercase letters."
      },
      {
        "flag": "-R",
        "desc": "Preserve ANSI color codes (great with git diff or grep --color=always)."
      },
      {
        "flag": "+F",
        "desc": "Start at the end of the file and follow new lines (like tail -f)."
      }
    ],
    "examples": [
      {
        "title": "Inspect a large log file without line wrapping",
        "cmd": "less -NS /var/log/syslog",
        "output": "(opens interactive pager with line numbers)",
        "explanation": "Press /ERROR then Enter to search, n for next match, N for previous, q to quit."
      },
      {
        "title": "Page through colored command output",
        "cmd": "grep --color=always \"ERROR\" logs/error.log | less -R",
        "output": "(keeps colored highlights inside the pager)",
        "explanation": "Without -R, ANSI color escape codes appear as messy [01;31m text."
      },
      {
        "title": "Jump directly to the end of a file",
        "cmd": "less +G app.log",
        "output": "(opens immediately scrolled to the bottom)",
        "explanation": "Press Shift+F inside less anytime to switch into live follow mode; Ctrl+C stops following."
      },
      {
        "title": "Open a file scrolled straight to the first match",
        "cmd": "less +/ERROR /var/log/syslog",
        "output": "(opens pager positioned right at the first ERROR line)",
        "explanation": "+/PATTERN runs a search immediately upon opening — press n to jump to the next hit."
      },
      {
        "title": "Search case-insensitively while ignoring wrapped lines",
        "cmd": "less -iS logs/app.log",
        "output": "(long log rows stay on one line; /warn matches WARN)",
        "explanation": "Press Right/Left arrow keys to pan wide JSON logs or CSV tables horizontally."
      },
      {
        "title": "Jump directly to a specific line number (e.g., line 42)",
        "cmd": "less -N +42 server.py",
        "output": "(opens directly at line 42 with line numbers)",
        "explanation": "Super handy when a compiler or traceback tells you the exact failing line."
      }
    ],
    "tips": [
      "Key bindings inside less: Space (next page), b (back page), g (top), G (bottom), /text (search forward), ?text (search back), q (quit)."
    ],
    "pitfalls": [
      "Forgetting q leaves the pager open and makes it look like your terminal is frozen."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Exited cleanly."
      },
      {
        "code": 1,
        "meaning": "Could not open specified file."
      }
    ],
    "related": [
      "cat",
      "head",
      "tail",
      "man"
    ]
  },
  {
    "id": "head",
    "name": "head",
    "level": "beginner",
    "category": "Reading Files",
    "summary": "Display the first lines (or bytes) of one or more files.",
    "description": "head quickly peeks at the top of a file — ideal for checking CSV column headers, inspecting the start of a script, or limiting long pipeline output to the top N results.",
    "syntax": "head [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "File(s) to read. Reads standard input if omitted."
      }
    ],
    "flags": [
      {
        "flag": "-n NUM, --lines=NUM",
        "desc": "Print the first NUM lines instead of the default 10. A leading minus (-n -5) prints all lines except the last 5."
      },
      {
        "flag": "-c NUM, --bytes=NUM",
        "desc": "Print the first NUM bytes (supports suffixes like K, M, G)."
      },
      {
        "flag": "-q, --quiet",
        "desc": "Suppress filename headers when passing multiple files."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Always print the filename header even for one file."
      }
    ],
    "examples": [
      {
        "title": "Preview CSV headers and first few rows",
        "cmd": "head -n 5 data/users.csv",
        "output": "id,name,role,active\n1,alex,admin,true\n2,sam,editor,true\n3,maya,viewer,false\n4,leo,editor,true",
        "explanation": "Inspecting the top rows lets you verify format before processing millions of records.",
        "sandbox": true
      },
      {
        "title": "Show the top 5 largest items in a directory",
        "cmd": "du -sh * | sort -hr | head -n 5",
        "output": "4.2G\tbackups\n1.1G\tmedia\n280M\tnode_modules",
        "explanation": "Classic DevOps pipeline: measure → sort descending → take the top 5."
      },
      {
        "title": "Remove the last 2 footer lines from a file",
        "cmd": "head -n -2 report.txt",
        "output": "(prints every line except the final 2)",
        "explanation": "Negative counts are supported in GNU head (Linux), though not in macOS BSD head."
      },
      {
        "title": "Inspect the first 2 lines of two files at once",
        "cmd": "head -n 2 logs/app.log logs/error.log",
        "output": "==> logs/app.log <==\n2026-12-25 09:01:00 INFO Server started on :8080\n2026-12-25 09:05:12 INFO GET /index.html 200\n\n==> logs/error.log <==\n2026-12-25 09:12:04 ERROR DB timeout\n2026-12-25 09:14:22 ERROR Retry failed",
        "explanation": "Passing multiple files automatically prints labeled ==> filename <== headers."
      },
      {
        "title": "Read just the first 20 bytes of a file",
        "cmd": "head -c 20 notes.txt",
        "output": "Learn pwd, ls, and c",
        "explanation": "Great for inspecting magic bytes or fixed-width headers without printing a massive single line."
      },
      {
        "title": "Suppress filename headers when combining multiple tops",
        "cmd": "head -q -n 1 logs/*.log",
        "output": "2026-12-25 09:01:00 INFO Server started on :8080\n2026-12-25 09:12:04 ERROR DB timeout",
        "explanation": "-q (--quiet) removes ==> headers for clean piping into other tools."
      }
    ],
    "tips": [
      "Always use -n 5 rather than the legacy shorthand -5 for better script clarity and portability."
    ],
    "pitfalls": [
      "Negative line counts like head -n -2 are a GNU extension and fail on macOS/BSD."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Success."
      },
      {
        "code": 1,
        "meaning": "Error reading file or invalid line count."
      }
    ],
    "related": [
      "tail",
      "cat",
      "less",
      "sort"
    ]
  },
  {
    "id": "tail",
    "name": "tail",
    "level": "beginner",
    "category": "Reading Files",
    "summary": "Display the last lines of a file or stream new log lines in real time.",
    "description": "tail is the counterpart to head — it shows the bottom of a file, where recent log entries live. With -f (or -F for rotated logs), tail stays running and streams new lines the instant another program writes them.",
    "syntax": "tail [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "File(s) to read. Defaults to standard input when omitted."
      }
    ],
    "flags": [
      {
        "flag": "-n NUM, --lines=NUM",
        "desc": "Print the last NUM lines (default 10). Use +NUM (e.g., -n +2) to start from line NUM onward."
      },
      {
        "flag": "-f, --follow",
        "desc": "Keep watching the file and output appended lines live. Press Ctrl+C to stop."
      },
      {
        "flag": "-F",
        "desc": "Follow by filename and retry if the file is rotated, truncated, or recreated."
      },
      {
        "flag": "-c NUM",
        "desc": "Print the last NUM bytes."
      },
      {
        "flag": "-q, --quiet",
        "desc": "Hide filename headers when watching multiple files."
      }
    ],
    "examples": [
      {
        "title": "View the last 3 lines of an error log",
        "cmd": "tail -n 3 logs/error.log",
        "output": "2026-12-25 09:14:22 ERROR Retry failed\n2026-12-25 09:18:55 ERROR Disk quota\n2026-12-25 09:20:11 ERROR Connection reset",
        "explanation": "Quickly see the newest errors at the bottom of a log.",
        "sandbox": true
      },
      {
        "title": "Watch a server log live (even across log rotations)",
        "cmd": "tail -F /var/log/nginx/error.log",
        "output": "(streams new lines in real time; Ctrl+C to exit)",
        "explanation": "-F handles logrotate replacing the file cleanly without silently stalling."
      },
      {
        "title": "Skip the header row of a CSV file",
        "cmd": "tail -n +2 data/users.csv",
        "output": "1,alex,admin,true\n2,sam,editor,true\n...",
        "explanation": "Starting at line +2 cleanly strips line 1 headers for downstream processing."
      },
      {
        "title": "Print the final 25 bytes of a file",
        "cmd": "tail -c 25 data/config.json",
        "output": "8080,\n  \"debug\": false\n}",
        "explanation": "Useful for inspecting the very end of single-line minified files or large binaries."
      },
      {
        "title": "Watch two log files simultaneously",
        "cmd": "tail -f logs/app.log logs/error.log",
        "output": "==> logs/app.log <==\n...\n==> logs/error.log <==\n...",
        "explanation": "tail tags each incoming chunk with its source filename whenever a new line arrives."
      },
      {
        "title": "Grab a middle slice (lines 2–3) by pairing head and tail",
        "cmd": "head -n 3 notes.txt | tail -n 2",
        "output": "Practice grep and pipes daily\nAlways preview find before -delete",
        "explanation": "Take the first 3 lines, then keep the last 2 of those — a classic Unix slice trick.",
        "sandbox": true
      }
    ],
    "tips": [
      "Filter a live log stream with grep --line-buffered: tail -f app.log | grep --line-buffered ERROR."
    ],
    "pitfalls": [
      "Remember that -f never exits on its own — press Ctrl+C to return to the shell prompt."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Completed successfully."
      },
      {
        "code": 1,
        "meaning": "File missing or unreadable."
      }
    ],
    "related": [
      "head",
      "less",
      "journalctl",
      "grep"
    ]
  },
  {
    "id": "echo",
    "name": "echo",
    "level": "beginner",
    "category": "Reading Files",
    "summary": "Print text, expand variables, or write quick one-liners to files.",
    "description": "echo outputs its arguments separated by spaces followed by a newline. It is one of the simplest ways to inspect environment variables like $PATH or $HOME, debug shell expansion, or append a line to a file using redirection.",
    "syntax": "echo [OPTION]... [STRING]...",
    "arguments": [
      {
        "token": "[STRING]...",
        "desc": "Text and/or variables to print to standard output."
      }
    ],
    "flags": [
      {
        "flag": "-n",
        "desc": "Do not print the trailing newline character."
      },
      {
        "flag": "-e",
        "desc": "Interpret backslash escapes such as \\n (newline), \\t (tab), and \\e (ANSI escape)."
      },
      {
        "flag": "-E",
        "desc": "Disable interpretation of backslash escapes (default)."
      }
    ],
    "examples": [
      {
        "title": "Inspect an environment variable",
        "cmd": "echo \"Hello, $USER — your home is $HOME\"",
        "output": "Hello, alex — your home is /home/alex",
        "explanation": "Double quotes allow $USER and $HOME to expand while preserving spaces.",
        "sandbox": true
      },
      {
        "title": "Append a new line to a file safely",
        "cmd": "echo \"Finish Linux lab\" >> todo.md",
        "output": "(appends one line to the end of todo.md)",
        "explanation": "Use >> to append! Single > overwrites the entire file."
      },
      {
        "title": "Print formatted multi-line text",
        "cmd": "echo -e \"Name\\tRole\\nAlex\\tAdmin\"",
        "output": "Name\tRole\nAlex\tAdmin",
        "explanation": "The -e flag turns \\t into a tab and \\n into a line break."
      },
      {
        "title": "Print without a trailing newline",
        "cmd": "echo -n \"Status: \" && echo \"OK\"",
        "output": "Status: OK",
        "explanation": "-n keeps the cursor on the same line, ideal for progress labels or piping exact tokens."
      },
      {
        "title": "Compare single quotes vs double quotes",
        "cmd": "echo \"$USER\" && echo '$USER'",
        "output": "alex\n$USER",
        "explanation": "Double quotes expand variables; single quotes print the literal characters untouched.",
        "sandbox": true
      },
      {
        "title": "Preview a dangerous glob command safely before running it",
        "cmd": "echo rm -f logs/*.old",
        "output": "rm -f logs/app.old logs/error.old",
        "explanation": "Prefixing a risky command with echo turns it into an instant dry run."
      }
    ],
    "tips": [
      "Single quotes ('...') keep text literal ($HOME prints as $HOME); double quotes (\"...\") expand variables.",
      "For strict cross-platform scripts, prefer printf over echo -e because echo behavior differs between shells."
    ],
    "pitfalls": [
      "Accidental single > instead of >> immediately wipes the destination file before writing."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Output written successfully."
      },
      {
        "code": 1,
        "meaning": "Write error (e.g., broken pipe or full disk)."
      }
    ],
    "related": [
      "cat",
      "touch",
      "whoami",
      "tee"
    ]
  },
  {
    "id": "history",
    "name": "history",
    "level": "beginner",
    "category": "Help & Basics",
    "summary": "Inspect, search, and replay previously executed shell commands.",
    "description": "Bash remembers the commands you run in a session (and persists them to ~/.bash_history on exit). Paired with Ctrl+R reverse search and bang expansions (!!, !$), history saves massive amounts of typing.",
    "syntax": "history [N] | history [OPTION]",
    "arguments": [
      {
        "token": "[N]",
        "desc": "Show only the last N commands from your history list."
      }
    ],
    "flags": [
      {
        "flag": "-c",
        "desc": "Clear the history list in the current shell session."
      },
      {
        "flag": "-d OFFSET",
        "desc": "Delete a single entry at line number OFFSET (handy if you typed a secret)."
      },
      {
        "flag": "-w",
        "desc": "Write the current in-memory history immediately to ~/.bash_history."
      },
      {
        "flag": "-r",
        "desc": "Read history lines from the history file into the current session."
      }
    ],
    "examples": [
      {
        "title": "View your last 10 commands",
        "cmd": "history 10",
        "output": "  101  pwd\n  102  ls -la\n  103  cat notes.txt\n  104  grep ERROR logs/error.log",
        "explanation": "Each command has an index number you can replay with !103.",
        "sandbox": true
      },
      {
        "title": "Re-run the previous command with sudo",
        "cmd": "sudo !!",
        "output": "(executes the last command prefixed with sudo)",
        "explanation": "!! expands to your previous command — a universal Linux time-saver."
      },
      {
        "title": "Search past commands containing ssh",
        "cmd": "history | grep ssh",
        "output": "   48  ssh -i ~/.ssh/prod deploy@203.0.113.10",
        "explanation": "Even faster interactively: press Ctrl+R and type ssh to cycle matches."
      },
      {
        "title": "Replay a previous command by its history number",
        "cmd": "!103",
        "output": "(re-executes command #103 from your history output)",
        "explanation": "Saves retyping long curl, ssh, or find pipelines you ran earlier in the session."
      },
      {
        "title": "Delete a single sensitive command from history",
        "cmd": "history -d 104",
        "output": "(removes entry #104 from in-memory history)",
        "explanation": "Follow with history -w to save the cleaned list to ~/.bash_history immediately."
      },
      {
        "title": "Find your 5 most frequently used commands",
        "cmd": "history | awk '{print $2}' | sort | uniq -c | sort -nr | head -n 5",
        "output": "     42 ls\n     31 cd\n     24 git\n     18 grep\n     11 cat",
        "explanation": "Fun real-world pipeline showing which commands dominate your workflow."
      }
    ],
    "tips": [
      "Prefix a command with a leading space (when HISTCONTROL=ignorespace/ignoreboth) to keep it out of history.",
      "!$ expands to the last argument of your previous command (e.g., mkdir demo && cd !$)."
    ],
    "pitfalls": [
      "Avoid passing passwords directly as command arguments — they get stored in plain text inside ~/.bash_history."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "History displayed or updated."
      },
      {
        "code": 1,
        "meaning": "Invalid option or out-of-range offset."
      }
    ],
    "related": [
      "grep",
      "man",
      "echo"
    ]
  },
  {
    "id": "man",
    "name": "man",
    "level": "beginner",
    "category": "Help & Basics",
    "summary": "Open the official offline manual page for any Linux command or config file.",
    "description": "man is your built-in offline documentation browser. It displays structured manuals (NAME, SYNOPSIS, DESCRIPTION, OPTIONS, EXIT STATUS, EXAMPLES) inside a pager identical to less. Knowing how to read man pages makes you self-sufficient on any server.",
    "syntax": "man [SECTION] NAME",
    "arguments": [
      {
        "token": "SECTION",
        "desc": "Optional section number: 1 (user commands), 2 (syscalls), 3 (C library), 5 (file formats), 8 (admin tools)."
      },
      {
        "token": "NAME",
        "desc": "Command, function, or config filename to look up."
      }
    ],
    "flags": [
      {
        "flag": "-k KEYWORD",
        "desc": "Search manual page names and one-line descriptions (same as apropos)."
      },
      {
        "flag": "-f NAME",
        "desc": "Print a concise one-line summary (same as whatis)."
      },
      {
        "flag": "-a",
        "desc": "Display all matching manual pages across all sections."
      }
    ],
    "examples": [
      {
        "title": "Read the manual for grep",
        "cmd": "man grep",
        "output": "GREP(1)         User Commands         GREP(1)\nNAME\n       grep - print lines that match patterns",
        "explanation": "Navigate with Space/b, search with /--recursive, press q to exit.",
        "sandbox": true
      },
      {
        "title": "Search for commands related to compression",
        "cmd": "man -k compress",
        "output": "gzip (1)  - compress or expand files\ntar (1)   - an archiving utility",
        "explanation": "Great when you know what task you want to do, but forgot the command name."
      },
      {
        "title": "Look up the crontab file format (section 5)",
        "cmd": "man 5 crontab",
        "output": "CRONTAB(5)       File Formats       CRONTAB(5)",
        "explanation": "Section 1 documents the crontab command, while section 5 documents the schedule syntax."
      },
      {
        "title": "Get a quick one-line description of a command",
        "cmd": "man -f chmod tar grep",
        "output": "chmod (1)  - change file mode bits\ntar (1)    - an archiving utility\ngrep (1)   - print lines that match patterns",
        "explanation": "Equivalent to whatis — fast way to remind yourself what an unfamiliar tool does."
      },
      {
        "title": "List every manual section available for a name",
        "cmd": "man -a -f printf",
        "output": "printf (1)  - format and print data\nprintf (3)  - formatted output conversion",
        "explanation": "Section 1 is the CLI command; section 3 is the C standard library function."
      },
      {
        "title": "Read the man page for a command inside your terminal",
        "cmd": "man ls",
        "output": "LS(1)   Linux For All Manual   LS(1)\nNAME\n    ls - List files and subdirectories...",
        "explanation": "Try it right now in the Practice Lab to view synopsis and top flags.",
        "sandbox": true
      }
    ],
    "tips": [
      "Most commands also support --help (e.g., tar --help) for a fast one-screen flag summary.",
      "For shell builtins like cd or export, use help cd instead of man cd."
    ],
    "pitfalls": [
      "Minimal Docker containers sometimes strip man pages to save disk space; use --help there."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Manual page displayed."
      },
      {
        "code": 16,
        "meaning": "No manual entry found for the requested name."
      }
    ],
    "related": [
      "which",
      "less",
      "history"
    ]
  },
  {
    "id": "which",
    "name": "which",
    "level": "beginner",
    "category": "Help & Basics",
    "summary": "Show the exact executable path that runs when you type a command.",
    "description": "which searches the directories listed in your $PATH environment variable to tell you where a command binary lives. It is essential for debugging version conflicts (such as having multiple Python or Node versions installed).",
    "syntax": "which [-a] COMMAND...",
    "arguments": [
      {
        "token": "COMMAND...",
        "desc": "One or more command names to locate."
      }
    ],
    "flags": [
      {
        "flag": "-a",
        "desc": "Print ALL matching executables in $PATH order, not just the first one."
      }
    ],
    "examples": [
      {
        "title": "Find which python3 binary is active",
        "cmd": "which python3",
        "output": "/usr/bin/python3",
        "explanation": "Confirms whether you are running the system interpreter or a virtual environment.",
        "sandbox": true
      },
      {
        "title": "List every matching executable in $PATH",
        "cmd": "which -a node",
        "output": "/home/alex/.nvm/versions/node/v22/bin/node\n/usr/bin/node",
        "explanation": "The first line wins when you run node without a full path."
      },
      {
        "title": "Verify multiple required CLI tools at once",
        "cmd": "which git curl jq",
        "output": "/usr/bin/git\n/usr/bin/curl\n/usr/bin/jq",
        "explanation": "If any tool is missing, which prints nothing for it and exits with status 1."
      },
      {
        "title": "Inspect the binary behind a command using command substitution",
        "cmd": "ls -l $(which python3)",
        "output": "lrwxrwxrwx 1 root root 10 Dec  1 08:00 /usr/bin/python3 -> python3.12",
        "explanation": "Follows the path right to the symlink to see the exact minor version installed."
      },
      {
        "title": "Check whether a command is a builtin vs disk binary",
        "cmd": "which cd grep",
        "output": "cd: shell builtin\n/usr/bin/grep",
        "explanation": "Shows the difference between shell builtins (like cd, pwd) and standalone binaries in /usr/bin.",
        "sandbox": true
      },
      {
        "title": "Fail fast in a script if a dependency is missing",
        "cmd": "which jq >/dev/null || echo \"Please install jq first\"",
        "output": "Please install jq first",
        "explanation": "Redirecting stdout keeps checks clean while || provides a helpful fallback message."
      }
    ],
    "tips": [
      "In Bash, command -v name and type -a name are even better because they also identify aliases, functions, and shell builtins."
    ],
    "pitfalls": [
      "which only searches executables in $PATH — it may not recognize shell builtins like cd or aliases."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "All requested commands were found."
      },
      {
        "code": 1,
        "meaning": "One or more commands were not found or not executable."
      }
    ],
    "related": [
      "man",
      "echo",
      "ls"
    ]
  },
  {
    "id": "whoami",
    "name": "whoami",
    "level": "beginner",
    "category": "Help & Basics",
    "summary": "Print the username associated with your current effective user ID.",
    "description": "whoami prints a single line: the name of the user account executing commands right now. It is especially useful when switching accounts via sudo/su, connecting over SSH to multiple servers, or checking privilege level inside automation scripts.",
    "syntax": "whoami [OPTION]",
    "arguments": [
      {
        "token": "No arguments",
        "desc": "whoami takes no positional arguments."
      }
    ],
    "flags": [
      {
        "flag": "--help",
        "desc": "Display usage help and exit."
      },
      {
        "flag": "--version",
        "desc": "Display version info and exit."
      }
    ],
    "examples": [
      {
        "title": "Check who you are logged in as",
        "cmd": "whoami",
        "output": "alex",
        "explanation": "Quick sanity check before editing system files or running admin commands.",
        "sandbox": true
      },
      {
        "title": "Verify effective user with sudo",
        "cmd": "sudo whoami",
        "output": "root",
        "explanation": "Confirms sudo elevated your effective UID to root."
      },
      {
        "title": "Guard a script that requires root privileges",
        "cmd": "if [ \"$(whoami)\" != \"root\" ]; then echo \"Run with sudo\"; exit 1; fi",
        "output": "Run with sudo",
        "explanation": "Gives users a clean error message before half-running a privileged script."
      },
      {
        "title": "Include the active username in a log or filename",
        "cmd": "echo \"Audit by $(whoami) on $(date +%F)\"",
        "output": "Audit by alex on 2026-12-25",
        "explanation": "Helpful when recording who executed a manual maintenance step on a shared server."
      },
      {
        "title": "Build a dynamic home path check",
        "cmd": "ls -ld \"/home/$(whoami)\"",
        "output": "drwxr-xr-x 5 alex alex 4096 Dec 25 10:02 /home/alex",
        "explanation": "Verifies permissions on the current user’s home folder dynamically."
      },
      {
        "title": "Compare whoami with id for full group info",
        "cmd": "whoami && id",
        "output": "alex\nuid=1000(alex) gid=1000(alex) groups=1000(alex),27(sudo),999(docker)",
        "explanation": "Use id whenever debugging why you can or cannot access docker, logs, or shared folders."
      }
    ],
    "tips": [
      "Run id instead when you also want numeric UID, primary GID, and every supplementary group you belong to."
    ],
    "pitfalls": [
      "whoami shows the effective user (who permissions apply as), not necessarily the original login user ($LOGNAME)."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Username printed."
      },
      {
        "code": 1,
        "meaning": "Could not look up username for the effective UID."
      }
    ],
    "related": [
      "echo",
      "chown",
      "chmod"
    ]
  },
  {
    "id": "wc",
    "name": "wc",
    "level": "beginner",
    "category": "Reading Files",
    "summary": "Count lines, words, characters, and bytes in files or piped input.",
    "description": "Short for \"word count\", wc is a tiny powerhouse for quick quantitative checks — counting error occurrences, measuring log size, checking how many files are in a directory, or verifying line counts after splitting data.",
    "syntax": "wc [OPTION]... [FILE]...",
    "arguments": [
      {
        "token": "[FILE]...",
        "desc": "Files to count. Reads from standard input if omitted."
      }
    ],
    "flags": [
      {
        "flag": "-l, --lines",
        "desc": "Print only the newline (line) count."
      },
      {
        "flag": "-w, --words",
        "desc": "Print only the word count."
      },
      {
        "flag": "-c, --bytes",
        "desc": "Print only the byte count."
      },
      {
        "flag": "-m, --chars",
        "desc": "Print only the character count (differs from bytes for UTF-8 emoji/accents)."
      },
      {
        "flag": "-L, --max-line-length",
        "desc": "Print the length of the longest line."
      }
    ],
    "examples": [
      {
        "title": "Count lines, words, and bytes of a file",
        "cmd": "wc notes.txt",
        "output": "  4  19 124 notes.txt",
        "explanation": "Columns are always: lines, words, bytes, filename.",
        "sandbox": true
      },
      {
        "title": "Count how many ERROR lines appear in a log",
        "cmd": "grep \"ERROR\" logs/error.log | wc -l",
        "output": "4",
        "explanation": "Piping into wc -l is the most common way to count matches (though grep -c does it directly).",
        "sandbox": true
      },
      {
        "title": "Count total lines across multiple source files",
        "cmd": "wc -l projects/web/*",
        "output": "  12 projects/web/app.js\n  14 projects/web/index.html\n  26 total",
        "explanation": "Passing multiple files prints each file plus a combined total row."
      },
      {
        "title": "Count only words in a file",
        "cmd": "wc -w notes.txt",
        "output": "19 notes.txt",
        "explanation": "Ideal for checking word counts of Markdown essays, blog posts, or docs.",
        "sandbox": true
      },
      {
        "title": "Count characters vs bytes for UTF-8 text",
        "cmd": "echo \"café ☕\" | wc -m && echo \"café ☕\" | wc -c",
        "output": "7\n10",
        "explanation": "Multi-byte UTF-8 characters (é, emoji) make byte count (-c) larger than character count (-m)."
      },
      {
        "title": "Find the length of the longest line in a file",
        "cmd": "wc -L logs/error.log",
        "output": "42 logs/error.log",
        "explanation": "Spotting unexpectedly huge lines helps uncover minified blobs or runaway log entries."
      }
    ],
    "tips": [
      "wc -l counts newline characters, not visually wrapped lines — a final line without a trailing newline is not counted."
    ],
    "pitfalls": [
      "Running ls | wc -l to count files miscounts if a filename contains a newline character."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Counts printed successfully."
      },
      {
        "code": 1,
        "meaning": "File missing or unreadable."
      }
    ],
    "related": [
      "grep",
      "sort",
      "uniq",
      "cat"
    ]
  },
  {
    "id": "rmdir",
    "name": "rmdir",
    "level": "beginner",
    "category": "Files & Folders",
    "summary": "Remove empty directories safely without risking accidental deletion of files.",
    "description": "rmdir deletes directories ONLY when they are completely empty. Compared to rm -r, it provides a built-in safety net — Linux refuses to remove the folder if any hidden or visible file remains inside.",
    "syntax": "rmdir [OPTION]... DIRECTORY...",
    "arguments": [
      {
        "token": "DIRECTORY...",
        "desc": "One or more empty directories to delete."
      }
    ],
    "flags": [
      {
        "flag": "-p, --parents",
        "desc": "Remove a directory and its ancestor directories if each becomes empty too."
      },
      {
        "flag": "-v, --verbose",
        "desc": "Print a message for every directory removed."
      },
      {
        "flag": "--ignore-fail-on-non-empty",
        "desc": "Suppress errors when a directory still contains files."
      }
    ],
    "examples": [
      {
        "title": "Remove a single empty directory",
        "cmd": "rmdir old-empty",
        "output": "(removes old-empty if empty)",
        "explanation": "Safely deletes the folder only when nothing is inside."
      },
      {
        "title": "Clean up an empty nested folder chain",
        "cmd": "rmdir -pv a/b/c",
        "output": "rmdir: removing directory, 'a/b/c'\nrmdir: removing directory, 'a/b'\nrmdir: removing directory, 'a'",
        "explanation": "Deletes c, then b, then a — stopping gracefully if any parent still holds another file."
      },
      {
        "title": "Delete several empty folders at once",
        "cmd": "rmdir temp1 temp2 temp3",
        "output": "(removes all empty ones listed)",
        "explanation": "Reports an error only for folders that are non-empty or missing."
      },
      {
        "title": "See why rmdir refuses to delete a folder",
        "cmd": "rmdir logs",
        "output": "rmdir: failed to remove 'logs': Directory not empty",
        "explanation": "Signals you to inspect logs/ with ls -la (don’t forget hidden dotfiles!)."
      },
      {
        "title": "Remove empty subdirectories automatically with find",
        "cmd": "find . -type d -empty -delete",
        "output": "(removes all empty directories recursively)",
        "explanation": "Modern equivalent to find . -type d -exec rmdir {} +."
      },
      {
        "title": "Ignore non-empty folders inside a cleanup script",
        "cmd": "rmdir --ignore-fail-on-non-empty cache/*",
        "output": "(removes only empty subfolders silently)",
        "explanation": "Prevents scripts running set -e from aborting on active cache folders."
      }
    ],
    "tips": [
      "Always remember ls -la before assuming a directory is empty — hidden files like .DS_Store or .gitkeep block rmdir."
    ],
    "pitfalls": [
      "If you really need to remove a folder AND everything inside it, use rm -r (after checking its contents first)."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "All specified empty directories were removed."
      },
      {
        "code": 1,
        "meaning": "Directory not empty, missing, or permission denied."
      }
    ],
    "related": [
      "mkdir",
      "rm",
      "ls",
      "find"
    ]
  },
  {
    "id": "clear",
    "name": "clear",
    "level": "beginner",
    "category": "Help & Basics",
    "summary": "Clear visible clutter from your terminal screen (or wipe scrollback history too).",
    "description": "clear scrolls or resets your terminal viewport so your next prompt sits cleanly at the top. It never deletes files or command history — it only refreshes what is drawn on screen.",
    "syntax": "clear [OPTION]",
    "arguments": [
      {
        "token": "No arguments",
        "desc": "Clears the visible terminal window."
      }
    ],
    "flags": [
      {
        "flag": "-x",
        "desc": "Clear visible screen only — keep your scrollback buffer intact so you can still scroll up."
      },
      {
        "flag": "-T TERM",
        "desc": "Override the terminal type used to look up clear escape sequences."
      }
    ],
    "examples": [
      {
        "title": "Clear the terminal viewport",
        "cmd": "clear",
        "output": "(screen refreshed with prompt at top)",
        "explanation": "Quickest reset after printing a long log or directory listing.",
        "sandbox": true
      },
      {
        "title": "Clear screen using the keyboard shortcut",
        "cmd": "Ctrl + L",
        "output": "(clears screen without losing what you are currently typing)",
        "explanation": "Works in Bash, Zsh, Python REPL, and psql — even mid-command!"
      },
      {
        "title": "Clear visible lines while preserving scrollback",
        "cmd": "clear -x",
        "output": "(previous output stays accessible when scrolling up)",
        "explanation": "Great when you want a tidy view without losing an earlier traceback."
      },
      {
        "title": "Clear and immediately show current files",
        "cmd": "clear && ls -la",
        "output": "(fresh screen showing current directory listing)",
        "explanation": "Common workflow reset when jumping between project folders."
      },
      {
        "title": "Clear both screen AND scrollback buffer",
        "cmd": "printf \"\\033c\"",
        "output": "(full terminal reset, wiping scrollback)",
        "explanation": "Useful if binary output garbled your terminal font or cursor."
      },
      {
        "title": "Reset a corrupted terminal session completely",
        "cmd": "reset",
        "output": "(reinitializes terminal modes and clears screen)",
        "explanation": "Run reset whenever cat on a binary file turns your text into weird symbols."
      }
    ],
    "tips": [
      "Ctrl+L is faster than typing clear and does not clutter your command history."
    ],
    "pitfalls": [
      "Running clear inside a non-interactive script without TERM set outputs a warning or fails."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Terminal cleared successfully."
      },
      {
        "code": 1,
        "meaning": "Unknown terminal type or missing TERM."
      }
    ],
    "related": [
      "history",
      "ls",
      "pwd"
    ]
  },
  {
    "id": "date",
    "name": "date",
    "level": "beginner",
    "category": "Help & Basics",
    "summary": "Display or format the current system date, time, timezone, and Unix timestamps.",
    "description": "date prints the current clock in any format you choose using +FORMAT tokens. Developers rely on it constantly for timestamped backup filenames, measuring script durations, converting Unix epoch timestamps, and checking server timezones.",
    "syntax": "date [OPTION]... [+FORMAT]",
    "arguments": [
      {
        "token": "+FORMAT",
        "desc": "Format string starting with + (e.g., +%F for YYYY-MM-DD, +%s for Unix epoch)."
      }
    ],
    "flags": [
      {
        "flag": "-u, --utc",
        "desc": "Print or parse time in UTC instead of local timezone."
      },
      {
        "flag": "-d STRING",
        "desc": "Display a relative or absolute date string (e.g., -d \"yesterday\", -d \"@1700000000\")."
      },
      {
        "flag": "-I [FMT]",
        "desc": "Output strict ISO 8601 format (date, hours, minutes, seconds)."
      },
      {
        "flag": "-r FILE",
        "desc": "Display the last modification time of FILE."
      }
    ],
    "examples": [
      {
        "title": "Print the current local date and time",
        "cmd": "date",
        "output": "Fri Dec 25 18:00:00 IST 2026",
        "explanation": "Shows weekday, date, time, timezone, and year.",
        "sandbox": true
      },
      {
        "title": "Generate a clean sortable filename date",
        "cmd": "date +%F_%H-%M-%S",
        "output": "2026-12-25_18-00-00",
        "explanation": "YYYY-MM-DD_HH-MM-SS sorts chronologically and avoids spaces or colons."
      },
      {
        "title": "Check current server time in UTC",
        "cmd": "date -u",
        "output": "Fri Dec 25 12:30:00 UTC 2026",
        "explanation": "Essential when comparing logs across globally distributed servers."
      },
      {
        "title": "Get current Unix epoch timestamp (seconds)",
        "cmd": "date +%s",
        "output": "1798201800",
        "explanation": "Great for measuring elapsed runtime inside shell scripts."
      },
      {
        "title": "Convert a Unix epoch timestamp into readable UTC",
        "cmd": "date -u -d @1798201800",
        "output": "Fri Dec 25 12:30:00 UTC 2026",
        "explanation": "Prefix numeric epoch values with @ when using -d."
      },
      {
        "title": "Calculate tomorrow or 7 days ago",
        "cmd": "date -d \"7 days ago\" +%F",
        "output": "2026-12-18",
        "explanation": "GNU date understands natural expressions like \"next monday\" or \"2 hours ago\"."
      }
    ],
    "tips": [
      "Always use ISO dates (%F / YYYY-MM-DD) in filenames and logs so alphabetical sorting equals chronological sorting."
    ],
    "pitfalls": [
      "GNU date (-d) differs from macOS BSD date (-j -f), so keep scripts portable if teammates use Macs."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Date formatted and printed."
      },
      {
        "code": 1,
        "meaning": "Invalid format string or unparseable -d expression."
      }
    ],
    "related": [
      "cal",
      "uptime",
      "crontab",
      "cp"
    ]
  },
  {
    "id": "cal",
    "name": "cal",
    "level": "beginner",
    "category": "Help & Basics",
    "summary": "Display a neat month or full-year calendar directly in your terminal.",
    "description": "cal (and its enhanced cousin ncal) prints an instant ASCII calendar with today highlighted. It is a tiny quality-of-life command for checking weekdays, sprint dates, or full-year overviews without leaving the terminal.",
    "syntax": "cal [OPTION]... [[MONTH] YEAR]",
    "arguments": [
      {
        "token": "[MONTH] [YEAR]",
        "desc": "Optional month (1–12 or name) and 4-digit year to display."
      }
    ],
    "flags": [
      {
        "flag": "-3",
        "desc": "Show previous, current, and next month side by side."
      },
      {
        "flag": "-y",
        "desc": "Display the entire calendar for the current (or specified) year."
      },
      {
        "flag": "-m",
        "desc": "Start weeks on Monday instead of Sunday (available in ncal/some cal builds)."
      },
      {
        "flag": "-j",
        "desc": "Show Julian day-of-year numbers (1–366)."
      }
    ],
    "examples": [
      {
        "title": "Show the current month calendar",
        "cmd": "cal",
        "output": "   December 2026\nSu Mo Tu We Th Fr Sa\n       1  2  3  4  5\n 6  7  8  9 10 11 12\n13 14 15 16 17 18 19\n20 21 22 23 24 25 26\n27 28 29 30 31",
        "explanation": "Instant zero-distraction calendar right in your shell."
      },
      {
        "title": "View previous, current, and next month together",
        "cmd": "cal -3",
        "output": "(displays Nov 2026, Dec 2026, and Jan 2027 side by side)",
        "explanation": "Ideal for planning deadlines around the start or end of a month."
      },
      {
        "title": "Display an entire year at a glance",
        "cmd": "cal 2026",
        "output": "(prints all 12 months of 2026 in a 3×4 grid)",
        "explanation": "Pass any 4-digit year to view all 12 months."
      },
      {
        "title": "Look up a specific past or future month",
        "cmd": "cal 1 2027",
        "output": "    January 2027\nSu Mo Tu We Th Fr Sa\n                1  2",
        "explanation": "Month comes first, followed by the 4-digit year."
      },
      {
        "title": "Show day-of-year numbers (Julian dates)",
        "cmd": "cal -j",
        "output": "(days numbered 335–365 for December)",
        "explanation": "Useful when correlating with ISO/ordinal batch job logs."
      },
      {
        "title": "Start the week on Monday using ncal",
        "cmd": "ncal -Mb",
        "output": "(Monday-first calendar highlighting today)",
        "explanation": "If your distro omits -m on cal, ncal -Mb works seamlessly."
      }
    ],
    "tips": [
      "Check if your system ships cal via sudo apt install ncal (Debian/Ubuntu) if you get \"command not found\"."
    ],
    "pitfalls": [
      "Single argument like cal 2026 means the whole YEAR 2026, not month 2026."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Calendar printed."
      },
      {
        "code": 1,
        "meaning": "Invalid month or year range."
      }
    ],
    "related": [
      "date",
      "crontab",
      "clear"
    ]
  },
  {
    "id": "uname",
    "name": "uname",
    "level": "beginner",
    "category": "Help & Basics",
    "summary": "Print Linux kernel version, hostname, OS name, and CPU architecture.",
    "description": "uname (\"Unix name\") reports core information about the running kernel and hardware platform. It is essential before downloading precompiled binaries (x86_64 vs aarch64/arm64) or checking whether a security kernel patch is active.",
    "syntax": "uname [OPTION]...",
    "arguments": [
      {
        "token": "No arguments",
        "desc": "Prints the kernel name (usually Linux)."
      }
    ],
    "flags": [
      {
        "flag": "-a, --all",
        "desc": "Print all system information in standard order."
      },
      {
        "flag": "-r, --kernel-release",
        "desc": "Print the exact kernel release string (e.g., 6.8.0-45-generic)."
      },
      {
        "flag": "-m, --machine",
        "desc": "Print CPU hardware architecture (x86_64, aarch64, armv7l)."
      },
      {
        "flag": "-n, --nodename",
        "desc": "Print the network hostname."
      },
      {
        "flag": "-o, --operating-system",
        "desc": "Print operating system name (e.g., GNU/Linux)."
      }
    ],
    "examples": [
      {
        "title": "Show full kernel and architecture summary",
        "cmd": "uname -a",
        "output": "Linux linux-for-all 6.8.0-generic #42-Ubuntu SMP x86_64 GNU/Linux",
        "explanation": "First command to paste when filing bug reports or checking server specs.",
        "sandbox": true
      },
      {
        "title": "Check CPU architecture before downloading a binary",
        "cmd": "uname -m",
        "output": "x86_64",
        "explanation": "Tells you whether to grab amd64/x86_64 or arm64/aarch64 packages."
      },
      {
        "title": "Check only the kernel release version",
        "cmd": "uname -r",
        "output": "6.8.0-generic",
        "explanation": "Useful for verifying a kernel upgrade took effect after rebooting."
      },
      {
        "title": "Print the kernel name only",
        "cmd": "uname",
        "output": "Linux",
        "explanation": "Commonly checked in cross-platform scripts distinguishing Linux vs Darwin (macOS).",
        "sandbox": true
      },
      {
        "title": "Branch script logic by OS",
        "cmd": "if [ \"$(uname -s)\" = \"Linux\" ]; then echo \"Running Linux\"; fi",
        "output": "Running Linux",
        "explanation": "Helps handle GNU vs BSD flag differences (like sed -i) cleanly."
      },
      {
        "title": "Pair with /etc/os-release for distro name",
        "cmd": "uname -r && cat /etc/os-release | head -n 2",
        "output": "6.8.0-generic\nPRETTY_NAME=\"Ubuntu 24.04 LTS\"\nNAME=\"Ubuntu\"",
        "explanation": "uname shows the kernel; /etc/os-release reveals the Linux distribution."
      }
    ],
    "tips": [
      "Remember uname -r reports the kernel version, NOT the Ubuntu/Debian/Fedora version — check /etc/os-release for that."
    ],
    "pitfalls": [
      "Inside a Docker container, uname -r shows the HOST machine’s Linux kernel, not the container base image kernel."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "System information printed."
      },
      {
        "code": 1,
        "meaning": "Invalid option provided."
      }
    ],
    "related": [
      "whoami",
      "id",
      "uptime",
      "df"
    ]
  },
  {
    "id": "id",
    "name": "id",
    "level": "beginner",
    "category": "Help & Basics",
    "summary": "Display your numeric user ID (UID), primary group (GID), and all group memberships.",
    "description": "While whoami only prints your username, id reveals the exact numeric UID, GID, and every supplementary group (like sudo, docker, adm, www-data) that controls what files, logs, and sockets you can access.",
    "syntax": "id [OPTION]... [USER]",
    "arguments": [
      {
        "token": "[USER]",
        "desc": "Optional username to inspect. Defaults to the current user."
      }
    ],
    "flags": [
      {
        "flag": "-u, --user",
        "desc": "Print only the effective numeric User ID (root is always 0)."
      },
      {
        "flag": "-g, --group",
        "desc": "Print only the effective primary Group ID."
      },
      {
        "flag": "-G, --groups",
        "desc": "Print all group IDs the user belongs to."
      },
      {
        "flag": "-n, --name",
        "desc": "Print names instead of numbers (combine with -u, -g, or -G)."
      }
    ],
    "examples": [
      {
        "title": "Show full UID, GID, and groups for yourself",
        "cmd": "id",
        "output": "uid=1000(alex) gid=1000(alex) groups=1000(alex),27(sudo),999(docker)",
        "explanation": "Immediately shows whether you belong to sudo or docker groups."
      },
      {
        "title": "Inspect another user account",
        "cmd": "id www-data",
        "output": "uid=33(www-data) gid=33(www-data) groups=33(www-data)",
        "explanation": "Helpful before adjusting chown permissions for web services."
      },
      {
        "title": "Print only your numeric UID",
        "cmd": "id -u",
        "output": "1000",
        "explanation": "Commonly passed into Docker commands (docker run -u \"$(id -u):$(id -g)\") so mounted files stay owned by you."
      },
      {
        "title": "List all group names you belong to cleanly",
        "cmd": "id -nG",
        "output": "alex sudo docker",
        "explanation": "Combines -n (names) and -G (all groups) into a single space-separated line."
      },
      {
        "title": "Check whether a script is running as root (UID 0)",
        "cmd": "if [ \"$(id -u)\" -ne 0 ]; then echo \"Needs sudo\"; fi",
        "output": "Needs sudo",
        "explanation": "More reliable than checking username strings because root is always UID 0."
      },
      {
        "title": "Check primary group name only",
        "cmd": "id -ng",
        "output": "alex",
        "explanation": "Shows the group assigned to new files you create."
      }
    ],
    "tips": [
      "After adding yourself to a new group (e.g. sudo usermod -aG docker alex), log out and back in (or run newgrp docker) so id reflects the change."
    ],
    "pitfalls": [
      "Running id in an old open terminal won’t display newly added groups until you start a fresh login session."
    ],
    "exitCodes": [
      {
        "code": 0,
        "meaning": "Identity printed."
      },
      {
        "code": 1,
        "meaning": "Specified username does not exist."
      }
    ],
    "related": [
      "whoami",
      "chown",
      "chmod",
      "uname"
    ]
  }
];
