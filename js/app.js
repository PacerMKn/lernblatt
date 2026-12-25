import { LEVELS, courseFor, GRADES, SUBJECTS, SUBJECTS_SHORT, subjectsForGrade, gradesWithContent } from './curriculum.js';
import { makeLesson, fmt } from './generators.js';
import * as store from './store.js';
import { createSync, loadFirebase } from './sync.js';
import { FIREBASE_CONFIG } from './firebase-config.js';

const COLORS = ['#4F5BD5', '#D9572B', '#1A7F54', '#7A5BA8', '#C93A42', '#0E7490'];
const LESSON_SIZE = 6;
const DAILY_GOAL = store.POINTS.dailyGoal;

const I = {
  flame: '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z" fill="#F28C18"/></svg>',
  star: (fill = '#4F5BD5', s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="${fill}"/></svg>`,
  check: (s = 34) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  camera: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
  home: '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
  trophy: (s = 26, c = 'currentColor', w = 2.2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 20h8" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  user: '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  x: '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  chevron: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  book: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  diamond: (s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11l4 5.5L12 21 2.5 9z" fill="#2BA7D8"/><path d="M2.5 9h19M9 3.5 7.5 9 12 21l4.5-12L15 3.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  medal: '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="14" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8.5 9 6 3h4l2 4 2-4h4l-2.5 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
  shield: '<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z" fill="#2BA7D8"/><path d="m9 12 2 2 4-4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cloud: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 9.5 4.25 4.25 0 0 0 7 18z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
  logo: '<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h9l4 4v16H6z" fill="#4F5BD5"/><path d="M12 9.5l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#fff"/></svg>',
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const S = {
  data: store.load(),
  screen: 'profiles',
  sheet: null,
  lesson: null,
  result: null,
  form: null,
  toast: null,
  sync: { state: 'off', email: null, error: null },
  login: { email: '', pw: '', busy: false, msg: null },
};
const profiles = () => store.listProfiles(S.data);
if (!profiles().length) S.screen = 'welcome';

const me = () => {
  const raw = S.data.profiles[S.data.activeId];
  return raw && !raw.deleted ? store.derive(S.data, raw.id) : null;
};
const courseKey = (p) => `${p.subject || 'mathe'}-${p.grade}`;
const courseOf = (p) => courseFor(p.grade, p.subject || 'mathe');
const sync = createSync(S.data, {
  save: () => store.save(S.data),
  onChange: () => {
    if (S.screen !== 'welcome' && S.screen !== 'family' && S.data.activeId && !me()) S.screen = 'profiles';
    if (S.screen === 'welcome' && profiles().length) S.screen = 'profiles';
    softRender();
  },
  onStatus: (st) => { S.sync = st; softRender(); },
});
const persist = () => { store.save(S.data); sync.push(); };

const MEDAL = ['#DCE0F0', '#C47A35', '#98A2B6', '#F2B200'];
const MEDAL_NAME = ['', 'Bronze', 'Silber', 'Gold'];

function currentTopicIndex(p, course) {
  const i = course.topics.findIndex((t) => store.stars(p, courseKey(p), t.id) < 3);
  return i === -1 ? course.topics.length - 1 : i;
}

function toast(text) {
  S.toast = text;
  render();
  clearTimeout(toast.t);
  toast.t = setTimeout(() => { S.toast = null; render(); }, 2400);
}

/* ---------------- Bildschirme ---------------- */

function vWelcome() {
  return `<div class="screen pad" style="background: var(--soft); text-align: center">
    <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px">
      <div class="brand" style="font-size: 34px">${I.logo.replace(/30/g, '56')}LernBlatt</div>
      <p class="muted" style="font-size: 18px; max-width: 320px; margin: 0; line-height: 1.4">Üben wie im Schulbuch – mit Sternen, Tagesserie und Familien-Liga.</p>
    </div>
    <div style="display: flex; flex-direction: column; gap: 12px">
      <button class="b3d primary" data-act="new-profile">ERSTES PROFIL ANLEGEN</button>
      ${FIREBASE_CONFIG ? '<button class="b3d ghost" data-act="family">MIT FAMILIENKONTO ANMELDEN</button>' : ''}
    </div>
  </div>`;
}

function vProfiles() {
  const cards = profiles().map((p) => `
    <div style="display: flex; gap: 8px; align-items: stretch">
      <button class="card-btn" data-act="pick-profile" data-arg="${p.id}">
        <span class="avatar" style="width: 60px; height: 60px; font-size: 28px; background: ${p.color}">${esc(p.name.charAt(0).toUpperCase())}</span>
        <span style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 21px; font-weight: 900">${esc(p.name)}</span><span class="muted" style="font-size: 15px">Klasse ${p.grade} · ${fmt(p.xp)} XP</span></span>
        <span class="stat" style="color: var(--orange-ink)">${I.flame}${p.streak}</span>
      </button>
      <button class="iconbtn" data-act="edit-profile" data-arg="${p.id}" aria-label="${esc(p.name)} bearbeiten" style="height: auto; font-size: 22px; font-weight: 900">⋯</button>
    </div>`).join('');
  return `<div class="screen pad" style="background: var(--soft)">
    <div class="brand">${I.logo}LernBlatt</div>
    <h1 style="font-size: 30px; text-align: center; margin: 32px 0 6px">Wer lernt heute?</h1>
    <p class="muted" style="text-align: center; margin: 0 0 24px; font-size: 16px">Wähle dein Profil</p>
    <div class="scroll" style="display: flex; flex-direction: column; gap: 16px; padding-bottom: 8px">
      ${cards}
      <button class="dashed" data-act="new-profile">+ Profil hinzufügen</button>
    </div>
    ${FIREBASE_CONFIG ? `<button class="sync-line" data-act="family">${I.cloud}${syncText()}</button>` : ''}
  </div>`;
}

function syncText() {
  const st = S.sync;
  if (st.email) return st.state === 'synced' ? 'Verbunden · alles synchronisiert' : 'Verbunden · wird synchronisiert …';
  if (st.state === 'unavailable') return 'Synchronisierung gerade nicht erreichbar';
  return 'Geräte verbinden';
}

function vFamily() {
  const st = S.sync;
  const L = S.login;
  let body;
  if (!FIREBASE_CONFIG) {
    body = '<div class="note">Die Synchronisierung ist noch nicht eingerichtet.</div>';
  } else if (st.email) {
    body = `<div class="note" style="display: flex; flex-direction: column; gap: 6px">
        <span style="font-weight: 900; color: var(--ink)">Verbunden als ${esc(st.email)}</span>
        <span>${st.state === 'synced' ? 'Alles ist synchronisiert.' : 'Wird synchronisiert …'}</span>
        ${st.error ? `<span style="color: var(--red-ink)">${esc(st.error)}</span>` : ''}
      </div>
      <button class="b3d ghost" style="margin-top: 20px" data-act="sign-out">DIESES GERÄT ABMELDEN</button>`;
  } else {
    body = `<label class="label" for="email">E-Mail</label>
      <input id="email" class="field" type="email" inputmode="email" autocomplete="username" autocapitalize="off" spellcheck="false" style="margin: 10px 0 18px" value="${esc(L.email)}" data-input="email">
      <label class="label" for="pw">Familienpasswort</label>
      <input id="pw" class="field" type="password" autocomplete="current-password" style="margin: 10px 0 14px" value="${esc(L.pw)}" data-input="pw">
      ${L.msg ? `<div class="note" style="margin-bottom: 14px">${esc(L.msg)}</div>` : ''}
      ${st.state === 'unavailable' ? `<div class="note" style="margin-bottom: 14px">${esc(st.error || '')}</div>` : ''}
      <button class="b3d primary" data-act="sign-in">${L.busy ? 'BITTE WARTEN …' : 'ANMELDEN'}</button>
      <button class="iconbtn" style="width: 100%; margin-top: 12px; font-weight: 800; color: var(--primary-dark)" data-act="reset-pw">Passwort vergessen?</button>`;
  }
  return `<div class="screen pad">
    <button class="iconbtn" data-act="close-family" aria-label="Zurück">${I.x}</button>
    <div class="scroll">
      <h2 style="font-size: 28px; margin: 8px 0 8px">Geräte verbinden</h2>
      <p class="muted" style="margin: 0 0 22px; font-size: 16px; line-height: 1.4">Melde jedes Gerät einmal mit dem Familienkonto an. Danach haben alle Geräte dieselben Profile, Sterne und dieselbe Familien-Liga.</p>
      ${body}
    </div>
  </div>`;
}

function vEdit() {
  const f = S.form;
  const withContent = gradesWithContent();
  const grades = GRADES.map((n) => `<button class="choice ${f.grade === n ? 'on' : ''}" data-act="form-grade" data-arg="${n}">${n}.${withContent.includes(n) ? '<span class="dot"></span>' : ''}</button>`).join('');
  const subs = subjectsForGrade(f.grade);
  const subjectsHtml = subs.length > 1 ? `<div class="label" style="margin: 22px 0 10px">Fach</div><div class="grid4">${subs.map((x) => `<button class="choice ${f.subject === x ? 'on' : ''}" style="font-size: 15px" data-act="form-subject" data-arg="${x}">${SUBJECTS[x]}</button>`).join('')}</div>` : '';
  const swatches = COLORS.map((c) => `<button class="swatch ${f.color === c ? 'on' : ''}" style="background: ${c}" data-act="form-color" data-arg="${c}" aria-label="Farbe ${c}"></button>`).join('');
  return `<div class="screen pad">
    <button class="iconbtn" data-act="cancel-edit" aria-label="Zurück">${I.x}</button>
    <div class="scroll">
      <h2 style="font-size: 28px; margin: 8px 0 20px">${f.id ? 'Profil bearbeiten' : 'Neues Profil'}</h2>
      <label class="label" for="name">Name</label>
      <input id="name" class="field" style="margin: 10px 0 22px" maxlength="20" autocomplete="off" placeholder="z. B. Mia" value="${esc(f.name)}" data-input="name">
      <div class="label" style="margin-bottom: 10px">Klasse</div>
      <div class="grid5">${grades}</div>
      <p class="muted" style="font-size: 14px; margin: 10px 0 0">${subs.length ? `Für Klasse ${f.grade} gibt es: ${subs.map((x) => SUBJECTS[x]).join(', ')}.` : `Für Klasse ${f.grade} gibt es noch keine Aufgaben.`} Klassen mit Punkt haben schon Aufgaben.</p>
      ${subjectsHtml}
      <div class="label" style="margin: 22px 0 10px">Farbe</div>
      <div style="display: flex; gap: 12px; flex-wrap: wrap">${swatches}</div>
      ${f.id ? '<button class="b3d ghost" style="margin-top: 32px; color: var(--red)" data-act="delete-profile">PROFIL LÖSCHEN</button>' : ''}
    </div>
    <div style="padding-top: 16px"><button class="b3d primary" data-act="save-profile">SPEICHERN</button></div>
  </div>`;
}

function nav(active) {
  const b = (act, label, icon) => `<button class="${active === act ? 'on' : ''}" data-act="go" data-arg="${act}">${icon}${label}</button>`;
  return `<div class="nav">${b('home', 'Lernen', I.home)}${b('league', 'Liga', I.trophy())}${b('badges', 'Erfolge', I.medal)}${b('profiles', 'Profile', I.user)}</div>`;
}

function vHome() {
  const p = me();
  const course = courseOf(p);
  const top = `<div class="topbar">
    <button class="avatar" style="width: 44px; height: 44px; border: 0; font-size: 19px; background: ${p.color}" data-act="go" data-arg="profiles" aria-label="Profil wechseln">${esc(p.name.charAt(0).toUpperCase())}</button>
    <button class="chip" data-act="${subjectsForGrade(p.grade).length > 1 ? 'subject-sheet' : 'edit-profile'}" data-arg="${p.id}">${SUBJECTS_SHORT[p.subject || 'mathe']} ${p.grade}${I.chevron}</button>
    <span class="stat" style="margin-left: auto; color: var(--orange-ink)">${I.flame}${p.streak}</span>
    <span class="stat" style="color: var(--primary-dark)">${I.star()}${fmt(p.xp)}</span>
    <button class="stat" style="border: 0; background: none; padding: 0; color: #1C7FA6; min-height: 44px" data-act="go" data-arg="badges" aria-label="Diamanten und Erfolge">${I.diamond()}${p.diamonds}</button>
  </div>`;
  if (!course) {
    return `<div class="screen">${top}
      <div class="scroll pad" style="padding-top: 40px; text-align: center">
        <h2 style="font-size: 24px">Klasse ${p.grade} kommt bald</h2>
        <p class="muted" style="font-size: 16px; line-height: 1.4">Bisher gibt es Aufgaben für Mathe in Klasse ${gradesWithContent().join(' und ')}. Du kannst die Klasse im Profil ändern.</p>
        <button class="b3d primary" style="margin-top: 16px" data-act="edit-profile" data-arg="${p.id}">PROFIL BEARBEITEN</button>
      </div>${nav('home')}</div>`;
  }
  const ck = courseKey(p);
  const cur = currentTopicIndex(p, course);
  const curT = course.topics[cur];
  const today = p.todayXp;
  const dx = [-44, 0, 44, 0];
  let lastCh = -1;
  const path = course.topics.map((t, i) => {
    let head = '';
    if (t.ch !== lastCh) { lastCh = t.ch; head = `<div class="chapter"><span></span>${esc(course.chapters[t.ch])}<span></span></div>`; }
    const st = store.stars(p, ck, t.id);
    const full = st >= 3;
    const isCur = i === cur && !full;
    const active = st > 0 || isCur;
    const bg = full ? 'var(--green)' : active ? 'var(--primary)' : '#fff';
    const sh = full ? 'var(--green-dark)' : active ? 'var(--primary-dark)' : 'var(--line)';
    const border = active || full ? '0' : '3px solid var(--line)';
    const starsHtml = [0, 1, 2].map((k) => I.star(MEDAL[store.medal(p, ck, t.id, k)], 16)).join('');
    return `${head}<div class="topic" style="transform: translateX(${dx[i % 4]}px)">
      ${isCur ? '<div class="bubble">Hier geht\'s weiter</div>' : ''}
      <button class="node" style="background: ${bg}; box-shadow: 0 6px 0 ${sh}; border: ${border}; color: ${active ? '#fff' : 'var(--primary-dark)'}" data-act="open-topic" data-arg="${i}" aria-label="${esc(t.title)}">${full ? I.check() : i + 1}</button>
      <div style="display: flex; gap: 2px; margin-top: 4px">${starsHtml}</div>
      <div class="topic-title">${esc(t.title)}</div>
      <div class="muted" style="font-size: 13px">${t.pages ? `S. ${t.pages}` : esc(t.sub || '')}</div>
    </div>`;
  }).join('');
  return `<div class="screen">${top}
    <div class="scroll" style="padding: 16px 20px 28px">
      <div class="hero">
        <div style="font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: .6px">Weiter mit</div>
        <div style="font-size: 21px; font-weight: 900; margin: 2px 0">${esc(curT.title)}</div>
        <div style="font-size: 14px; font-weight: 700">${curT.pages ? `${esc(course.book)} · S. ${curT.pages}` : esc(curT.sub || course.book)}</div>
        <div class="hero-btns">
          <button style="border: 0; background: #fff; color: var(--primary-dark); box-shadow: 0 3px 0 #2E3690" data-act="open-topic" data-arg="${cur}">ÜBEN</button>
        </div>
      </div>
      <div class="goal">
        <span style="font-weight: 800; font-size: 15px">Tagesziel</span>
        <div class="bar"><div style="width: ${Math.min(100, Math.round((today / DAILY_GOAL) * 100))}%; background: var(--orange)"></div></div>
        <span class="muted" style="font-size: 14px">${Math.min(today, DAILY_GOAL)} / ${DAILY_GOAL} XP</span>
      </div>
      <div class="path">${path}</div>
    </div>
    ${nav('home')}
    ${S.sheet !== null ? vSheet(p, course) : ''}
    ${S.subjSheet ? vSubjectSheet(p) : ''}
  </div>`;
}

function vSubjectSheet(p) {
  const subs = subjectsForGrade(p.grade);
  return `<div class="backdrop">
    <button class="tap" data-act="close-sheet" aria-label="Schließen"></button>
    <div class="sheet">
      <div class="grip"></div>
      <div style="font-size: 23px; font-weight: 900; margin-bottom: 14px">Fach wählen</div>
      <div style="display: flex; flex-direction: column; gap: 10px">${subs.map((x) => {
        const c = courseFor(p.grade, x);
        const on = (p.subject || 'mathe') === x;
        return `<button class="level ${on ? 'next' : ''}" data-act="set-subject" data-arg="${x}">
          <span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 18px; font-weight: 900">${SUBJECTS[x]}</span><span class="muted" style="font-size: 14px">${esc(c.book)} · ${c.topics.length} Themen</span></span>
          ${on ? `<span style="width: 34px; height: 34px; border-radius: 50%; background: var(--green); display: flex; align-items: center; justify-content: center">${I.check(20)}</span>` : ''}
        </button>`;
      }).join('')}</div>
    </div>
  </div>`;
}

function vSheet(p, course) {
  const t = course.topics[S.sheet];
  const st = store.stars(p, courseKey(p), t.id);
  const levels = LEVELS.map((lv, k) => {
    const m = store.medal(p, courseKey(p), t.id, k);
    const done = m >= 3;
    const next = k === st;
    return `<button class="level ${next ? 'next' : ''}" data-act="start" data-arg="${S.sheet}:${k}">
      <span style="width: 14px; height: 40px; border-radius: 7px; background: ${lv.color}; flex-shrink: 0"></span>
      <span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 18px; font-weight: 900">${lv.name} <span style="font-size: 14px; color: var(--orange-ink)">· ${done ? store.POINTS.repeat : store.POINTS.level[k]} XP</span></span><span class="muted" style="font-size: 14px">${(course.levelDesc || [])[k] || lv.desc}</span></span>
      ${m ? `<span style="display: flex; flex-direction: column; align-items: center; flex-shrink: 0; width: 52px">${I.star(MEDAL[m], 30)}<span style="font-size: 11px; font-weight: 800; color: var(--muted)">${MEDAL_NAME[m]}</span></span>`
        : `<span class="pill" style="background: ${next ? 'var(--green)' : 'var(--tint)'}; color: ${next ? '#fff' : 'var(--primary-dark)'}">START</span>`}
    </button>`;
  }).join('');
  return `<div class="backdrop">
    <button class="tap" data-act="close-sheet" aria-label="Schließen"></button>
    <div class="sheet">
      <div class="grip"></div>
      <div class="label" style="font-size: 13px">${esc(course.chapters[t.ch])}</div>
      <div style="font-size: 25px; font-weight: 900; line-height: 1.2; margin: 2px 0 4px">${esc(t.title)}</div>
      ${t.sub ? `<div style="font-size: 15px; font-weight: 800; color: var(--primary-dark); margin-bottom: 4px">${esc(t.sub)}</div>` : ''}
      <div class="muted" style="display: flex; align-items: center; gap: 6px; font-size: 15px">${I.book}${t.pages ? `${esc(course.book)} · Seiten ${t.pages}` : 'Zusätzliches Training, passt zu mehreren Kapiteln'}</div>
      <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 16px">${levels}</div>
      <div class="muted" style="font-size: 13px; margin-top: 12px; text-align: center">Jede Stufe 1× lösen für Bronze, 2× für Silber, 3× für Gold.</div>
    </div>
  </div>`;
}

function vLesson() {
  const L = S.lesson;
  const p = me();
  const course = courseOf(p);
  const t = course.topics[L.topicIdx];
  const lv = LEVELS[L.level];
  const q = L.queue[L.pos];
  if (!q) return '';
  const size = q.prompt.length > 70 ? 20 : q.prompt.length > 40 ? 23 : 27;
  const progress = Math.round((L.solved / L.total) * 100);
  let body = '';
  if (q.type === 'mc') {
    body = `<div style="display: flex; flex-direction: column; gap: 12px">${q.options.map((o, k) => {
      let cls = '';
      if (!L.checked && L.sel === k) cls = 'sel';
      if (L.checked && o === q.answer) cls = 'right';
      else if (L.checked && L.sel === k) cls = 'wrong';
      return `<button class="opt ${cls}" data-act="pick" data-arg="${k}">${esc(o)}</button>`;
    }).join('')}</div>`;
  } else if (q.type === 'text') {
    const accents = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ô', 'ë', 'ï', 'œ', '’'];
    const cls = L.checked ? (L.ok ? 'right' : 'wrong') : '';
    body = `<input id="answer" class="field text-answer ${cls}" lang="fr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Antwort hier eingeben" value="${esc(L.input)}" data-input="answer" ${L.checked ? 'readonly' : ''}>
      ${L.checked ? '' : `<div class="accents">${accents.map((c) => `<button class="acc" data-act="accent" data-arg="${c}" aria-label="${c} einfügen">${c}</button>`).join('')}</div>`}`;
  } else {
    const keys = q.ext ? ['1', '2', '3', 'del', '4', '5', '6', 'C', '7', '8', '9', '-', '0', ','] : ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'del'];
    body = `<div class="display" style="color: ${L.input ? 'var(--ink)' : '#B4B9CC'}">${L.input ? showNum(L.input) : '?'}</div>
      <div class="keys ${q.ext ? 'ext' : ''}" style="${L.checked ? 'display: none' : ''}">${keys.map((k) => `<button class="key ${q.ext && k === '0' ? 'wide' : ''}" data-act="key" data-arg="${k}" aria-label="${{ del: 'Löschen', C: 'Alles löschen', '-': 'Minus', ',': 'Komma' }[k] || k}">${{ del: '←', '-': '−' }[k] || k}</button>`).join('')}</div>`;
  }
  const canCheck = q.type === 'num' ? L.input !== '' : q.type === 'text' ? L.input.trim() !== '' : L.sel !== null;
  const shown = q.type === 'num' ? showNum(q.answer) : q.answer;
  const okTitle = L.accent ? `Fast richtig! Achte auf die Akzente: ${esc(q.answer)}` : q.retry ? 'Jetzt klappt\'s!' : 'Super gemacht!';
  const bottom = L.checked
    ? `<div class="feedback ${L.ok ? 'ok' : 'no'}">
        <div style="font-size: 21px; font-weight: 900">${L.ok ? okTitle : `Richtig wäre: ${esc(shown)}`}</div>
        <div style="font-size: 15px; font-weight: 700; margin: 4px 0 14px; line-height: 1.4">${esc(q.explain)}${!L.ok && !q.retry ? ' Die Aufgabe kommt gleich noch einmal.' : ''}</div>
        <button class="b3d ${L.ok ? 'green' : 'red'}" data-act="next">WEITER</button>
      </div>`
    : `<div style="padding: 14px 0 calc(var(--bottom) + 24px)"><button class="b3d ${canCheck ? 'green' : 'off'}" data-act="check">PRÜFEN</button></div>`;
  return `<div class="screen" style="padding: calc(var(--top) + 10px) 20px 0">
    <div class="lesson-top">
      <button class="iconbtn" data-act="quit-lesson" aria-label="Lektion beenden">${I.x}</button>
      <div class="bar" style="height: 16px; border-radius: 8px"><div style="width: ${progress}%; background: #2BB673"></div></div>
      <span class="muted" style="font-size: 15px; min-width: 36px; text-align: right">${Math.min(L.solved + (L.checked ? 0 : 1), L.total)}/${L.total}</span>
    </div>
    <div style="margin-top: 22px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap">
      <span class="tag" style="background: ${lv.color}">${lv.name}</span>
      <span style="font-size: 14px; font-weight: 900; color: var(--primary)">${esc(t.title)}</span>
    </div>
    <div class="scroll" style="min-height: 0; padding-bottom: 8px">
      <div class="prompt" style="font-size: ${size}px">${q.retry ? '<span style="font-size: 14px; color: var(--orange-ink); display: block">Noch einmal:</span>' : ''}${esc(q.prompt)}</div>
      ${body}
    </div>
    <div>${bottom}</div>
  </div>`;
}

function pointsLine(R) {
  const lv = LEVELS[R.level].name;
  if (!R.passed) return `${R.pts.base} XP fürs Dranbleiben. Bestanden gibt es ${store.POINTS.level[R.level]} XP.`;
  const next = { 1: `Die nächste Lektion heute bringt +${store.POINTS.dayBonus[2]} Bonus.`, 2: `Die nächste Lektion heute bringt +${store.POINTS.dayBonus[3]} Bonus.` }[R.pts.nth] || '';
  const bonus = R.pts.bonus ? ` + ${R.pts.bonus} Tagesbonus (${R.pts.nth}. Lektion heute)` : '';
  const what = R.pts.repeat ? `die Wiederholung von ${lv} (schon Gold)` : lv;
  const boost = R.pts.boost ? ` + ${R.pts.boost} Extra-Punkte aus dem Shop` : '';
  return `${R.pts.base} XP für ${what}${boost}${bonus}. ${next}`.trim();
}

function celebrateHtml(c) {
  if (!c || (!c.goal && !c.badges.length)) return '';
  const row = (text, n) => `<div><span>${text}</span><b>+${n}${I.diamond(16)}</b></div>`;
  const rows = [];
  if (c.goal) rows.push(row('Tagesziel geschafft!', store.DIAMONDS.perGoal));
  c.badges.forEach((b) => rows.push(row(`Abzeichen: ${esc(b.title)}`, store.DIAMONDS.perBadge)));
  return `<div class="celebrate">${rows.join('')}</div>`;
}

function vBadges() {
  const p = me();
  const shop = Object.entries(store.SHOP).map(([id, it]) => {
    let state = '';
    if (id === 'freeze' && p.freezes >= it.max) state = `Du hast schon ${it.max}`;
    else if (id !== 'freeze' && p.boostsToday[id]) state = 'Heute aktiv';
    const can = !state && p.diamonds >= it.cost;
    return `<div class="shop-row">
      <div style="flex: 1"><div style="font-size: 17px; font-weight: 900">${it.title}</div><div class="muted" style="font-size: 14px; line-height: 1.3">${it.desc}</div></div>
      ${state ? `<span class="pill" style="background: var(--green-soft); color: var(--green-ink)">${state}</span>`
        : `<button class="buy ${can ? '' : 'off'}" data-act="buy" data-arg="${id}" aria-label="${it.title} für ${it.cost} Diamanten kaufen">${I.diamond(18)}${it.cost}</button>`}
    </div>`;
  }).join('');
  const COLORS_G = { Serie: '#E07B00', Tagesziel: '#C4561F', Lektionen: '#4F5BD5', Themen: '#1A7F54', Goldsterne: '#D49B00', Fehlerfrei: '#7A5BA8', Wochensiege: '#B8860B' };
  const groups = [...new Set(store.BADGES.map((b) => b.group))].map((g) => {
    const tiles = p.badges.filter((b) => b.group === g).map((b) => `<div class="badge ${b.reached ? 'on' : ''}">
        <span class="disc" style="background: ${b.reached ? COLORS_G[g] : '#E6E8F2'}; color: ${b.reached ? '#fff' : '#8A90A8'}">${b.need}</span>
        <span class="btitle">${esc(b.title)}</span>
        <span class="muted" style="font-size: 12px">${b.reached ? 'geschafft' : `${b.value} / ${b.need}`}</span>
      </div>`).join('');
    return `<div class="label" style="margin: 22px 0 10px">${g}</div><div class="badges">${tiles}</div>`;
  }).join('');
  return `<div class="screen">
    <div style="background: #1C7FA6; color: #fff; padding: calc(var(--top) + 20px) 20px 18px; display: flex; align-items: center; gap: 14px">
      ${I.diamond(44)}
      <div><div style="font-size: 26px; font-weight: 900">${p.diamonds} Diamanten</div><div style="font-size: 14px; font-weight: 700">+${store.DIAMONDS.perGoal} pro Tagesziel · +${store.DIAMONDS.perWeekWin} pro Wochensieg · +${store.DIAMONDS.perBadge} pro Abzeichen</div></div>
    </div>
    <div class="scroll" style="padding: 16px 20px 24px">
      <div class="note" style="display: flex; align-items: center; gap: 12px"><span style="flex-shrink: 0">${I.shield}</span><span><b style="color: var(--ink)">Serienschutz: ${p.freezes} bereit.</b> Übst du einen Tag nicht, rettet er automatisch deine Serie.</span></div>
      <div class="label" style="margin: 22px 0 10px">Shop</div>
      <div style="display: flex; flex-direction: column; gap: 10px">${shop}</div>
      ${groups}
    </div>
    ${nav('badges')}
  </div>`;
}

function vResult() {
  const R = S.result;
  const lv = LEVELS[R.level];
  const starsHtml = R.medals.map((m, k) => `<span style="display: inline-flex; ${k === R.level && R.upgraded ? 'transform: scale(1.25)' : 'opacity: ' + (k === R.level ? 1 : .55)}">${I.star(MEDAL[m], 34)}</span>`).join('');
  const medalMsg = R.upgraded ? `${MEDAL_NAME[R.medals[R.level]]}stern für ${lv.name}!` : '';
  const msg = R.passed
    ? (R.firstOk === R.total ? 'Alles beim ersten Versuch richtig – stark!' : `${R.firstOk} von ${R.total} beim ersten Versuch richtig. Den Rest hast du beim zweiten Mal geschafft.`)
    : `Für einen Stern brauchst du ${R.total - 2} von ${R.total} beim ersten Versuch. Diesmal waren es ${R.firstOk} – probier's gleich noch einmal!`;
  return `<div class="screen pad" style="text-align: center; padding-top: calc(var(--top) + 24px)">
    <div class="scroll" style="display: flex; flex-direction: column; align-items: center; padding: 30px 0 12px">
    <div class="trophy">${I.trophy(74, 'currentColor', 2)}</div>
    <h2 style="font-size: 30px; margin: 22px 0 4px">${R.passed ? `${lv.name} geschafft!` : 'Fast geschafft!'}</h2>
    <p class="muted" style="margin: 0; font-size: 16px">${esc(R.title)}</p>
    <div style="display: flex; gap: 10px; margin-top: 14px; align-items: center">${starsHtml}</div>
    ${medalMsg ? `<div style="font-size: 17px; font-weight: 900; color: ${R.medals[R.level] === 2 ? '#6B7589' : R.medals[R.level] === 3 ? '#B08000' : '#9A5A20'}; margin-top: 8px">${medalMsg}</div>` : ''}
    <div class="tiles" style="margin-top: 22px">
      <div class="tile"><span class="muted" style="font-size: 13px">XP</span><b style="color: var(--orange-ink)">+${R.earned}</b></div>
      <div class="tile"><span class="muted" style="font-size: 13px">Richtig</span><b style="color: var(--green)">${R.firstOk}/${R.total}</b></div>
      <div class="tile"><span class="muted" style="font-size: 13px">Serie</span><b style="color: var(--primary-dark)">${R.streak} ${R.streak === 1 ? 'Tag' : 'Tage'}</b></div>
    </div>
    ${celebrateHtml(R.celebrate)}
    <div class="note" style="margin-top: 14px; width: 100%">${esc(msg)}</div>
    <div class="muted" style="margin-top: 12px; font-size: 14px">${esc(pointsLine(R))}</div>
    </div>
    <div style="width: 100%; display: flex; flex-direction: column; gap: 12px; padding-top: 12px">
      ${R.passed ? '' : `<button class="b3d green" data-act="start" data-arg="${R.topicIdx}:${R.level}">NOCH EINMAL</button>`}
      <button class="b3d primary" data-act="go" data-arg="home">WEITER</button>
    </div>
  </div>`;
}

function vLeague() {
  const p = me();
  const rows = profiles()
    .map((x) => ({ x, pts: x.weekXp }))
    .sort((a, b) => b.pts - a.pts)
    .map(({ x, pts }, i) => `<div class="row ${p && x.id === p.id ? 'me' : ''}">
      <span style="width: 24px; font-size: 18px; font-weight: 900; color: ${i === 0 ? 'var(--orange-ink)' : 'var(--muted)'}">${i + 1}</span>
      <span class="avatar" style="width: 46px; height: 46px; font-size: 20px; background: ${x.color}">${esc(x.name.charAt(0).toUpperCase())}</span>
      <span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 17px; font-weight: 900; display: flex; align-items: center; gap: 6px">${esc(x.name)}${x.metrics.weekWins ? `<span class="pill" style="background: #FFF3CC; color: #8A6400; font-size: 12px; padding: 2px 7px; display: inline-flex; gap: 3px; align-items: center">${I.trophy(12, '#B8860B')}${x.metrics.weekWins}</span>` : ''}</span><span class="muted" style="font-size: 13px">Klasse ${x.grade} · ${I.flame.replace(/22/g, '14')} ${x.streak}</span></span>
      <span style="font-size: 17px; font-weight: 900; color: var(--primary-dark)">${pts} XP</span>
    </div>`).join('');
  const lw = store.lastWeek(S.data);
  const winNames = lw.ranking.filter((r) => lw.winners.includes(r.id));
  const banner = `<div class="lastweek" data-act="lastweek" role="button" style="margin: 16px 20px 6px; display: flex; align-items: center; gap: 12px">${I.trophy(30, '#B8860B')}<div style="flex: 1"><div class="muted" style="font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .04em">Letzte Woche</div><div style="font-size: 16px; font-weight: 900">${lw.winners.length
      ? `${winNames.map((r) => esc(r.name)).join(' & ')} ${winNames.length > 1 ? 'haben' : 'hat'} gewonnen · ${winNames[0].xp} XP`
      : lw.ranking.length ? 'Kein Sieger – nur eine Person hat geübt' : 'Niemand hat geübt'}</div></div></div>`;
  const last = lw.ranking.length ? `<div class="label" id="lastweek" style="margin: 16px 0 8px">Ergebnis letzte Woche</div>
    <div class="lastweek" style="display: flex; flex-direction: column; gap: 4px">${lw.ranking.map((r, i) => `<div style="display: flex; align-items: center; font-size: 15px; font-weight: 700"><span style="width: 24px" class="muted">${i + 1}.</span><span style="flex: 1; display: flex; align-items: center; gap: 6px">${esc(r.name)}${lw.winners.includes(r.id) ? `${I.trophy(14, '#B8860B')}<span style="font-size: 12px; color: #8A6400">+${store.DIAMONDS.perWeekWin} ${I.diamond(12)}</span>` : ''}</span><span class="muted">${r.xp} XP</span></div>`).join('')}</div>` : '';
  return `<div class="screen">
    <div style="background: var(--primary); color: #fff; padding: calc(var(--top) + 20px) 20px 18px; display: flex; align-items: center; gap: 14px">
      ${I.trophy(44, '#FFD27A')}
      <div><div style="font-size: 26px; font-weight: 900">Familien-Liga</div><div style="font-size: 14px; font-weight: 700">XP dieser Woche · startet montags neu</div></div>
    </div>
    ${banner}
    <div class="scroll" style="padding: 6px 20px 20px; display: flex; flex-direction: column; gap: 6px">${rows}${last}
      <div class="note" style="margin-top: 16px; font-size: 14px">Jede bestandene Lektion gibt XP: Basis 20, Training 22, Extra 24, Wiederholungen 15. Die 2. Lektion am Tag bringt +5, die 3. sogar +10. Wer die Woche gewinnt, bekommt einen Diamanten.</div></div>
    ${nav('league')}
  </div>`;
}

function view() {
  switch (S.screen) {
    case 'welcome': return vWelcome();
    case 'edit': return vEdit();
    case 'home': return vHome();
    case 'lesson': return vLesson();
    case 'result': return vResult();
    case 'league': return vLeague();
    case 'badges': return vBadges();
    case 'family': return vFamily();
    default: return vProfiles();
  }
}

// Neuzeichnen nach Meldungen der Synchronisierung: immer erst nach der laufenden Aktion,
// damit kein halb fertiger Zustand gezeichnet wird, und nicht während jemand tippt.
let softTimer = null;
function softRender() {
  if (softTimer) return;
  softTimer = setTimeout(() => {
    softTimer = null;
    const a = document.activeElement;
    if (a && a.tagName === 'INPUT') return;
    render();
  }, 0);
}

function render() {
  const app = document.getElementById('app');
  const scroller = app.querySelector('.scroll');
  const keep = S.keepScroll && scroller ? scroller.scrollTop : 0;
  app.innerHTML = view() + (S.toast ? `<div class="toast" role="status">${esc(S.toast)}</div>` : '');
  if (S.keepScroll) { const s = app.querySelector('.scroll'); if (s) s.scrollTop = keep; }
  S.keepScroll = false;
  const ans = document.getElementById('answer');
  if (ans && !ans.readOnly) {
    ans.focus({ preventScroll: true });
    const pos = S.caret ?? ans.value.length;
    try { ans.setSelectionRange(pos, pos); } catch (e) { /* ältere Browser */ }
  }
  S.caret = null;
}

/* ---------------- Aktionen ---------------- */

function startLesson(topicIdx, level) {
  const p = me();
  const t = courseOf(p).topics[topicIdx];
  const queue = makeLesson(t.gen, level, LESSON_SIZE);
  S.lesson = { topicIdx, level, queue, pos: 0, total: queue.length, solved: 0, firstOk: 0, sel: null, input: '', checked: false, ok: false };
  S.sheet = null;
  S.screen = 'lesson';
}

// Zahl anzeigen: Tausender gruppieren, echtes Minuszeichen
function showNum(s) {
  const neg = s.startsWith('-');
  const [i, f] = (neg ? s.slice(1) : s).split(',');
  return `${neg ? '−' : ''}${fmt(i)}${f !== undefined ? `,${f}` : ''}`;
}
const toNum = (s) => Number(String(s).replace(',', '.'));

// Texteingaben vergleichen: Groß/klein, Leerzeichen, Apostroph und Satzzeichen am Ende egal
const normText = (s) => String(s).toLowerCase().replace(/[’`´]/g, "'").replace(/\u00A0/g, ' ').replace(/\s+/g, ' ')
  .replace(/\s*'\s*/g, "'").replace(/[.!?]+$/, '').trim();
const noAccents = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe');

function check() {
  const L = S.lesson;
  if (L.checked) return;
  const q = L.queue[L.pos];
  const a = q.type === 'num' || q.type === 'text' ? L.input : L.sel !== null ? q.options[L.sel] : '';
  if (String(a).trim() === '') return;
  if (q.type === 'num' && !/\d/.test(a)) return;
  L.accent = false;
  if (q.type === 'text') {
    const given = normText(a);
    const list = (q.answers || [q.answer]).map(normText);
    L.ok = list.includes(given);
    if (!L.ok && list.map(noAccents).includes(noAccents(given))) { L.ok = true; L.accent = true; }
  } else L.ok = q.type === 'num' ? Math.abs(toNum(a) - toNum(q.answer)) <= (q.tol || 0) + 1e-9 : a === q.answer;
  L.checked = true;
  if (L.ok) {
    L.solved++;
    if (!q.retry) L.firstOk++;
  } else if (!q.retry) {
    const copy = { ...q, retry: true };
    if (copy.options) copy.options = copy.options.slice().sort(() => Math.random() - 0.5);
    L.queue.push(copy);
  }
}

function next() {
  const L = S.lesson;
  L.pos++;
  L.sel = null; L.input = ''; L.checked = false; L.ok = false; L.accent = false;
  if (L.pos < L.queue.length) return;
  const p = me();
  const course = courseOf(p);
  const t = course.topics[L.topicIdx];
  const passed = L.firstOk >= L.total - 2;
  const before = p;
  const evId = store.addLesson(S.data, p.id, courseKey(p), t.id, L.level, passed, L.firstOk, L.total);
  const after = me();
  const pts = after.points[evId];
  const earned = pts.base + pts.boost + pts.bonus;
  const had = new Set(before.badges.filter((b) => b.reached).map((b) => b.id));
  const celebrate = {
    goal: before.todayXp < DAILY_GOAL && after.todayXp >= DAILY_GOAL,
    badges: after.badges.filter((b) => b.reached && !had.has(b.id)),
  };
  const medals = [0, 1, 2].map((k) => store.medal(after, courseKey(after), t.id, k));
  const upgraded = medals[L.level] > store.medal(before, courseKey(before), t.id, L.level);
  S.result = { topicIdx: L.topicIdx, level: L.level, title: t.title, passed, earned, pts, celebrate, firstOk: L.firstOk, total: L.total,
    stars: store.stars(after, courseKey(after), t.id), medals, upgraded, streak: after.streak };
  S.lesson = null;
  S.screen = 'result';
  persist();
}

function pressKey(k) {
  const L = S.lesson;
  if (!L || L.checked) return;
  const s = L.input;
  const q = L.queue[L.pos];
  if (k === 'C') L.input = '';
  else if (k === 'del') L.input = s.slice(0, -1);
  else if (k === '-') L.input = s.startsWith('-') ? s.slice(1) : `-${s}`;
  else if (k === ',') { if (!s.includes(',')) L.input = /\d$/.test(s) ? `${s},` : `${s}0,`; }
  else if (s.replace(/[-,]/g, '').length >= (q.ext ? 10 : 7)) return;
  else if (k === '0' && /^-?0$/.test(s)) return;
  else if (!q.ext && k === '0' && s === '') return;
  else L.input = /^-?0$/.test(s) ? s.slice(0, -1) + k : s + k;
}

const actions = {
  'new-profile': () => { S.form = { id: null, name: '', grade: 4, subject: 'mathe', color: COLORS[profiles().length % COLORS.length] }; S.back = S.screen; S.screen = 'edit'; },
  'edit-profile': (id) => { const p = S.data.profiles[id]; S.form = { id, name: p.name, grade: p.grade, subject: p.subject || 'mathe', color: p.color }; S.back = S.screen; S.screen = 'edit'; },
  'cancel-edit': () => { S.screen = profiles().length ? (S.back === 'home' && me() ? 'home' : 'profiles') : 'welcome'; },
  'form-grade': (n) => { S.form.grade = Number(n); const subs = subjectsForGrade(S.form.grade); if (subs.length && !subs.includes(S.form.subject)) S.form.subject = subs[0]; },
  'form-subject': (x) => { S.form.subject = x; },
  'form-color': (c) => { S.form.color = c; },
  'save-profile': () => {
    const name = S.form.name.trim();
    if (!name) { toast('Bitte einen Namen eingeben.'); return; }
    if (S.form.id) store.updateProfile(S.data, S.form.id, { name, grade: S.form.grade, subject: S.form.subject, color: S.form.color });
    else { const id = store.createProfile(S.data, name, S.form.grade, S.form.color); S.data.profiles[id].subject = S.form.subject; }
    persist();
    S.screen = S.back === 'home' && me() ? 'home' : 'profiles';
  },
  'delete-profile': () => {
    const p = S.data.profiles[S.form.id];
    const where = S.sync.email ? ' auf allen verbundenen Geräten' : '';
    if (!window.confirm(`Profil „${p.name}“ mit allem Lernstand${where} löschen? Das kann nicht rückgängig gemacht werden.`)) return;
    store.deleteProfile(S.data, p.id);
    persist();
    S.screen = profiles().length ? 'profiles' : 'welcome';
  },
  'pick-profile': (id) => { S.data.activeId = id; persist(); S.screen = 'home'; S.sheet = null; },
  lastweek: () => { setTimeout(() => document.getElementById('lastweek')?.scrollIntoView({ behavior: 'smooth' }), 0); },
  go: (screen) => { if (['home', 'league', 'badges'].includes(screen) && !me()) screen = 'profiles'; S.screen = screen; S.sheet = null; },
  'open-topic': (i) => { S.sheet = Number(i); S.keepScroll = true; },
  'close-sheet': () => { S.sheet = null; S.subjSheet = false; S.keepScroll = true; },
  start: (arg) => { const [t, l] = arg.split(':').map(Number); startLesson(t, l); },
  pick: (k) => { if (!S.lesson.checked) S.lesson.sel = Number(k); },
  key: (k) => pressKey(k),
  check: () => check(),
  next: () => next(),
  family: () => { S.back = S.screen; S.screen = 'family'; S.login.msg = null; },
  'close-family': () => { S.screen = profiles().length ? (S.back === 'home' && me() ? 'home' : 'profiles') : 'welcome'; },
  'sign-in': async () => {
    if (S.login.busy) return;
    S.login.busy = true; S.login.msg = null;
    render();
    const err = await sync.signIn(S.login.email, S.login.pw);
    S.login.busy = false; S.login.msg = err;
    if (!err) S.login.pw = '';
    render();
  },
  'sign-out': async () => {
    if (!window.confirm('Dieses Gerät abmelden? Der Lernstand bleibt auf dem Gerät gespeichert.')) return;
    await sync.signOut();
    render();
  },
  'reset-pw': async () => {
    if (!S.login.email.trim()) { S.login.msg = 'Bitte zuerst oben die E-Mail eintragen.'; render(); return; }
    const err = await sync.reset(S.login.email);
    S.login.msg = err || 'Wir haben dir eine E-Mail zum Zurücksetzen des Passworts geschickt.';
    render();
  },
  buy: (id) => {
    const p = me();
    const it = store.SHOP[id];
    if (p.diamonds < it.cost) { S.keepScroll = true; toast(`Dafür brauchst du ${it.cost} Diamanten. Du hast ${p.diamonds}.`); return; }
    if (!window.confirm(`${it.title} für ${it.cost} Diamanten kaufen?`)) return;
    store.addPurchase(S.data, p.id, id);
    persist();
    S.keepScroll = true;
  },
  accent: (c) => {
    const L = S.lesson;
    if (!L || L.checked) return;
    const el = document.getElementById('answer');
    const pos = el && el.selectionStart != null ? el.selectionStart : L.input.length;
    const end = el && el.selectionEnd != null ? el.selectionEnd : pos;
    L.input = L.input.slice(0, pos) + c + L.input.slice(end);
    S.caret = pos + c.length;
  },
  'subject-sheet': () => { S.subjSheet = true; S.keepScroll = true; },
  'set-subject': (x) => { const p = me(); if (p && (p.subject || 'mathe') !== x) { store.updateProfile(S.data, p.id, { subject: x }); persist(); } S.subjSheet = false; S.sheet = null; },
  'quit-lesson': () => { S.lesson = null; S.screen = 'home'; },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const fn = actions[el.dataset.act];
  if (!fn) return;
  fn(el.dataset.arg);
  render();
});

document.addEventListener('input', (e) => {
  const k = e.target.dataset.input;
  if (k === 'name' && S.form) S.form.name = e.target.value;
  if (k === 'email') S.login.email = e.target.value;
  if (k === 'pw') S.login.pw = e.target.value;
  if (k === 'answer' && S.lesson && !S.lesson.checked) {
    const had = S.lesson.input.trim() !== '';
    S.lesson.input = e.target.value;
    // Prüfen-Knopf freischalten, ohne das Eingabefeld neu zu zeichnen
    if (had !== (S.lesson.input.trim() !== '')) { const b = document.querySelector('[data-act=check]'); if (b) b.className = `b3d ${S.lesson.input.trim() ? 'green' : 'off'}`; }
  }
});

// Tastatur (z. B. iPad mit Tastatur)
document.addEventListener('keydown', (e) => {
  if (S.screen !== 'lesson' || !S.lesson) return;
  const L = S.lesson;
  const q = L.queue[L.pos];
  if (e.key === 'Enter') { e.preventDefault(); L.checked ? next() : check(); render(); return; }
  if (q.type === 'text') return;
  if (q.type === 'num') {
    if (/^\d$/.test(e.key)) pressKey(e.key);
    else if (e.key === 'Backspace') pressKey('del');
    else if (q.ext && (e.key === ',' || e.key === '.')) pressKey(',');
    else if (q.ext && e.key === '-') pressKey('-');
    else return;
  } else if (/^[1-4]$/.test(e.key) && Number(e.key) <= q.options.length && !L.checked) {
    L.sel = Number(e.key) - 1;
  } else return;
  render();
});

render();

if (FIREBASE_CONFIG) {
  const boot = () => loadFirebase(FIREBASE_CONFIG)
    .then((fb) => sync.start(fb))
    .catch((e) => {
      console.warn('Firebase nicht geladen', e);
      sync.unavailable(e);
      window.addEventListener('online', boot, { once: true });
    });
  boot();
}

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
