import {readFileSync} from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const config=readFileSync('projects.js','utf8'),html=readFileSync('index.html','utf8'),app=readFileSync('app.js','utf8');
const {PROJECTS,RELATIONS,CATEGORIES}=vm.runInNewContext(config+'\n({PROJECTS,RELATIONS,CATEGORIES})');
const checks=[
 ['項目数',()=>assert.equal(PROJECTS.length,5)],
 ['ID一意',()=>assert.equal(new Set(PROJECTS.map(p=>p.id)).size,PROJECTS.length)],
 ['カテゴリ一致',()=>assert.ok(PROJECTS.every(p=>Object.hasOwn(CATEGORIES,p.category)))],
 ['関連ID存在',()=>assert.ok(RELATIONS.every(([a,b])=>PROJECTS.some(p=>p.id===a)&&PROJECTS.some(p=>p.id===b)))],
 ['検索語',()=>assert.equal(PROJECTS.filter(p=>(p.name+' '+p.description+' '+p.tags).includes('テスト')).length,1)],
 ['外部接続なし',()=>assert.ok(!/https?:\/\/|fetch\s*\(|XMLHttpRequest|\.chatgpt\.site|page_[a-f0-9]{16,}/i.test(config+html+app))],
 ['検索アクセシビリティ',()=>assert.ok(html.includes('for="q"')&&html.includes('aria-live="polite"'))],
];for(const [title,fn] of checks){fn();console.log('PASS',title)}console.log(checks.length+' checks passed.');