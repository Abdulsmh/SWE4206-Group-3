# Exam Assistant API

Node.js / Express service between the frontend, the exam data and the local GRAFT-1B-Agentic model.

## Run it

Needs Node.js 22.9 or newer.

```bash
cd backend
npm install
npm start        # http://localhost:3000   (npm run dev restarts on changes)
npm test         # no model needed
```

Settings are optional: copy `.env.example` to `.env` to change them.

### Start the model

Exam lookup works without the model. Study tips and study plans need it.

1. Download `GRAFT-1B-agentic-Q6_K.gguf` (about 970 MB) from
   <https://huggingface.co/SmallAICreator/GRAFT-1B-Agentic>. **Do not commit it.**
2. Download llama.cpp from <https://github.com/ggml-org/llama.cpp/releases>
   (Windows laptop without a graphics card: the `win-cpu-x64` zip) and unzip it.
3. Run:

```bash
llama-server -m path/to/GRAFT-1B-agentic-Q6_K.gguf --jinja -c 4096 -np 1 --host 127.0.0.1 --port 8080
```

## For the frontend

### `GET /api/health`

```json
{ "status": "ok", "model": "ready" }
```

`model` is `ready` or `offline`. Use it for the "Local AI Ready / Offline" badge.

### `POST /api/chat`

```json
{ "message": "When is SWE4206 examination?", "intent": "exam_lookup" }
```

- `message`: required, 1 to 500 characters.
- `intent`: optional, `exam_lookup`, `study_tips` or `study_plan`. Send it when the student pressed a use-case button.
  If the message itself clearly asks for something else, the message wins.

Every successful reply has `type` and `reply` (text to show). Choose the card from `type`:

| `type` | Meaning | Extra fields |
|---|---|---|
| `exam` | Exam found | `exam` |
| `study_tips` | Tips | `exam`, `tips.preparation[]`, `tips.revision[]`, `note` |
| `study_plan` | Plan | `exam`, `plan.daysRemaining`, `plan.days[]`, `note` |
| `course_needed` | No course code given | `intent` |
| `course_not_found` | Code not in the data | `intent`, `courseCode` |
| `exam_passed` | Plan asked for after the exam | `intent`, `exam` |
| `exam_today` | Plan asked for on exam day | `intent`, `exam` |
| `help` | Not one of the three use cases | |

After `course_needed`, send its `intent` back with the student's next message, so that a bare "SWE4206" continues the
same request. The API does not remember earlier messages.

`exam`:

```json
{
  "code": "SWE4206",
  "title": "Open-Source Software Development and Applications",
  "date": "2027-01-15",
  "dateLabel": "15 January 2027",
  "time": "10:00 AM",
  "venue": "Computer Science Hall",
  "topics": ["Version control & distributed Git workflows"]
}
```

One entry of `plan.days`:

```json
{ "day": 1, "date": "2027-01-10", "title": "Learn", "topics": ["..."], "activities": ["..."] }
```

Show `note` on tips and plans: it tells students to check them against their course materials.
Tips and plans can take a while on a laptop, so show the loading message until the reply arrives.

### Errors

```json
{ "error": { "code": "MODEL_UNAVAILABLE", "message": "Text that can be shown to the student." } }
```

| HTTP | `code` |
|---|---|
| 400 | `EMPTY_MESSAGE`, `MESSAGE_TOO_LONG`, `INVALID_REQUEST` |
| 404 | `NOT_FOUND` |
| 500 | `INTERNAL_ERROR` |
| 502 | `MODEL_BAD_RESPONSE` |
| 503 | `MODEL_UNAVAILABLE` |
| 504 | `MODEL_TIMEOUT` |

## For the database

`data/exams.sample.json` holds **sample data** until PostgreSQL is ready. To replace it, write a repository with one method:

```js
findByCode(code) // -> Promise<{ code, title, date, time, venue, topics } | null>
```

and use it in `src/server.js` in place of `createJsonExamRepository`. Nothing else needs to change.

- `code` arrives in upper case with no spaces or hyphens (`SWE4206`). If codes are stored as `SWE 4206`, remove the
  space in the query before comparing.
- `date` must be a `"YYYY-MM-DD"` string. The `pg` package turns `DATE` columns into JavaScript `Date` objects, which can
  shift by a day, so select it with `to_char(exam_date, 'YYYY-MM-DD') AS date`.
- `time` and `venue` are text, shown exactly as stored.
- `topics` is a non-empty array of text. Tips and plans are built from it.

## How the model is used

The model only writes study advice. Exam facts come straight from the data, and the code sets the number of days in a
plan and which topics go on each day, so the model cannot invent a date or a venue in the exam card, or add extra days.
