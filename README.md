# Holiday Stack – CPS Winter Event

A two-phase Christmas icebreaker that works on phones, tablets and laptops, in English and Arabic. Everything, including the fonts and images, is inside `index.html`.

**Phase 1: Stacking game.** Players stack Coca-Cola, Zero Sugar and golden 12-can gift sets on Santa's table.

**Phase 2: Holiday quiz.** Players answer 5 multiple-choice questions, then one open question. Their open answers appear as bubbles on the host screen.

## How a player goes through it
1. Type a name, then press **Play**.
2. **Practice:** up to 3 practice rounds, which are not saved. The player can start the real game at any time.
3. **Real game:** one scored round. The score goes to the leaderboard. You can change the number of scored rounds in `config.js` (`realTries`).
4. **Next: Holiday quiz:** 5 questions. The right answer shows straight away.
5. **Open question:** "What will you unlock in 2027?" The player types up to 60 characters and presses **Send to the big screen**.
6. **Thank-you screen:** shows the quiz result (for example 4 of 5). From there: **Leaderboard** or **Next player**.

No host approval is needed. Each player moves on by themselves.

## Host screens (for the TV)
Open them from Event setup, at the bottom of the start screen, or add one of these to the game's address in a second window:
- `?host=board`: **Final results.** A podium for the top 3, then every participant, scrolling slowly.
- `?host=wall`: **Answers wall.** A live counter shows how many players have answered (for example 18 of 20). When everyone is done, press **Reveal answers**.
  - Same answers are grouped, including different capital letters, punctuation, small typos, and Arabic with or without "ال".
  - A bubble's size grows with how many people gave that answer. Repeated answers turn gold with a ×N badge, and the most popular one glows.
  - Answers that arrive after the reveal join the wall live.
  - **Quiz results** shows, for each of the 5 questions, the % of players who got it right.

## Files
| File | What it is |
|---|---|
| `index.html` | The game. Don't edit. |
| `config.js` | Settings: practice rounds, scored rounds, quiz on/off, prize threshold, and (optional) Firebase. |
| `firestore.rules` | Security rules for the shared leaderboard and quiz answers. |
| `firebase.json` | Firebase Hosting setup. |

## Option A – one device at the booth (no setup)
Open `index.html` in Chrome on the booth laptop. Scores and answers are saved on that laptop.

Open a second Chrome window on the TV with the same file plus `?host=wall` or `?host=board`. It updates by itself as people play in the first window.

## Option B – GitHub Pages (a link / QR code)
1. Create a new GitHub repository and upload all the files in this folder.
2. Go to the repository's **Settings → Pages → Source: Deploy from branch → main / root → Save**.
3. Your game is live at `https://<user>.github.io/<repo>/`. Big-screen mode shows a QR code to that link.

**For guests playing on their own phones, you need Firebase (Option C).** Without it, each phone keeps its own scores and answers, and the TV can't see them.

## Option C – Firebase (one shared leaderboard and answers wall)
1. Go to console.firebase.google.com → **Add project**. Analytics isn't needed.
2. Go to **Build → Firestore Database → Create database**. Choose production mode and region `europe-west`.
3. Go to **Project settings → Your apps → Web (</>)**, register an app, and copy the `firebaseConfig` values.
4. Paste them into `config.js`, replacing `firebase: null` with the object, as shown in the file.
5. Go to **Firestore → Rules**, paste the contents of `firestore.rules`, and press **Publish**.
6. Host the game, either on GitHub Pages (Option B) or with the Firebase CLI: `npm i -g firebase-tools` → `firebase login` → `firebase use --add` → `firebase deploy`.

When it works, Event setup on the start screen shows **"Leaderboard: shared online"**.

## During the event
- **Practice rounds:** Event setup → "Practice rounds before the real game" (0 to 3).
- **Prize:** Event setup → "Santa's gift: gifts needed to win" (default 10, 0 = off).
- **Download scores (CSV):** lists the best score, the quiz result and the 2027 answer for each player.
- **Same name = same player.** Ask guests with common names to add a surname.
- **After testing:** press **Clear this device's scores**. This also clears the quiz answers. To clear online data, go to the Firebase console → Firestore → `scores` and `answers`.
