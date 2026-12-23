// 문항: [질문, [[선택지, {유형: 가중치}], ...]]
const QUESTIONS = [
  ["합주 시간 정하는 법", [
    ["웬투밋 링크를 올려 모두가 가능한 시간을 표로 깔끔하게 정리한다.", {"총무": 3, "메트로놈": 2}],
    ["딱히 상관없어서 다들 되는 시간에 맞춰준다.", {"세션맨": 3}],
    ["톡방에 가장 유리한 시간 몇 개를 던져놓고 투표를 유도한다.", {"프론트맨": 3}],
    ["톡방 알림이 쌓여도 읽씹하다가 다 정해지면 \"ㅇㅋ\" 한 마디만 남긴다.", {"세션맨": 1, "총무": -2}]]],
  ["팀명 정하는 법", [
    ["공연 셋리스트의 곡 제목, 가사, 가수명에서 따온다.", {"메트로놈": 2}],
    ["회의 내내 드립 치다가 제일 웃긴 걸로 밀어붙인다.", {"앵콜요정": 3}],
    ["팀원들의 특징을 담아 직관적으로 짓는다.", {"총무": 3}],
    ["아무 단어나 던졌는데 그게 진짜 팀명이 된다.", {"앵콜요정": 2}],
    ["그냥 다들 좋다는 걸로 하자고 한다. 팀명은 뭐든 상관없다.", {"세션맨": 2, "프론트맨": -1}]]],
  ["공연에서 퍼포먼스를 하는 빈도", [
    ["매번. 솔로 파트가 없는 곡도 편곡해서 내 파트를 만들어낸다.", {"프론트맨": 1, "앵콜요정": 3, "세션맨": -2}],
    ["하고 싶지만 부끄러워서 고개만 끄덕거리거나 박자만 탄다.", {"세션맨": 3, "프론트맨": -2}],
    ["퍼포먼스 할 시간에 박자랑 음정 하나라도 더 정확하게 맞추는 게 진짜 멋이라고 생각한다.", {"메트로놈": 3, "앵콜요정": -1}],
    ["평소엔 얌전하다가 관객 호응이 폭발하거나 분위기가 달아오르면 갑자기 튀어나간다.", {"프론트맨": 3, "앵콜요정": 1}]]],
  ["뒤풀이 가면 끝까지 가는지", [
    ["1차에서 배만 채우고 가장 먼저 조용히 사라진다.", {"세션맨": 2, "앵콜요정": -2}],
    ["2차까지는 달리다가, 막차 시간에 맞춰 칼같이 귀가한다.", {"총무": 3, "메트로놈": 2}],
    ["마카레나까지 살아남아 해 뜨는 걸 본다.", {"앵콜요정": 3}],
    ["술은 잘 못 마셔도 끝까지 남아서 분위기를 주도한다.", {"프론트맨": 3}]]],
  ["합주 때 맨날 늦는 사람이 있다! 나의 대처는?", [
    ["특정하진 않고 전체 톡방에 \"다음부턴 지각비 걷을까요?^^\"라고 공지한다.", {"총무": 3}],
    ["당사자에게 직접 다음엔 10분 일찍 오라고 확실하게 말한다.", {"메트로놈": 3}],
    ["내가 직접 말하긴 불편해서 친한 다른 팀원에게 슬쩍 하소연한다.", {"세션맨": 3, "프론트맨": -1}],
    ["사실 매번 늦는 사람이 바로 나다.", {"프론트맨": 2, "총무": -2, "메트로놈": -2}],
    ["연습만 잘 해오면 늦든 말든 별 생각 안 한다.", {"메트로놈": 2}]]],
  ["지금 치는 악기를 고른 진짜 이유는?", [
    ["무대 위에서 가장 화려하고 스포트라이트를 많이 받을 것 같아서.", {"프론트맨": 3, "세션맨": -2}],
    ["어느 날 갑자기 운명적으로 반해버려서.", {"앵콜요정": 3}],
    ["들어왔을 때 그 파트 사람이 너무 부족하다고 해서 얼떨결에 시작.", {"세션맨": 3, "프론트맨": -1}],
    ["어릴 때부터 배웠거나 원래 다룰 줄 알던 악기라 자연스럽게 정착.", {"메트로놈": 3}]]],
  ["공연 당일 무대에서 큰 실수를 했다!", [
    ["틀린 티를 절대 내지 않는다. 오히려 원래 그런 편곡인 척 연주한다.", {"메트로놈": 2}],
    ["멤버랑 눈 마주치는 순간 웃음이 터진다.", {"앵콜요정": 3}],
    ["공연이 끝나도 뒤풀이 내내 이불킥을 한다.", {"세션맨": 3, "프론트맨": -1}],
    ["뒤풀이 술자리 안주로 쓴다.", {"앵콜요정": 2, "프론트맨": 2}]]],
  ["신년회에 오랜만에 왔다! 나의 모습은?", [
    ["모든 테이블을 돌면서 선배, 동기, 후배 가리지 않고 잔을 부딪치며 안부를 묻는다.", {"총무": 3, "앵콜요정": 1}],
    ["원래 친하던 동기나 선후배 옆자리에서만 술을 마신다.", {"세션맨": 2, "프론트맨": -1, "앵콜요정": -1}],
    ["후배들 옆에서 라떼는 말이야를 시전한다.", {"프론트맨": 3}],
    ["안주 킬러", {"메트로놈": 2}]]],
  ["같은 무대를 하는 팀원들끼리 무대 의상을 맞추자고 한다! 나의 반응은?", [
    ["내가 나서서 무대 소품을 사자고 한다", {"프론트맨": 3, "앵콜요정": 2}],
    ["무슨 소리! 공연을 잘하는 것이 제일 중요하니 우선 연습부터 하자고 한다", {"총무": 3, "메트로놈": 2, "앵콜요정": -1}],
    ["부끄럽지만 사실 하고 싶었다… 선글라스를 낀 내 모습을 상상한다", {"세션맨": 3, "프론트맨": -2}],
    ["그렇게 구매한 옷만 3212458 번째,,, 그냥 신년회 단체티를 입고 싶다.", {"총무": 3}]]],
  ["합주를 위해 연습을 시작한다. 나의 연습 스타일은?", [
    ["내가 하고 싶었던 노래를 하게 되었다! 신이 나서 플레이리스트에도 추가하고 틈 나는대로 연습", {"프론트맨": 3}],
    ["난이도가 어렵지 않고 수월하게 할 수 있는 노래. 솔로 파트를 연습한다", {"메트로놈": 3}],
    ["벌써부터 다음 합주에서 혼날 생각을 하니 괴롭다,,, 하지만 그래도 오늘 술은 마시러 나가야 한다", {"앵콜요정": 3, "총무": -2, "메트로놈": -2}],
    ["악보를 구매해서 하루 1시간은 규칙적으로 연습한다.", {"총무": 3, "메트로놈": 2, "앵콜요정": -1}]]]
];

// 결과 유형
const TYPES = {
  "프론트맨": {
    "emoji": "🎤",
    "title": "프론트맨",
    "color": "#E8402E",
    "tagline": "판은 내가 깐다. 시선이 모이는 곳엔 늘 내가 있다.",
    "traits": [
      "주목받는 자리가 편하고, 판이 벌어지면 먼저 나선다.",
      "하고 싶은 게 생기면 바로 행동으로 옮긴다.",
      "분위기를 끌고 가는 게 내 역할이라고 생각한다."
    ],
    "match": "세션맨",
    "why": "내가 마음껏 튀어도 뒤에서 묵묵히 받쳐준다."
  },
  "메트로놈": {
    "emoji": "🥁",
    "title": "메트로놈",
    "color": "#2F5BEA",
    "tagline": "박자도, 음정도, 원칙도 칼같이. 말없이 팀의 기준이 되는 사람.",
    "traits": [
      "말보다 실력으로 보여주는 게 편하다.",
      "정해진 기준과 원칙이 있어야 마음이 놓인다.",
      "표현은 담백하지만 할 말은 한다."
    ],
    "match": "앵콜요정",
    "why": "아무리 흥이 올라도 박자는 내가 잡아준다."
  },
  "총무": {
    "emoji": "📋",
    "title": "밴드 총무",
    "color": "#159A63",
    "tagline": "웬투밋부터 공지까지. 이 팀이 굴러가는 건 다 내 덕이다.",
    "traits": [
      "일이 정리되어 있어야 마음이 편하다.",
      "팀 전체가 잘 굴러가는지 늘 신경 쓴다.",
      "계획을 세우고 지키는 데서 뿌듯함을 느낀다."
    ],
    "match": "앵콜요정",
    "why": "내가 판을 깔면 불을 붙여준다."
  },
  "앵콜요정": {
    "emoji": "🎉",
    "title": "앵콜 요정",
    "color": "#E2367F",
    "tagline": "분위기가 올라가면 볼륨도 같이 올라간다.",
    "traits": [
      "기분과 분위기에 솔직하고, 즐거움에 진심이다.",
      "사람들과 어울리며 에너지를 얻는다.",
      "한번 흥이 오르면 끝까지 간다."
    ],
    "match": "총무",
    "why": "총무가 깔아둔 판에서 가장 빛난다."
  },
  "세션맨": {
    "emoji": "🎸",
    "title": "세션맨",
    "color": "#E89A0C",
    "tagline": "눈에 띄진 않아도, 빠지면 소리가 비는 사람.",
    "traits": [
      "나서기보다 맞춰주는 게 편하다.",
      "속으로는 하고 싶은 게 많지만 티를 잘 안 낸다.",
      "익숙한 사람들 곁에서 가장 편안하다."
    ],
    "match": "프론트맨",
    "why": "앞에서 튀는 사람을 가장 잘 받쳐준다."
  }
};

// ---------- 결과 모으기 (구글 시트 Apps Script 웹 앱 주소) ----------
// 비어 있으면 학번 가까운 사람 찾기 없이 동작한다.
const API_URL = "https://script.google.com/macros/s/AKfycbyRNO9mP2pXCZZG8cfLRaJMhdIDS0tp-7ivYFDWs7qXmPnRO36XYfGrugEQsSaBo0NSOQ/exec";

// ---------- 화면 로직 (세 시안 공통) ----------
(function () {
  const $ = (id) => document.getElementById(id);
  const total = QUESTIONS.length;
  const KEYS = "ABCDE";
  let current = 0;
  let answers = new Array(total).fill(null);
  let lastResult = null;
  let me = { name: "", year: "" };

  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function forget(key) { try { localStorage.removeItem(key); } catch (e) {} }
  let separateNew = store("bandtest-separate") === "1";
  let replaceRef = store("bandtest-replace") || "";
  function deviceId() {
    let id = store("bandtest-id");
    if (!id) {
      id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
      store("bandtest-id", id);
    }
    return id;
  }

  function emit(phase) {
    document.dispatchEvent(new CustomEvent("quiz:step", { detail: { phase, index: current, total, answers: answers.slice(), result: lastResult } }));
  }
  function show(section) {
    ["start", "enter", "quiz", "result"].forEach((s) => { if ($(s)) $(s).hidden = s !== section; });
    document.documentElement.dataset.phase = section;
    window.scrollTo(0, 0);
  }
  function setProgress(done) {
    document.documentElement.style.setProperty("--progress", done / total);
  }
  function render() {
    const [q, opts] = QUESTIONS[current];
    $("qnum").textContent = String(current + 1).padStart(2, "0");
    $("qtotal").textContent = String(total).padStart(2, "0");
    $("qtext").textContent = q;
    $("opts").innerHTML = "";
    opts.forEach(([text], j) => {
      const b = document.createElement("button");
      b.className = "opt";
      b.type = "button";
      if (answers[current] === j) b.classList.add("picked");
      const k = document.createElement("span"); k.className = "opt-key"; k.textContent = KEYS[j];
      const t = document.createElement("span"); t.className = "opt-text"; t.textContent = text;
      b.append(k, t);
      b.addEventListener("click", () => pick(j, b));
      $("opts").appendChild(b);
    });
    $("back").hidden = current === 0;
    setProgress(current);
    emit("question");
  }
  let busy = false;
  function pick(j, btn) {
    if (busy) return;
    busy = true;
    answers[current] = j;
    $("opts").querySelectorAll(".opt.picked").forEach((b) => b.classList.remove("picked"));
    btn.classList.add("picked");
    setTimeout(() => {
      busy = false;
      if (current < total - 1) { current++; render(); }
      else showResult();
    }, 180);
  }

  // 가중치 합(마이너스 포함)이 가장 높은 유형. 동점이면 3점을 더 많이 받은 유형, 그래도 같으면 나중 문항에서 점수를 받은 유형.
  function computeResult() {
    const score = {}, threes = {}, lastSeen = {};
    Object.keys(TYPES).forEach((t) => { score[t] = 0; threes[t] = 0; lastSeen[t] = -1; });
    answers.forEach((a, i) => {
      Object.entries(QUESTIONS[i][1][a][1]).forEach(([t, w]) => {
        score[t] += w;
        if (w === 3) threes[t]++;
        if (w > 0) lastSeen[t] = i;
      });
    });
    const ranked = Object.keys(score).sort((a, b) =>
      score[b] - score[a] || threes[b] - threes[a] || lastSeen[b] - lastSeen[a]);
    return { ranked, score };
  }
  function fillList(id, items) {
    const el = $(id); if (!el) return;
    el.innerHTML = "";
    items.forEach((s) => { const li = document.createElement("li"); li.textContent = s; el.appendChild(li); });
  }
  function setText(id, v) { const el = $(id); if (el) el.textContent = v; }

  function showResult(friendAction = "save", forcedWinner = null) {
    let ranked, score;
    if (forcedWinner) {
      score = null;
      ranked = [forcedWinner, ...Object.keys(TYPES).filter((k) => k !== forcedWinner)];
    } else {
      ({ ranked, score } = computeResult());
    }
    const winner = ranked[0], second = ranked[1];
    const t = TYPES[winner], m = TYPES[t.match];
    lastResult = { winner, second, score, ranked };
    document.documentElement.dataset.type = winner;
    document.documentElement.style.setProperty("--type", t.color);
    document.documentElement.style.setProperty("--match", m.color);

    setText("rEmoji", t.emoji); setText("rTitle", t.title); setText("rTagline", t.tagline);
    fillList("rTraits", t.traits);
    const picks = !score ? [] : answers
      .map((a, i) => ({ text: QUESTIONS[i][1][a][0], w: QUESTIONS[i][1][a][1][winner] || 0 }))
      .filter((p) => p.w > 0).sort((a, b) => b.w - a.w).slice(0, 3).map((p) => p.text);
    fillList("rPicks", picks);
    if ($("rPicksWrap")) $("rPicksWrap").hidden = picks.length === 0;
    setText("rMatchEmoji", m.emoji); setText("rMatchTitle", m.title); setText("rMatchWhy", t.why);

    const gap = score ? score[winner] - score[second] : 99;
    if ($("rSub")) {
      $("rSub").hidden = gap > 2;
      $("rSub").textContent = gap > 2 ? "" : `부캐는 ${TYPES[second].emoji} ${TYPES[second].title}. ${gap === 0 ? "점수는 똑같았어요." : gap + "점 차이였어요."}`;
    }
    const scoresBlock = $("scores") && $("scores").closest(".block");
    if (scoresBlock) scoresBlock.hidden = !score;
    if ($("scores") && score) {
      $("scores").innerHTML = "";
      const max = Math.max(1, ...Object.values(score));
      ranked.forEach((k) => {
        const row = document.createElement("li");
        row.style.setProperty("--c", TYPES[k].color);
        row.style.setProperty("--v", Math.max(0, score[k]) / max);
        if (k === winner) row.className = "win";
        const n = document.createElement("span"); n.className = "s-name"; n.textContent = TYPES[k].title;
        const bar = document.createElement("span"); bar.className = "s-bar";
        const v = document.createElement("span"); v.className = "s-val"; v.textContent = score[k];
        row.append(n, bar, v);
        $("scores").appendChild(row);
      });
    }
    // 사진용 화면
    setText("sEmoji", t.emoji); setText("sTitle", t.title);
    setText("sMatchEmoji", m.emoji); setText("sMatchTitle", m.title);
    setText("sWho", me.name ? `${me.year}학번 ${me.name}` : "");
    findFriends(friendAction);
    // 다시 들어와도 결과가 바로 보이게 저장
    if (me.name) {
      if (score) { store("bandtest-answers", JSON.stringify(answers)); forget("bandtest-type"); }
      else { store("bandtest-type", winner); forget("bandtest-answers"); }
    }
    setProgress(total);
    show("result");
    emit("result");
  }


  // ---------- 학번 가까운 찰떡 궁합 찾기 ----------
  function iga(word) {
    const c = word.charCodeAt(word.length - 1) - 0xac00;
    return c >= 0 && c <= 11171 && c % 28 ? "이" : "가";
  }
  let pendingSave = false;
  async function findFriends(action, attempt = 1) {
    const wrap = $("rFriendsWrap");
    if (!wrap || !lastResult) return;
    if (!API_URL || !me.name) { wrap.hidden = true; return; }
    const matchKey = TYPES[lastResult.winner].match;
    const m = TYPES[matchKey];
    wrap.hidden = false;
    setText("rFriendsHead", "마당에서 누가 찰떡 궁합일까?");
    $("rFriends").innerHTML = "";
    $("rFriendsEmpty").hidden = false;
    setText("rFriendsEmpty", "찾는 중…");
    setText("sFriends", "");
    $("rFriendsRefresh").disabled = true;
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action, id: deviceId(), name: me.name, year: me.year, type: lastResult.winner, match: matchKey,
          answers: lastResult.score ? answers : undefined, separate: separateNew, replace: replaceRef || undefined })
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "error");
      if (action === "save") { pendingSave = false; store("bandtest-saved", "1"); }
      const list = data.friends || [];
      list.forEach((f) => {
        const li = document.createElement("li");
        const n = document.createElement("b"); n.textContent = f.name;
        const y = document.createElement("span"); y.textContent = `${f.year}학번`;
        li.append(n, y);
        $("rFriends").appendChild(li);
      });
      $("rFriendsEmpty").hidden = list.length > 0;
      setText("rFriendsEmpty", "아직 없어요. 조금 뒤에 다시 찾아보세요.");
      const sf = $("sFriends");
      if (sf) {
        sf.innerHTML = "";
        list.forEach((f) => { const sp = document.createElement("span"); sp.textContent = `${f.name}(${f.year})`; sf.appendChild(sp); });
      }
    } catch (e) {
      if (action === "save") {
        pendingSave = true; forget("bandtest-saved");
        if (attempt < 3) { setTimeout(() => findFriends("save", attempt + 1), 2500 * attempt); return; }
      }
      $("rFriendsEmpty").hidden = false;
      setText("rFriendsEmpty", "목록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 찾아보세요.");
    } finally {
      $("rFriendsRefresh").disabled = false;
    }
  }

  // ---------- 사진 찍기용 화면 ----------
  let wakeLock = null;
  async function openShare() {
    $("share").hidden = false;
    document.documentElement.classList.add("sharing");
    try { if ($("share").requestFullscreen) await $("share").requestFullscreen(); } catch (e) {}
    try { if (navigator.wakeLock) wakeLock = await navigator.wakeLock.request("screen"); } catch (e) {}
    emit("share");
  }
  async function closeShare() {
    $("share").hidden = true;
    document.documentElement.classList.remove("sharing");
    try { if (document.fullscreenElement) await document.exitFullscreen(); } catch (e) {}
    try { if (wakeLock) { await wakeLock.release(); wakeLock = null; } } catch (e) {}
    emit("result");
  }
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && !$("share").hidden) { $("share").hidden = true; document.documentElement.classList.remove("sharing"); }
  });

  // ---------- 지난번에 하시지 않았나요? ----------
  let pendingFound = null;
  function askPrevious(found) {
    pendingFound = found;
    const t = TYPES[found.type];
    setText("askWho", `${me.year}학번 ${me.name} · ${t.emoji} ${t.title}`);
    $("ask").hidden = false;
    $("askView").focus();
  }
  function closeAsk() { $("ask").hidden = true; }
  if ($("ask")) {
    $("askView").addEventListener("click", () => {
      const f = pendingFound; closeAsk();
      const arr = String(f.answers || "").split(",").map((x) => parseInt(x, 10));
      const ok = arr.length === total && arr.every((a, i) => Number.isInteger(a) && a >= 0 && a < QUESTIONS[i][1].length);
      separateNew = false; store("bandtest-separate", "0");
      replaceRef = f.ref || ""; store("bandtest-replace", replaceRef);
      store("bandtest-saved", "1");
      if (ok) { answers = arr; current = total - 1; showResult("match"); }
      else showResult("match", f.type);
    });
    $("askRedo").addEventListener("click", () => {
      closeAsk(); separateNew = false; store("bandtest-separate", "0");
      replaceRef = pendingFound.ref || ""; store("bandtest-replace", replaceRef);
      begin();
    });
    $("askNew").addEventListener("click", () => {
      closeAsk(); separateNew = true; store("bandtest-separate", "1");
      replaceRef = ""; forget("bandtest-replace");
      begin();
    });
  }

  function begin() { current = 0; render(); show("quiz"); }
  const form = $("who");
  if (form) {
    $("nameInput").value = store("bandtest-name") || "";
    $("yearInput").value = store("bandtest-year") || "";
    $("yearInput").addEventListener("input", (e) => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 2); });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.dataset.busy) return;
      const name = $("nameInput").value.trim();
      const year = $("yearInput").value.trim();
      let err = "";
      if (!name) err = "이름을 적어주세요.";
      else if (!/^\d{2}$/.test(year)) err = "마당 학번은 22처럼 두 자리 숫자로 적어주세요.";
      $("whoErr").hidden = !err;
      $("whoErr").textContent = err;
      if (err) { (name ? $("yearInput") : $("nameInput")).focus(); return; }
      // 다른 사람이 같은 폰으로 하면 새 사람으로 저장
      const changed = store("bandtest-name") !== name || store("bandtest-year") !== year;
      if (changed) { forget("bandtest-id"); forget("bandtest-separate"); forget("bandtest-replace"); separateNew = false; replaceRef = ""; }
      me = { name, year };
      store("bandtest-name", name); store("bandtest-year", year);
      if (!API_URL || (separateNew && !changed)) return begin();

      const btn = form.querySelector('button[type="submit"]');
      const label = btn.textContent;
      form.dataset.busy = "1"; btn.disabled = true; btn.textContent = "확인 중…";
      let found = null;
      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "lookup", id: deviceId(), name, year })
        });
        const data = await res.json();
        if (data.ok && data.found && TYPES[data.found.type]) found = data.found;
      } catch (err) {}
      delete form.dataset.busy; btn.disabled = false; btn.textContent = label;
      if (found) askPrevious(found); else begin();
    });
    $("startBtn").addEventListener("click", () => {
      show("enter");
      $("whoErr").hidden = true;
      (!$("nameInput").value ? $("nameInput") : $("yearInput")).focus();
    });
  } else {
    $("startBtn").addEventListener("click", begin);
  }
  if ($("rFriendsRefresh")) $("rFriendsRefresh").addEventListener("click", () => findFriends(pendingSave ? "save" : "match"));
  $("back").addEventListener("click", () => { if (current > 0) { current--; render(); } });
  $("retry").addEventListener("click", () => {
    answers = new Array(total).fill(null); current = 0; lastResult = null;
    forget("bandtest-answers"); forget("bandtest-type"); forget("bandtest-saved");
    delete document.documentElement.dataset.type;
    setProgress(0); show("start"); emit("start");
  });
  $("shareBtn").addEventListener("click", openShare);
  $("share").addEventListener("click", closeShare);

  // 미리보기용: 주소 끝에 #demo-result 또는 #demo-share 를 붙이면 예시 결과를 바로 보여준다.
  window.QUIZ_DEMO = function (picks, withShare) {
    if (!me.name) me = { name: "김노래마당", year: "22" };
    answers = picks.slice(); current = total - 1; showResult();
    if (withShare) { $("share").hidden = false; document.documentElement.classList.add("sharing"); }
  };
  if (location.hash === "#demo-result" || location.hash === "#demo-share") {
    window.QUIZ_DEMO([1, 1, 0, 0, 2, 2, 1, 1, 2, 2], location.hash === "#demo-share");
  } else if (location.hash === "#demo-quiz") {
    current = 2; render(); show("quiz");
  } else if (!restore()) {
    setProgress(0); show("start"); emit("start");
  }

  // 이전에 끝까지 했으면 결과 화면부터 보여준다
  function restore() {
    let saved = null;
    try { saved = JSON.parse(store("bandtest-answers") || "null"); } catch (e) {}
    const name = store("bandtest-name"), year = store("bandtest-year");
    const valid = Array.isArray(saved) && saved.length === total &&
      saved.every((a, i) => Number.isInteger(a) && a >= 0 && a < QUESTIONS[i][1].length);
    if (!name || !year) return false;
    const savedType = store("bandtest-type");
    if (!valid) {
      if (!TYPES[savedType]) return false;
      me = { name, year };
      showResult("match", savedType);
      return true;
    }
    me = { name, year };
    answers = saved; current = total - 1;
    showResult(store("bandtest-saved") === "1" ? "match" : "save");
    return true;
  }
})();
