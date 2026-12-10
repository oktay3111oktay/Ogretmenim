/* V6.51.9: Ana sayfa GDS etiketi ve cihazlar arası günlük çalışma sayacı. */
(() => {
  'use strict';
  const FIELD = 'dailyStudyV6519';
  const DEVICE_KEY = 'duru_sync_device_v646';
  const pad = value => String(value).padStart(2, '0');
  const dayKey = (date = new Date()) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const nowIso = () => new Date().toISOString();
  const makeId = () => globalThis.crypto?.randomUUID?.() || `daily-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const deviceId = () => {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id) {
      id = makeId();
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  };

  function ensureToday(save = false) {
    const today = dayKey();
    const old = state[FIELD] && typeof state[FIELD] === 'object' ? state[FIELD] : {};
    if (old.day !== today) {
      if(old.day){
        state.learningArchiveV6663=state.learningArchiveV6663||{};
        for(const [device,segment] of Object.entries(old.segments||{})){
          const id='daily-summary-'+old.day+'-'+device+'-'+(segment.updatedAt||old.updatedAt||'legacy');
          if(!state.learningArchiveV6663[id])state.learningArchiveV6663[id]={id,at:nowIso(),type:'daily.summary',day:old.day,device,segment:JSON.parse(JSON.stringify(segment))};
        }
      }
      const active = old.active === true;
      state[FIELD] = {day: today, active, startedAt: active ? nowIso() : null, stoppedAt: null, updatedAt: nowIso(), segments: {}};
      if (save) persist();
    } else {
      old.segments = old.segments && typeof old.segments === 'object' ? old.segments : {};
      old.active = old.active === true;
      state[FIELD] = old;
    }
    return state[FIELD];
  }

  function recordAnswer(question, selected, phase) {
    const daily = ensureToday(true);
    if (!daily.active || !question || selected == null) return;
    const id = deviceId(), courseName = String(question.c || question.sourceCourseId || course || 'Diğer');
    const segment = daily.segments[id] && daily.segments[id].day === daily.day
      ? daily.segments[id]
      : {day: daily.day, total: 0, correct: 0, wrong: 0, byCourse: {}, wrongDetails: [], updatedAt: ''};
    segment.wrongDetails = Array.isArray(segment.wrongDetails) ? segment.wrongDetails : [];
    const correct = String(selected) === String(question.answer);
    segment.total = Number(segment.total || 0) + 1;
    segment.correct = Number(segment.correct || 0) + (correct ? 1 : 0);
    segment.wrong = Number(segment.wrong || 0) + (correct ? 0 : 1);
    const row = segment.byCourse[courseName] || {total: 0, correct: 0, wrong: 0};
    row.total += 1;
    row.correct += correct ? 1 : 0;
    row.wrong += correct ? 0 : 1;
    segment.byCourse[courseName] = row;
    if (!correct) {
      const topicIndex = Number.isInteger(Number(question.t)) ? Number(question.t) : Number(topic);
      segment.wrongDetails.push({
        id: makeId(), loggedAt: nowIso(), course: courseName, topicIndex, questionId: String(question.id||''), question: JSON.parse(JSON.stringify(question)),
        topic: topics?.[courseName]?.[topicIndex]?.[0] || `Konu ${topicIndex + 1}`,
        test: session?.kind === 'school' ? 'Okul Testi' : session?.kind === 'extra' ? 'Ekstra Test' : session?.kind === 'repeat' ? 'GTT' : 'Konu Testi',
        phase: String(phase || ''), prompt: String(question.prompt || ''),
        options: Array.isArray(question.options) ? question.options.map(String) : [],
        chosen: String(selected), answer: String(question.answer || ''), explain: String(question.explain || ''),
        visualUrl: String(question.visualUrl || ''), sourceLabel: String(question.sourceLabel || question.privateSource?.label || '')
      });
    }
    segment.updatedAt = nowIso();
    segment.lastPhase = phase;
    daily.segments[id] = segment;
    daily.updatedAt = segment.updatedAt;
    persist();
  }

  function summary() {
    const daily = ensureToday(true), result = {total: 0, correct: 0, wrong: 0, byCourse: {}, wrongDetails: []};
    Object.values(daily.segments || {}).filter(segment => segment?.day === daily.day).forEach(segment => {
      result.total += Number(segment.total || 0);
      result.correct += Number(segment.correct || 0);
      result.wrong += Number(segment.wrong || 0);
      Object.entries(segment.byCourse || {}).forEach(([name, values]) => {
        const row = result.byCourse[name] || {total: 0, correct: 0, wrong: 0};
        row.total += Number(values.total || 0);
        row.correct += Number(values.correct || 0);
        row.wrong += Number(values.wrong || 0);
        result.byCourse[name] = row;
      });
      result.wrongDetails.push(...(Array.isArray(segment.wrongDetails) ? segment.wrongDetails : []));
    });
    result.wrongDetails.sort((a, b) => String(a.loggedAt).localeCompare(String(b.loggedAt)));
    if (result.wrongDetails.length !== result.wrong) result.wrong = result.wrongDetails.length;
    return {daily, ...result};
  }

  function statsMarkup() {
    const data=summary(),known=(courses||[]).map(item=>item[0]);
    const names=[...known.filter(name=>data.byCourse[name]),...Object.keys(data.byCourse).filter(name=>!known.includes(name))];
    const rows=names.map(name=>{
      const r=data.byCourse[name],icon=(courses||[]).find(item=>item[0]===name)?.[1]||'📘';
      return '<tr><th scope="row">'+esc(icon+' '+(typeof displayName==='function'?displayName(name):name))+'</th><td>'+r.total+'</td><td class="daily-correct-v6519">'+r.correct+'</td><td class="daily-wrong-v6519"><button type="button" class="daily-count-wrong-v6666" data-course="'+esc(name)+'" onclick="openDailyWrongsV6520(this.dataset.course)" '+(r.wrong?'':'disabled')+'>'+r.wrong+'</button></td></tr>';
    }).join('');
    const count=dailyWrongPool().length;
    return '<div class="row between"><h3 style="margin:0 0 8px">Günlük Çalışma</h3><small>Bugün</small></div><div class="daily-summary-v6519"><div><b>'+data.total+'</b><span>Toplam</span></div><div class="daily-correct-v6519"><b>'+data.correct+'</b><span>Doğru</span></div><button type="button" class="daily-wrong-v6519 daily-wrong-button-v6520" onclick="openDailyWrongsV6520()" '+(data.wrong?'':'disabled')+'><b>'+data.wrong+'</b><span>Yanlış · Gör</span></button></div><div class="daily-table-wrap-v6666"><table class="daily-table-v6666"><colgroup><col style="width:40%"><col style="width:20%"><col style="width:20%"><col style="width:20%"></colgroup><thead><tr><th>Ders</th><th>Soru</th><th>Doğru</th><th>Yanlış</th></tr></thead><tbody>'+rows+'</tbody><tfoot><tr><th>Toplam</th><td>'+data.total+'</td><td class="daily-correct-v6519">'+data.correct+'</td><td class="daily-wrong-v6519">'+data.wrong+'</td></tr></tfoot></table></div>'+(names.length?'':'<p class="muted">Başla düğmesine bastıktan sonra çözülen sorular burada görünecek.</p>')+'<div class="daily-actions-v6666"><button type="button" onclick="openDailyWrongsV6520()" '+(data.wrong?'':'disabled')+'>🔍 Yanlış soruları göster</button><button type="button" class="primary" id="daily-gtt-v6666" onclick="startDailyWrongGttV6666()" '+(count?'':'disabled')+'>🧠 Yanlışlardan GTT oluştur ('+count+')</button></div>';
  }

  function dailyWrongPool(scope=''){
    const out=new Map();
    for(const row of summary().wrongDetails){
      if(scope&&row.course!==scope)continue;
      const c=row.course,raw=row.question||{};
      const t=Number.isInteger(row.topicIndex)?row.topicIndex:Number.isInteger(raw.t)?raw.t:(topics[c]||[]).findIndex(x=>x[0]===row.topic);
      if(!topics[c]?.[t]||!Array.isArray(row.options)||row.options.length<2||!row.options.includes(row.answer)||!row.prompt)continue;
      const q={...raw,c,t,sourceCourseId:raw.sourceCourseId||c,sourceTopicId:raw.sourceTopicId??t,prompt:row.prompt,options:[...row.options],answer:row.answer,explain:row.explain||'',visualUrl:row.visualUrl||'',sourceLabel:row.sourceLabel||''};
      const id=String(row.questionId||raw.id||window.__DURU_V651_TEST__?.questionId?.(q)||[c,t,q.prompt,q.answer].join('|'));
      q.id=id;out.set(id,q);
    }
    return [...out.values()];
  }
  window.startDailyWrongGttV6666=function(scope=''){
    const pool=dailyWrongPool(scope);if(!pool.length){alert('Bugün bu seçim için kullanılabilir yanlış soru yok.');return false;}
    const flow=window.__DURU_V6521_TEST_FLOW__,today=dayKey();
    flow?.stashPending?.();flow?.stashActive?.();
    const paused=Object.entries(state.optionalRetrySessionsV6516||{}).find(([,r])=>r?.session?._dailyWrongDayV6666===today&&r.session._dailyWrongCourseV6666===scope);
    if(paused){const [key,record]=paused;delete state.optionalRetrySessionsV6516[key];localStorage.setItem('duru_teacher_active_test_v617',JSON.stringify(record));persist();document.getElementById('daily-wrongs-modal-v6520')?.remove();return resumeSavedTestV617();}
    const picked=pool.slice(0,10);
    if(pool.length>10){const cursors=state.dailyWrongCursorV6666||(state.dailyWrongCursorV6666={}),key=today+'|'+scope,cursor=Number(cursors[key]||0)%pool.length;picked.splice(0,picked.length,...Array.from({length:10},(_,i)=>pool[(cursor+i)%pool.length]));cursors[key]=(cursor+10)%pool.length;persist();}
    document.getElementById('daily-wrongs-modal-v6520')?.remove();
    course=scope||'GTT Genel';topic=picked[0].t;
    const keys=[...new Set(picked.map(q=>q.c+'|'+q.t))],previous=session;
    window.__DURU_QA_WRONG_REPLAY__=true;try{startSession(picked,new Set(picked.map(q=>q.c)).size>1?'general':'repeat',keys);}finally{window.__DURU_QA_WRONG_REPLAY__=false;}
    if(!session||session===previous||!session.qs?.length)return false;
    session.kind='repeat';session._wrongOnlyV651=true;session._wrongScopeV651=scope;session._dailyWrongDayV6666=today;session._dailyWrongCourseV6666=scope;session._wrongGttRunIdV6519=makeId();
    persist();if(typeof recordTestV617==='function')recordTestV617('question');question();return true;
  };
  function wrongMarkup(scope='') {
    const data = summary();data.wrongDetails=data.wrongDetails.filter(row=>!scope||row.course===scope);
    if (!data.wrongDetails.length) return '<p class="muted">Bugün kaydedilmiş yanlış cevap yok.</p>';
    return data.wrongDetails.map((row, index) => `<article class="daily-wrong-card-v6520"><div class="row between"><strong>${esc(row.course)} · ${esc(row.topic)}</strong><span>${index + 1}/${data.wrongDetails.length}</span></div><p class="muted">${esc(row.test)}</p><h3>${esc(row.prompt)}</h3>${row.visualUrl ? `<img src="${esc(row.visualUrl)}" alt="${esc(row.sourceLabel || 'Sorunun kaynak görseli')}">` : ''}<ol type="A">${row.options.map(option => `<li class="${option === row.answer ? 'daily-answer-correct-v6520' : option === row.chosen ? 'daily-answer-wrong-v6520' : ''}">${esc(option)}</li>`).join('')}</ol><p class="daily-answer-wrong-v6520"><b>Verilen cevap:</b> ${esc(row.chosen)}</p><p class="daily-answer-correct-v6520"><b>Doğru cevap:</b> ${esc(row.answer)}</p>${row.explain ? `<p><b>Açıklama:</b> ${esc(row.explain)}</p>` : ''}</article>`).join('');
  }

  window.openDailyWrongsV6520 = function(scope='') {
    document.getElementById('daily-wrongs-modal-v6520')?.remove();
    const modal = document.createElement('div');
    modal.id = 'daily-wrongs-modal-v6520';
    modal.className = 'daily-wrongs-modal-v6520';
    modal.innerHTML = `<div class="daily-wrongs-inner-v6520" role="dialog" aria-modal="true" aria-label="Bugünün yanlış cevapları"><div class="row between"><h2>Bugünün yanlış cevapları</h2><button type="button">✕ Kapat</button></div><p class="muted">${scope?esc(scope)+' · ':''}Yalnızca bugünün yanlışları gösterilir. Geçmiş kayıtlar arşivde korunur.</p><button type="button" class="primary" data-course="${esc(scope)}" onclick="startDailyWrongGttV6666(this.dataset.course)" ${dailyWrongPool(scope).length?'':'disabled'}>🧠 Yanlışlardan GTT oluştur (${dailyWrongPool(scope).length})</button>${wrongMarkup(scope)}</div>`;
    modal.querySelector('button').onclick = () => modal.remove();
    document.body.appendChild(modal);
  };

  function updateHome() {
    if (typeof view !== 'undefined' && view !== 'home') return;
    const gds = document.querySelector('.teacher-gtt-card');
    if (gds && !gds.dataset.gdsV6519) {
      gds.dataset.gdsV6519 = '1';
      gds.innerHTML = '<span>🧠</span>GDS<div class="muted small">Genel Değerlendirme Sınavı</div>';
    }

    const hero = document.querySelector('.teacher-home-hero');
    const avatarBox = hero?.children?.[1];
    if (avatarBox) {
      let toggle = document.getElementById('daily-toggle-v6519');
      if (!toggle) {
        toggle = document.createElement('button');
        toggle.id = 'daily-toggle-v6519';
        toggle.type = 'button';
        toggle.onclick = () => window.toggleDailyStudyV6519();
        const mood = avatarBox.querySelector('.home-mood-label');
        if (mood) mood.insertAdjacentElement('afterend', toggle); else avatarBox.prepend(toggle);
      }
      const daily = ensureToday(true);
      toggle.className = `daily-toggle-v6519 ${daily.active ? 'active' : ''}`;
      toggle.textContent = daily.active ? 'Bitir' : 'Başla';
      toggle.setAttribute('aria-pressed', String(daily.active));
      toggle.setAttribute('aria-label', daily.active ? 'Günlük soru kaydını bitir' : 'Günlük soru kaydını başlat');
    }

    const toolsHeading = [...document.querySelectorAll('#app h2')].find(node => /Araçlar/.test(node.textContent || ''));
    const toolsCard = toolsHeading?.parentElement, actions = toolsCard?.querySelector('.teacher-parent-actions');
    if (toolsCard && actions) {
      let button = document.getElementById('daily-tool-v6519');
      if (!button) {
        button = document.createElement('button');
        button.id = 'daily-tool-v6519';
        button.type = 'button';
        button.className = 'daily-tool-v6519';
        button.textContent = 'Günlük Çalışma';
        button.onclick = () => window.openDailyStudyV6519();
        actions.appendChild(button);
      }
      let panel = document.getElementById('daily-panel-v6519');
      if (!panel) {
        panel = document.createElement('section');
        panel.id = 'daily-panel-v6519';
        panel.className = 'daily-panel-v6519';
        panel.hidden = true;
        actions.insertAdjacentElement('afterend', panel);
      }
      panel.innerHTML = statsMarkup();
    }
  }

  window.toggleDailyStudyV6519 = function() {
    const daily = ensureToday(true);
    daily.active = !daily.active;
    if (daily.active) daily.startedAt = nowIso(); else daily.stoppedAt = nowIso();
    daily.updatedAt = nowIso();
    persist();
    updateHome();
  };

  window.openDailyStudyV6519 = function() {
    const panel = document.getElementById('daily-panel-v6519');
    if (!panel) return;
    panel.innerHTML = statsMarkup();
    panel.hidden = !panel.hidden;
  };

  const nextBefore = window.nextQuestion;
  if (typeof nextBefore === 'function') window.nextQuestion = nextQuestion = function() {
    if (chosenAnswer !== null && session?.qs?.[session.idx]) recordAnswer(session.qs[session.idx], chosenAnswer, 'test');
    return nextBefore.apply(this, arguments);
  };

  const repairBefore = window.repairChoose;
  if (typeof repairBefore === 'function') window.repairChoose = repairChoose = function(index) {
    const question = session?.pending?.[0], selected = question?.options?.[index];
    if (question && selected != null) recordAnswer(question, selected, 'repair');
    return repairBefore.apply(this, arguments);
  };

  const homeBefore = window.home;
  if (typeof homeBefore === 'function') window.home = home = function() {
    const result = homeBefore.apply(this, arguments);
    updateHome();
    setTimeout(updateHome, 0);
    return result;
  };

  const style=document.createElement('style');
  style.textContent='.daily-table-wrap-v6666{width:100%;margin:14px 0;overflow:hidden}.daily-table-v6666{width:100%;table-layout:fixed;border-collapse:collapse;font-size:clamp(11px,3.2vw,14px);font-variant-numeric:tabular-nums}.daily-table-v6666 th,.daily-table-v6666 td{padding:10px 3px;text-align:center;vertical-align:middle;border-bottom:1px solid #8193ad44;overflow-wrap:anywhere}.daily-table-v6666 th:first-child{text-align:left;padding-left:4px}.daily-table-v6666 td+td,.daily-table-v6666 thead th+th{border-left:1px solid #8193ad33}.daily-table-v6666 tfoot{font-weight:800;background:#ffffff0b}.daily-count-wrong-v6666{padding:3px 0!important;min-width:28px;background:transparent!important;color:inherit!important;text-decoration:underline;box-shadow:none!important}.daily-count-wrong-v6666:disabled{text-decoration:none;opacity:1}.daily-actions-v6666{display:grid;gap:8px}.daily-actions-v6666 button{width:100%;text-align:center}.daily-panel-v6519 .daily-summary-v6519>div,.daily-panel-v6519 .daily-summary-v6519>button{min-width:0;padding:10px 3px}.daily-panel-v6519 .daily-summary-v6519 span{font-size:clamp(10px,3vw,13px);text-align:center}.dark .daily-table-v6666{color:#edf2ff}';document.head.append(style);
  ensureToday(true);
  if (typeof view !== 'undefined' && view === 'home') updateHome();
  setInterval(() => {
    const before = state[FIELD]?.day;
    ensureToday(true);
    if (before !== state[FIELD]?.day && typeof view !== 'undefined' && view === 'home') updateHome();
  }, 30000);

  window.__DURU_DAILY_V6519_TEST__ = {dayKey, ensureToday, recordAnswer, summary, updateHome, wrongMarkup, dailyWrongPool};
})();
