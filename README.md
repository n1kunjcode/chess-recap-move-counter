# ♟️ Chess.com Recap Move Counter

A lightweight Chrome extension that automatically displays the current move number and notation on Chess.com, designed for chess content creators, commentators, and game recaps.

No more scrolling through the move list or manually adding move numbers during video editing. Install the extension and continue using your usual Chess.com recording setup.

**[Download Extension](https://github.com/n1kunjcode/chess-recap-move-counter/releases/download/v1.1.3/Recap.Move.Counter.zip)**
**[Watch Demo](https://youtu.be/nDFW1h5buUg)**

## Features

- **Automatic move counter:** Displays the selected recorded move, such as `34. Qc8+` or `48... Nf4`.
- **Live synchronization:** Updates as you navigate through the game.
- **Variation detection:** Labels hypothetical moves as `Variation · Qxd5` without assigning misleading game move numbers.
- **Seamless design:** Matches Chess.com's theme colors and sits naturally below the board.
- **Recording friendly:** Maintains a fixed size and keeps the board and controls unobstructed.
- **Privacy friendly:** Reads the visible move list locally and makes no network requests.
- **Free to use.**

## Installation

1. [Download the extension ZIP](https://github.com/n1kunjcode/chess-recap-move-counter/releases/download/v1.1.3/Recap.Move.Counter.zip).
2. Extract the ZIP file.
3. Open Google Chrome and navigate to `chrome://extensions`.
4. Enable **Developer mode** in the top-right corner.
5. Click **Load unpacked**.
6. Select the **Recap Move Counter** folder containing `manifest.json`.
7. Refresh your Chess.com tab.

Keep the extracted extension folder in place after installation.

## How to use

1. Open a supported Chess.com Events replay or standalone Analysis page.
2. Dismiss the result popup if it appears.
3. Select a move from the move list (use the Game tab for recorded Events moves).
4. The counter appears automatically when sufficient space is available. Navigate through moves and explore variations as usual.

Try it with a [World Chess Championship replay](https://www.chess.com/events/2026-fide-chess-world-championship/07/Sindarov_Javokhir-Gukesh_D).

### Before recording

- Include the blank space immediately below the chessboard in your recording frame. Allow at least **38 CSS pixels below the board edge** at your recording zoom.
- Keep the move list visible in the browser. It can remain outside your recording crop.
- Use browser tab or window capture rather than a board-only export or separate picture-in-picture board.
- Record a short test with a game move, a hypothetical variation, and a return to the game move.
- If the badge disappears on a cramped layout, enlarge the window or try browser fullscreen and check the crop again.

## Counter behavior

| Position | Counter display |
| --- | --- |
| White's recorded move | `34. Qc8+` |
| Black's recorded move | `48... Nf4` |
| Hypothetical Events variation | `Variation · Qxd5` |
| Standalone Analysis | Move notation without a number |
| Starting position | Hidden |

Selecting a recorded game move restores its numbering, even if Chess.com leaves the Analysis tab open. Standalone Analysis intentionally omits move numbers because its main line may have been created manually. On Analysis pages, the badge can use the empty center of the bottom player strip if the usual gap is unavailable.

The badge hides when the selection is ambiguous, the move list is hidden, or no suitable space is available.

## Compatibility

| Platform | Status |
| --- | --- |
| Chess.com Events replays in desktop Chrome | Tested |
| Chess.com standalone Analysis in desktop Chrome | Supported, notation only |
| Chess.com Windows web app installed through Chrome | Potentially compatible; replay and recording capture not verified |
| Native iOS and Android apps | Not supported |

The extension is intended for replays and analysis, not live playing screens.

### Windows Chess.com app (optional)

Load the extension in the Chrome profile that installed the Chess.com web app, then close and reopen the app. Open a supported replay or Analysis page and keep the move list visible. When available, use **Open in App** from Chrome's address bar to open the replay in the app window.

Test a recorded move, a variation, and a return to a recorded move before recording. If the counter does not appear, use the regular desktop Chrome replay tab instead. App window capture and Chrome tab capture are different recording sources.

See [Chess.com's desktop app setup guide](https://support.chess.com/en/articles/9856568-can-i-download-chess-com-on-my-pc).

## Troubleshooting

**The counter isn't appearing.** Refresh the page, keep the move list visible, select a move, and ensure there is enough room below the board. Try a larger window or fullscreen.

**The counter isn't visible in my recording.** Check that the recording crop includes the area immediately below the board (or the badge's actual position in Analysis). Board-only capture does not include the counter.

**How do I update the extension?** Replace the files in your existing extension folder with the updated files. Open `chrome://extensions`, click the extension's reload icon, verify the version, and refresh Chess.com.

## Privacy

The extension reads the visible move list directly in your browser. It makes no network requests and does not send information to external services.

## About

Inspired by GothamChess's World Chess Championship recaps and built to make chess recordings simpler for content creators.

This is an independent, unofficial project and is not affiliated with or endorsed by Chess.com or GothamChess.

**Current version:** 1.1.3

Found a bug or have a suggestion? Open an issue on GitHub.
