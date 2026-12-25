(function () {
  "use strict";
  var SITE = window.SITE;
  var LESSONS = window.LESSONS;
  var page = document.getElementById("page");
  var query = new URLSearchParams(location.search);

  /* ---------- small helpers ---------- */

  // el("p", {class: "x"}, child, child...) builds an element. Text is always safe text.
  function el(tag, attrs) {
    var node = document.createElement(tag);
    for (var key in attrs || {}) {
      if (key === "onclick") node.addEventListener("click", attrs[key]);
      else if (attrs[key] !== null && attrs[key] !== undefined) node.setAttribute(key, attrs[key]);
    }
    for (var i = 2; i < arguments.length; i++) {
      if (arguments[i] !== null && arguments[i] !== undefined) node.append(arguments[i]);
    }
    return node;
  }
  function zh(text) { return el("span", { lang: "zh-CN" }, text); }
  function pic(symbol) { return el("span", { class: "pic", "aria-hidden": "true" }, symbol); }
  function both(tag, attrs, en, chinese) { return el(tag, attrs, en + " ", zh(chinese)); }

  var SPEAKER = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9H3z"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5a9 9 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  var PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>';

  function setLabel(button, icon, en, chinese) {
    button.textContent = "";
    if (icon) {
      var holder = el("span", { class: "icon", "aria-hidden": "true" });
      if (icon.indexOf("<svg") === 0) holder.innerHTML = icon; else holder.textContent = icon;
      button.append(holder);
    }
    button.append(el("span", { class: "label" }, el("span", {}, en), " ", zh(chinese)));
  }
  function button(kind, icon, en, chinese, onclick) {
    var b = el("button", { type: "button", class: "btn " + kind, onclick: onclick });
    setLabel(b, icon, en, chinese);
    return b;
  }
  function linkButton(kind, icon, en, chinese, href) {
    var a = el("a", { class: "btn " + kind, href: href });
    setLabel(a, icon, en, chinese);
    return a;
  }
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  // Remembering things on this device. Private browsing can block it, and that is fine.
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
  }
  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ } }

  var noticeTimer;
  function notice(en, chinese) {
    var box = document.getElementById("notice");
    box.textContent = "";
    box.append(en, zh(chinese));
    box.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () { box.hidden = true; }, 7000);
  }

  /* ---------- the weekly calendar ---------- */

  function parseDay(text) {
    var p = text.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function openDate(index) {
    var d = parseDay(SITE.firstSunday);
    d.setDate(d.getDate() + index * 7);
    return d;
  }
  // Teacher preview: add ?date=2027-01-03 or ?all=1 to the address.
  function today() {
    var asked = query.get("date");
    if (asked && /^\d{4}-\d{2}-\d{2}$/.test(asked)) return parseDay(asked);
    return new Date();
  }
  function weekNumber() {
    var t = today(), s = parseDay(SITE.firstSunday);
    var days = Math.round((Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) - Date.UTC(s.getFullYear(), s.getMonth(), s.getDate())) / 86400000);
    return Math.max(0, Math.floor(days / 7));
  }
  function isOpen(index) {
    return SITE.openAllLessons || query.get("all") === "1" || index <= weekNumber();
  }
  // Holiday lessons come back on their own Sundays ("weeks" in lessons.js).
  // When every lesson has been used, the other ones go around again as review.
  function thisWeek() {
    var w = weekNumber();
    var d = openDate(w);
    var sunday = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    var chosen = LESSONS.find(function (l) { return l.weeks && l.weeks.indexOf(sunday) >= 0; });
    if (chosen) return chosen;
    if (w < LESSONS.length) return LESSONS[w];
    var review = LESSONS.filter(function (l) { return !l.weeks; });
    return review[(w - LESSONS.length) % review.length];
  }
  function dateEn(d) { return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); }
  function dateZh(d) { return (d.getMonth() + 1) + "月" + d.getDate() + "日，星期" + "日一二三四五六"[d.getDay()]; }

  /* ---------- sound ---------- */

  var player = new Audio();
  player.preload = "auto";
  var playId = 0;       // goes up each time something new starts or stops
  var resetButton = null;

  function stopSound() {
    playId++;
    player.onended = player.onerror = null;
    player.pause();
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (resetButton) { resetButton(); resetButton = null; }
  }

  // Plays one line. finished(true) when it has been heard, finished(false) if it could not play.
  function speak(lesson, item, slow, finished) {
    var id = playId, over = false;
    function end(ok) {
      if (over || id !== playId) return;
      over = true;
      finished(ok);
    }
    function browserVoice() {
      if (over || id !== playId) return;
      var synth = window.speechSynthesis;
      if (!synth || !window.SpeechSynthesisUtterance) return end(false);
      var u = new SpeechSynthesisUtterance(item.say || item.en);
      u.lang = "en-US";
      u.rate = slow ? 0.6 : 0.85;
      u.onend = function () { end(true); };
      u.onerror = function () { end(false); };
      synth.speak(u);
    }
    var failed = false;
    function fallBack() { if (!failed) { failed = true; browserVoice(); } }
    player.onended = function () { end(true); };
    player.onerror = fallBack;
    player.src = encodeURI(window.audioPath(lesson.id, item));
    player.defaultPlaybackRate = player.playbackRate = slow ? 0.7 : 1;
    var started = player.play();
    if (started) started.catch(function (e) {
      if (id !== playId || e.name === "AbortError") return;
      if (e.name === "NotAllowedError") end(null); // the browser wants a tap first
      else fallBack();
    });
  }
  function soundProblem() {
    notice("The sound did not play. Please check your internet and volume.", "声音没有播放。请检查网络和音量。");
  }

  // secret: in the practice game, do not read the answer out to screen readers.
  function playButton(lesson, item, slow, row, secret) {
    var b = button(slow ? "quiet" : "", "", "", "", function () {
      var wasPlaying = b.classList.contains("playing");
      stopSound();
      if (wasPlaying) return;
      b.classList.add("playing");
      setLabel(b, "■", "Stop", "停止");
      if (row) row.classList.add("now");
      resetButton = idle;
      speak(lesson, item, slow, function (ok) {
        stopSound();
        if (ok === false) soundProblem();
      });
    });
    function idle() {
      b.classList.remove("playing");
      if (slow) setLabel(b, "", "Slow", "慢速");
      else setLabel(b, SPEAKER, "Listen", "听");
      if (!secret) b.setAttribute("aria-label", (slow ? "Slow 慢速: " : "Listen 听: ") + item.en);
      if (row) row.classList.remove("now");
    }
    idle();
    return b;
  }

  function playAllButton(lesson, rows, en, chinese) {
    var b = button("big", "", "", "", function () {
      var wasPlaying = b.classList.contains("playing");
      stopSound();
      if (wasPlaying) return;
      b.classList.add("playing");
      setLabel(b, "■", "Stop", "停止");
      var id = playId, current = null;
      resetButton = function () { if (current) current.classList.remove("now"); idle(); };
      (function next(i) {
        if (id !== playId) return;
        if (current) current.classList.remove("now");
        if (i >= rows.length) return stopSound();
        current = rows[i].row;
        current.classList.add("now");
        current.scrollIntoView({ block: "center" });
        speak(lesson, rows[i].item, false, function (ok) {
          if (!ok) { stopSound(); return soundProblem(); }
          setTimeout(function () { next(i + 1); }, 1300); // time to repeat it out loud
        });
      })(0);
    });
    function idle() { b.classList.remove("playing"); setLabel(b, SPEAKER, en, chinese); }
    idle();
    return b;
  }

  // The lesson that comes after this one in the list on the home page.
  function lessonAfter(lesson) {
    var inOrder = [];
    window.GROUPS.forEach(function (g) {
      LESSONS.forEach(function (l, i) { if (l.group === g.title && isOpen(i)) inOrder.push(l); });
    });
    var at = inOrder.indexOf(lesson);
    return at < 0 ? null : inOrder[at + 1] || null;
  }

  /* ---------- home page ---------- */

  function homePage() {
    var lesson = thisWeek();
    var done = load("done", {});

    page.append(el("section", { class: "how-box" },
      both("h1", { tabindex: "-1" }, "How to practice", "怎么练习"),
      el("ol", { class: "how" },
        both("li", {}, "Press Listen and hear the English.", "按“听”，听英语发音。"),
        both("li", {}, "Too fast? Press Slow.", "太快了？按“慢速”。"),
        both("li", {}, "Say it out loud. Repeat as many times as you like.", "大声跟着说。想练几遍都可以。"))));

    page.append(both("h2", { class: "week-title" }, "This week's lesson", "这周的课"));
    page.append(el("section", { class: "week" },
      both("h3", {}, lesson.title, lesson.titleZh),
      linkButton("big", PLAY, "Start", "开始学习", "#/" + lesson.id)));

    var all = el("section", { class: "block" }, both("h2", {}, "All lessons", "所有课程"));
    var open = LESSONS.filter(function (l, i) { return isOpen(i); });
    window.GROUPS.concat([{ title: "More lessons", titleZh: "更多课程", rest: true }]).forEach(function (g) {
      var mine = open.filter(function (l) {
        return g.rest ? !window.GROUPS.some(function (x) { return x.title === l.group; }) : l.group === g.title;
      });
      if (!mine.length) return;
      var list = el("ul", { class: "lesson-list" });
      mine.forEach(function (l) {
        list.append(el("li", {}, el("a", { href: "#/" + l.id },
          both("span", { class: "name" }, l.title, l.titleZh),
          done[l.id] ? both("span", { class: "state" }, "✓ Practiced", "练习过了") : null)));
      });
      all.append(both("h3", { class: "group" }, g.title, g.titleZh), list);
    });
    page.append(all);
    document.title = "Senior English 老年英语";
  }

  /* ---------- lesson pages ---------- */

  function stepsOf(lesson) {
    var name = lesson.storyName || ["Story", "故事"];
    return [
      { key: "words", en: "Words", zh: "词汇" },
      lesson.story ? { key: "story", en: name[0], zh: name[1] } : { key: "sentences", en: "Sentences", zh: "句子" },
      { key: "practice", en: "Practice", zh: "练习" }
    ];
  }

  function lessonPage(lesson, stepKey) {
    var steps = stepsOf(lesson);
    var at = Math.max(0, steps.findIndex(function (s) { return s.key === stepKey; }));
    var step = steps[at];

    page.append(linkButton("quiet", "", "Home", "回首页", "#/"));
    page.append(el("div", { class: "lesson-title" }, both("h1", { tabindex: "-1" }, lesson.title, lesson.titleZh)));
    var nav = el("nav", { class: "steps", "aria-label": "Lesson steps 课程步骤" });
    steps.forEach(function (s, i) {
      nav.append(el("a", { href: "#/" + lesson.id + "/" + s.key, "aria-current": i === at ? "step" : null },
        el("span", {}, s.en), zh(s.zh)));
    });
    page.append(nav);
    document.title = lesson.title + " " + lesson.titleZh + " · Senior English";

    if (step.key === "practice") return practice(lesson);

    var rows = [];
    var body = el("div");
    var list = null;
    lesson[step.key].forEach(function (item) {
      if (item.title) {
        body.append(both("h2", { class: "group" }, item.title, item.titleZh));
        list = null;
        return;
      }
      if (!list) { list = el("ul", { class: "lines" }); body.append(list); }
      var row = el("li", { class: "line" });
      if (SITE.showPictures && item.pic) row.append(pic(item.pic));
      row.append(
        el("div", { class: "text" }, el("p", { class: "en" }, item.en), el("p", { class: "zh", lang: "zh-CN" }, item.zh)),
        el("div", { class: "btns" }, playButton(lesson, item, false, row), playButton(lesson, item, true, row)));
      list.append(row);
      rows.push({ item: item, row: row });
    });
    var story = step.key === "story" && !lesson.storyName;
    page.append(el("div", { class: "play-all" },
      playAllButton(lesson, rows, story ? "Listen to the whole story" : "Listen to all", story ? "听整个故事" : "全部播放"),
      both("p", {}, "Listen, then say it out loud.", "先听，再大声跟着说。")));
    page.append(body);

    var next = steps[at + 1];
    page.append(el("div", { class: "foot" },
      at > 0 ? linkButton("quiet big", "←", "Back", "上一步", "#/" + lesson.id + "/" + steps[at - 1].key) : null,
      linkButton("big", "→", "Next: " + next.en, "下一步：" + next.zh, "#/" + lesson.id + "/" + next.key)));
  }

  /* ---------- practice: listen and choose the meaning ---------- */

  function practice(lesson) {
    var pool = lesson.words.concat(lesson.sentences || []).filter(function (i) { return i.en && i.quiz !== false; });
    // Ask about each meaning only once ("Hi" and "Hello" are both 你好).
    var seen = {};
    var questions = shuffle(pool).filter(function (i) { return seen[i.zh] ? false : (seen[i.zh] = true); });
    var words = lesson.words;
    var box = el("div", { class: "quiz" });
    page.append(box);
    var total = Math.min(6, questions.length);
    ask(0, false);

    function ask(n, playNow) {
      stopSound();
      box.textContent = "";
      if (n >= total) return finished();
      var answer = questions[n];
      var isWord = words.indexOf(answer) >= 0;
      // Wrong choices are the same kind as the answer: words with words, sentences with sentences.
      var others = questions.filter(function (q) { return q !== answer && (words.indexOf(q) >= 0) === isWord; });
      var choices = shuffle([answer].concat(shuffle(others).slice(0, 2)));

      var listen = playButton(lesson, answer, false, null, true);
      var slow = playButton(lesson, answer, true, null, true);
      listen.classList.add("big"); slow.classList.add("big");
      var feedback = el("div", { class: "feedback", role: "status" });
      var group = el("div", { class: "choices" });
      choices.forEach(function (c) {
        var b = el("button", { type: "button", class: "choice", lang: "zh-CN", onclick: function () {
          feedback.textContent = "";
          if (c !== answer) {
            b.classList.add("tried");
            b.disabled = true;
            feedback.append(both("p", {}, "Not that one. Listen again.", "不是这个，再听一次。"));
            return;
          }
          group.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
          b.classList.add("right");
          b.textContent = "✓ " + c.zh;
          var last = n + 1 >= total;
          var next = button("big", "→", last ? "Finish" : "Next question", last ? "完成" : "下一题", function () { ask(n + 1, true); });
          feedback.append(both("p", {}, "Yes! " + answer.en, "对了！"), next);
          next.focus({ preventScroll: true });
          next.scrollIntoView({ block: "nearest" });
        } }, c.zh);
        group.append(b);
      });
      box.append(
        both("p", { class: "count" }, "Question " + (n + 1) + " of " + total, "第 " + (n + 1) + " 题，共 " + total + " 题"),
        both("h2", { tabindex: "-1" }, "Listen. What does it mean?", "听一听，是什么意思？"),
        el("div", { class: "btns" }, listen, slow), group, feedback);
      if (playNow) { box.scrollIntoView({ block: "start" }); listen.click(); }
    }

    function finished() {
      var done = load("done", {});
      done[lesson.id] = true;
      save("done", done);
      box.classList.add("done");
      var after = lessonAfter(lesson);
      var heading = both("h2", { tabindex: "-1" }, "Well done!", "做得很好！");
      box.append(
        heading,
        both("p", {}, "You finished this lesson. Come back any time.", "你完成了这节课。欢迎随时再来练习。"),
        el("div", { class: "btns" },
          after ? linkButton("big", "→", "Next lesson: " + after.title, "下一课：" + after.titleZh, "#/" + after.id) : null,
          button("quiet big", "↻", "Practice again", "再练一次", function () { box.classList.remove("done"); questions = shuffle(questions); ask(0, true); }),
          linkButton("quiet big", "", "Home", "回首页", "#/")));
      heading.focus({ preventScroll: true });
      box.scrollIntoView({ block: "start" });
    }
  }

  function closedPage(index) {
    page.append(linkButton("quiet", "", "Home", "回首页", "#/"),
      el("div", { class: "lesson-title" }, both("h1", { tabindex: "-1" }, "This lesson is not open yet", "这节课还没开放")),
      both("p", {}, "It opens on " + dateEn(openDate(index)) + ".", "开放日期：" + dateZh(openDate(index)) + "。"));
  }

  /* ---------- moving between pages ---------- */

  function show(first) {
    stopSound();
    page.textContent = "";
    var parts = location.hash.replace(/^#\/?/, "").split("/");
    var index = LESSONS.findIndex(function (l) { return l.id === parts[0]; });
    if (index < 0) homePage();
    else if (!isOpen(index)) closedPage(index);
    else lessonPage(LESSONS[index], parts[1]);
    if (first !== true) {
      window.scrollTo({ top: 0, behavior: "instant" });
      page.querySelector("h1").focus({ preventScroll: true });
    }
  }
  window.addEventListener("hashchange", show);

  // If the page is left open for days, show the new week when the person comes back to it.
  var shownWeek = weekNumber();
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && weekNumber() !== shownWeek) {
      shownWeek = weekNumber();
      if (location.hash.replace(/^#\/?/, "") === "") show();
    }
  });

  /* ---------- text size ---------- */

  var sizeButton = document.getElementById("textSize");
  var size = load("textSize", 0);
  if ([0, 1, 2].indexOf(size) < 0) size = 0;
  function applySize() {
    document.documentElement.setAttribute("data-size", size);
    if (size < 2) setLabel(sizeButton, "", "Bigger text", "放大字体");
    else setLabel(sizeButton, "", "Normal text", "恢复字体");
  }
  sizeButton.addEventListener("click", function () { size = (size + 1) % 3; save("textSize", size); applySize(); });

  applySize();
  show(true);
})();
