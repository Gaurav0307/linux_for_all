// 30 Must-Have Linux Applications & Multi-Distro Install Commands
// Includes apt, dnf, pacman, zypper, apk, Homebrew (brew), and Flatpak GUI apps

export const DISTROS = [
  {
    "id": "apt",
    "label": "Ubuntu / Debian",
    "short": "apt",
    "prefix": "sudo apt update && sudo apt install -y"
  },
  {
    "id": "dnf",
    "label": "Fedora / RHEL",
    "short": "dnf",
    "prefix": "sudo dnf install -y"
  },
  {
    "id": "pacman",
    "label": "Arch Linux",
    "short": "pacman",
    "prefix": "sudo pacman -S --needed"
  },
  {
    "id": "zypper",
    "label": "openSUSE",
    "short": "zypper",
    "prefix": "sudo zypper install -y"
  },
  {
    "id": "apk",
    "label": "Alpine",
    "short": "apk",
    "prefix": "sudo apk add"
  },
  {
    "id": "brew",
    "label": "Homebrew (macOS/Linux)",
    "short": "brew",
    "prefix": "brew install"
  },
  {
    "id": "flatpak",
    "label": "Flatpak (GUI)",
    "short": "flatpak",
    "prefix": "flatpak install -y flathub"
  }
];

export const MUST_HAVE_APPS = [
  {
    "id": "zsh",
    "name": "Zsh",
    "command": "zsh",
    "category": "Terminal & Shell",
    "level": "beginner",
    "summary": "Modern interactive shell with smart tab completion, spell-checking, and rich plugin ecosystems.",
    "why": "A massive productivity upgrade over default Bash for daily terminal navigation, autosuggestions, and theming.",
    "packages": {
      "apt": "zsh",
      "dnf": "zsh",
      "pacman": "zsh",
      "zypper": "zsh",
      "apk": "zsh",
      "brew": "zsh"
    },
    "postTip": "Switch your default shell with: chsh -s $(which zsh)",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y zsh"
    }
  },
  {
    "id": "tmux",
    "name": "tmux",
    "command": "tmux",
    "category": "Terminal & Shell",
    "level": "intermediate",
    "summary": "Terminal multiplexer for split panes, tabbed windows, and persistent SSH sessions.",
    "why": "Keeps builds, migrations, and logs alive on remote servers even when your Wi-Fi or SSH drops.",
    "packages": {
      "apt": "tmux",
      "dnf": "tmux",
      "pacman": "tmux",
      "zypper": "tmux",
      "apk": "tmux",
      "brew": "tmux"
    },
    "postTip": "Start a named session: tmux new -s work (detach with Ctrl+b d).",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y tmux"
    }
  },
  {
    "id": "fzf",
    "name": "fzf",
    "command": "fzf",
    "category": "Terminal & Shell",
    "level": "intermediate",
    "summary": "Blazing-fast command-line fuzzy finder for files, command history, and pipelines.",
    "why": "Turns Ctrl+R history search and file opening into instant interactive fuzzy filtering.",
    "packages": {
      "apt": "fzf",
      "dnf": "fzf",
      "pacman": "fzf",
      "zypper": "fzf",
      "apk": "fzf",
      "brew": "fzf"
    },
    "postTip": "Preview files live: fzf --preview \"cat {}\"",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y fzf"
    }
  },
  {
    "id": "starship",
    "name": "Starship",
    "command": "starship",
    "category": "Terminal & Shell",
    "level": "beginner",
    "summary": "Minimal, ultra-fast cross-shell prompt displaying Git branch, Node/Python versions, and exit codes.",
    "why": "Works identically across Bash, Zsh, and Fish with crisp defaults and instant rendering.",
    "packages": {
      "dnf": "starship",
      "pacman": "starship",
      "zypper": "starship",
      "apk": "starship",
      "brew": "starship"
    },
    "customInstall": {
      "apt": "curl -sS https://starship.rs/install.sh | sh",
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y starship"
    },
    "postTip": "Add eval \"$(starship init bash)\" to ~/.bashrc (or zsh)."
  },
  {
    "id": "ripgrep",
    "name": "ripgrep",
    "command": "rg",
    "category": "Modern CLI",
    "level": "beginner",
    "summary": "Ultra-fast recursive code search tool that automatically respects .gitignore.",
    "why": "Orders of magnitude faster than grep -r in large repos while skipping node_modules and binaries.",
    "packages": {
      "apt": "ripgrep",
      "dnf": "ripgrep",
      "pacman": "ripgrep",
      "zypper": "ripgrep",
      "apk": "ripgrep",
      "brew": "ripgrep"
    },
    "postTip": "Search code cleanly with: rg \"TODO\" src/",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y ripgrep"
    }
  },
  {
    "id": "bat",
    "name": "bat",
    "command": "bat",
    "category": "Modern CLI",
    "level": "beginner",
    "summary": "A cat clone with syntax highlighting, line numbers, Git diff markers, and paging.",
    "why": "Makes reading configs, JSON, and source code in the terminal dramatically clearer.",
    "packages": {
      "apt": "bat",
      "dnf": "bat",
      "pacman": "bat",
      "zypper": "bat",
      "apk": "bat",
      "brew": "bat"
    },
    "postTip": "On Ubuntu/Debian the binary may be named batcat — alias bat=batcat.",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y bat"
    }
  },
  {
    "id": "fd",
    "name": "fd",
    "command": "fd",
    "category": "Modern CLI",
    "level": "intermediate",
    "summary": "Simple, colorful, and blazing-fast alternative to find.",
    "why": "Skip memorizing find -name quotes — fd respects .gitignore and uses intuitive regex by default.",
    "packages": {
      "apt": "fd-find",
      "dnf": "fd-find",
      "pacman": "fd",
      "zypper": "fd",
      "apk": "fd",
      "brew": "fd"
    },
    "postTip": "On Ubuntu/Debian the binary is fdfind — alias fd=fdfind.",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y fd-find"
    }
  },
  {
    "id": "jq",
    "name": "jq",
    "category": "Modern CLI",
    "command": "jq",
    "level": "intermediate",
    "summary": "Lightweight command-line processor for slicing, filtering, and formatting JSON.",
    "why": "Essential companion to curl, cloud CLIs, Docker inspect, and structured JSON logs.",
    "packages": {
      "apt": "jq",
      "dnf": "jq",
      "pacman": "jq",
      "zypper": "jq",
      "apk": "jq",
      "brew": "jq"
    },
    "postTip": "Pretty-print any JSON response with: curl -s URL | jq .",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y jq"
    }
  },
  {
    "id": "eza",
    "name": "eza",
    "command": "eza",
    "category": "Modern CLI",
    "level": "beginner",
    "summary": "Modern, maintained replacement for ls with colors, icons, Git status, and tree views.",
    "why": "Displays permissions, human sizes, Git states, and nested trees far more readably than plain ls.",
    "packages": {
      "apt": "eza",
      "dnf": "eza",
      "pacman": "eza",
      "zypper": "eza",
      "apk": "eza",
      "brew": "eza"
    },
    "postTip": "Try: eza -la --git --tree --level=2",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y eza"
    }
  },
  {
    "id": "zoxide",
    "name": "zoxide",
    "command": "z",
    "category": "Modern CLI",
    "level": "intermediate",
    "summary": "Smarter cd command that learns your most visited directories.",
    "why": "Jump straight to ~/Documents/projects/my-app from anywhere simply by typing z my-app.",
    "packages": {
      "apt": "zoxide",
      "dnf": "zoxide",
      "pacman": "zoxide",
      "zypper": "zoxide",
      "apk": "zoxide",
      "brew": "zoxide"
    },
    "postTip": "Add eval \"$(zoxide init bash)\" to ~/.bashrc to enable z.",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y zoxide"
    }
  },
  {
    "id": "tldr",
    "name": "tldr",
    "command": "tldr",
    "category": "Modern CLI",
    "level": "beginner",
    "summary": "Community-powered cheat sheets with short, practical examples for Linux commands.",
    "why": "Instant 5-second command reminders when you do not want to wade through a huge man page.",
    "packages": {
      "apt": "tldr",
      "dnf": "tldr",
      "pacman": "tldr",
      "zypper": "tldr",
      "apk": "tealdeer",
      "brew": "tlrc"
    },
    "postTip": "Run tldr tar or tldr rsync for instant copy-ready examples.",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y tldr"
    }
  },
  {
    "id": "tree",
    "name": "tree",
    "command": "tree",
    "category": "Modern CLI",
    "level": "beginner",
    "summary": "Prints directories and files as an easy-to-scan indented ASCII hierarchy.",
    "why": "Gives instant structural context when exploring unfamiliar repositories or documentation folders.",
    "packages": {
      "apt": "tree",
      "dnf": "tree",
      "pacman": "tree",
      "zypper": "tree",
      "apk": "tree",
      "brew": "tree"
    },
    "postTip": "Limit clutter with: tree -L 2 -I \"node_modules|.git\"",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y tree"
    }
  },
  {
    "id": "git",
    "name": "Git",
    "command": "git",
    "category": "Development",
    "level": "beginner",
    "summary": "Industry-standard distributed version control system for code and dotfiles.",
    "why": "Required for collaborating on software, cloning repos, tracking config history, and deploying code.",
    "packages": {
      "apt": "git",
      "dnf": "git",
      "pacman": "git",
      "zypper": "git",
      "apk": "git",
      "brew": "git"
    },
    "postTip": "Set your identity: git config --global user.name \"Your Name\"",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y git"
    }
  },
  {
    "id": "gh",
    "name": "GitHub CLI",
    "command": "gh",
    "category": "Development",
    "level": "intermediate",
    "summary": "Official CLI to manage pull requests, issues, Actions runs, and releases from your shell.",
    "why": "Review PRs, trigger workflows, and clone repos quickly without breaking terminal focus.",
    "packages": {
      "apt": "gh",
      "dnf": "gh",
      "pacman": "github-cli",
      "zypper": "gh",
      "apk": "github-cli",
      "brew": "gh"
    },
    "postTip": "Sign in cleanly with: gh auth login",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y gh"
    }
  },
  {
    "id": "neovim",
    "name": "Neovim",
    "command": "nvim",
    "category": "Development",
    "level": "intermediate",
    "summary": "Modern, extensible fork of Vim with built-in LSP, Tree-sitter, and Lua config.",
    "why": "Turns any terminal — local or over SSH — into a super fast, distraction-free IDE.",
    "packages": {
      "apt": "neovim",
      "dnf": "neovim",
      "pacman": "neovim",
      "zypper": "neovim",
      "apk": "neovim",
      "brew": "neovim"
    },
    "postTip": "Launch the built-in interactive tutorial with: nvim +Tutor",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y neovim"
    }
  },
  {
    "id": "docker",
    "name": "Docker",
    "command": "docker",
    "category": "Development",
    "level": "advanced",
    "summary": "Build, ship, and run reproducible apps inside lightweight isolated containers.",
    "why": "Spin up PostgreSQL, Redis, or full dev environments cleanly without polluting your host OS.",
    "packages": {
      "apt": "docker.io",
      "dnf": "docker",
      "pacman": "docker",
      "zypper": "docker",
      "apk": "docker",
      "brew": "docker"
    },
    "postTip": "Start service with: sudo systemctl enable --now docker",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y docker.io"
    }
  },
  {
    "id": "btop",
    "name": "btop",
    "command": "btop",
    "category": "System & Monitoring",
    "level": "beginner",
    "summary": "Gorgeous real-time resource monitor displaying CPU, RAM, disks, network, and processes.",
    "why": "Far richer and easier to scan than plain top — with mouse support and live graphs.",
    "packages": {
      "apt": "btop",
      "dnf": "btop",
      "pacman": "btop",
      "zypper": "btop",
      "apk": "btop",
      "brew": "btop"
    },
    "postTip": "Press ? inside btop for keyboard shortcuts and q to quit.",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y btop"
    }
  },
  {
    "id": "htop",
    "name": "htop",
    "command": "htop",
    "category": "System & Monitoring",
    "level": "beginner",
    "summary": "Lightweight interactive process viewer with color bars, tree mode, and quick kill.",
    "why": "Universally available on lean servers and VPS instances for rapid CPU/RAM triage.",
    "packages": {
      "apt": "htop",
      "dnf": "htop",
      "pacman": "htop",
      "zypper": "htop",
      "apk": "htop",
      "brew": "htop"
    },
    "postTip": "Press F5 for process tree view and F9 to signal a stuck process.",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y htop"
    }
  },
  {
    "id": "ncdu",
    "name": "ncdu",
    "command": "ncdu",
    "category": "System & Monitoring",
    "level": "intermediate",
    "summary": "Fast interactive disk usage analyzer powered by ncurses.",
    "why": "Lets you drill down into the biggest folders on a full server and delete clutter safely.",
    "packages": {
      "apt": "ncdu",
      "dnf": "ncdu",
      "pacman": "ncdu",
      "zypper": "ncdu",
      "apk": "ncdu",
      "brew": "ncdu"
    },
    "postTip": "Scan a mount without crossing disks: sudo ncdu -x /",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y ncdu"
    }
  },
  {
    "id": "fastfetch",
    "name": "fastfetch",
    "command": "fastfetch",
    "category": "System & Monitoring",
    "level": "beginner",
    "summary": "Blazing-fast system summary tool displaying OS, kernel, CPU, GPU, RAM, and shell.",
    "why": "Modern maintained successor to neofetch — great for quick spec checks and screenshots.",
    "packages": {
      "apt": "fastfetch",
      "dnf": "fastfetch",
      "pacman": "fastfetch",
      "zypper": "fastfetch",
      "apk": "fastfetch",
      "brew": "fastfetch"
    },
    "postTip": "Run fastfetch --structure Title:OS:Kernel:Uptime:Memory for a clean view.",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y fastfetch"
    }
  },
  {
    "id": "curl",
    "name": "curl",
    "command": "curl",
    "category": "Networking & Utilities",
    "level": "beginner",
    "summary": "Essential command-line HTTP client for APIs, downloads, headers, and TLS debugging.",
    "why": "Found in nearly every script, healthcheck, CI job, and developer debugging session.",
    "packages": {
      "apt": "curl",
      "dnf": "curl",
      "pacman": "curl",
      "zypper": "curl",
      "apk": "curl",
      "brew": "curl"
    },
    "postTip": "Test headers quickly with: curl -ILsS https://example.com",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y curl"
    }
  },
  {
    "id": "nmap",
    "name": "nmap",
    "command": "nmap",
    "category": "Networking & Utilities",
    "level": "advanced",
    "summary": "Network discovery and port-scanning utility for auditing hosts and firewalls.",
    "why": "Quickly verifies which ports and services are actually exposed on your servers or LAN.",
    "packages": {
      "apt": "nmap",
      "dnf": "nmap",
      "pacman": "nmap",
      "zypper": "nmap",
      "apk": "nmap",
      "brew": "nmap"
    },
    "postTip": "Only scan networks and hosts you own or have explicit permission to test.",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y nmap"
    }
  },
  {
    "id": "ufw",
    "name": "UFW Firewall",
    "command": "ufw",
    "category": "Networking & Utilities",
    "level": "intermediate",
    "summary": "Uncomplicated Firewall — clean, human-friendly frontend for Linux packet filtering.",
    "why": "Lock down an exposed VPS in 3 readable commands without wrestling raw iptables rules.",
    "packages": {
      "apt": "ufw",
      "dnf": "ufw",
      "pacman": "ufw",
      "zypper": "ufw",
      "apk": "ufw"
    },
    "postTip": "ALWAYS allow SSH first: sudo ufw allow OpenSSH && sudo ufw enable",
    "customInstall": {
      "brew": "# ufw is Linux-only (macOS uses built-in PF firewall)",
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y ufw"
    }
  },
  {
    "id": "unzip",
    "name": "unzip",
    "command": "unzip",
    "category": "Networking & Utilities",
    "level": "beginner",
    "summary": "Extract and inspect standard .zip archives reliably from the command line.",
    "why": "Minimal Linux servers often omit unzip by default until the first time you grab a .zip file.",
    "packages": {
      "apt": "unzip",
      "dnf": "unzip",
      "pacman": "unzip",
      "zypper": "unzip",
      "apk": "unzip",
      "brew": "unzip"
    },
    "postTip": "Preview contents first with: unzip -l archive.zip",
    "customInstall": {
      "flatpak": "# CLI tool — install with your system package manager: sudo apt install -y unzip"
    }
  },
  {
    "id": "vscode",
    "name": "VS Code",
    "command": "code",
    "category": "Desktop GUI",
    "level": "beginner",
    "summary": "Popular extensible code editor with integrated terminal, Git, and remote SSH editing.",
    "why": "Edit files on remote Linux servers directly over SSH with full autocomplete and debugging.",
    "packages": {
      "flatpak": "com.visualstudio.code",
      "snap": "code"
    },
    "customInstall": {
      "apt": "sudo snap install --classic code",
      "dnf": "flatpak install -y flathub com.visualstudio.code",
      "pacman": "sudo pacman -S --needed code",
      "zypper": "flatpak install -y flathub com.visualstudio.code",
      "apk": "# GUI app — use code-server in containers",
      "brew": "brew install --cask visual-studio-code"
    },
    "postTip": "Install the Remote - SSH extension to develop directly on Linux servers."
  },
  {
    "id": "obsidian",
    "name": "Obsidian",
    "command": "obsidian",
    "category": "Desktop GUI",
    "level": "beginner",
    "summary": "Local-first Markdown knowledge base and note-taking app ideal for Linux cheat sheets.",
    "why": "Stores all notes as plain-text Markdown files you own forever and can version with Git.",
    "packages": {
      "flatpak": "md.obsidian.Obsidian"
    },
    "customInstall": {
      "apt": "flatpak install -y flathub md.obsidian.Obsidian",
      "dnf": "flatpak install -y flathub md.obsidian.Obsidian",
      "pacman": "sudo pacman -S --needed obsidian",
      "zypper": "flatpak install -y flathub md.obsidian.Obsidian",
      "apk": "# GUI desktop app — install via Flatpak on desktop Linux",
      "brew": "brew install --cask obsidian"
    },
    "postTip": "Keep your vault synced across devices with Git or Syncthing."
  },
  {
    "id": "vlc",
    "name": "VLC Media Player",
    "command": "vlc",
    "category": "Desktop GUI",
    "level": "beginner",
    "summary": "Open-source universal media player that handles virtually every video and audio format.",
    "why": "Plays MKV, FLAC, streams, and damaged recordings cleanly with zero codec hunting.",
    "packages": {
      "apt": "vlc",
      "dnf": "vlc",
      "pacman": "vlc",
      "zypper": "vlc",
      "apk": "vlc",
      "flatpak": "org.videolan.VLC"
    },
    "customInstall": {
      "brew": "brew install --cask vlc"
    },
    "postTip": "Open network streams straight from CLI: vlc https://stream-url"
  },
  {
    "id": "flameshot",
    "name": "Flameshot",
    "command": "flameshot",
    "category": "Desktop GUI",
    "level": "beginner",
    "summary": "Fast screenshot and annotation tool with arrows, blur, cropping, and quick copy.",
    "why": "Makes documenting terminal outputs, bugs, and tutorials effortless.",
    "packages": {
      "apt": "flameshot",
      "dnf": "flameshot",
      "pacman": "flameshot",
      "zypper": "flameshot",
      "apk": "flameshot",
      "flatpak": "org.flameshot.Flameshot"
    },
    "customInstall": {
      "brew": "brew install --cask flameshot"
    },
    "postTip": "Bind a global shortcut to: flameshot gui"
  },
  {
    "id": "gimp",
    "name": "GIMP",
    "command": "gimp",
    "category": "Desktop GUI",
    "level": "intermediate",
    "summary": "Powerful open-source image editor for graphics, cropping, layers, and batch edits.",
    "why": "The go-to Linux desktop photo and asset editor without subscriptions.",
    "packages": {
      "apt": "gimp",
      "dnf": "gimp",
      "pacman": "gimp",
      "zypper": "gimp",
      "apk": "gimp",
      "flatpak": "org.gimp.GIMP"
    },
    "customInstall": {
      "brew": "brew install --cask gimp"
    },
    "postTip": "Use Flatpak for the newest GIMP 3 releases on older LTS distros."
  },
  {
    "id": "thunderbird",
    "name": "Thunderbird",
    "command": "thunderbird",
    "category": "Desktop GUI",
    "level": "beginner",
    "summary": "Privacy-respecting open-source email, calendar, and RSS client from Mozilla.",
    "why": "Manage multiple work/personal accounts offline with built-in OpenPGP encryption.",
    "packages": {
      "apt": "thunderbird",
      "dnf": "thunderbird",
      "pacman": "thunderbird",
      "zypper": "thunderbird",
      "apk": "thunderbird",
      "flatpak": "org.mozilla.thunderbird"
    },
    "customInstall": {
      "brew": "brew install --cask thunderbird"
    },
    "postTip": "Enable OpenPGP inside Account Settings → End-to-End Encryption."
  }
];
