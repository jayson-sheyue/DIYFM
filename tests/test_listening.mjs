import test from 'node:test';
import assert from 'node:assert/strict';
import { clockTime, channelTone, queueNeighbour, libraryCards } from '../static/listening.mjs';
const h=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const helpers={h,tr:(s,args)=>s==='\u007b0\u007d 集可听'?`${args[0]} 集可听`:s,icon:()=>'<svg></svg>',generating:()=>false};
test('listening clock handles unavailable metadata, minute boundaries and precise seek values',()=>{
  for(const value of [undefined,NaN,Infinity,-2])assert.equal(clockTime(value),'0:00');
  assert.equal(clockTime(59.9),'0:59');assert.equal(clockTime(60),'1:00');assert.equal(clockTime(3605),'60:05');
});
test('queue neighbours stay in the playing channel and ignore failed, missing-audio and generating episodes',()=>{
  const shows=[{id:'a',episodes:[{id:'a1',status:'ready',url:'blob:a1'},{id:'bad',status:'failed',url:'blob:bad'},{id:'busy',status:'generating'},{id:'missing',status:'ready'},{id:'a2',status:'ready',url:'blob:a2'}]},{id:'b',episodes:[{id:'b1',status:'ready',url:'blob:b1'}]}];
  assert.equal(queueNeighbour(shows,'a1',1).id,'a2');assert.equal(queueNeighbour(shows,'a1',-1).id,'a2');assert.equal(queueNeighbour(shows,'a2',1).id,'a1');
  assert.equal(queueNeighbour(shows,'b1',1),null);assert.equal(queueNeighbour(shows,'preview',1),null);
});
test('library search preserves content text, escapes imported markup, counts only completed episodes and has recoverable empty states',()=>{
  const shows=[{id:'show_1',title:'<script>Late letters</script>',language:'en',episodes:[{status:'ready'},{status:'failed'}]},{id:'show_2',title:'夜の便り',language:'ja',episodes:[]}];
  const english=libraryCards(shows,{...helpers,query:'LATE'});
  assert.match(english,/&lt;script&gt;Late letters/);assert.doesNotMatch(english,/<script>/);assert.match(english,/1 集可听/);assert.doesNotMatch(english,/夜の便り/);
  assert.match(libraryCards(shows,{...helpers,query:'夜'}),/夜の便り/);
  assert.match(libraryCards(shows,{...helpers,query:'absent'}),/换个关键词/);
  assert.match(libraryCards([],helpers),/data-library-discover/);
  assert.equal(channelTone('saved-id'),channelTone('saved-id'));assert.ok(channelTone('夜の便り')>=0&&channelTone('夜の便り')<4);
});

test('listening CTA uses playback wording in every interface language',async()=>{
  const {createI18n}=await import('../static/i18n.mjs');const ui=createI18n();ui.setLocale('ja');
  assert.equal(ui.t('开始收听'),'聴きはじめる');ui.setLocale('en');assert.equal(ui.t('开始收听'),'Start listening');
});
