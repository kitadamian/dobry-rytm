(function () {
  'use strict';

  var el = function (id) { return document.getElementById(id); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- Audio ---------------- */

  var AudioEngine = (function () {
    var ctx = null;
    var master, musicBus, musicInput, sfxBus;
    var timer = null;
    var nextBarTime = 0;
    var barIndex = 0;
    var playing = false;

    var BAR = 5.6;
    var CHORDS = [
      [45, 52, 57, 60],
      [41, 48, 53, 57],
      [48, 55, 59, 64],
      [43, 50, 55, 59]
    ];
    var SCALE = [69, 72, 74, 76, 79, 81];

    function freq(midi) {
      return 440 * Math.pow(2, (midi - 69) / 12);
    }

    function ensure() {
      if (!ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();

        master = ctx.createGain();
        master.gain.value = 0.9;
        master.connect(ctx.destination);

        musicBus = ctx.createGain();
        musicBus.gain.value = 0;
        musicBus.connect(master);

        var filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1100;
        filter.Q.value = 0.4;

        musicInput = ctx.createGain();
        musicInput.gain.value = 1;
        musicInput.connect(filter);
        filter.connect(musicBus);

        var delay = ctx.createDelay(2.0);
        delay.delayTime.value = 0.42;
        var feedback = ctx.createGain();
        feedback.gain.value = 0.26;
        var wet = ctx.createGain();
        wet.gain.value = 0.22;
        filter.connect(delay);
        delay.connect(feedback);
        feedback.connect(delay);
        delay.connect(wet);
        wet.connect(musicBus);

        sfxBus = ctx.createGain();
        sfxBus.gain.value = 0.5;
        sfxBus.connect(master);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function tone(t, midi, dur, peak, type, attack, bus) {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.value = freq(midi);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peak, t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(bus || musicInput);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    }

    function scheduleBar(t, index) {
      var chord = CHORDS[index % CHORDS.length];
      var i;
      for (i = 0; i < chord.length; i++) {
        tone(t, chord[i], BAR * 0.95, 0.03, 'sine', 1.3);
      }
      tone(t, chord[0] - 12, BAR * 0.95, 0.045, 'triangle', 0.8);

      var offsets = [0.95, 2.4, 4.2];
      for (i = 0; i < offsets.length; i++) {
        if ((index + i) % 3 === 2) continue;
        var note = SCALE[(index * 3 + i * 2) % SCALE.length];
        tone(t + offsets[i], note, 1.5, 0.022, 'triangle', 0.02);
      }
    }

    function pump() {
      if (!playing || !ctx) return;
      while (nextBarTime < ctx.currentTime + 1.4) {
        scheduleBar(nextBarTime, barIndex);
        nextBarTime += BAR;
        barIndex++;
      }
    }

    function start() {
      if (playing) return;
      if (!ensure()) return;
      playing = true;
      barIndex = 0;
      nextBarTime = ctx.currentTime + 0.2;
      musicBus.gain.cancelScheduledValues(ctx.currentTime);
      musicBus.gain.setValueAtTime(0.0001, ctx.currentTime);
      musicBus.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 2.0);
      pump();
      timer = window.setInterval(pump, 250);
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      playing = false;
      if (!ctx) return;
      musicBus.gain.cancelScheduledValues(ctx.currentTime);
      musicBus.gain.setValueAtTime(musicBus.gain.value, ctx.currentTime);
      musicBus.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
    }

    function sfx(name) {
      if (!ensure()) return;
      var t = ctx.currentTime + 0.01;
      var patterns = {
        click: [[60, 0.07, 0.05, 'sine']],
        good: [[67, 0.16, 0.07, 'sine'], [72, 0.24, 0.06, 'sine']],
        meh: [[57, 0.2, 0.06, 'triangle']],
        day: [[64, 0.2, 0.06, 'sine'], [69, 0.28, 0.05, 'sine'], [76, 0.42, 0.045, 'sine']],
        correct: [[72, 0.18, 0.07, 'sine'], [79, 0.3, 0.06, 'sine']],
        wrong: [[59, 0.22, 0.06, 'triangle'], [55, 0.34, 0.05, 'triangle']],
        finish: [[60, 0.24, 0.06, 'sine'], [64, 0.3, 0.055, 'sine'], [67, 0.38, 0.05, 'sine'], [72, 0.6, 0.045, 'sine']]
      };
      var seq = patterns[name] || patterns.click;
      var offset = 0;
      seq.forEach(function (note) {
        tone(t + offset, note[0], note[1], note[2], note[3], 0.01, sfxBus);
        offset += note[1] * 0.7;
      });
    }

    return { start: start, stop: stop, sfx: sfx, ensure: ensure };
  })();

  var musicOn = true;
  var sfxOn = true;
  var gestureSeen = false;

  function firstGesture() {
    if (gestureSeen) return;
    gestureSeen = true;
    AudioEngine.ensure();
    if (musicOn) AudioEngine.start();
  }

  document.addEventListener('pointerdown', firstGesture, { once: true });
  document.addEventListener('keydown', firstGesture, { once: true });

  function playSfx(name) {
    if (!sfxOn) return;
    try { AudioEngine.sfx(name); } catch (e) { /* audio unavailable */ }
  }

  /* ---------------- Theme ---------------- */

  var themeQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(dark) {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var btn = el('themeToggle');
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    el('themeLabel').textContent = dark ? 'Tryb jasny' : 'Tryb ciemny';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#10140e' : '#f4f0e6');
  }

  applyTheme(themeQuery.matches);

  el('themeToggle').addEventListener('click', function () {
    var dark = document.documentElement.getAttribute('data-theme') !== 'dark';
    applyTheme(dark);
    playSfx('click');
  });

  el('musicToggle').addEventListener('click', function () {
    musicOn = !musicOn;
    this.setAttribute('aria-pressed', musicOn ? 'true' : 'false');
    el('musicLabel').textContent = musicOn ? 'Muzyka: wł.' : 'Muzyka: wył.';
    gestureSeen = true;
    if (musicOn) AudioEngine.start();
    else AudioEngine.stop();
  });

  el('sfxToggle').addEventListener('click', function () {
    sfxOn = !sfxOn;
    this.setAttribute('aria-pressed', sfxOn ? 'true' : 'false');
    el('sfxLabel').textContent = sfxOn ? 'Dźwięki: wł.' : 'Dźwięki: wył.';
    if (sfxOn) playSfx('click');
  });

  /* ---------------- Views ---------------- */

  var VIEWS = ['start', 'game', 'result', 'facts', 'quiz', 'food', 'groups', 'sources'];
  var currentView = 'start';

  function setView(name) {
    VIEWS.forEach(function (v) {
      var node = el('view-' + v);
      if (node) node.hidden = (v !== name);
    });
    currentView = name;

    var navs = document.querySelectorAll('.navlink');
    Array.prototype.forEach.call(navs, function (btn) {
      var target = btn.getAttribute('data-view');
      var active = target === name || (name === 'result' && target === 'game');
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
  }

  document.querySelectorAll('.navlink').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = this.getAttribute('data-view');
      playSfx('click');
      if (target === 'game') {
        if (!game.started) startGame();
        else if (game.index >= CARDS.length) setView('result');
        else setView('game');
        return;
      }
      if (target === 'quiz' && quiz.finished) resetQuiz();
      setView(target);
    });
  });

  document.querySelectorAll('[data-goto]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = this.getAttribute('data-goto');
      playSfx('click');
      if (target === 'quiz' && quiz.finished) resetQuiz();
      setView(target);
    });
  });

  /* ---------------- Game ---------------- */

  var METERS = ['energia', 'forma', 'spokoj', 'rytm'];
  var METER_LABELS = { energia: 'Energia', forma: 'Forma', spokoj: 'Spokój', rytm: 'Rytm' };

  var game = {
    started: false,
    index: 0,
    meters: { energia: 50, forma: 50, spokoj: 50, rytm: 50 },
    picked: 0
  };

  function clamp(n) {
    return Math.max(0, Math.min(100, n));
  }

  function paintMeters() {
    METERS.forEach(function (key) {
      var val = game.meters[key];
      var rounded = Math.round(val);
      var bar = el('bar-' + key);
      var valNode = el('val-' + key);
      if (bar) {
        bar.setAttribute('aria-valuenow', String(rounded));
        var fill = bar.querySelector('span');
        if (fill) fill.style.width = val + '%';
      }
      if (valNode) valNode.textContent = String(rounded);
    });
  }

  function effectiveChange(current, delta) {
    if (delta <= 0) return delta;
    var gain = delta * (1 - current / 100) * 1.5;
    return gain;
  }

  function resetMeters() {
    game.meters = { energia: 50, forma: 50, spokoj: 50, rytm: 50 };
    paintMeters();
  }

  function startGame() {
    game.started = true;
    game.index = 0;
    game.picked = 0;
    resetMeters();
    setView('game');
    renderCard();
    playSfx('click');
  }

  function renderCard() {
    var card = CARDS[game.index];
    if (!card) return;

    el('gameDayLabel').textContent = 'Dzień ' + card.day + ' z 7 · ' + card.slot;
    el('gameProgress').textContent = 'Karta ' + (game.index + 1) + ' z ' + CARDS.length;
    el('cardCat').textContent = card.slot;
    el('cardPrompt').textContent = card.prompt;
    el('outcome').hidden = true;

    var wrap = el('options');
    wrap.innerHTML = '';
    var shift = game.index % card.options.length;
    var order = card.options.map(function (_, i) {
      return (i + shift) % card.options.length;
    });
    order.forEach(function (i) {
      var opt = card.options[i];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.setAttribute('data-index', String(i));
      var label = document.createElement('span');
      label.className = 'option-label';
      label.textContent = opt.label;
      btn.appendChild(label);
      btn.addEventListener('click', function () { chooseOption(i); });
      wrap.appendChild(btn);
    });
  }

  function chooseOption(index) {
    var card = CARDS[game.index];
    var opt = card.options[index];
    if (!opt || el('outcome').hidden === false) return;

    var applied = {};
    METERS.forEach(function (key) {
      var raw = opt.effects[key] || 0;
      if (!raw) return;
      var before = game.meters[key];
      var after = clamp(before + effectiveChange(before, raw));
      game.meters[key] = after;
      applied[key] = Math.round(after - before);
    });
    paintMeters();

    var buttons = el('options').querySelectorAll('.option');
    Array.prototype.forEach.call(buttons, function (btn, i) {
      btn.disabled = true;
      if (i === index) btn.classList.add('is-chosen');
      else btn.classList.add('is-dim');
    });

    el('outcomeText').textContent = opt.outcome;

    var deltaList = el('deltas');
    deltaList.innerHTML = '';
    var net = 0;
    METERS.forEach(function (key) {
      var d = applied[key] || 0;
      net += d;
      if (!d) return;
      var li = document.createElement('li');
      li.textContent = (d > 0 ? '+' : '') + d + ' ' + METER_LABELS[key];
      deltaList.appendChild(li);
    });

    var fact = FACTS.filter(function (f) { return f.id === card.fact; })[0];
    if (fact) {
      el('factText').textContent = fact.text;
      var src = SOURCES[fact.src];
      el('factSrc').innerHTML = '';
      if (src) {
        var a = document.createElement('a');
        a.href = src.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = 'Źródło: ' + src.org + ' — ' + src.title;
        el('factSrc').appendChild(a);
      }
    } else {
      el('factText').textContent = '';
      el('factSrc').textContent = '';
    }

    el('outcome').hidden = false;
    playSfx(net > 0 ? 'good' : 'meh');
    var box = el('outcome');
    if (box.scrollIntoView) {
      box.scrollIntoView({ block: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }

  el('nextCard').addEventListener('click', function () {
    var current = CARDS[game.index];
    game.index++;
    if (game.index >= CARDS.length) {
      showResult();
      return;
    }
    var next = CARDS[game.index];
    if (next.day !== current.day) playSfx('day');
    else playSfx('click');
    renderCard();
  });

  function showResult() {
    var keys = METERS.slice().sort(function (a, b) { return game.meters[b] - game.meters[a]; });
    var best = keys[0];
    var worst = keys[keys.length - 1];
    var total = METERS.reduce(function (sum, k) { return sum + game.meters[k]; }, 0);
    var avg = Math.round(total / METERS.length);

    var title;
    var text;
    if (avg >= 68) {
      title = 'Rytm, który się trzyma';
      text = 'Wybory układały się w powtarzalny wzorzec: ruch, jedzenie i odpoczynek nie konkurowały ze sobą. Największą wartością nie jest wynik, ale to, co da się powtórzyć w zwykłym tygodniu. Najmocniejszy obszar: ' + METER_LABELS[best].toLowerCase() + '.';
    } else if (worst === 'spokoj') {
      title = 'Forma bez oddechu';
      text = 'Dużo się działo, ale wieczory i przerwy w ciągu dnia nie dawały regeneracji. Warto poćwiczyć krótkie wyciszenie i odkładanie ekranu — to nie dodatek, tylko część planu. Najmocniejszy obszar: ' + METER_LABELS[best].toLowerCase() + '.';
    } else if (worst === 'forma') {
      title = 'Dobra głowa, ciało czeka';
      text = 'Talerz i głowa były pod kontrolą, ale ruchu było za mało. Zacznij od 10 minut marszu i dwóch krótkich sesji siłowych w tygodniu — tyle wystarczy, żeby ruszyć z miejsca. Najmocniejszy obszar: ' + METER_LABELS[best].toLowerCase() + '.';
    } else if (worst === 'energia') {
      title = 'Za mało paliwa';
      text = 'Decyzje były rozsądne, ale posiłki i sen nie dawały energii. Regularność jedzenia i przygotowanie lunchu dnia wcześniej zwykle zmieniają więcej niż kolejna restrykcja. Najmocniejszy obszar: ' + METER_LABELS[best].toLowerCase() + '.';
    } else {
      title = 'Rytm do zbudowania';
      text = 'Masz już kierunek, ale powtarzalność wymaga jeszcze pracy. Jeden mały nawyk utrzymany przez tydzień działa lepiej niż pięć postanowień. Najmocniejszy obszar: ' + METER_LABELS[best].toLowerCase() + '.';
    }

    el('resultTitle').textContent = title;
    el('profileText').textContent = text + ' Wynik gry: ' + avg + '/100 — to wskaźnik rozgrywki, nie ocena zdrowia.';

    var metersWrap = el('resultMeters');
    metersWrap.innerHTML = '';
    METERS.forEach(function (key) {
      var row = document.createElement('div');
      row.className = 'meter';
      row.setAttribute('data-meter', key);
      var shown = Math.round(game.meters[key]);
      row.innerHTML = '<div class="meter-top"><span>' + METER_LABELS[key] + '</span><span class="meter-val">' + shown + '</span></div>'
        + '<div class="bar" role="progressbar" aria-label="' + METER_LABELS[key] + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + shown + '"><span style="width:' + game.meters[key] + '%"></span></div>';
      metersWrap.appendChild(row);
    });

    var suggestions = {
      energia: ['nfz-diety', 'ncez'],
      forma: ['who-pa', 'nfz-akademia'],
      spokoj: ['who-pa', 'nfz-akademia'],
      rytm: ['nfz-diety', 'nfz-org']
    };
    var picks = [];
    [worst, best].forEach(function (key) {
      (suggestions[key] || []).forEach(function (id) {
        if (picks.indexOf(id) === -1) picks.push(id);
      });
    });
    if (picks.indexOf('nfz-org') === -1) picks.push('nfz-org');

    var list = el('resultLinks');
    list.innerHTML = '';
    picks.slice(0, 3).forEach(function (id) {
      var src = SOURCES[id];
      if (!src) return;
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = src.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = src.org + ' — ' + src.title;
      li.appendChild(a);
      list.appendChild(li);
    });

    setView('result');
    playSfx('finish');
  }

  el('startGame').addEventListener('click', startGame);
  el('restartGame').addEventListener('click', startGame);

  /* ---------------- Facts ---------------- */

  function renderFacts() {
    var wrap = el('factsList');
    wrap.innerHTML = '';
    FACTS.forEach(function (fact) {
      var art = document.createElement('article');
      art.className = 'fact-card';
      var p = document.createElement('p');
      p.textContent = fact.text;
      art.appendChild(p);

      var tagWrap = document.createElement('div');
      tagWrap.className = 'fact-topics';
      fact.topics.forEach(function (t) {
        var tag = document.createElement('span');
        tag.className = 'topic-tag';
        tag.textContent = t;
        tagWrap.appendChild(tag);
      });
      art.appendChild(tagWrap);

      var src = SOURCES[fact.src];
      if (src) {
        var s = document.createElement('p');
        s.className = 'fact-src';
        var a = document.createElement('a');
        a.href = src.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = 'Sprawdź: ' + src.org + ' — ' + src.title;
        s.appendChild(a);
        art.appendChild(s);
      }
      wrap.appendChild(art);
    });
  }

  /* ---------------- Quiz ---------------- */

  var quiz = { i: 0, score: 0, finished: false, answered: false };

  function resetQuiz() {
    quiz.i = 0;
    quiz.score = 0;
    quiz.finished = false;
    quiz.answered = false;
    el('quizScoreLine').hidden = true;
    el('quizRestart').hidden = true;
    el('quizFeedback').hidden = true;
    renderQuiz();
  }

  function renderQuiz() {
    if (quiz.finished) return;
    var q = QUIZ[quiz.i];
    el('quizProgress').textContent = 'Pytanie ' + (quiz.i + 1) + ' z ' + QUIZ.length;
    el('quizQuestion').textContent = q.q;
    el('quizFeedback').hidden = true;
    el('quizScoreLine').hidden = true;
    quiz.answered = false;

    var wrap = el('quizOptions');
    wrap.innerHTML = '';
    q.options.forEach(function (label, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      var span = document.createElement('span');
      span.className = 'option-label';
      span.textContent = label;
      btn.appendChild(span);
      btn.addEventListener('click', function () { answerQuiz(i); });
      wrap.appendChild(btn);
    });
  }

  function answerQuiz(index) {
    if (quiz.answered) return;
    quiz.answered = true;
    var q = QUIZ[quiz.i];
    var buttons = el('quizOptions').querySelectorAll('.option');
    var correct = index === q.answer;

    Array.prototype.forEach.call(buttons, function (btn, i) {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add('is-correct');
      else if (i === index) btn.classList.add('is-wrong');
    });

    if (correct) {
      quiz.score++;
      playSfx('correct');
    } else {
      playSfx('wrong');
    }

    el('quizWhy').textContent = (correct ? 'Dobrze. ' : 'Niepoprawnie. Poprawna odpowiedź: „' + q.options[q.answer] + '”. ') + q.why;
    var src = SOURCES[q.src];
    el('quizSrc').innerHTML = '';
    if (src) {
      var a = document.createElement('a');
      a.href = src.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Źródło: ' + src.org + ' — ' + src.title;
      el('quizSrc').appendChild(a);
    }
    el('quizFeedback').hidden = false;

    if (quiz.i === QUIZ.length - 1) {
      el('quizNext').textContent = 'Zobacz wynik';
    } else {
      el('quizNext').textContent = 'Następne pytanie';
    }
  }

  el('quizNext').addEventListener('click', function () {
    if (quiz.i === QUIZ.length - 1) {
      quiz.finished = true;
      el('quizFeedback').hidden = true;
      el('quizQuestion').textContent = 'Koniec quizu';
      el('quizOptions').innerHTML = '';
      el('quizProgress').textContent = 'Wynik';
      var line = el('quizScoreLine');
      line.hidden = false;
      line.textContent = 'Poprawne odpowiedzi: ' + quiz.score + ' z ' + QUIZ.length + '. Każde pytanie ma odnośnik do źródła — warto wrócić do tych, które sprawiły trudność.';
      el('quizRestart').hidden = false;
      playSfx('finish');
      return;
    }
    quiz.i++;
    playSfx('click');
    renderQuiz();
  });

  el('quizRestart').addEventListener('click', function () {
    resetQuiz();
    playSfx('click');
  });

  /* ---------------- Groups ---------------- */

  var groupState = { q: '', topic: 'wszystko' };

  var TOPICS = ['wszystko', 'dieta', 'ruch', 'grupy', 'wsparcie', 'forum', 'cukrzyca', 'palenie', 'edukacja'];

  function renderTopicChips() {
    var wrap = el('topicChips');
    wrap.innerHTML = '';
    TOPICS.forEach(function (topic) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'topic-btn';
      btn.setAttribute('aria-pressed', topic === groupState.topic ? 'true' : 'false');
      btn.textContent = topic === 'wszystko' ? 'Wszystkie' : topic;
      btn.addEventListener('click', function () {
        groupState.topic = topic;
        renderTopicChips();
        renderGroups();
        playSfx('click');
      });
      wrap.appendChild(btn);
    });
  }

  function renderGroups() {
    var q = groupState.q.trim().toLowerCase();
    var list = DIRECTORY.filter(function (item) {
      var topicOk = groupState.topic === 'wszystko' || item.topics.indexOf(groupState.topic) !== -1;
      if (!topicOk) return false;
      if (!q) return true;
      var haystack = (item.name + ' ' + item.desc + ' ' + item.type + ' ' + item.topics.join(' ')).toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    el('searchCount').textContent = list.length + ' z ' + DIRECTORY.length + ' miejsc';

    var wrap = el('groupList');
    wrap.innerHTML = '';
    if (!list.length) {
      var empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = 'Brak wyników dla tego zapytania. Spróbuj krótszego hasła, np. „dieta”, „cukrzyca” albo „forum”.';
      wrap.appendChild(empty);
      return;
    }

    list.forEach(function (item) {
      var art = document.createElement('article');
      art.className = 'group-card';

      var head = document.createElement('div');
      head.className = 'group-head';
      var h3 = document.createElement('h3');
      h3.textContent = item.name;
      var tag = document.createElement('span');
      tag.className = 'group-type' + (item.official ? ' is-official' : '');
      tag.textContent = item.official ? 'źródło oficjalne · ' + item.type : item.type;
      head.appendChild(h3);
      head.appendChild(tag);
      art.appendChild(head);

      var desc = document.createElement('p');
      desc.textContent = item.desc;
      art.appendChild(desc);

      var a = document.createElement('a');
      a.href = item.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = item.url.replace(/^https?:\/\//, '');
      art.appendChild(a);

      wrap.appendChild(art);
    });
  }

  el('groupSearch').addEventListener('input', function () {
    groupState.q = this.value;
    renderGroups();
  });

  /* ---------------- Sources ---------------- */

  function renderSources() {
    var wrap = el('sourcesList');
    wrap.innerHTML = '';
    Object.keys(SOURCES).forEach(function (id) {
      var src = SOURCES[id];
      var row = document.createElement('div');
      row.className = 'source-row';

      var left = document.createElement('div');
      var org = document.createElement('p');
      org.className = 'source-org';
      org.textContent = src.org;
      var h3 = document.createElement('h3');
      h3.textContent = src.title;
      left.appendChild(org);
      left.appendChild(h3);

      var right = document.createElement('div');
      right.className = 'source-scope';
      var scope = document.createElement('p');
      scope.textContent = src.scope + ' (' + src.date + ')';
      var a = document.createElement('a');
      a.href = src.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = src.url;
      right.appendChild(scope);
      right.appendChild(a);

      row.appendChild(left);
      row.appendChild(right);
      wrap.appendChild(row);
    });
  }

  /* ---------------- Counts ---------------- */

  function fillCounts() {
    el('statCards').textContent = String(CARDS.length);
    el('statFacts').textContent = String(FACTS.length);
    el('statQuiz').textContent = String(QUIZ.length);
    el('statDirectory').textContent = String(DIRECTORY.length);
  }

  /* ---------------- Init ---------------- */

  fillCounts();
  renderFacts();
  renderTopicChips();
  renderGroups();
  renderSources();
  resetQuiz();
  renderCard();
  paintMeters();
  setView('start');
})();
