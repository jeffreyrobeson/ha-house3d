import {convert} from './convert.js';
const $=s=>document.querySelector(s),designer=$('#designer'),ha=$('#ha');let home=localStorage.getItem('suite-home')||'aojing',lang=localStorage.getItem('suite-language')||'zh',view='design',ready=false;
const homes=await fetch('./homes.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Cannot load homes');return r.json();});
const catalog=Object.fromEntries(homes.map(h=>[h.id,h]));
if(!catalog[home])home=homes[0].id;
const names=Object.fromEntries(homes.map(h=>[h.id,h.name]));
const paths=Object.fromEntries(homes.map(h=>[h.id,h.designer]));
const advancedButton=document.createElement('button');
$('#design').after(advancedButton);
advancedButton.onclick=()=>openAdvanced(home);
function openAdvanced(id){persist();localStorage.setItem('suite-home',id);location.assign('advanced/'+catalog[id].advanced);}
$('#home').replaceChildren(...homes.map(h=>{const o=document.createElement('option');o.value=h.id;o.textContent=h.name;return o;}));
const key=()=>`suite-ha-${home}`;
function status(zh,en=zh){$('#status').textContent=lang==='zh'?zh:en;}
function readHA(){try{return JSON.parse(localStorage.getItem(key())||'{}')}catch{return {}}}
function persist(){if(!ready)return;const data=designer.contentWindow.suiteDesigner.snapshot();localStorage.setItem('suite-master-'+home,JSON.stringify(data));return data;}
function sync(open=false){try{if(!ready)throw Error('请等待户型载入');const data=persist(),saved=readHA();const {plan,skipped}=convert(data,saved['house3d-data']?.house3d_plan,names[home]);saved['house3d-data']={...saved['house3d-data'],house3d_plan:plan};localStorage.setItem(key(),JSON.stringify(saved));ha.src=`smart/index.html?home=${home}`;status(`已同步 ${plan.furniture.length} 件家具。${skipped.length?'未映射模型（装修页保留）：'+skipped.join('、'):'空间、尺寸与材料已更新。'} 智能家居仍为模拟设备。`,`Synced ${plan.furniture.length} furniture items. Unmapped models (kept in designer): ${skipped.join(', ')||'none'}. Simulated devices only.`);if(open)show('smart');return true;}catch(e){status('同步失败：'+e.message);return false;}}
function show(v){$('#library').hidden=true;view=v;designer.classList.toggle('hidden',v!=='design');ha.classList.toggle('hidden',v!=='smart');$('#reference').classList.toggle('hidden',v!=='ref');for(const id of ['design','smart','ref'])$('#'+id).classList.toggle('active',v===id);}
function language(){const labels={brand:['家居工作台','Home Studio'],design:['装修设计','Design'],smart:['智能家居','Smart home'],ref:['原图对照','Reference'],sync:['保存并同步','Save & sync'],backup:['导出整套方案','Export project'],restore:['恢复方案','Restore']};for(const [id,t] of Object.entries(labels))$('#'+id).textContent=t[lang==='zh'?0:1];$('#lang').textContent=lang==='zh'?'EN':'中文';document.documentElement.lang=lang==='zh'?'zh-CN':'en';localStorage.setItem('suite-language',lang);localStorage.setItem('house3d-language',lang);localStorage.setItem('huxing-lang',lang);renderLibrary();if(ready)designer.contentWindow.suiteDesigner.language(lang);try{ha.contentDocument.querySelector('iframe')?.contentDocument.querySelector(`[data-lang="${lang}"]`)?.click();}catch{}}
function load(){ready=false;$('#home').value=home;localStorage.setItem('suite-home',home);ha.removeAttribute('src');designer.src='designer/'+paths[home];$('#source').src='designer/'+catalog[home].reference;show('design');status('正在载入户型…','Loading plan…');}
designer.onload=()=>{if(!designer.contentWindow.suiteDesigner)return;ready=true;language();if(!readHA()['house3d-data']?.house3d_plan)sync();else {const saved=readHA();saved['house3d-data'].house3d_plan.name=names[home];localStorage.setItem(key(),JSON.stringify(saved));ha.src=`smart/index.html?home=${home}`;status('修改装修方案后，请点击“保存并同步”。','After editing, click Save & sync.');}};
$('#home').onchange=e=>{persist();home=e.target.value;load();};$('#design').onclick=()=>show('design');$('#ref').onclick=()=>show('ref');$('#smart').onclick=()=>sync(true);$('#sync').onclick=()=>sync();$('#lang').onclick=()=>{lang=lang==='zh'?'en':'zh';language();};
$('#backup').onclick=()=>{try{const data=persist();if(!data)throw Error('尚未载入');const blob=new Blob([JSON.stringify({format:'home-suite-v1',home,designer:data,smart:readHA(),language:lang,daylight:localStorage.getItem('house3d-daylight')},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=home+'-suite.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}catch(e){status(e.message)}};
$('#restore').onclick=()=>$('#file').click();$('#file').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>5e6)throw Error('文件过大');const d=JSON.parse(await f.text());if(d.format!=='home-suite-v1'||!paths[d.home]||!Array.isArray(d.designer?.state?.furniture)||!d.smart?.['house3d-data']?.house3d_plan)throw Error('无效的整套方案');for(const f of d.designer.state.furniture){if(!['cx','cy','w','d','rot'].every(k=>Number.isFinite(f[k]))||f.w<=0||f.d<=0||!/^[-\w]+$/.test(f.id)||!/^#[0-9a-f]{3,8}$/i.test(f.color))throw Error('家具字段无效');}if(!confirm(lang==='zh'?'恢复将替换该户型当前保存的方案，是否继续？':'Replace the saved project?'))return;persist();home=d.home;localStorage.setItem(catalog[home].storage,JSON.stringify(d.designer.state));localStorage.setItem('suite-master-'+home,JSON.stringify(d.designer));localStorage.setItem(key(),JSON.stringify(d.smart));if(['auto','day','night'].includes(d.daylight))localStorage.setItem('house3d-daylight',d.daylight);load();}catch(e){status('恢复失败：'+e.message)}finally{$('#file').value='';}};
function renderLibrary(){
 advancedButton.textContent=lang==='en'?'Advanced design':'高级设计';advancedButton.disabled=!catalog[home].advanced;
 const en=lang==='en';$('#library-title').textContent=en?'Your floor plans':'我的户型库';$('#library-help').textContent=en?'Choose a plan to design, preview lighting or view its reference.':'选择户型，进入装修、灯光预览或原图对照。每套方案独立保存。';$('#library-open').textContent=en?'Floor plans':'户型库';$('#search').placeholder=en?'Search name, area or layout':'搜索名称、面积或房型';
 const q=$('#search').value.trim().toLowerCase();const list=homes.filter(h=>[h.name,h.nameEn,h.layout,h.area,h.note].join(' ').toLowerCase().includes(q));
 $('#home-count').textContent=en?`${list.length} plans`:`${list.length} 套户型`;
 $('#cards').replaceChildren(...list.map(h=>{const card=document.createElement('article');card.className='home-card';const img=document.createElement('img');img.src='designer/'+h.reference;img.alt=h.name;img.loading='lazy';const title=document.createElement('h3');title.textContent=en?h.nameEn:h.name;const info=document.createElement('p');info.textContent=en?h.layoutEn:h.layout;const note=document.createElement('small');note.textContent=en?h.noteEn:h.note;const actions=document.createElement('div');for(const [v,zh,eng] of [['design','开始设计','Design'],['smart','灯光预览','Lighting'],['ref','查看原图','Reference']]){const b=document.createElement('button');b.textContent=en?eng:zh;b.onclick=()=>openHome(h.id,v);actions.append(b);}card.append(img,title,info,note,actions);return card;}));
 for(const [index,card] of Array.from($('#cards').children).entries()){
   const plan=list[index];if(!plan.advanced)continue;
   const button=document.createElement('button');button.textContent=advancedButton.textContent;
   button.onclick=()=>openAdvanced(plan.id);card.querySelector('button').after(button);
 }
 $('#empty').hidden=list.length>0;$('#empty').textContent=en?'No matching plans':'没有匹配的户型';
}
let pendingView=null;
function openHome(id,v){persist();home=id;pendingView=v;load();}
const oldLoaded=designer.onload;designer.onload=()=>{oldLoaded();if(pendingView){const v=pendingView;pendingView=null;if(v==='smart')sync(true);else show(v);}};
$('#search').oninput=renderLibrary;
$('#sort').onchange=()=>{homes.sort($('#sort').value==='area'?(a,b)=>a.area-b.area:(a,b)=>a.name.localeCompare(b.name,'zh'));renderLibrary();};
$('#library-open').onclick=()=>{persist();$('#library').hidden=false;designer.classList.add('hidden');ha.classList.add('hidden');$('#reference').classList.add('hidden');renderLibrary();};
window.suite={sync,persist,get home(){return home},get ready(){return ready}};language();load();$('#library-open').click();
