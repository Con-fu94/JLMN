# JLMN

Jerusalem bars, restaurants and cafés: who's open now, happy hours, and a map.

Live at https://con-fu94.github.io/JLMN/ once GitHub Pages is turned on.
To install it on a phone, open that link and choose **Add to Home Screen**.

Statuses, edits and saved spots are stored on each device.

## Objectif ELS (French SLE practice)

A separate practice app for the federal Second Language Evaluation lives in `sle/`.
Live at https://con-fu94.github.io/JLMN/sle/ once GitHub Pages is on.

- Home: pick the target level (A, B, C or E), then reading, writing or oral.
- The level changes the help and pressure: timers, hints, English glossary, when answers are shown, how many times audio plays, and oral prep and speaking time.
- Questions step up or down one level based on your answers, and results give an estimated level.
- Oral: interview simulation with dictation (Chrome or Edge), automatic feedback on tenses, connectors and anglicisms, and a model answer.
- Oral interview mode: an evaluator asks questions one at a time with follow-ups based on your answers, then gives a report. In the Claude link it uses Claude as the assessor; elsewhere it runs a scripted interview scored offline.
- Targeted grammar: 18 sheets on the points the written test stresses (tenses, agreement, pronouns, relatives, hypotheses, reported speech, prepositions, anglicisms), each with an 8-question drill, ordered by priority for the target level.
- Practice exams: reading (25 questions, 45 min) and writing (30 questions, 45 min) in the unsupervised format, mixed levels, scored on the published bands. Writing includes the "find the underlined error / no correction" format.
- Question banks are in `sle/data.js`, `sle/data-b.js` (level B oral training), `sle/data-more.js` (extra items for every level), `sle/data-gram.js` (grammar sheets) and `sle/data-exam.js` (test formats, exam-style reading and error items) and `sle/data-align.js` (adds purpose, summary, false-statement, meaning and tone questions to older texts, tags every reading question by type, and puts all error items in the test format).
