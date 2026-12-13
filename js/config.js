/* Experiment configuration — edit here, not in runner.js.
   Korean version built on the Russian v1.5 page (ru-vowel-v1.5). Everything that is not
   language-specific is identical to it: grid, synthesizer, F3 rule, Part-1 design, prototype
   estimator, anchor rule, Part-2 steps/reps/ISI/rove, headphone screen.                      */
var CONFIG = {
  EXP_VERSION: "ko-vowel-v1.5",
  LANG: "ko",

  // ---- data saving: DataPipe (https://pipe.jspsych.org) -> Google Drive.
  // Same DataPipe experiment (= same Drive folder) as the Russian page; every Korean file
  // name starts with FILE_PREFIX so the two languages cannot be confused.
  // To use a separate folder instead, paste the ID of a new DataPipe experiment here.
  DATAPIPE_ID: "mwDGBj2fe4N3",
  DATAPIPE_URL: "https://pipe.jspsych.org/api/data/",
  FILE_PREFIX: "KO_",

  // ---- stimuli (identical to Russian v1.5)
  F3_RULE: "natural",          // "natural" (fitted to natural male vowels) | "pilot" (Korean pilot logistic rule)
  ISI_MS: 400,                 // gap between the three sounds of an odd-one-out trial
  ITI_MS: 600,                 // pause between trials
  ROVE_DB: 2,                  // level rove (uniform ±dB) per sound in odd-one-out

  // ---- Part 1: classification — 120 grid tokens (106 pilot grid + 14 peripheral) x 2 passes
  //      (label + goodness both times) = 240 trials in 4 blocks (61/59/59/61 or 59/61/61/59)
  ID_MAX_PLAYS: 3,             // play + up to 2 replays

  // ---- between parts: anchor selection
  ANCHOR_DESIGN: "midpoint",  // "midpoint": 7 own prototypes + 7 ring midpoints + centre (15) | "nonprototype": 7 prototypes + 7 poor exemplars (14)
  MIN_TOKENS_FOR_PROTO: 2,     // fewer labels than this -> fallback reference prototype (flagged)
  MIN_PN_JND: 1.5,             // "nonprototype": N at least this far (≈JND) from P; "midpoint": warn if a midpoint is closer than this
  JND_F1_BARK: 0.449,          // Korean pilot median 70.7%-correct oddity thresholds
  JND_F2_BARK: 0.573,
  SYNTH_MARGIN_BARK: 1.0,      // odd tokens may lie this far outside the identification polygon
  MIN_BREAK_S: 20,             // the "continue" button appears after this many seconds
  INSTR_MIN_S: 2,              // instruction pages: the "next" button becomes active after this many seconds
  OFFER_STOP_AFTER_P1: true,   // after Part-1 data are saved, tell participants they may stop there

  // ---- Part 2: odd-one-out, fixed steps (≈0.65, 1.3, 2.6 pilot-JND) — identical to Russian v1.5
  STEPS_F1_BARK: [0.3, 0.6, 1.2],
  STEPS_F2_BARK: [0.375, 0.75, 1.5],
  REPS: 3,                     // 15 anchors x 2 directions x 3 steps x 3 reps = 270 trials (Russian: 11 anchors, 198)
  BREAK_EVERY: 68,             // -> 4 blocks (68, 68, 68, 66), as Russian has 4 Part-2 blocks

  // ---- headphone screen (Woods et al. 2017, antiphase tones)
  HP_TRIALS: 6, HP_PASS: 5,

  // ---- researcher test mode (?test=1 in the URL): shortened run
  TEST_N_PER_HALF: 2,          // test mode: 2 trials per Part-1 block
  TEST_N_ODDITY: 8,
};
if (typeof module !== "undefined") module.exports = CONFIG;
