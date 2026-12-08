# Port

Every port open on your Mac, and what it's from, in the menu bar.

```
PROJECTS
 5173  Sunburn       Vite · ⎇ main
 3000  storefront    Next.js · ⎇ main
AGENTS
57566  port          Claude Code · ⎇ main
SERVICES
 5432  PostgreSQL    Homebrew · postgresql@17
 6379  storefront    Docker · redis · redis:7-alpine
APPS
 7265  Raycast       Raycast Backend
MACOS
 5000  AirPlay Receiver   ControlCenter
```

## Install

Needs macOS 14 or later, on Apple silicon or Intel.

### Homebrew

```bash
brew install --cask hiccup-za/tap/port
```

### Download

Get the zip from the [latest release](https://github.com/Hiccup-za/port-releases/releases/latest),
unzip it and move `Port.app` to Applications. It's notarized by Apple, so it opens without a
warning.

## Privacy

Port makes no network connections, collects nothing and never reads a process's environment.
It reads only:

- process names, command lines, executable paths and working folders
- `.git/HEAD` files, for each repository's branch
- the output of `docker ps`, when Docker's CLI is installed

macOS only lets it see your own processes, like `lsof` without `sudo`. If your repositories are
in Documents, Desktop or Downloads, macOS asks once for access to that folder.

## Feedback

Found a bug or want something added? [Open an issue](https://github.com/Hiccup-za/port-releases/issues).

This repository holds Port's releases. Its source code is private.
