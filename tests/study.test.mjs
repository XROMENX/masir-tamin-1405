import test from 'node:test';
import assert from 'node:assert/strict';
import {subjects,topics} from '../study/curriculum.js';
import {maps,plan,sources} from '../study/guide.js';
import {branches,comparisons,visualCases} from '../study/visuals.js';
import {bank,topicIndex,questionIndex,subjectIndex,minutesTotal,score,makeExam,reviewQueue,logRecall,emptyState,migrate,drillChoices,planDay} from '../study/model.js';

test('official weights, planned topics, source references and bank integrity',()=>{
  assert.equal(subjects.length,13);
  assert.equal(subjects.filter(s=>s.group==='specialty').reduce((n,s)=>n+s.weight,0),70);
  assert.equal(subjects.filter(s=>s.group==='general').reduce((n,s)=>n+s.weight,0),30);
  assert.equal(plan.length,17);
  assert.equal(minutesTotal,3780);
  assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);
  const planned=new Set();
  for (const [minutes,,,keys] of plan) {
    const ids=keys.split(' ');
    let estimated=0;
    for (const id of ids) {
      if (['#exam','#review'].includes(id)) continue;
      assert(topicIndex.has(id),id);
      planned.add(id);
      estimated+=topicIndex.get(id).minutes;
    }
    assert(estimated<=minutes);
  }
  for(const t of topics) {
    assert(planned.has(t.id),t.id);
    assert(subjectIndex.has(t.subject),t.id);
    assert(sources[t.source],t.id);
    assert(t.goal && t.text && t.example && t.trap && t.locator);
    assert(t.questions.length);
  }
  for(const q of bank) {
    assert.equal(q.options.length,4,q.id);
    assert.equal(new Set(q.options).size,4,q.id);
    assert(q.options.every(Boolean),q.id);
    assert(q.options.includes(q.answer),q.id);
    assert.deepEqual(drillChoices(q).sort(),[...q.options].sort());
    assert(q.why,q.id);
  }
  for(const id of [...maps.flatMap(m=>m.nodes.map(([id])=>id)),...branches.flatMap(b=>b[2]),...Object.keys(comparisons),...Object.keys(visualCases)]) {
    assert(topicIndex.has(id),id);
  }
});

test('balanced tests, distinct questions and the one-third penalty',()=>{
  for(let i=0;i<20;i++) {
    for(const mode of ['mixed','diagnostic']) {
      const exam=makeExam(mode);
      assert.equal(new Set(exam.ids).size,mode==='mixed'?50:26);
      const specialized=exam.ids.filter(id=>subjectIndex.get(questionIndex.get(id).subject).group==='specialty').length;
      assert.equal(specialized,mode==='mixed'?35:10);
      assert.equal(new Set(exam.ids.map(id=>questionIndex.get(id).subject)).size,13);
      const [a,b]=exam.ids;
      exam.answers[a]=questionIndex.get(a).answer;
      exam.answers[b]=questionIndex.get(b).options.find(option=>option!==questionIndex.get(b).answer);
      const result=score(exam);
      assert.equal(result.correct,1);
      assert.equal(result.wrong,1);
      assert.equal(result.blank,exam.ids.length-2);
      assert(Math.abs(result.grade-100*(1-1/3)/exam.ids.length)<1e-8);
      assert.deepEqual(migrate({...emptyState(),exam}).exam,exam);
    }
  }
});

test('missed and guessed answers return; honest recall advances the interval',()=>{
  const state=emptyState();
  const id=bank[0].id;
  logRecall(state,id,'guess',0);
  assert.equal(reviewQueue(state,'weak',0)[0].id,id);
  assert.equal(reviewQueue(state,'due',299999).length,0);
  assert.equal(reviewQueue(state,'due',300000)[0].id,id);
  logRecall(state,id,'ok',300000);
  assert.equal(reviewQueue(state,'weak',300000).length,0);
  assert.equal(state.recall[id].due,86700000);
  logRecall(state,id,'ok',86700000);
  assert.equal(state.recall[id].due,345900000);
});

test('older progress stays recoverable and matching missed items enter review',()=>{
  const previous={done:{'1-2':true},read:{records:true},mastered:{'terms-0':true},history:{'records-2':{last:'wrong'}},results:[],exam:'2027-01-15'};
  const state=migrate(previous);
  assert.equal(state.target,previous.exam);
  assert.deepEqual(state.previous,previous);
  assert.equal(state.recall['records-2'].mark,'wrong');
  assert.equal(state.recall['terms-0'].level,1);
  assert.equal(Object.keys(state.studied).length,0);
  assert.equal(planDay(state,new Date('2026-12-27T23:00:00Z')),1);
  assert.throws(()=>migrate({version:1}));
});
