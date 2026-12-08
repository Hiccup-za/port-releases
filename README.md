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

Update with `brew upgrade --cask port`.

### Download

Get the zip from the [latest release](https://github.com/Hiccup-za/port-releases/releases/latest),
unzip it and move `Port.app` to Applications. It's signed and notarized, so macOS opens it
after one confirmation. Port doesn't update itself: download each new release the same way.

## Using Port

Port has no window or Dock icon: click the anchor in the menu bar. The number beside it counts
running dev servers.

- **Click a dev server** to open it in your browser.
- **Hover a row** for the full command, folder and process ID.
- **Click the stop button** on a row to quit its process. Option-click to force quit.
- **Right-click a row** to copy the URL or command, show the project in Finder, or quit.
- **Right-click the anchor** to refresh, hide the count, turn on Open at Login, or quit Port.

A globe beside a name means the port is open to your network, not only this Mac.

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
