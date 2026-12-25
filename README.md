# Senior English 老年英语

Open `index.html` in any browser. There is nothing to install.

## How the weekly update works

"This week's lesson" on the home page changes by itself every Sunday, following the order of the lessons in
`lessons.js`. All other lessons can be opened any time from the list below it. After the last lesson, the
home page goes around again as review.

Holiday lessons have `weeks: ["2027-12-19"]`: on that Sunday they become the week's lesson. You can add this
line to any lesson to choose its week yourself.

- See a future week yourself: add `?date=2027-01-03` to the address.
- Hide lessons until their week comes: set `openAllLessons: false` in `lessons.js`.

## Add a new lesson

1. In `lessons.js`, copy a whole lesson, from `{` to `},`, and paste it after the last one.
2. Give it a new `id` (small letters and dashes, for example `at-the-doctor`) and change the words.
3. In the VS Code terminal, run `node tools/make-audio.js`. It makes the computer voice for the new lines only.
   (If you skip this, most phones will read the new lines with their own voice.)

If you change the English of an old line, run step 3 again too.

## Use your own voice

Each line has its own sound file, named after the words:

    audio/christmas/merry-christmas.mp3

Record yourself, save it as an MP3 with the same name, and replace the file. That is all.

If your phone saves another type, such as `.m4a`, put it in the same folder and add its name to that line:

    { en: "Snow", zh: "雪", pic: "❄️", audio: "audio/christmas/snow.m4a" },

`make-audio.js` never replaces a file that already exists, so your recordings are safe.

## Put it online

Upload `index.html`, `style.css`, `app.js`, `audio-name.js`, `lessons.js` and the `audio` folder to any
website host (for example Netlify or GitHub Pages), then send your students the link.
