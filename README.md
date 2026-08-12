# Minecraft Private-Server Bot

A small GitHub-ready Node.js/Mineflayer project for Minecraft servers you are authorized to connect to.

## Requirements

- Node.js 22 or newer
- A Minecraft Java server that permits bots
- A Mineflayer-supported Minecraft version

Mineflayer currently requires Node.js >=22 in its package metadata. Check its documentation/issues for Minecraft-version support before connecting.

## Local setup

```bash
npm install
MC_HOST=localhost MC_PORT=25565 MC_USERNAME=MF npm start
```

On Windows PowerShell:

```powershell
$env:MC_HOST="localhost"
$env:MC_PORT="25565"
$env:MC_USERNAME="MF"
npm start
```

## GitHub

Upload all files in this folder to a repository, then install dependencies and run:

```bash
npm install
npm start
```

Do not commit passwords, access tokens, or other secrets.

## Configuration

The bot reads these environment variables:

- `MC_HOST` - server hostname
- `MC_PORT` - server port
- `MC_USERNAME` - bot username
- `MC_AUTH` - authentication mode
- `MC_VERSION` - optional Minecraft protocol version

The defaults are `localhost`, `25565`, `MF`, and `offline`.

## Important

This project intentionally does not include AFK/movement automation designed to keep a hosted server online or bypass a host's idle/shutdown rules.

Minecraft 26.2 is not currently supported by Mineflayer according to its GitHub issue tracker, so this project cannot promise a 26.2 connection.
