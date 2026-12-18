# Stride · Java DSA

**[Open Stride](https://vidyadharcodes.github.io/stride-java-dsa/)** · [View Striver’s A2Z roadmap](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet)

Stride turns Java DSA practice into short sessions of 3–4 problems. Work through **120 curated exercises across 20 topics**, save your approach, and pick up on another device with Google sign-in.

## Start practising

1. Open **Practice** and choose **Start practice** or **Continue practice**.
2. Select a problem to see its concepts and optional Java hint. Choose **Open problem** to solve it on LeetCode.
3. Record your approach and mark the problem **Solved** or **Review**. Stride fills in the solved date automatically when you mark it solved.
4. Check **Overall progress** for your totals and the days you solved problems this week.

Use **Roadmap** to filter by difficulty or status and search by title, topic, concept or note. Bookmark a problem to keep it in **Saved**. When you skip a session, unseen problems take priority over skipped ones.

## Roadmap

Each topic has six problems. The full collection includes **63 Easy**, **53 Medium** and **4 Hard** exercises.

| Topics | In practice order |
| --- | --- |
| 1–5 | Java fundamentals, Sorting, Arrays, Hashing, Binary search |
| 6–10 | Strings, Recursion, Linked lists, Bit manipulation, Greedy algorithms |
| 11–15 | Sliding window & two pointers, Stacks & queues, Binary trees, Binary search trees, Heaps |
| 16–20 | Graphs, Dynamic programming, Tries, Advanced strings, Mathematics |

## Sync across devices

Select **Sign in with Google** on each device using the same account. Wait for **Synced with Google account** before closing the tab or switching devices. Your session, statuses, solved dates, bookmarks, notes, custom links, concepts and hints sync together.

### Bring your existing progress with you

On the browser where you originally practised, sign in and open **Account & progress**. Choose **Import local progress** if it appears. Stride keeps the browser copy and skips problems that already have an account record. Signing out returns you to the separate browser copy.

| Action | What happens |
| --- | --- |
| Practise while signed out | Progress stays in the current browser. |
| Export backup | Downloads the active progress as a JSON file. |
| Restore while signed out | Replaces the local browser copy. |
| Restore while signed in | **Replaces account progress across all devices.** Export a backup first. |

If two devices edit the same field, the last synced change wins. If you see **Offline**, keep the tab open until the connection returns and saving finishes.

## Run locally

```sh
git clone https://github.com/vidyadharcodes/stride-java-dsa.git
cd stride-java-dsa
```

Open [dist/index.html](dist/index.html) in a modern browser for local practice. No package installation or build step is required. Use the [live app](https://vidyadharcodes.github.io/stride-java-dsa/) for Google sign-in.

## Project structure

| File | Purpose |
| --- | --- |
| [index.html](index.html) | GitHub Pages entry point |
| [dist/app.js](dist/app.js) | Sessions, dashboard, backups, authentication and sync |
| [dist/data.js](dist/data.js) | Problem IDs, links, difficulty levels, concepts and Java hints |
| [dist/style.css](dist/style.css) and [dist/art.js](dist/art.js) | Responsive layout and SVG illustration |
| [firestore.rules](firestore.rules) | Access rules for each account’s progress document |

When adding exercises, preserve existing problem IDs. Saved progress and backups use those IDs to identify problems.

### Deploy your own copy

1. Register a Firebase web app and replace `firebaseConfig` in [dist/app.js](dist/app.js) with your project’s web configuration.
2. Enable Google in Firebase Authentication and add your hosting domain to **Authorized domains**.
3. Create the default Cloud Firestore database and publish [firestore.rules](firestore.rules) in the Firebase console. These rules restrict each `progress/{uid}` document to the matching Google-authenticated user.
4. In GitHub **Settings → Pages**, publish from the root of `main`. Verify sign-in and sync on your own deployment.

GitHub Pages serves the static files. Changes to Firestore rules must also be published in Firebase.
