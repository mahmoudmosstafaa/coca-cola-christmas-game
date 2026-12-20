/*
  Holiday Stack settings
  Connected to Firebase project "coca-cola-christmas-game" (shared leaderboard + answers wall).
*/
window.HS_CONFIG = {
  firebase: {

  apiKey: "AIzaSyAFGJnfHDdlS8tmO82AkJyid9Gmi3SCVvk",

  authDomain: "coca-cola-christmas-game.firebaseapp.com",

  projectId: "coca-cola-christmas-game",

  storageBucket: "coca-cola-christmas-game.firebasestorage.app",

  messagingSenderId: "7323056738",

  appId: "1:7323056738:web:f4eb84eaf85df0b85faf3b"

},
  collection: "scores",          // Firestore collection for game scores
  answersCollection: "answers",  // Firestore collection for quiz answers
  prizeAt: 10,                   // gifts needed for "You've earned a gift from Santa!" (0 = off)
  practice: 3,                   // practice rounds before the real game (0-3)
  realTries: 1,                  // scored attempts per player
  quiz: true                     // show the Holiday quiz after the real game
};
