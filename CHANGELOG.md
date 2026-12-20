# Changelog

All notable changes are listed here. The format follows Keep a Changelog, and the project uses Semantic Versioning.

## [Unreleased]

### Fixed

- Deleting a folder whose name is empty (keys such as `/backups/x`) asked to type an empty phrase, so it needed no typing. Such a delete now asks for `delete N`.
- A single file queued behind a folder of more than 256 files waited until most of the folder had started. Now it starts in the next free slot, as with smaller folders.
- A pause or cancel made after an encode finished, while the compressed copy was being checked, was lost and the file uploaded anyway. It is now honored.
- Videos with chapter markers (for example from HandBrake) were skipped with "Has tracks that would be lost". The chapter track is not content; chapters are kept with `-map_chapters`, as for audio.
- Move to... on whole-bucket search results refused the bucket root (or the folder being browsed) as "already in this folder", even when the files were somewhere else.
- Removing the active connection, from Settings or from the "Keys not found in keychain" screen, left its bucket open, so the next connection showed a bucket of the same name, and back and forward still led to the old one.
- Reset all settings now goes back to the downloaded compression tools at once when an FFmpeg from the system was picked, instead of at the next start.
- A folder with more than 1,000,000 objects said "R2 sent an unexpected response. Try again." It now says the selection is too large, and does not offer a retry.
- The upload-in-parts and typed-confirmation settings accepted values outside the range the app uses (16 to 4,096 MB and up to 10,000), which then changed silently after saving.
- The About section said R2Dock connects only to Cloudflare R2. It also connects to the Cloudflare API when an API token is added and to GitHub to download the compression tools.

### Security

- The interface no longer has the unused Tauri path, app version, and window focus permissions. The path permission let page scripts look up absolute folder paths, such as the home folder.
- Updated serde_json to 1.0.157 (RUSTSEC-2026-0649, RUSTSEC-2026-0650, RUSTSEC-2026-0659) and aws-sdk-s3 to 1.137.0, which brings aws-smithy-json 0.62.7 (RUSTSEC-2026-0661) and lru 0.16.4 (RUSTSEC-2026-0002). Also moved off yanked or unsound releases of serde, rustix (RUSTSEC-2026-0486), pin-project-lite, clipboard-win, and async-executor.

## [0.5.3] - 2026-12-06

A maintenance release. The app works as in 0.5.2.

### Changed

- Removed dependencies that R2Dock no longer uses: `directories` from the app, `tracing` from the keychain code, and the unused `aws-config` and `zeroize` workspace entries. The app now builds from fewer crates.

### Security

- Updated cookie to 0.18.3 (RUSTSEC-2026-0594, used by Tauri) and url to 2.5.9 (RUSTSEC-2026-0592).

## [0.5.2] - 2026-11-01

Fixes the problems found in two weeks of activity logs from 0.5.0 and 0.5.1 on Windows (about 2,000 rows).

### Fixed

- An FFmpeg run stopped from outside R2Dock (Windows exit code 0xC000013A, a Ctrl+C, console close, or logoff signal; or a signal on macOS and Linux) is run once more before compression counts as failed. Before, the file was uploaded uncompressed, for example 760 MB instead of about 70 MB.
- FFmpeg failures say what happened, for example "FFmpeg was stopped by the system (0xC000013A)" or "FFmpeg crashed (0xC0000005)", instead of "FFmpeg exited with -1073741510: no message".
- An unfinished compression tools download, left when the app was closed during it, is deleted at the next start and before the next install. Before, it stayed in the tools folder for good (161 MB in one case).

### Security

- Updated zstd to 0.14.3 and zstd-safe to 8.2.0 (RUSTSEC-2026-0391, RUSTSEC-2026-0398, RUSTSEC-2026-0403; zstd unpacks the compression tools download), and ctutils to 0.4.7 (RUSTSEC-2026-0385, used only by the test S3 server).

## [0.5.1] - 2026-10-21

Fixes glitches found in the activity logs and in a review of what happens when you move around the app while work is running.

### Fixed

- Leaving Settings > Compression during the compression tools download no longer loses it. Coming back shows the same download with its progress, instead of an Install button that failed with "The tools are already being installed." The status also stays "installing" until the new tools are checked, so the Install button no longer flashes at the end.
- "Compare quality" keeps its samples and its busy state when you leave the page and come back. Remove tools and Use FFmpeg from my system can no longer run twice at once, and Install waits for them.
- File pickers belong to the app window, so the app cannot be used behind an open picker.
- Back, Forward, and Settings shortcuts no longer act behind an open dialog. New folder and Go to path close when the folder shown changes, instead of creating the folder somewhere else or reopening later.
- Search text and scope no longer carry over into another bucket or folder after visiting another page.
- Dropping more files while an upload review is open no longer replaces that review without a word. The upload button stays busy until every drop is prepared.
- If creating empty folders fails at the start of an upload, Upload can be clicked again instead of saying the upload expired.
- Updated rustls-webpki and webpki-root-certs for RUSTSEC-2026-0382 and RUSTSEC-2026-0383 (certificate checks could trust distrusted intermediates).
- Folder size shows "Calculating..." only for the folder being calculated, and every Calculate button for one folder shares one listing.

## [0.5.0] - 2026-10-18

Fixes every finding of an independent audit of 0.4.1, plus scale work for long queues of large files. Tested with the full suites on macOS, Windows, and Linux, stress runs of 3,000 transfers (1.3 GB) and 160,000 activity rows, and compression runs of hundreds of queued files.

### Added

- File details show the object's public link by source, like the Cloudflare dashboard: "Public URL" (set in Bucket settings), "Custom domain", or "r2.dev", with copy and open buttons. Custom and r2.dev domains are found through an optional API token (the *Token value* of an R2 token) entered in the connection form. The token is kept in the system keychain like the secret, and R2Dock then also contacts `api.cloudflare.com` (read-only, only when a file's details or public link are requested). "Copy public URL" uses the same link.
- A short notice when a file is uploaded without compression, with the reason, for example "Intro theme.mp3 can't be compressed: Already compressed (128 kbps). Uploading the original." The upload always continues.
- Settings > Compression shows "Mix multichannel audio down to stereo or mono" (off by default).
- Rows show "Cancelling..." or "Pausing..." right after the click, with the conflicting buttons disabled until the transfer stops.

### Fixed

- Moves keep the source when it changed during the move, or when the new object is not the copy that was made. Multipart copies keep Content-Disposition, Content-Language, Expires, and the storage class.
- Compression never drops audio tracks, or channels unless downmixing is on: a file with tracks it cannot keep uploads as it is. Stereo speech becomes mono only when the whole file proves both channels identical, and very quiet audio with opposite channels stays stereo.
- A single audio track written as MP3 or FLAC is no longer rejected because of its language tag.
- Transfer recovery after a restart proves what it restores: finished files are recognized by size, time, and file identity, and a compressed copy is used only if its SHA-256 still matches.
- A compressed copy is checked again before every retry, and a pause or cancel during that check is honored.
- A long queue of files to compress no longer fills the disk with compressed copies: encoding stays only a few files ahead of uploading.
- Files that need no compression upload while a long encode runs, even behind hundreds of files waiting for the encoder.
- Cancel takes effect at once on a slow network (the upload is aborted in the background), and Pause stops a large upload within about 3 seconds instead of waiting for every part in flight.
- A transfer that finishes while it is being saved can no longer reappear after a restart, and a file found not worth compressing is not encoded again after a restart.
- The transfer queue is saved as a small change log instead of rewriting the whole queue every second.
- FFmpeg runs below normal priority on macOS and Linux, as it already did on Windows.
- Download names that are the same after Unicode normalization get separate destinations.
- Preview responses are streamed with a hard size cap.
- A new session-only secret is only used once the connection settings are saved, together with dropping the old client, so a request can never mix old and new keys.
- A keychain entry left behind by a failed save, whose deletion also failed, is recorded in a small side file so it is still deleted after a restart.
- The activity log queue is bounded, write problems show in Settings > Advanced > Logs, and an export that may miss rows still being written says so. Names in error text are hidden when names are off.
- "Show in bucket" runs in order, so the active account always matches the folder shown.
- A finished upload stays in the folder view, marked "Uploaded", until the listing refresh shows it, and every affected view refreshes.
- Text contrast meets WCAG AA in both themes.
- "Skipped as set in Settings > Compression" is shown only when compression itself stopped the upload.
- The restart banner explains which transfers continue and which start again.
- Releases are built from one verified commit, with versions and the installer set checked.

## [0.4.1] - 2026-10-18

Tested end to end on Windows 11 against a local S3 server, with stress runs of 3,000 files (1.3 GB) and UI runs of 2,000 transfers.

### Fixed

- Downloads never fall back to the raw object key: a name that cannot exist on the disk (for example only dots or spaces on Windows, or longer than 255 bytes) is given a safe name.
- Downloads of very long file names no longer fail on the temporary file, and "Keep both" names stay within the file name limit.
- Two objects that map to the same file on Windows or macOS (`A.txt` and `a.txt`, or `a:b` and `a_b`) are saved under separate names instead of overwriting each other.
- Windows device names `COM0`, `LPT0`, and the superscript forms (`COM¹`) are renamed like `CON` and `NUL`.
- A resumed download starts over when a server or proxy ignores the byte range, and re-fetches the last 1 MiB after a crash, so a partial file is never joined to the wrong data.
- A transfer that finished just before the app closed is marked complete on the next launch instead of being uploaded or downloaded again.
- The transfer journal and settings are written one at a time, so an older copy can never replace a newer one; a journal write that fails because Windows briefly locks the file is retried.
- Activity rows are no longer lost while today's CSV is open in Excel: they go to a side file that export and clean-up include. Exporting over a daily log with different letter case is refused, and cells with `;` are quoted for Excel in semicolon locales.
- A failed settings save no longer leaves the app using settings the screen does not show.
- Removing or reinstalling the compression tools is refused while files are compressing, and a reinstall that fails keeps the old tools.
- The tools download view survives leaving and reopening Settings; the quality preview can be restarted without mixing samples.
- A file that keeps changing while it is compressed fails after two attempts instead of being re-encoded forever.
- Transfer history trimming no longer drops an entry finished at the same moment, and no longer logs a warning on first launch.
- Selecting a whole drive for upload explains why it was skipped; folders holding only hidden system files upload as empty folders.
- The sidebar shows a connection as online or offline from finished transfers, not only after a connection test.
- The transfer dock no longer shows an old speed and time left while a transfer waits to retry.
- A finished upload's compressed copy and journal entry are removed before the job is shown as complete.

### Changed

- Large queues stay responsive: transfer updates are applied in batches. With 2,000 downloads the longest pause in the window went from 5.1 s to under 20 ms, and the queue finished in half the time.
- The window opens only after the interface has loaded, so Windows no longer shows a blank white window at start.
- F2 renames the selected file or folder.
- Ctrl+Shift+R and F5 refresh the current view and never reload the window.

## [0.4.0] - 2026-10-17

### Added

- Video compression (Settings > Compression): AV1 by default, about a third of the size of a typical H.264 video at the same quality (measured VMAF above 96), or "Most compatible (H.264)" with the computer's hardware encoder (VideoToolbox, NVIDIA, Intel, AMD, Windows, VAAPI) and OpenH264 as fallback. Video size: 720p, 1080p (default), keep, or off.
- Every audio track, text subtitles, chapters, tags, rotation, and variable frame rate are kept. HDR video, image subtitles, and unknown data tracks are left unchanged. MOV and MKV become MP4.
- The upload review counts audio files and videos; transfer rows give video reasons such as "Already efficient (HEVC)" or "HDR video kept as is".
- The macOS compression tools now include SVT-AV1 (tools build 2, about 20 MB).

## [0.3.0] - 2026-10-17

### Added

- Optional audio compression before upload (Settings > Compression, off by default). Speech becomes 32 or 48 kbps MP3, music high-quality MP3, and WAV, AIFF, FLAC, and ALAC become MP3 or FLAC; "Smallest" uses Opus instead. M4A stays M4A. The original file is never changed.
- Files that would not shrink are uploaded as they are, with the reason shown: already compressed, would save too little (a 30 second sample is tested first on long files), compressed by R2Dock before, too small, or not audio.
- Compression tools: FFmpeg 9.0.2 (LGPL) is downloaded once from this project's releases and checked by SHA-256 before it is unpacked and before each use. An FFmpeg already on the computer can be used instead.
- Compare quality: 30 second samples of one of your files at each setting, to listen to before choosing.
- Upload review shows the estimate ("Compress 195 audio files. Estimated 2.4 GB to 1.2 GB."), a switch for each upload, and files whose extension changes.
- Transfer rows show "Compressing 42%" and "Saved 330 MB (50%)"; the details panel shows "Compressed: From 660 MB". Compressed uploads keep working across pause, cancel, retry, and restarts, and compression steps appear in the activity log.

## [0.2.1] - 2026-10-17

### Fixed

- Interrupted transfers are restored after a restart again. A large upload that was paused or interrupted saved a resume record that could not be read back, so every interrupted upload and download was dropped when R2Dock started. Records are now stored in a form that always loads, with tests that restart the engine.

## [0.2.0] - 2026-10-17

### Added

- Settings > Advanced > Logs: activity and technical log locations with Open folder and Copy path, Change and Reset to default for the activity folder, and Export as CSV for Today, the last 7 days, the last 30 days, or everything.
- Help > Open Activity Log Folder on macOS, and the same action in the keyboard shortcut sheet (`?`) on every platform.
- "Open activity log" in error details for failed transfers and connection tests.

### Changed

- The activity log is now CSV (`activity-YYYY-MM-DD.csv`) and opens in Excel, Numbers, or Google Sheets. Cells that a spreadsheet would run as a formula are neutralized. Older `.jsonl` files are still cleaned up and included in exports.
- Logs now hide the account id in R2 endpoint host names.

## [0.1.1] - 2026-10-17

### Fixed

- Release builds: the Rust Tauri crate is now 2.12, matching the JavaScript API package, so installers build on every platform.

## [0.1.0] - 2026-10-17 (not released)

First preview release.

### Added

- Connections: add, test, edit, replace secret, and remove R2 connections; Default, EU, and FedRAMP jurisdictions; bucket-scoped tokens; secrets in the OS credential store with a session-only mode when no store is available.
- Browsing: bucket list, folder navigation with pagination, sorting, list and grid views, details panel, current-folder filter and bucket prefix search.
- Transfers: file and folder uploads (picker and drag and drop), parallel multipart uploads for large files, resumable downloads, conflict policies, pause, resume, cancel, retry, history, and recovery after restart.
- Management: new folder, delete with confirmation tokens and typed confirmation, rename and move with partial failure reports, copy key, public URL per bucket, image, text, and audio previews, favorites, folder size calculation.
- Dark and Paper themes, density and text size settings, keyboard shortcuts.
- Activity log (Settings > Advanced): one line per action and its result, with error codes and R2 request IDs, kept for 14 days by default in a folder you can choose. Keys and secrets are never recorded; file and bucket names are replaced with short codes unless you turn them on.
- Connect form accepts several bucket names separated by commas, for Object Read & Write tokens that cannot list buckets.
- Unsigned installers for Windows, macOS (Apple Silicon and Intel), and Linux.
