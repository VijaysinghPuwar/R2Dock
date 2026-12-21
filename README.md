<div align="center">

<img src="assets/brand/logo-icon.svg" width="112" alt="R2Dock logo">

# R2Dock

**A desktop file manager for Cloudflare R2.**<br>
Browse, upload, and manage your buckets like a folder on your computer.

[![CI](https://github.com/VijaysinghPuwar/R2Dock/actions/workflows/ci.yml/badge.svg)](https://github.com/VijaysinghPuwar/R2Dock/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/VijaysinghPuwar/R2Dock?include_prereleases&color=F4A836)](https://github.com/VijaysinghPuwar/R2Dock/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-2A2832)](LICENSE)
![Platforms](https://img.shields.io/badge/Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-supported-2A2832)

[Download](https://github.com/VijaysinghPuwar/R2Dock/releases/latest) · [Features](#features) · [Video](#video) · [Get started](#get-started) · [How it works](#how-it-works) · [Build from source](#build-from-source)

<img src="docs/screenshots/demo.gif" width="900" alt="R2Dock walkthrough: browse a bucket, preview files, see a file's custom domain link, upload audio with compression, and open Compression settings">

<sub>Sample data only.</sub>

</div>

R2Dock is a free, open source app for Windows, macOS, and Linux. It connects straight to your R2 account. There is no R2Dock server, no sign-up, and no telemetry, and your secret keys stay in your system keychain. It is built with Rust, Tauri 2, and React.

## Features

- **Browse** buckets and folders in a list or grid, with sorting, favorite buckets, and recent transfers. Search the current folder, or the whole bucket by key prefix.
- **Preview** images, audio, and text files without downloading them.
- **Transfer** files and whole folders by drag and drop. Large files upload in parallel parts. Pause, resume, and retry transfers, and continue them after a restart.
- **Manage** objects: new folder, rename, move, delete, and copy a key or link. Large deletes need a typed confirmation.
- **Share** each file's public link, from your Public URL, a custom domain, or r2.dev.
- **Compress** audio and video on your computer before upload. Optional and off by default. Files that would not get smaller upload unchanged.
- **Log** what the app did to a daily CSV file. File names are hidden unless you turn them on.
- **Switch** between Dark, Paper (light), and System themes. Keyboard shortcuts cover common actions: press <kbd>?</kbd> to see them.

## Video

<div align="center">

<a href="https://www.youtube.com/watch?v=oJ4qlC_x6K0"><img src="docs/videos/resumable-uploads.jpg" width="800" alt="Play Resumable Uploads to Cloudflare R2 with Rust and Tauri on YouTube (15:00)"></a>

**[Resumable Uploads to Cloudflare R2 with Rust & Tauri](https://www.youtube.com/watch?v=oJ4qlC_x6K0)**<br>
<sub>System design walkthrough · 15 min · 13 chapters · plays on YouTube</sub>

</div>

An upload stops at 93% when the Wi-Fi drops. The video follows how R2Dock picks it up again after you close and reopen the app: how the file is split into parts, how uploads share slots, how saved progress is checked against what R2 received, and how recovery is tested on a local S3 server.

<details>
<summary>Chapters</summary>

| Time | Chapter |
|---|---|
| [0:00](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=0s) | An upload stops at 93% |
| [0:45](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=45s) | How R2Dock displays folders in a bucket |
| [1:45](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=105s) | What React, Tauri and Rust each handle |
| [3:15](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=195s) | From a click to a Rust command |
| [4:25](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=265s) | How multipart uploads work |
| [6:30](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=390s) | Sharing eight upload slots across files |
| [7:45](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=465s) | Retrying requests and recovering after a crash |
| [9:20](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=560s) | Resuming downloads and moving files |
| [10:25](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=625s) | Where credentials are stored |
| [11:30](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=690s) | When to compress a file with FFmpeg |
| [12:35](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=755s) | Testing recovery on a local S3 server |
| [13:35](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=815s) | Trade-offs of a desktop app |
| [14:25](https://www.youtube.com/watch?v=oJ4qlC_x6K0&t=865s) | Finishing the upload |

</details>

## Get started

### 1. Install

Download the file for your computer from the [latest release](https://github.com/VijaysinghPuwar/R2Dock/releases/latest):

| Computer | File |
|---|---|
| Mac with Apple silicon (M1 or later) | `R2Dock-<version>-macOS-Apple-Silicon.dmg` |
| Mac with an Intel processor | `R2Dock-<version>-macOS-Intel.dmg` |
| Windows 10 or 11 | `R2Dock-<version>-Windows-Setup.exe` |
| Linux x64 with WebKitGTK 4.1 | `R2Dock-<version>-Linux.AppImage` or `R2Dock-<version>-Linux.deb` |

Each release also has `SHA256SUMS.txt` with the checksum of every file.

The builds are not code signed yet, so your system asks for confirmation the first time you open R2Dock:

- **Windows:** click *More info*, then *Run anyway*.
- **macOS:** open the app once, then go to *System Settings > Privacy & Security* and click *Open Anyway*. On macOS 14 or earlier, right-click the app and choose *Open*.
- **Linux:** make the AppImage executable with `chmod +x R2Dock-*.AppImage`, or install the `.deb`.

### 2. Create an R2 API token

In the Cloudflare dashboard, go to *R2 > Manage API tokens* and create a token. Copy the **Account ID**, **Access Key ID**, and **Secret Access Key**. Cloudflare shows the secret only once.

### 3. Connect

In R2Dock, give the connection a name, paste the three values, and click *Save connection*. R2Dock tests the connection before it saves it.

- **Buckets:** an *Object Read & Write* token cannot list buckets. Type your bucket names in *Buckets*, separated by commas.
- **Jurisdiction:** if your buckets use the EU or FedRAMP jurisdiction, choose it under *Advanced*.
- **API token (optional):** paste the token's *Token value* to see custom domain and r2.dev links in file details. Managing files needs only the keys.

## Screenshots

<img src="docs/screenshots/explorer.jpg" alt="File explorer with folders, files, and the details panel for a selected image">

<table>
<tr>
<td><img src="docs/screenshots/transfers.jpg" alt="Transfers page with active, paused, and grouped transfers"></td>
<td><img src="docs/screenshots/paper-theme.jpg" alt="Paper theme with several files selected"></td>
</tr>
<tr>
<td align="center"><sub>Grouped, paused, and resumable transfers</sub></td>
<td align="center"><sub>Paper theme and multi-select</sub></td>
</tr>
</table>

## How it works

R2Dock is a [Tauri 2](https://v2.tauri.app) app. A Rust core does all the work: it talks to R2, reads and writes files, and holds your secrets. The React interface draws the screen and calls a fixed list of typed commands. Saved secrets never leave the Rust core, and the interface refers to your local files by ID, not by path.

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
| [`r2dock-core`](crates/r2dock-core) | Shared rules with little I/O: object keys, safe local paths, part sizes, settings, errors |
| [`r2dock-secrets`](crates/r2dock-secrets) | Secrets in the OS keychain, with a memory-only fallback (never a plain file) |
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
| Secrets | macOS Keychain, Windows Credential Manager, Linux Secret Service |
| Media | FFmpeg 9.0.2 (LGPL), downloaded only if you install the compression tools |
| Tests and CI | cargo test, Vitest, s3s (local S3 server), GitHub Actions on Windows, macOS, and Linux |

### Uploads and downloads

- Files smaller than 100 MiB upload in one request. Larger files are split into parts of 16 MiB or more (at most 10,000), and each part is sent with an MD5 checksum. The 100 MiB limit is under *Settings > Transfers > Advanced*.
- Three transfers run at a time (1 to 8 in Settings), with up to 4 parts per file and 8 parts in flight overall. Folders take turns, so a large folder does not hold up a single file queued after it. After a rate limit or server error, R2Dock runs half as many transfers for a minute.
- Multipart upload progress is saved to a journal on disk. After a pause, a lost connection, or a restart, R2Dock asks R2 which parts it already has, keeps the ones that match the journal, and uploads only the rest. Before it completes, R2Dock checks that the file did not change on disk.
- Downloads go to a temporary `.r2dock-part` file next to the destination and resume from where they stopped. If the file changed on R2 in the meantime, the download starts over instead of mixing two versions.
- Downloads, multipart uploads, and uploads that wait for or go through compression can be paused. After a restart, unfinished transfers come back as *Interrupted* until you resume or discard them.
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

R2 has no rename or move, so R2Dock copies each file, checks the copy, and then deletes the original. It deletes the original only if the new object is the copy it made and the original has not changed since. Otherwise it keeps the original and reports what happened. A move never replaces a file that already exists at the destination.

### Compression

Compression is off by default. To use it, open *Settings > Compression*, turn on *Compress audio and video before upload*, and click *Install compression tools*. R2Dock downloads FFmpeg once from this project's releases, 20 to 97 MB depending on the system, and checks it by SHA-256. You can choose *Use FFmpeg from my system* instead. Your original files are never changed.

The FFmpeg packages are LGPL builds published by the [Compression tools workflow](.github/workflows/tools.yml). Windows and Linux use a mirrored copy of a fixed BtbN build, checked by SHA-256. macOS is built from pinned sources with [tools/ffmpeg/build-macos.sh](tools/ffmpeg/build-macos.sh). Packages exist for Windows x64, Linux x64, and macOS. On other systems, use your own FFmpeg.

```mermaid
flowchart TD
    A[File queued] --> B{Audio or video?}
    B -- no --> U[Upload original]
    B -- yes --> C[Check codec, bitrate, channels, length]
    C --> D{Expected to save<br/>at least 15%?}
    D -- no --> N[Notice: can't be compressed] --> U
    D -- yes --> S{Longer than 5 minutes?<br/>lossless audio skips this}
    S -- yes --> T[Encode a 30 s sample] --> E{Sample saves enough?}
    E -- no --> N
    E -- yes --> F[Encode a full copy]
    S -- no --> F
    F --> V{Copy keeps every track<br/>and saves enough?}
    V -- no --> N
    V -- yes --> W[Upload the copy, then delete it]
    F -- encode or check fails --> X{If compression fails}
    X -- Upload the original --> U
    X -- Skip the file --> K[File is not uploaded]
```

- **Audio:** MP3 stays MP3 and M4A stays M4A, so keys and links do not change. In MP3, speech becomes 32 kbps (64 kbps in stereo) and music about 165 kbps (85 kbps in mono). Those are the defaults: *Speech quality* can be 48 kbps and *Music quality* can be *Smaller*. In M4A, speech becomes 64 kbps and music 128 kbps. WAV and other lossless audio becomes MP3 by default, or FLAC. A *Smallest* format uses Opus instead and changes the file extension. Bitrate and channels are never raised. Stereo speech becomes mono only when both channels are identical, unless you allow downmixing.
- **Video:** AV1 by default, about a third of the size of H.264. It plays in current Chrome, Edge, and Firefox, and in Safari on recent Apple devices. H.264 plays everywhere and uses your computer's hardware encoder when it has one. By default, video is scaled down so its shorter side is at most 1080 pixels. *Video size* can also be 720p, *Keep resolution*, or *Don't compress video*. HDR video is left as it is.
- **Uploads still go through:** a file that cannot be compressed uploads unchanged with a short notice, for example *"Intro theme.mp3 can't be compressed: Already compressed (128 kbps). Uploading the original."* If the encode fails or the copy does not match the original's codec and length, the original uploads too, unless you set *If compression fails* to *Skip the file*.

The minimum saving (15% by default), video size, quality, and the number of files compressed at once are all in *Settings > Compression*. *Compare quality* plays 30 seconds of one of your audio files at each setting.

## Logs

R2Dock keeps two logs. *Settings > Advanced > Logs* has *Open folder* and *Copy path* buttons for both.

- **Activity log:** one CSV file per day (`activity-YYYY-MM-DD.csv`, UTC dates) that opens in Excel, Numbers, or Google Sheets. It is kept for 14 days by default. You can export today, the last 7 or 30 days, or everything to one file. File names show as short codes unless you turn names on. Keys and tokens are never written.
- **Technical log:** details for troubleshooting, one file per day, the last 5 kept.

| System | Log folder (the activity log is in its `activity` folder by default) |
|---|---|
| macOS | `~/Library/Logs/app.r2dock.desktop/` |
| Windows | `%LOCALAPPDATA%\app.r2dock.desktop\logs\` |
| Linux | `~/.local/share/app.r2dock.desktop/logs/` |

A sample with names turned on:

```csv
time,local_time,session,action,outcome,duration_ms,connection,bucket,item,files,bytes,error_code,error_message,request_id,details
2026-10-18T14:01:48.590Z,2026-10-18 10:01:48,5c19e2d0,upload_start,ok,0,,,,3,,,,,compress=true; policy=Ask
2026-10-18T14:02:31.204Z,2026-10-18 10:02:31,5c19e2d0,transfer_completed,ok,0,7d41a9f3,,Backups/Photos 2026-10.zip,,314572800,,,,attempt=1; direction=Upload; job=1f0c8a52; parts=19/19; transferred=314572800
```

## Security

- **Secrets stay local.** The Secret Access Key and the optional API token go to macOS Keychain, Windows Credential Manager, or Linux Secret Service. They are never written to files or logs and never sent back to the interface. Without a keychain, R2Dock keeps them in memory for the session only. The Access Key ID is not a secret and is saved with the connection.
- **The interface has no direct access.** It cannot read files, run programs, or open network connections. Every command it can call is on an allowlist, and the Content Security Policy blocks remote scripts.
- **Safe downloads.** Object names are treated as untrusted. A download cannot leave the folder you chose, never follows a symbolic link, and never overwrites a file unless you choose *Replace*.
- **Careful deletes.** Deleting a folder or more than 50 files needs a typed confirmation, which the Rust core checks again. The limit is in *Settings > Security*.
- **Few connections.** R2Dock connects to Cloudflare R2, to the Cloudflare API only if you add an API token, and to GitHub only to download the compression tools.

More in [SECURITY.md](SECURITY.md) and the threat model in [PLAN.md](PLAN.md#98-threat-model).

## Testing

- About 630 automated tests: about 460 in Rust and 170 for the interface (Vitest). CI runs them on Windows, macOS, and Linux, together with formatting, lint, and type checks, and audits the dependencies with `cargo audit` and `npm audit`.
- Integration tests use an in-process S3 server and a mock Cloudflare API, so a normal test run never touches a real bucket. The media tests run FFmpeg when it is installed.
- Stress tests are skipped in a normal run. They cover 3,000 uploads and downloads totaling 1.3 GB, 160,000 activity log rows from 32 threads, and a year of logs exported in order. Recorded results are in [docs/benchmarks](docs/benchmarks).

```sh
cargo test -p r2dock-transfer --release --test stress -- --include-ignored
cargo test -p r2dock --release --test activity_stress -- --include-ignored
```

## Build from source

You need Rust 1.94 or later, Node.js 22, and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your system.

```sh
git clone https://github.com/VijaysinghPuwar/R2Dock.git
cd R2Dock
npm ci
npm run tauri dev     # run the app
npm run tauri build   # build an installer for this system
```

Run the main CI checks before you open a pull request:

```sh
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
npm run lint && npm run typecheck && npm test && npm run build
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the ground rules.

## Project docs

| Document | What is in it |
|---|---|
| [PLAN.md](PLAN.md) | Architecture, security model, and test plan |
| [DESIGN.md](DESIGN.md) | Interface design |
| [docs/adr](docs/adr) | Architecture decisions: Tauri, the keychain, typed IPC, frontend libraries, local S3 tests |
| [docs/benchmarks](docs/benchmarks) | Stress, video encoder, and compression results |
| [CHANGELOG.md](CHANGELOG.md) | Changes in each release |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [SECURITY.md](SECURITY.md) | How to report a vulnerability |
| [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | Licenses of the third-party software R2Dock uses, including FFmpeg |

## Limitations

- R2 has no real folders, rename, versioning, or trash. Moving a folder copies and then deletes every file in it, and deletes are permanent.
- R2 cannot make a delete or a multipart completion conditional, so a change someone else makes at the last moment of a move can still be lost. R2Dock checks right before each step to keep that window small.
- Video and PDF files are not previewed yet.

## License

[MIT](LICENSE). Not affiliated with Cloudflare. Cloudflare and R2 are trademarks of Cloudflare, Inc.
