<div align="center">

<img src="assets/brand/logo-icon.svg" width="112" alt="R2Dock logo">

# R2Dock

**A desktop file manager for Cloudflare R2.**<br>
Browse, upload, and manage your buckets like a folder on your computer.

[![CI](https://github.com/VijaysinghPuwar/R2Dock/actions/workflows/ci.yml/badge.svg)](https://github.com/VijaysinghPuwar/R2Dock/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/VijaysinghPuwar/R2Dock?include_prereleases&color=F4A836)](https://github.com/VijaysinghPuwar/R2Dock/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-2A2832)](LICENSE)
![Platforms](https://img.shields.io/badge/Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-supported-2A2832)

[Download](https://github.com/VijaysinghPuwar/R2Dock/releases/latest) · [Videos](#videos) · [Features](#features) · [How it works](#how-it-works) · [Build from source](#build-from-source)

<img src="docs/screenshots/demo.gif" width="900" alt="R2Dock walkthrough: browse a bucket, preview files, see a file's custom domain link, upload audio with compression, and open Compression settings">

<sub>Sample data only.</sub>

</div>

R2Dock is a free, open source app for Windows, macOS, and Linux. It connects straight to your R2 account. There is no R2Dock server, no sign-up, and no telemetry, and your keys stay in your system keychain.

Built with Rust, Tauri 2, and React.

## Videos

<table>
<tr>
<td width="50%" valign="top">

<a href="https://www.youtube.com/watch?v=2JVQNh9Vd-o"><img src="docs/videos/system-design.jpg" alt="Play R2Dock System Design, Explained Step by Step for Beginners on YouTube (1:20:15)"></a>

**[R2Dock System Design, Explained Step by Step](https://www.youtube.com/watch?v=2JVQNh9Vd-o)**<br>
<sub>1 h 20 min · 21 chapters · no experience needed</sub>

Designs R2Dock from zero in 16 steps: requirements, multipart uploads, retries, crash recovery, security, testing, and trade-offs.

</td>
<td width="50%" valign="top">

<a href="https://www.youtube.com/watch?v=ki4-QJ7QG8Q"><img src="docs/videos/inside-r2dock.jpg" alt="Play Inside R2Dock: How It Really Works on YouTube (1:29:53)"></a>

**[Inside R2Dock: How It Really Works](https://www.youtube.com/watch?v=ki4-QJ7QG8Q)**<br>
<sub>1 h 30 min · 19 chapters · code walkthrough</sub>

A tour of the code: the Rust core, async Rust with Tokio, uploads and downloads, compression, the React interface, and the tests.

</td>
</tr>
</table>

Both videos show real code from release 0.5.1.

## Features

- **Browse:** buckets and folders in list or grid view, with search, sorting, favorite buckets, and recent transfers. Previews for images, text, and audio.
- **Transfer:** drag and drop files and folders. Large files upload in parallel parts. Pause, resume, retry, and continue after a restart.
- **Manage:** new folder, rename, move, delete, and copy a key or link. Large deletes need a typed confirmation.
- **Links:** each file's public link by source: Public URL, custom domain, or r2.dev.
- **Compress:** optional. Shrinks audio and video on your computer before upload. Files that would not get smaller upload unchanged.
- **Log:** a daily CSV of what the app did. File names are hidden unless you turn them on.
- **Look:** dark, light, or system theme. Keyboard shortcuts for common actions (press <kbd>?</kbd> to see them).

## Get started

1. **Download** the file for your computer from the [latest release](https://github.com/VijaysinghPuwar/R2Dock/releases/latest):

   | Computer | File |
   |---|---|
   | Mac with Apple silicon (M1 or later) | `macOS-Apple-Silicon.dmg` |
   | Mac with an Intel processor | `macOS-Intel.dmg` |
   | Windows 10 or 11 | `Windows-Setup.exe` |
   | Linux x64 with WebKitGTK 4.1 | `Linux.AppImage` or `Linux.deb` |

2. **Create an R2 API token** in the Cloudflare dashboard under *R2 > Manage API tokens*. Copy the Account ID, Access Key ID, and Secret Access Key.
3. **Connect** in R2Dock. An *Object Read & Write* token cannot list buckets, so also type your bucket names in *Buckets*, separated by commas. If your buckets use the EU or FedRAMP jurisdiction, choose it under *Jurisdiction*.
4. **Optional:** paste the token's *Token value* into *API token* to see custom domain and r2.dev links in file details. Managing files needs only the keys from step 2.

The builds are not code signed yet. The first time you open R2Dock:

- **Windows:** click *More info*, then *Run anyway*.
- **macOS:** open the app once, then go to *System Settings > Privacy & Security* and click *Open Anyway*. On macOS 14 or earlier, right-click the app and choose *Open*.
- **Linux:** make the AppImage executable with `chmod +x R2Dock-*.AppImage`, or install the `.deb`.

## Screenshots

<img src="docs/screenshots/explorer.jpg" alt="File explorer with folders, files, and the details panel for a selected image">

<table>
<tr>
<td><img src="docs/screenshots/transfers.jpg" alt="Transfers page with active, paused, and grouped uploads"></td>
<td><img src="docs/screenshots/paper-theme.jpg" alt="Light Paper theme with several files selected"></td>
</tr>
<tr>
<td align="center"><sub>Grouped, paused, and resumable transfers</sub></td>
<td align="center"><sub>Light theme and multi-select</sub></td>
</tr>
</table>

## How it works

R2Dock is a [Tauri 2](https://v2.tauri.app) app. A Rust core does all the work: it talks to R2, reads and writes files, and holds the keys. The React interface only draws the screen and calls a fixed list of typed commands. It never sees a key or a local file path.

```mermaid
flowchart LR
    subgraph UI["Interface (React, TypeScript)"]
        A[Explorer, Transfers, Settings]
    end
    subgraph Core["Rust core"]
        B[Commands<br/>check every request]
        C[R2 client<br/>AWS SDK for S3]
        D[Transfer engine<br/>queue, journal, retries]
        M[Media<br/>FFmpeg]
        E[Secret store]
        F[Path guard]
        G[Activity log]
    end
    K[(OS keychain)]
    R[(Cloudflare R2)]
    CF[(api.cloudflare.com<br/>optional)]
    L[(Your disk)]

    A -- typed commands --> B
    D -- progress every 250 ms --> A
    B --> C & D & E & G
    D --> M & C
    E --> K
    C --> R
    B -. custom domains .-> CF
    D --> F --> L
```

| Crate | What it does |
|---|---|
| [`r2dock-core`](crates/r2dock-core) | Rules with no I/O: object keys, safe local paths, part sizes, settings, errors |
| [`r2dock-secrets`](crates/r2dock-secrets) | Keys in the OS keychain, with a memory-only fallback (never a plain file) |
| [`r2dock-r2`](crates/r2dock-r2) | R2 client: listing, bulk delete, copy and move, Cloudflare API lookups |
| [`r2dock-transfer`](crates/r2dock-transfer) | Upload and download engine: queue, scheduler, journal, history |
| [`r2dock-media`](crates/r2dock-media) | Audio and video checks, compression plans, the FFmpeg runner, the FFmpeg download |
| [`r2dock-testkit`](crates/r2dock-testkit) | Test helpers: an in-process S3 server and a mock Cloudflare API |
| [`src-tauri`](src-tauri) | The app: commands, permissions, activity log |
| [`src`](src) | The React interface |

### Tech stack

| Part | Built with |
|---|---|
| Core | Rust (2024 edition), Tokio, AWS SDK for Rust (S3) |
| App shell | Tauri 2 |
| Interface | React 19, TypeScript, TanStack Query and Virtual, Zustand, Radix UI, Vite |
| Keys | macOS Keychain, Windows Credential Manager, Linux Secret Service |
| Media | FFmpeg 9, downloaded only if you turn compression on |
| Tests and CI | cargo test, Vitest, s3s (local S3 server), GitHub Actions on Windows, macOS, and Linux |

### Uploads and downloads

- Files under 100 MB go up in one request. Larger files are split into parts of 16 MB or more (at most 10,000), and each part is sent with an MD5 checksum. The 100 MB limit can be changed in Settings.
- Three transfers run at a time (1 to 8 in Settings), with up to 4 parts per file and 8 parts in flight overall. Folders are scheduled fairly, so one large folder does not hold up a single file.
- Progress is saved to a journal on disk. After a pause, a lost connection, or a restart, an upload continues from its last finished part. Before it completes, R2Dock checks that the file did not change on disk.
- Downloads go to a hidden temporary file and resume from where they stopped. If the file changed on R2 in the meantime, the download starts over instead of mixing two versions.
- A failed transfer is tried up to 3 times in total, waiting about 2 s and then 8 s, with some randomness. The AWS SDK also retries single requests.

```mermaid
sequenceDiagram
    participant App as R2Dock
    participant R2 as Cloudflare R2
    App->>R2: Start multipart upload
    par Up to 4 parts at a time
        App->>R2: Upload part with checksum
        R2-->>App: Part saved (journal updated)
    end
    App->>App: Check the file did not change
    App->>R2: Complete upload
```

### Moves and renames

R2 has no rename or move, so R2Dock copies the file, checks the copy, and then deletes the original. It deletes the original only if the new object is the copy it made and the original has not changed since. Otherwise it keeps both and reports what happened.

### Compression

Compression is off by default. Turn it on in *Settings > Compression*. R2Dock then downloads FFmpeg once from this project's releases, 20 to 97 MB depending on the system, and checks it by SHA-256. You can also point it at your own FFmpeg. Your original files are never changed.

The FFmpeg packages are LGPL builds with pinned sources, made by the [Compression tools workflow](.github/workflows/tools.yml) (macOS builds use [tools/ffmpeg/build-macos.sh](tools/ffmpeg/build-macos.sh)).

```mermaid
flowchart TD
    A[File queued] --> B{Audio or video?}
    B -- no --> U[Upload original]
    B -- yes --> C[Check codec, bitrate, channels, length]
    C --> D{Saves at least 15%?}
    D -- no --> N[Notice: can't be compressed] --> U
    D -- yes --> S{Longer than 5 minutes?}
    S -- yes --> T[Encode a 30 s sample] --> E{Sample saves enough?}
    E -- no --> N
    E -- yes --> F[Encode a full copy]
    S -- no --> F
    F --> V[Check codec, length, tracks]
    V -- fails --> N
    V -- ok --> W[Upload the copy, then delete it]
```

- **Audio:** speech becomes 32 kbps MP3 and music about 165 kbps MP3. WAV and other lossless audio becomes MP3 or FLAC. MP3 stays MP3 and M4A stays M4A, so keys and links do not change; a *Smallest* mode uses Opus instead. Bitrate, sample rate, and channels are never raised. Stereo becomes mono only when both channels are proven identical, unless you allow downmixing.
- **Video:** AV1 by default (about a third of the size, plays in current browsers), or H.264, using your computer's hardware encoder when it has one. Large videos are reduced to 1080p. HDR video is left as it is.
- **Uploads never stop for it:** a file that cannot be compressed uploads unchanged, and a short notice says why, for example *"Intro theme.mp3 can't be compressed: Already compressed (128 kbps). Uploading the original."* You can choose to skip such files instead.

## Logs

R2Dock keeps two logs. *Settings > Advanced > Logs* has **Open folder** and **Copy path** buttons for both.

- **Activity log:** one CSV file per day (`activity-YYYY-MM-DD.csv`, UTC dates) that opens in Excel, Numbers, or Google Sheets. It is kept for 14 days by default and can be exported by date range. File names show as short codes unless you turn names on. Keys and tokens are never written.
- **Technical log:** details for troubleshooting.

| System | Log folder (the activity log is in its `activity` folder) |
|---|---|
| macOS | `~/Library/Logs/app.r2dock.desktop/` |
| Windows | `%LOCALAPPDATA%\app.r2dock.desktop\logs\` |
| Linux | `~/.local/share/app.r2dock.desktop/logs/` |

A sample with names turned on:

```csv
time,local_time,session,action,outcome,duration_ms,connection,bucket,item,files,bytes,error_code,error_message,request_id,details
2026-10-18T14:01:48.590Z,2026-10-18 10:01:48,5c19e2d0,upload_start,ok,0,,,,3,,,,,compress=true; policy=Ask
2026-10-18T14:02:31.204Z,2026-10-18 10:02:31,5c19e2d0,transfer_completed,ok,0,7d41a9f3,,Podcasts/Season 2/Episode 01.mp3,,26214400,,,,attempt=1; direction=Upload; job=1f0c8a52; parts=3/3; transferred=26214400
```

## Security

- **Keys stay local.** Keys go to macOS Keychain, Windows Credential Manager, or Linux Secret Service. They are never written to files or logs and never sent to the interface.
- **The interface has no direct access.** It cannot read files, run programs, or open network connections. Every command it can call is on an allowlist, and the Content Security Policy blocks remote scripts.
- **Safe downloads.** Object names are treated as untrusted. A download cannot leave the folder you chose, never follows a symbolic link, and never overwrites a file unless you choose *Replace*.
- **Careful deletes.** Deleting a folder or more than 50 files needs a typed confirmation, which the Rust core checks again.

More in [SECURITY.md](SECURITY.md) and the threat model in [PLAN.md](PLAN.md#98-threat-model).

## Testing

- About 650 automated tests: about 480 in Rust and 160 for the interface (Vitest). CI runs them on Windows, macOS, and Linux, and audits the dependencies with `cargo audit` and `npm audit`.
- Integration tests use an in-process S3 server and a mock Cloudflare API, so they never touch a real bucket.
- Stress tests, run before a release: 3,000 uploads and downloads totaling 1.3 GB, 160,000 activity log rows from 32 threads, and a year of logs exported in order. Results are in [docs/benchmarks](docs/benchmarks).

```sh
cargo test -p r2dock-transfer --release --test stress -- --include-ignored
cargo test -p r2dock --release --test activity_stress -- --include-ignored
```

## Build from source

You need Rust 1.94 or later, Node.js 22, and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your system.

```sh
npm ci
npm run tauri dev                    # run the app
npm run tauri build                  # build an installer
cargo test --workspace && npm test   # run the tests
```

## Project docs

| Document | What is in it |
|---|---|
| [PLAN.md](PLAN.md) | Architecture, security model, and test plan |
| [DESIGN.md](DESIGN.md) | Interface design |
| [docs/adr](docs/adr) | Architecture decisions: Tauri, the keychain, typed IPC, frontend libraries, local S3 tests |
| [docs/benchmarks](docs/benchmarks) | Stress, video encoder, and compression results |
| [CHANGELOG.md](CHANGELOG.md) | Changes in each release |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | Licenses of the third-party software R2Dock uses, including FFmpeg |

## Limitations

- R2 has no real folders, rename, versioning, or trash. Moving a folder copies and then deletes every file in it, and deletes are permanent.
- R2 cannot make a delete or a multipart completion conditional, so a change someone else makes at the last moment of a move can still be lost. R2Dock checks right before each step to keep that window small.

## License

[MIT](LICENSE). Not affiliated with Cloudflare. Cloudflare and R2 are trademarks of Cloudflare, Inc.
