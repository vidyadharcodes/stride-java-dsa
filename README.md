<div align="center">

# Stride · Java DSA

Practice **3–4 Java problems per session** and pick up where you left off on any device.

**[Open Stride](https://vidyadharcodes.github.io/stride-java-dsa/)** &nbsp; · &nbsp; [Explore the roadmap](#roadmap) &nbsp; · &nbsp; [Run locally](#run-locally)

[![Stride’s daily practice screen with a four-problem Java fundamentals session](docs/screenshots/practice.jpg)](https://vidyadharcodes.github.io/stride-java-dsa/)

</div>

## How practice works

1. **Choose a session.** Start with the suggested problems or browse the roadmap by topic, difficulty or status. Skipped problems return after unseen ones.
2. **Work through a problem.** Open it on LeetCode and try the Java hint. **Watch Striver** opens the problem lesson on YouTube. **Striver concept** opens a related technique, and **Search Striver** searches the [take U forward channel](https://www.youtube.com/@takeUforward) when no direct match is available.
3. **Track your progress.** Mark a problem **Solved** to record the date, choose **Review** to revisit it, or bookmark it for the **Saved** tab. The dashboard shows weekly activity and overall progress.

<table>
<tr>
<th width="59%">Browse the roadmap</th>
<th width="41%">Review a Java hint</th>
</tr>
<tr>
<td valign="top"><img src="docs/screenshots/roadmap.jpg" width="100%" alt="A2Z roadmap with search, difficulty and status filters, and Java fundamentals problems"></td>
<td valign="top"><img src="docs/screenshots/hint.jpg" width="100%" alt="Reverse a Number with a Java overflow hint, status selector, solved date and notes field"></td>
</tr>
</table>

## Plan your next review

Open a problem, start the timer and practise on LeetCode. Return to the dialog to pause the timer, paste your answer under **Java solution**, and choose **Save changes**. Code is saved as text (up to 6 KiB per problem), not executed. Cancelling discards unsaved time and edits.

| Attempt rating | Next review |
| --- | --- |
| Couldn't solve alone | Tomorrow |
| Used a hint | In 3 days |
| Solved with difficulty | In 7 days |
| Solved confidently | In 14 days |

Unrated solves default to seven days. A new session reserves one place for the oldest due review when available. Open **Progress** to see the full queue, including upcoming dates. Rated reviews and dated solves contribute to the 13-week activity heatmap and streaks. The topic table shows completion, reviews due and timed practice.

## Install Stride

Visit the [live app](https://vidyadharcodes.github.io/stride-java-dsa/) online first. Choose **Install** when offered, or use your browser's install menu. On iPhone and iPad use Safari → Share → Add to Home Screen. Installation help is also in the account menu.

The service worker caches the practice interface and problems for offline browser practice. Sign-in, cloud sync and LeetCode require connectivity. Wait for sync before closing a signed-in session. The theme button switches light and dark modes and saves your preference on this device.

## Roadmap

Stride follows [Striver’s A2Z topic order](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet) with six curated exercises per topic.

| Problems | Topics | Easy | Medium | Hard |
| :---: | :---: | :---: | :---: | :---: |
| **120** | **20** | 63 | 53 | 4 |

<details>
<summary>View all 20 topics in practice order</summary>

| Topics | In practice order |
| --- | --- |
| 1–5 | Java fundamentals, Sorting, Arrays, Hashing, Binary search |
| 6–10 | Strings, Recursion, Linked lists, Bit manipulation, Greedy algorithms |
| 11–15 | Sliding window & two pointers, Stacks & queues, Binary trees, Binary search trees, Heaps |
| 16–20 | Graphs, Dynamic programming, Tries, Advanced strings, Mathematics |

</details>

## Sync across devices

Select **Sign in with Google** on each device using the same account. Your session, Java solutions, saved time, review schedules, statuses, solved dates, bookmarks, notes, custom links, concepts and hints sync together. Wait for **Synced with Google account** before closing the tab.

**Already practising without an account?** Sign in on the browser where you started. Open **Account & progress** and select **Import local progress**. Stride keeps the browser copy and skips problems already in your account. Signing out returns you to that browser copy.

<details>
<summary>Backups, offline use and conflicting edits</summary>

| Action | What happens |
| --- | --- |
| Practise while signed out | Progress stays in the current browser. |
| Export backup | Downloads the active progress as a JSON file. |
| Restore while signed out | Replaces the local browser copy. |
| Restore while signed in | **Replaces account progress across all devices.** Export a backup first. |

If two devices edit the same field, the last synced change wins. If you see **Offline**, keep the tab open until the connection returns and saving finishes.

</details>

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
| [dist/features.js](dist/features.js) | Scheduling, activity, topic analytics, timing, Java solutions and themes |
| [sw.js](sw.js) and [manifest.webmanifest](manifest.webmanifest) | Offline app shell and installation |
| [dist/data.js](dist/data.js) | Problem IDs, links, difficulty levels, concepts and Java hints |
| [dist/style.css](dist/style.css) and [dist/art.js](dist/art.js) | Responsive layout and SVG illustration |
| [firestore.rules](firestore.rules) | Access rules for each account’s progress document |

When adding exercises, preserve existing problem IDs. Saved progress and backups use those IDs to identify problems.

## Deploy your own copy

1. Register a Firebase web app and replace `firebaseConfig` in [dist/app.js](dist/app.js) with your project’s web configuration.
2. Enable Google in Firebase Authentication and add your hosting domain to **Authorized domains**.
3. Create the default Cloud Firestore database and publish [firestore.rules](firestore.rules) in the Firebase console. These rules restrict each `progress/{uid}` document to the matching Google-authenticated user.
4. In GitHub **Settings → Pages**, publish from the root of `main`. Verify sign-in and sync on your own deployment.

GitHub Pages serves the static files. Changes to Firestore rules must also be published in Firebase.
