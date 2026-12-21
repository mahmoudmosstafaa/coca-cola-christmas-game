# Holiday Stack – CPS Winter Event

A two-phase Christmas icebreaker that works on phones, tablets and laptops, in English and Arabic. Everything, including the fonts and images, is inside `index.html`.

**Phase 1: Stacking game.** Players stack Coca-Cola, Zero Sugar and golden 12-can gift sets on Santa's table.

**Phase 2: Holiday quiz.** Players answer 5 multiple-choice questions, then one open question. Their open answers appear as bubbles on the host screen.

**Final score = game points + quiz points.** Quiz points = 10 for each right answer + a speed bonus of up to 5 for answering fast (20 seconds per question). The quiz is worth up to 75 points. You can change the points and turn the speed bonus off on the admin page.

## How a player goes through it
1. **Splash screen:** Coca-Cola CPS logo, Santa and **Tap to start**. Jingle Bells starts playing (🎵 button to mute it, ♪ for sound effects).
2. **Start screen:** name, **Play**, and a short "How it works" with the scoring.
3. **Practice:** up to 3 practice rounds, which are not saved. The player can start the real game at any time.
4. **Real game:** one scored round. The score goes to the leaderboard. You can change the number of scored rounds in `config.js` (`realTries`).
5. **Holiday quiz:** an intro card, then 5 questions with a 20-second timer each. The right answer shows straight away, with the points and speed bonus earned.
6. **Open question:** "What will you unlock in 2027?" The player types up to 60 characters and presses **Send to the big screen**.
7. **Final screen:** final score (game + quiz), the ✓/✕ for each question, the player's live rank and a **Leaderboard** button.

No host approval is needed. Each player moves on by themselves.

**One game per phone (default):** there is no "Next player" button. If a player reopens the link, they see their final result again. If they closed it mid-way, they continue from the quiz. Turn this off on the admin page for booth mode (one tablet, many players).

## Admin page: `…/?admin`
- **Sign in with Google** (mahmoudmosstafaa@gmail.com). Only this account can save settings or delete data.
- **Live numbers:** players today, quiz answers, top score.
- **Game settings for all phones:** practice rounds, points per correct answer, Santa's gift threshold, quiz on/off, one game per phone. Phones pick up changes within seconds.
- **TV screens:** leaderboard and answers wall.
- **Download results (CSV):** final score, game points, quiz points, quiz result and 2027 answer for each player.
- **Clear test data:** deletes every score and answer online and on that device, and lets test phones play again.

## Host screens (for the TV)
Open them from the admin page, or add one of these to the game's address in a second window:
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

When it works, the admin page shows **"Leaderboard: shared online"**.

## During the event
- **Settings:** all on the admin page (`?admin`).
- **Download scores (CSV):** lists the best score, the quiz result and the 2027 answer for each player.
- **Same name = same player.** Ask guests with common names to add a surname.
- **After testing:** admin page → **Clear test data**.

## Saving Firebase reads
Guests' phones only download the leaderboard while a results screen is open (end of the game, final screen, leaderboard). TV screens and the admin page stay live all the time. A 135-guest event stays well inside Firebase's free daily limit.
