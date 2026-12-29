/* ==========================================================
   STIX: settings
   Edit this file to change how the game plays. Questions live
   in data/questions.js. Save, refresh the page, and the changes apply.
   ========================================================== */

window.STICKS_CONFIG = {

  /* How many wrong guesses a player can make before losing. */
  lives: 6,

  /* How many sticks the player can spend on one guess.
     "exact"  gives exactly the sticks needed to build the answer
              (an answer of 18 gives 9 sticks: 2 for the 1, 7 for the 8).
     A number (like 18) gives that many sticks to every question.
              The game never goes below what the answer needs, so
              every question stays solvable. */
  stickBudget: "exact",

  /* Show the Hint button (true) or hide it (false). The hint tells the
     player how many horizontal and vertical sticks the answer uses. */
  hintsEnabled: true,

  /* How many lives using the hint costs. 0 makes the hint free.
     The cost is paid once per round, and the hint is unavailable
     if it would use the player's last life. */
  hintCost: 1,

  /* Fewest and most digits an answer may have. Questions in questions.js
     and holidays.js whose answers fall outside this range are skipped. */
  minAnswerDigits: 2,
  maxAnswerDigits: 4,

  /* Show the questions in random order (true) or in the order
     listed in questions.js (false). */
  shuffleQuestions: true,

  /* How many digits to guess when questions.js has no questions.
     With questions, the digit count comes from each answer
     (206 is 3 digits, 1912 is 4 digits). */
  randomDigits: 3,

  /* How many digits the hidden number has in hard mode. */
  hardModeDigits: 3,

  /* The time zone whose midnight starts a new daily puzzle. Everyone gets
     the same puzzle no matter where they are. Use a name like
     "America/Chicago" (Central) or "America/New_York" (Eastern). */
  /* A link where players can send in their own questions, for example a
     Google Form. The Help window shows a "Submit a question" button only
     when this is filled in. It must start with https://. Leave it as an
     empty pair of quotes to hide the button. */
  questionFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeX-IPd6G9AiGTODxr5SjNXM-OdngAmxjId8hMQaNLXfuKLLA/viewform?usp=publish-editor",

  /* Use holiday questions (true) or only the regular list (false).
     When true, Daily Normal switches to themed questions around each
     holiday, and Unlimited Normal mixes in every holiday's questions all
     year, with a holiday label above them. Holidays live in holidays.js. */
  holidayQuestions: true,

  dailyTimeZone: "America/Chicago"
};