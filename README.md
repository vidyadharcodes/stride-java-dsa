# Stride · Java DSA

**[Open the live Stride app](https://vidyadharcodes.github.io/stride-java-dsa/)**

Practice Java with 120 curated problems across 20 topics, six per topic, following [Striver’s A2Z roadmap](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet).

## Run locally

Clone the repository and open `dist/index.html` in a modern browser. No install or build step is required.

## Practice

- Start a session and open a problem to see its concepts, optional hint and practice link.
- Record your approach, solved date and status. Bookmark problems for later.
- Filter the roadmap by difficulty or status. Skipped problems return after unseen problems.
- Check your dashboard for weekly activity and overall progress.

## Sync across devices

On [Stride](https://vidyadharcodes.github.io/stride-java-dsa/), select **Sign in with Google** and use the same Google account on each device. The account menu lets you import local progress, export a JSON backup, or sign out. Import keeps existing cloud records when a problem is present in both places. Restoring a backup while signed in replaces the account data across devices.

Signed-out practice stays in the current browser. Signed-in progress uses Firebase Authentication and Cloud Firestore. The database stores each user's records and session in a separate document under their Google-authenticated Firebase UID. The rules in firestore.rules restrict access by UID. Edits to different fields merge, and the last synced change to the same field wins. Stay online until saving finishes. Signing out returns to the independent browser copy.

For a separate deployment, use your own Firebase web config in dist/app.js, enable Google sign-in, authorize the hosting domain and deploy the Firestore rules before use. Local file mode supports browser practice only.

## Source

The interface uses plain HTML, CSS and JavaScript. The exercise list lives in `dist/data.js`, session logic in `dist/app.js` and the landscape illustration in `dist/art.js`.
