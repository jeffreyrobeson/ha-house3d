const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-CD-Sog1K.js","./modulepreload-polyfill-B5Qt9EMX.js","./editor-j_BiE2LQ.css","./scan-Bf2jb78z.js","./scan-DrPONqNR.css","./console-0yifekFG.js","./console-keppEKOa.css","./island-Bq4A0RU5.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";const kf="modulepreload",zf=function(n,e){return new URL(n,e).href},mu={},jr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let o=function(c){return Promise.all(c.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=o(t.map(c=>{if(c=zf(c,i),c in mu)return;mu[c]=!0;const f=c.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!i)for(let x=a.length-1;x>=0;x--){const p=a[x];if(p.href===c&&(!f||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const _=document.createElement("link");if(_.rel=f?"stylesheet":kf,f||(_.as="script"),_.crossOrigin="",_.href=c,u&&_.setAttribute("nonce",u),document.head.appendChild(_),f)return new Promise((x,p)=>{_.addEventListener("load",x),_.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Rr={Zoom:"缩放","Reset zoom":"恢复100%缩放","Time of day":"日照模式","Follow time":"跟随时间",Daytime:"白天",Nighttime:"夜晚","House 3D":"House 3D","Reset view":"重置视角","Full screen":"全屏","Display settings":"显示设置","Scan a room with photos":"用照片扫描房间","Edit the plan and its devices":"编辑户型与设备",Bright:"明亮",Cozy:"温馨",Movie:"观影",Dinner:"晚餐",Night:"夜间",Away:"离家",All:"全部","All on":"全部开启","All off":"全部关闭","Whole home":"全屋",On:"开启",Off:"关闭",Unavailable:"不可用",Brightness:"亮度",Colour:"颜色",Color:"颜色",Temperature:"温度",White:"白光",Warm:"暖色",Cool:"冷色","← Dashboard":"← 返回面板",Dashboard:"设备面板",Undo:"撤销",Redo:"重做","Import…":"导入…","Export…":"导出…","Save & apply":"保存并应用","Home Settings":"户型设置",Connections:"连接","Add a floor":"添加楼层","Add room":"添加房间","Add light":"添加灯光","Add ac":"添加空调","Add furniture":"添加家具","Home name":"户型名称",Home:"户型","Global settings of this plan":"此户型的全局设置",BUILDING:"建筑",ORIENTATION:"朝向","GRAPHICS ON THIS DEVICE":"当前设备画质","DEFAULT CAMERA":"默认镜头",SHORTCUTS:"快捷键","HOW IT WORKS":"使用说明",FLOORS:"楼层",ROOMS:"房间",LIGHTS:"灯光",FURNITURE:"家具",SCENES:"场景",OPENINGS:"门窗开口",Floor:"楼层",Room:"房间",Lamp:"灯具",Switch:"开关",Outlet:"插座",Device:"设备",AC:"空调",Door:"门",Window:"窗",Stairs:"楼梯",Furniture:"家具","Lights on":"开启照明","Zoom in":"放大","Zoom out":"缩小","Show the whole floor":"显示整个楼层","Ground floor":"首层","Wall height, m":"墙高（米）","Inner walls shown, m":"内墙显示高度（米）","Outdoor temperature, °C":"室外温度（℃）","True north, ° (clockwise from the plan’s up)":"正北方向（从平面图上方顺时针，度）",Quality:"画质","Automatic (now full)":"自动（当前：高画质）","Automatic (now low)":"自动（当前：低功耗）","Low power (old tablets)":"低功耗（旧平板）","Full (glow, lamp shadows)":"高画质（辉光、灯具阴影）","Azimuth, °":"方位角（度）","Elevation, °":"俯仰角（度）",Name:"名称",Type:"类型",Width:"宽度",Depth:"深度",Height:"高度",Rotation:"旋转",Position:"位置",Delete:"删除",Duplicate:"复制",Cancel:"取消",Close:"关闭",Save:"保存",Apply:"应用",Reset:"重置",Confirm:"确认",Yes:"是",No:"否","Real device":"真实设备",None:"无",Select:"选择",Settings:"设置",Display:"显示",Shadows:"阴影",Glow:"辉光",Resolution:"分辨率",Performance:"性能",Benchmark:"性能测试","Run benchmark":"运行性能测试","Low power":"低功耗",Full:"高画质",Automatic:"自动",Sun:"太阳",Sunlight:"日照",Light:"灯光",Lights:"灯光",Devices:"设备",Rooms:"房间","Floor plan":"户型图",Back:"返回",Done:"完成",Cooler:"降温",Warmer:"升温","Thermostat power":"温控器电源",Power:"电源",Mode:"模式","Fan speed":"风速","Target temperature":"目标温度",Volume:"音量",Source:"信号源",Remote:"遥控器",Mute:"静音",Play:"播放",Pause:"暂停",Stop:"停止","Demo · no real devices":"演示模式 · 无真实设备","Hide this note":"隐藏提示","Forget plan edits made in this demo":"清除演示版中保存的户型修改","Saved to Home Assistant":"方案已保存","Ground Floor":"首层","Demo Home":"示例住宅","Bedroom 1":"卧室一","Bedroom 2":"卧室二",Bathroom:"卫生间",Laundry:"洗衣房","Living Room":"客厅",Kitchen:"厨房","Ceiling Fan":"吊扇","Fan Switch":"风扇开关","Bedside Lamp Left":"左侧床头灯","Bedside Lamp Right":"右侧床头灯","Ceiling Light":"吸顶灯","Mirror Light":"镜前灯","Washer Plug":"洗衣机插座",Washer:"洗衣机",Dryer:"烘干机","Bedside Lamp":"床头灯","Desk Lamp":"台灯","Fan Plug":"风扇插座","Floor Fan":"落地扇",Thermostat:"温控器","Floor Lamp":"落地灯","Lamp Plug":"灯具插座","Reading Lamp":"阅读灯","TV Backlight":"电视背光",TV:"电视",Soundbar:"回音壁","Entry Switch":"玄关开关","Entry Spots":"玄关射灯","E-Bike":"电动车","Dining Pendant":"餐厅吊灯","Kitchen Switch":"厨房开关","Kitchen Spots":"厨房射灯","Counter Light":"台面灯",Fridge:"冰箱","Presence Sensor":"存在传感器","Rear Speaker Left":"左后音箱","Rear Speaker Right":"右后音箱",Bed:"床",Nightstand:"床头柜",Wardrobe:"衣柜",Desk:"书桌",Sofa:"沙发",CoffeeTable:"茶几",TvStand:"电视柜",Rug:"地毯",Plant:"绿植",Armchair:"扶手椅",Dresser:"斗柜",Bathtub:"浴缸",Toilet:"马桶",Vanity:"浴室柜","Pick anything on the plan or in the list to edit it. “Save & apply” writes the plan to disk and reloads the menu bar panel. Coordinates are metres: x grows to the right (east), z grows downwards (south).":"点击平面图或列表中的项目进行编辑。“保存并应用”会保存户型并刷新面板；演示模式仅保存在当前浏览器。坐标单位为米，x向右（东），z向下（南）。","Turns the sunlight: the 3D view follows Home Assistant’s sun (sun.sun) from this heading. The red N on the plan and on the 3D model’s base shows it.":"设置日照方向：3D视图按此朝向应用Home Assistant太阳实体（sun.sun）的状态。平面图和模型底座的红色N表示正北。","Walls facing the camera are cut away, so the azimuth decides which side of the home is open.":"朝向镜头的墙体会剖切隐藏，方位角决定从哪一侧观察室内。"};Object.assign(Rr,{"Touch and hold a light for brightness and colour":"长按灯具可调整亮度和颜色","Device default":"设备默认",Layout:"布局","Room on this device":"本设备默认房间","Graphics on this device":"本设备画质","Resolution when still (pixels per screen point)":"静止时分辨率（每屏幕点像素数）","Resolution while moving":"移动时分辨率","Sharpen after moving":"移动后恢复清晰度","Sun shadow detail":"日光阴影细节","Lamps casting shadows, at most":"最多投射阴影的灯具数","Glow smoothing (MSAA; costly on old tablets)":"辉光抗锯齿（MSAA，旧平板开销较大）","Refresh dashboard (load updates)":"刷新面板（加载更新）","Merge static parts":"合并静态物体","Light budget":"光源数量优化","Light culling":"光源剔除","Fast lamp shadows":"快速灯具阴影","Lean glow":"轻量辉光","Lamp shadows":"灯具阴影","Sun shadows":"日光阴影","Window light":"窗户采光","Smooth edges":"边缘抗锯齿","Flat controls":"简化控件效果",Instant:"立即",Low:"低",Medium:"中",High:"高",Heat:"制热",Charging:"充电中","The controls open on it and come back to it after 2 minutes without a touch.":"打开时显示该房间，2分钟无操作后自动返回。","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.":"仅保存在当前设备。刷新会重新加载Home Assistant和House 3D，无需清除缓存即可显示新版本。"});const Hf=Object.keys(Rr).sort((n,e)=>e.length-n.length);function gu(n){n=String(n);const e=n.trim();if(Rr[e])return n.replace(e,Rr[e]);if(/^\d+ of \d+ lights on$/.test(e))return e.replace(/(\d+) of (\d+) lights on/,"$2 盏灯中 $1 盏开启");if(/^\d+ rooms$/.test(e))return e.replace(" rooms"," 个房间");if(/^\d+ connected$/.test(e))return e.replace(" connected"," 个已连接");if(e.length<110){let t=n.replace(/(\d+) of (\d+)/g,"$1 / $2").replace(/\boff in ([\dhm]+)/g,"$1 后关闭").replace(/\blights on\b/g,"灯已开启").replace(/\bon\b/g,"已开启").replace(/\bAC\b/g,"空调");for(const i of Hf)i.length<4||(t=t.replace(new RegExp("(?<![A-Za-z])"+i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![A-Za-z])","g"),Rr[i]));return t.replace(/\blights\b/g,"灯光").replace(/\brooms\b/g,"房间")}return n}function Gf(){let n="zh";try{n=localStorage.getItem("house3d-language")||"zh"}catch{}const e=new WeakMap,t=new WeakMap,i=document.createElement("div");i.id="house3d-language",i.style.cssText="position:fixed;bottom:12px;right:14px;z-index:100000;display:flex;gap:3px;padding:4px;border:1px solid #ffffff38;border-radius:10px;background:#172033ee;box-shadow:0 4px 18px #0004";function s(l){if(l.nodeType===3){const u=l.parentElement;if(!u||u.closest("script,style,textarea,input,[contenteditable],#house3d-language"))return;const c=e.get(l),f=c&&l.nodeValue===c.output?c.source:l.nodeValue,d=n==="zh"?gu(f):f;l.nodeValue!==d&&(l.nodeValue=d),e.set(l,{source:f,output:d});return}if(l.nodeType===1&&l.id!=="house3d-language"){for(const u of["title","aria-label","placeholder"])if(l.hasAttribute(u)){const c=t.get(l)||{},f=l.getAttribute(u),d=c[u],h=d&&f===d.output?d.source:f,_=n==="zh"?gu(h):h;f!==_&&l.setAttribute(u,_),c[u]={source:h,output:_},t.set(l,c)}for(const u of l.childNodes)s(u)}}let r=!1;const o=new MutationObserver(()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,a()}))});function a(){o.disconnect(),s(document.body),document.documentElement.lang=n==="zh"?"zh-CN":"en";for(const l of i.children)l.style.background=l.dataset.lang===n?"#497cd1":"transparent",l.setAttribute("aria-pressed",String(l.dataset.lang===n));o.observe(document.body,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["title","aria-label","placeholder"]})}for(const[l,u]of[["zh","中文"],["en","EN"]]){const c=document.createElement("button");c.textContent=u,c.dataset.lang=l,c.style.cssText="border:0;border-radius:6px;padding:7px 10px;color:white;cursor:pointer;font:13px system-ui",c.onclick=()=>{n=l;try{localStorage.setItem("house3d-language",n)}catch{}a()},i.append(c)}document.body.append(i),a()}const Pc="homeassistant";function Tn(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Tl=(n,e,t)=>Math.min(t,Math.max(e,n)),Vf=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(Tl(i,0,255)).toString(16).padStart(2,"0")).join(""),Wf=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},ua=n=>!n||n.state==="unavailable"||n.state==="unknown";function Sh(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(r=>n.includes(r));s&&(e[t]=s)}return e}const $f=["auto","low","medium","high","turbo"],Xf={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function bh(n=[]){const e={};for(const[t,i]of Object.entries(Xf)){const s=n.find(r=>i.includes(String(r).toLowerCase()));s&&(e[t]=s)}return e}function qf(n){if(ua(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=Tl(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=Tl(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=Vf(...e.rgb_color)),t}function Yf(n){if(ua(n))return null;const e=n.attributes||{},t=Sh(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const r=bh(e.fan_modes),o=Object.entries(r).find(([,c])=>c===e.fan_mode)?.[0];o&&(i.fan=o);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const l=e.preset_modes||[];l.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),l.includes("eco")&&(i.eco=e.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>t[c]),fans:$f.filter(c=>r[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function Kf(n){if(ua(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const _u="script.light_soft_fade",Zf=.6;function Jf([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,r=i-s,[o,a,l]=[n/255,e/255,t/255];let u=0;return r>0&&(u=i===o?(60*(a-l)/r+360)%360:i===a?60*(l-o)/r+120:60*(o-a)/r+240),[Math.round(u*10)/10,Math.round((i>0?r/i:0)*1e3)/10]}function jf(n,e,t,i){const s=e?.attributes||{},r={};if(t)r.hs=Jf(t);else if(Number.isFinite(n.temp))r.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)r.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))r.hs=s.hs_color;else return null;const o=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return r.brightness=Math.max(1,Math.min(255,Math.round(o*255))),r}function Qf(n,e,t,i,s=null){const r=n.split(".")[0],o={entity_id:n},a=(d,h={},_=r)=>[_,d,{...o,...h}];if(r==="switch"||r==="fan"||r==="input_boolean"||r==="media_player")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(r==="light"){if(e.on===!1)return[a("turn_off")];const d={};Number.isFinite(e.brightness)&&(d.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(d.color_temp_kelvin=Math.round(e.temp));const h=Wf(e.color);if(h&&(d.rgb_color=h),!Object.keys(d).length&&e.on!==!0)return[];const _=Object.keys(d).length&&s?.[_u]?jf(e,i,h,t):null;return _?[["script","turn_on",{entity_id:_u,variables:{lights:n,to:_,seconds:Zf}}]]:[a("turn_on",d)]}if(r!=="climate")return[];const l=i?.attributes||{},u=Sh(l.hvac_modes),c=bh(l.fan_modes),f=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const d=!i||i.state==="off",h=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",_=e.mode||(d?h:t?.mode)||h,x=u[_]||Object.values(u)[0];x&&f.push(a("set_hvac_mode",{hvac_mode:x}))}Number.isFinite(e.target)&&f.push(a("set_temperature",{temperature:e.target})),e.fan&&c[e.fan]&&f.push(a("set_fan_mode",{fan_mode:c[e.fan]})),e.swing&&f.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof e[d]=="boolean"&&f.push(a("set_preset_mode",{preset_mode:e[d]?d:"none"}));return f}const Pr=new Map;function ep(n){Pr.clear();const e=t=>t?.service===Pc&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&Pr.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&Pr.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function tp({id:n,patch:e,state:t}){const i=Pr.get(n),s=Tn();if(!i?.entity||!s)return;const r=Qf(i.entity,e,t,s.states[i.entity],s.states);for(const[o,a,l]of r){const{entity_id:u,...c}=l;await s.callService(o,a,c,{entity_id:u})}}const wh=new Set,np=n=>{wh.add(n)};function ip(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const o=Tn();if(!o)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of Pr){const f=c.entity?o.states[c.entity]:null,d=c.sensor?o.states[c.sensor]:null,h=t.get(u);if(wh.delete(u)||i||!h||h.s!==f||h.t!==d)if(t.set(u,{s:f,t:d}),c.kind==="light"){const p=qf(f);p&&(a.lights[u]=p,l=!0)}else{const p=f?Yf(f):null,m=p?{...p.ac}:{},S=Kf(d);S!=null&&(m.roomTemp=S),Object.keys(m).length&&(a.acs[u]=m,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const r=setInterval(s,e);return()=>clearInterval(r)}function sp(){const n=Tn();if(!n)return[];const e=i=>{const s=n.entities?.[i],r=s?.area_id||n.devices?.[s?.device_id]?.area_id;return r?n.areas?.[r]?.name||r:null},t=[];for(const[i,s]of Object.entries(n.states)){const r=n.entities?.[i];if(r?.hidden||r?.entity_category)continue;const o=i.split(".")[0],a=s.attributes||{},l={service:Pc,id:i,name:a.friendly_name||i,room:e(i),online:!ua(s)};if(o==="light"){const u=a.supported_color_modes||[],c=[];u.some(f=>f!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(f=>["hs","xy","rgb","rgbw","rgbww"].includes(f))&&c.push("color"),t.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else["switch","fan","input_boolean"].includes(o)?t.push({...l,kind:"light",capabilities:[],detail:`${o} · ${a.device_class||"on/off"}`}):o==="media_player"?t.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):o==="climate"?t.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):o==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...l,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Al="house3d-data";async function rp(){const n=Tn();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Al}))?.house3d_plan||null}catch{return null}}async function op(n){const e=Tn();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:Al}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:Al,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function ap(n){const e=Tn();if(!e)return[];const t=new Map;for(const r of n.lights)r.link?.service===Pc&&r.link.id&&t.set(r.link.id,[...t.get(r.link.id)||[],r.id]);const i=(r,o=new Set)=>{if(o.has(r))return[];o.add(r);const a=e.states[r]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,o)):[r]},s=[];for(const[r,o]of Object.entries(e.states)){if(!Array.isArray(o.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(r.split(".")[0]))continue;const a=[...new Set(i(r).flatMap(l=>t.get(l)||[]))];a.length>=2&&s.push({id:r,name:o.attributes.friendly_name||r,members:a})}return s.sort((r,o)=>r.members.length-o.members.length||r.name.localeCompare(o.name))}async function lp(n,e){const t=Tn();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function cp(n,{interval:e=5e3}={}){let t=null;const i=()=>{const r=Tn()?.states?.["sun.sun"];!r||r===t||(t=r,n({azimuth:Number(r.attributes.azimuth),elevation:Number(r.attributes.elevation),state:r.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}const tn=n=>Tn()?.states?.[n]||null;function vu(n){const e=Tn();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function Qr(n,e,t={}){const i=Tn();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function Pi(n,e,t={},i=null){const s=Tn();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function up(n,e,{interval:t=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,r=l=>l?.state==="on",o=()=>{const l=Tn()?.states;if(l)for(const u of i){const c=l[u.distance];let f=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?f/=100:d==="mm"?f/=1e3:d==="ft"&&(f*=.3048);const h={present:r(l[u.presence]),moving:r(l[u.moving]),distance:Number.isFinite(f)?Math.round(f*20)/20:null,inBed:r(l[u.inBed])},_=JSON.stringify(h);s.get(u.id)!==_&&(s.set(u.id,_),e(u.id,h))}};o();const a=setInterval(o,t);return()=>clearInterval(a)}const Cl=["ceiling","pendant","spots","floor","table","strip","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],dp=["switch","outlet"],hp=["ceiling","pendant","spots","floor","table","strip","ceilingFan"],fp=n=>hp.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),pp=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},xu=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],mp={switch:1.2,outlet:.3},eo={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},gp={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},_p={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Mu={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function vp([n,e],t=[],i=null){let s=null;for(const r of t){if(!(r.type in eo)||!Array.isArray(r.pos)||i&&r.level&&r.level!==i)continue;const o=(r.width??_p[r.type])+.04,a=gp[r.type]+.04,l=(r.rot||0)*Math.PI/180,u=n-r.pos[0],c=e-r.pos[1],f=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(f)>o/2||Math.abs(d)>a/2)continue;const h=typeof eo[r.type]=="function"?eo[r.type](r):eo[r.type];(!s||h>s.top)&&(s={type:r.type,top:h})}return s}function xp([n,e],t,i=[]){const s=(l,u)=>t.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),r=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let o=null;const a=.05;for(const l of t){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,f,d,h,[_,x],p]of u)for(let m=c+.1;m<=f-.1+1e-6;m+=a){const[S,D]=h==="x"?[m,d]:[d,m];if(s(S+_*.06,D+x*.06)||r(S,D))continue;const E=Math.hypot(n-S,e-D);(!o||E<o.d)&&(o={d:E,pos:[Math.round(S*1e3)/1e3,Math.round(D*1e3)/1e3],rot:p})}}return o}const yu=["north","south","east","west"];class Rl extends Error{}const Pl=Cl,Br=["tuya","link","sensor"];function Mp(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const bi=n=>!!Mp(n),QS={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Tr=["oak","walnut","tile","stone"],Zo=.3;function Lc(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function Eh(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await rp();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"aojing06",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new Rl(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new Rl(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function eb(){return Dc(await Eh())}function ln(n,e){if(!n)throw new Rl(e)}const to=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Dc(n){ln(n&&typeof n=="object","Plan must be a JSON object"),ln(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(g,w)=>{ln(typeof g=="string"&&g,`${w} is missing an "id"`),ln(!e.has(g),`Duplicate id "${g}"`),e.add(g)},i=n.wallHeight??2.6,s=new Set;let r=0;const o=Lc(n).map(g=>{ln(!s.has(g.id),`Duplicate floor id "${g.id}"`),s.add(g.id);const w=Number.isFinite(g.wallHeight)&&g.wallHeight>0?g.wallHeight:i,U={id:g.id,name:g.name||g.id,wallHeight:w,elevation:r};return r+=w+Zo,U}),a=o[0].id,l=(g,w)=>g.level==null?a:(ln(s.has(g.level),`${w} is on unknown floor "${g.level}"`),g.level),u=[],c=n.rooms.map(g=>{t(g.id,"A room"),ln(Array.isArray(g.rect)&&g.rect.length===4&&g.rect.every(Number.isFinite),`Room "${g.id}" needs "rect": [x, z, width, depth]`);const[w,U,N,$]=g.rect;return ln(N>0&&$>0,`Room "${g.id}" has an empty rect`),{id:g.id,partOf:g.partOf||null,name:g.name||g.id,x:w,z:U,w:N,d:$,floor:g.floor||"oak",level:l(g,`Room "${g.id}"`),hidden:g.hidden===!0,active:g.active!==!1,showHuman:g.showHuman!==!1}}),f=new Map(c.filter(g=>!g.partOf).map(g=>[g.id,g]));for(const g of c){const w=g.partOf?f.get(g.partOf):g;ln(w,`Room "${g.id}" is part of unknown room "${g.partOf}"`),u.push({id:w.id,part:g.id,name:w.name,x:g.x,z:g.z,w:g.w,d:g.d,floor:g.partOf?w.floor:g.floor,level:w.level,active:w.active})}const d=[...f.values()].map(g=>{const w=u.filter(L=>L.id===g.id),U=Math.min(...w.map(L=>L.x)),N=Math.min(...w.map(L=>L.z)),$=Math.max(...w.map(L=>L.x+L.w)),W=Math.max(...w.map(L=>L.z+L.d));return{id:g.id,name:g.name,x:U,z:N,w:$-U,d:W-N,floor:g.floor,level:g.level,hidden:g.hidden,active:g.active,showHuman:g.showHuman}}),h=new Set(d.map(g=>g.id)),_=new Map(c.map(g=>[g.id,g.partOf||g.id])),x=new Map(d.map(g=>[g.id,g.level])),p=(n.openings||[]).map((g,w)=>(ln(to(g.from)&&to(g.to),`Opening #${w+1} needs "from" and "to" points`),ln(g.from[0]===g.to[0]||g.from[1]===g.to[1],`Opening #${w+1} must be axis-aligned`),{type:g.type||"door",from:g.from,to:g.to,sill:g.sill??.85,head:g.head??2.1,level:l(g,`Opening #${w+1}`)})),m=(n.lights||[]).map(g=>{const w={...g,room:_.get(g.room)??g.room};return t(w.id,"A light"),ln(h.has(w.room),`Light "${w.id}" refers to unknown room "${w.room}"`),ln(Cl.includes(w.type),`Light "${w.id}" has unknown type "${w.type}" (use ${Cl.join(", ")})`),ln(to(w.pos),`Light "${w.id}" needs "pos": [x, z]`),{...w,name:w.name||w.id,rot:w.rot||0,capabilities:w.capabilities||[],level:x.get(w.room),...D(w)}}),S=new Set(m.map(g=>g.id));for(const g of m)ln(!g.poweredBy||S.has(g.poweredBy),`"${g.id}" is powered by unknown "${g.poweredBy}"`),ln(g.poweredBy!==g.id,`"${g.id}" cannot power itself`);function D(g){const w=dp.includes(g.type),U=!!(g.link?.id||g.tuya?.deviceId),N={plate:w,dumb:!w&&!U&&(!!g.poweredBy||xu.includes(g.type)),device:xu.includes(g.type),poweredBy:g.poweredBy||null};if(w){N.capabilities=[];const $=xp(g.pos,u.filter(W=>W.id===g.room),p);$&&$.d<.6&&(N.pos=$.pos,N.rot=$.rot),N.y=g.y??mp[g.type]}if((N.dumb||N.device)&&(N.capabilities=[]),g.type==="tv"&&(N.color=g.color||"#7fb0ff"),g.type==="washer"&&(N.color=g.color||"#9cc8ff"),g.type==="dryer"&&(N.color=g.color||"#ffb27a"),g.type==="bike"&&(N.color=g.color||"#5dff9a"),Mu[g.type]&&g.ySnap!==!1){const $=vp(g.pos,n.furniture||[],g.level);$&&(N.surface=$,N.y=Math.round(($.top+Mu[g.type](g))*1e3)/1e3)}return N}const E=(n.acs||[]).map(g=>{const w={...g,room:_.get(g.room)??g.room};return t(w.id,"An AC"),ln(h.has(w.room),`AC "${w.id}" refers to unknown room "${w.room}"`),ln(to(w.pos),`AC "${w.id}" needs "pos": [x, z]`),ln(yu.includes(w.wall),`AC "${w.id}" needs "wall": one of ${yu.join(", ")}`),{...w,name:w.name||w.id,type:w.type==="thermostat"?"thermostat":"ac",y:w.y??(w.type==="thermostat"?1.5:2.2),min:w.min??16,max:w.max??30,level:x.get(w.room)}}),T=(n.scenes||[]).map(g=>(ln(typeof g.id=="string"&&g.id,'A scene is missing an "id"'),{id:g.id,name:g.name||g.id,icon:g.icon||"sun",lights:g.lights||{},acs:g.acs||{},toggle:g.toggle===!0})),C=(n.furniture||[]).map((g,w)=>{const U=l(g,`Furniture #${w+1}`),N=o.find($=>$.id===U).wallHeight;return g.type==="stairs"&&g.height==null?{...g,level:U,height:N+Zo}:{...g,level:U}}),O=g=>({minX:Math.min(...g.map(w=>w.x)),minZ:Math.min(...g.map(w=>w.z)),maxX:Math.max(...g.map(w=>w.x+w.w)),maxZ:Math.max(...g.map(w=>w.z+w.d))}),M=O(d);for(const g of o){const w=d.filter(U=>U.level===g.id);g.bounds=w.length?O(w):M}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,north:Number.isFinite(n.north)?n.north:0,levels:o,rooms:d,roomParts:u,openings:p,furniture:C,lights:m,acs:E,scenes:T,bounds:M}}const tb=!1,Su=new URLSearchParams(location.search),yp=Su.get("platform")||(Su.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Zn=yp==="ios",Th=()=>!!Tn();function nb(){}function ib(){}const Qn=window.house=window.house||{};async function Sp(n,e={}){if(n==="command")return tp(e);if(n==="services.info")return{homeassistant:{connected:Th(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:sp(),errors:{}};if(n==="savePlan")return await op(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const bu="house-control:state:v1",Ah=["cool","heat","dry","fan","auto"],Ch=["auto","low","medium","high","turbo"],bp=["swing","l1","l2","l3","l4","l5","off"],Sa=(n,e,t)=>Math.min(t,Math.max(e,n));function wp(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Rh=n=>!n.plate&&!n.dumb&&!n.device,ba=n=>Rh(n)&&!n.critical;function Ep(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function Tp(n){const e=new Set,t=new Map(n.lights.map(L=>[L.id,L])),i=new Map(n.acs.map(L=>[L.id,L])),s={lights:{},acs:{},scene:null};for(const L of n.lights)s.lights[L.id]=wp(L);for(const L of n.acs)s.acs[L.id]=Ep(L,n.outdoorTemp);const r={};let o=!1;try{const L=JSON.parse(localStorage.getItem(bu)||"null");if(L&&L.home===n.name){for(const[y,v]of Object.entries(L.lights||{}))s.lights[y]&&Object.assign(s.lights[y],v);for(const[y,v]of Object.entries(L.acs||{}))s.acs[y]&&Object.assign(s.acs[y],v);for(const[y,v]of Object.entries(L.features||{}))s.acs[y]&&(r[y]=v);s.scene=L.scene||null,o=!0}}catch{}for(const L of n.lights)fp(L)&&Object.assign(s.lights[L.id],pp(L));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(bu,JSON.stringify({home:n.name,...s,features:r}))}catch{}},200)}const u=n.lights.filter(L=>L.dumb&&L.poweredBy);function c(){for(const L of u)s.lights[L.id].on=!!s.lights[L.poweredBy]?.on}function f(L){c();for(const y of e)y(L);L.type!=="tick"&&(l(),$(),L.adopted||(s.lights,s.acs,s.scene,L.source??W.source,void 0))}const d={light:300,ac:900},h=new Map,_={light:2500,ac:6e3},x=new Map,p=L=>typeof L=="string"&&/^#[0-9a-f]{6}$/i.test(L)?[1,3,5].map(y=>parseInt(L.slice(y,y+2),16)):null,m=(L,y,v)=>{if(L===y)return!0;if(typeof L=="number"&&typeof y=="number")return Math.abs(L-y)<(v==="temp"?60:v==="target"?.5:.015);const P=p(L),I=p(y);return!!(P&&I&&P.every((G,F)=>Math.abs(G-I[F])<=8))};function S(L,y){const v=x.get(L)||{want:{},timer:0};Object.assign(v.want,y),clearTimeout(v.timer),v.timer=0,x.set(L,v)}function D(L,y){const v=x.get(y);v&&(clearTimeout(v.timer),v.timer=setTimeout(()=>{x.get(y)===v&&x.delete(y),W.onSettled?.(y)},_[L]))}function E(L,y){const v=x.get(L);if(!v)return y;const P={};for(const[I,G]of Object.entries(y))I in v.want?m(G,v.want[I],I)&&(delete v.want[I],P[I]=G):P[I]=G;return P}function T(L,y,v){if(!Th())return Promise.resolve();const P=L==="light"?s.lights[y]:s.acs[y],I=Sp("command",{id:y,patch:v,state:{...P}});return Promise.race([I,new Promise(G=>setTimeout(G,2e4))])}function C(L,y,v,P){const I=h.get(y);if(I){I.pending={...I.pending,...v},I.before={...P,...I.before};return}const G={pending:null,before:null};h.set(y,G),O(L,y,v,P,G)}function O(L,y,v,P,I){const G=performance.now();T(L,y,v).catch(F=>M(L,y,v,P,I,F)).then(()=>setTimeout(()=>{if(!I.pending){h.delete(y),D(L,y);return}const[F,re]=[I.pending,I.before];I.pending=I.before=null,O(L,y,F,re,I)},Math.max(0,d[L]-(performance.now()-G))))}function M(L,y,v,P,I,G){const F=L==="light"?s.lights[y]:s.acs[y];let re=!1;for(const ie of G.detail?.failed||Object.keys(v))if(ie in v){if(I.pending&&ie in I.pending){I.before[ie]=P[ie];continue}F[ie]===v[ie]&&(F[ie]=P[ie],re=!0)}re&&f({type:L,id:y,reverted:!0}),W.onDeviceError?.(y,G.message)}function g(L,y){const v=t.get(L).capabilities,P={};return"on"in y&&(P.on=!!y.on),"brightness"in y&&v.includes("brightness")&&(P.brightness=Sa(y.brightness,.05,1)),"temp"in y&&v.includes("temp")&&(P.temp=Sa(y.temp,2200,6500),P.color=null),"color"in y&&v.includes("color")&&(P.color=y.color),P}function w(L,y,{remote:v=!1}={}){const P=s.lights[L];if(!P)return!1;const I=g(L,y),G=Object.fromEntries(Object.entries(I).filter(([re,ie])=>P[re]!==ie));if(!v&&t.get(L).tuya?.sceneSwitch&&"on"in I&&(G.on=I.on),!Object.keys(G).length)return!1;const F=Object.fromEntries(Object.keys(G).map(re=>[re,P[re]]));return Object.assign(P,I),v||(S(L,G),C("light",L,G,F)),!0}function U(L,y,{remote:v=!1}={}){const P=s.acs[L],I=i.get(L);if(!P)return!1;const G={...y};"target"in G&&(G.target=Sa(Math.round(G.target),I.min,I.max)),!v&&G.on===!0&&!P.on&&(G.idle=!1);const F=Object.fromEntries(Object.entries(G).filter(([Xe,V])=>P[Xe]!==V));if(!Object.keys(F).length)return!1;const re=Object.fromEntries(Object.keys(F).map(Xe=>[Xe,P[Xe]]));Object.assign(P,G);const{roomTemp:ie,idle:De,...Ue}=F;return!v&&Object.keys(Ue).length&&(S(L,Ue),C("ac",L,Ue,re)),!0}function N(L,y="lights"){const v=L[y]||{},P=Object.keys(y==="lights"?s.lights:s.acs),I=G=>y==="lights"?ba(t.get(G))?v["*"]?.on:void 0:i.get(G)?.critical?void 0:v["*"]?.on;return P.filter(G=>(v[G]?.on??I(G))===!0)}function $(){const L=Object.entries(s.lights).filter(([v])=>Rh(t.get(v))).map(([,v])=>v),y=Object.entries(s.acs).filter(([,v])=>v.on);return{lightsOn:L.filter(v=>v.on).length,lightsTotal:L.length,acOn:y.length,acTarget:y.length?y[0][1].target:null,acMode:y.length?y[0][1].mode:null}}const W={state:s,config:n,restored:o,lightCfg:t,acCfg:i,summary:$,onDeviceError:null,source:null,acFeatures(L){return r[L]||{modes:Ah,fans:Ch,sleep:!0,eco:!0,swing:!0}},on(L){return e.add(L),()=>e.delete(L)},setLight(L,y){const v=t.get(L);if(v?.dumb){v.poweredBy&&"on"in y&&W.setLight(v.poweredBy,{on:y.on});return}w(L,y)&&(s.scene=null,f({type:"light",id:L}))},toggleLight(L){W.setLight(L,{on:!s.lights[L].on})},setAllLights(L){let y=!1;for(const v of Object.keys(s.lights))ba(t.get(v))&&(y=w(v,{on:L})||y);y&&(s.scene=null,f({type:"bulk"}))},setAC(L,y){U(L,y)&&f({type:"ac",id:L})},sceneActive(L){const y=n.scenes.find(v=>v.id===L);return y?.toggle?N(y).some(v=>s.lights[v]?.on):s.scene===L},applyScene(L){const y=n.scenes.find(v=>v.id===L);if(y){if(y.toggle&&W.sceneActive(L)){for(const v of N(y))w(v,{on:!1});for(const v of N(y,"acs"))U(v,{on:!1});s.scene===L&&(s.scene=null),f({type:"bulk"});return}for(const v of Object.keys(s.lights)){if(t.get(v).dumb)continue;const P={...ba(t.get(v))?y.lights["*"]||{}:{},...y.lights[v]||{}};!("color"in P)&&"temp"in P&&(P.color=null),w(v,P)}for(const v of Object.keys(s.acs)){const P={...i.get(v).critical?{}:y.acs["*"]||{},...y.acs[v]||{}};Object.keys(P).length&&U(v,P)}s.scene=L,f({type:"bulk",scene:L})}},share(){s.lights,s.acs,s.scene},adopt(L){let y=!1;for(const[P,I]of Object.entries(L.lights||{}))y=w(P,I,{remote:!0})||y;for(const[P,I]of Object.entries(L.acs||{}))y=U(P,I,{remote:!0})||y;const v=L.scene??null;v!==s.scene&&(s.scene=v,y=!0),y&&f({type:"bulk",remote:!0,adopted:!0,source:L.source||null})},applyRemote(L){let y=!1;for(const[v,P]of Object.entries(L.lights||{}))y=w(v,E(v,P),{remote:!0})||y;for(const[v,P]of Object.entries(L.acs||{}))y=U(v,E(v,P),{remote:!0})||y;for(const[v,P]of Object.entries(L.features||{}))!s.acs[v]||JSON.stringify(r[v])===JSON.stringify(P)||(r[v]=P,y=!0);y&&f({type:"bulk",remote:!0})}};return setInterval(()=>{let L=!1;for(const[y,v]of Object.entries(s.acs)){const P=i.get(y);if(P.tuya?.sensorId||P.sensor?.id||P.link?.id)continue;const I=Math.min(n.outdoorTemp-2,27),G=v.on&&v.mode!=="fan"?v.target:I,F=v.on?.2:.1,re=Math.abs(G-v.roomTemp)<=F?G:v.roomTemp+Math.sign(G-v.roomTemp)*F;re!==v.roomTemp&&(v.roomTemp=Math.round(re*10)/10,L=!0)}if(L){for(const y of e)y({type:"tick"});l()}},3e3),W}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ic="186",Ap=0,wu=1,Cp=2,Lr=1,Rp=2,Ar=3,gs=0,Xn=1,ni=2,Ai=0,Dr=1,Jo=2,Eu=3,Tu=4,Pp=5,$s=100,Lp=101,Dp=102,Ip=103,Up=104,Np=200,Fp=201,Op=202,Bp=203,Ph=204,Lh=205,kp=206,zp=207,Hp=208,Gp=209,Vp=210,Wp=211,$p=212,Xp=213,qp=214,Ll=0,Dl=1,Il=2,kr=3,Ul=4,Nl=5,Fl=6,Ol=7,Dh=0,Yp=1,Kp=2,Ci=0,Uc=1,Nc=2,Fc=3,da=4,Oc=5,Bc=6,kc=7,Ih=300,_s=301,Js=302,wa=303,Ea=304,ha=306,jo=1e3,Bi=1001,Bl=1002,wn=1003,Zp=1004,no=1005,gn=1006,Ta=1007,ds=1008,Jn=1009,Uh=1010,Nh=1011,zr=1012,zc=1013,Ri=1014,wi=1015,Dn=1016,Hc=1017,Gc=1018,Hr=1020,Fh=35902,Oh=35899,Bh=1021,kh=1022,hi=1023,Hi=1026,hs=1027,zh=1028,Vc=1029,vs=1030,Wc=1031,$c=1033,Ho=33776,Go=33777,Vo=33778,Wo=33779,kl=35840,zl=35841,Hl=35842,Gl=35843,Vl=36196,Wl=37492,$l=37496,Xl=37488,ql=37489,Qo=37490,Yl=37491,Kl=37808,Zl=37809,Jl=37810,jl=37811,Ql=37812,ec=37813,tc=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,lc=37821,cc=36492,uc=36494,dc=36495,hc=36283,fc=36284,ea=36285,pc=36286,Jp=3200,mc=0,jp=1,es="",bn="srgb",ta="srgb-linear",na="linear",qt="srgb",Aa=7680,Qp=519,em=512,tm=513,nm=514,Xc=515,im=516,sm=517,qc=518,rm=519,Hh=35044,Au=35048,Cu="300 es",Ei=2e3,Gr=2001;function om(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function am(){const n=ia("canvas");return n.style.display="block",n}const Ru={};function sa(...n){const e="THREE."+n.shift();console.log(e,...n)}function Gh(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _t(...n){n=Gh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function zt(...n){n=Gh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ks(...n){const e=n.join(" ");e in Ru||(Ru[e]=!0,_t(...n))}function lm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const cm={[Ll]:Dl,[Il]:Fl,[Ul]:Ol,[kr]:Nl,[Dl]:Ll,[Fl]:Il,[Ol]:Ul,[Nl]:kr};class Ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pu=1234567;const Ir=Math.PI/180,js=180/Math.PI;function ki(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function St(n,e,t){return Math.max(e,Math.min(t,n))}function Yc(n,e){return(n%e+e)%e}function um(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function dm(n,e,t){return n!==e?(t-n)/(e-n):0}function Ur(n,e,t){return(1-t)*n+t*e}function hm(n,e,t,i){return Ur(n,e,1-Math.exp(-t*i))}function fm(n,e=1){return e-Math.abs(Yc(n,e*2)-e)}function pm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function mm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function gm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _m(n,e){return n+Math.random()*(e-n)}function vm(n){return n*(.5-Math.random())}function xm(n){n!==void 0&&(Pu=n);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mm(n){return n*Ir}function ym(n){return n*js}function Sm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function bm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function wm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Em(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),u=r((e+i)/2),c=o((e+i)/2),f=r((e-i)/2),d=o((e-i)/2),h=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":n.set(a*c,l*f,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*f,a*u);break;case"ZXZ":n.set(l*f,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*_,l*h,a*u);break;case"YXY":n.set(l*h,a*c,l*_,a*u);break;case"ZYZ":n.set(l*_,l*h,a*c,a*u);break;default:_t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Gi={DEG2RAD:Ir,RAD2DEG:js,generateUUID:ki,clamp:St,euclideanModulo:Yc,mapLinear:um,inverseLerp:dm,lerp:Ur,damp:hm,pingpong:fm,smoothstep:pm,smootherstep:mm,randInt:gm,randFloat:_m,randFloatSpread:vm,seededRandom:xm,degToRad:Mm,radToDeg:ym,isPowerOfTwo:Sm,ceilPowerOfTwo:bm,floorPowerOfTwo:wm,setQuaternionFromProperEuler:Em,normalize:Yt,denormalize:di};class nt{static{nt.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tr{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],u=i[s+1],c=i[s+2],f=i[s+3],d=r[o+0],h=r[o+1],_=r[o+2],x=r[o+3];if(f!==x||l!==d||u!==h||c!==_){let p=l*d+u*h+c*_+f*x;p<0&&(d=-d,h=-h,_=-_,x=-x,p=-p);let m=1-a;if(p<.9995){const S=Math.acos(p),D=Math.sin(S);m=Math.sin(m*S)/D,a=Math.sin(a*S)/D,l=l*m+d*a,u=u*m+h*a,c=c*m+_*a,f=f*m+x*a}else{l=l*m+d*a,u=u*m+h*a,c=c*m+_*a,f=f*m+x*a;const S=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=S,u*=S,c*=S,f*=S}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],f=r[o],d=r[o+1],h=r[o+2],_=r[o+3];return e[t]=a*_+c*f+l*h-u*d,e[t+1]=l*_+c*d+u*f-a*h,e[t+2]=u*_+c*h+a*d-l*f,e[t+3]=c*_-a*f-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),f=a(r/2),d=l(i/2),h=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*c*f+u*h*_,this._y=u*h*f-d*c*_,this._z=u*c*_+d*h*f,this._w=u*c*f-d*h*_;break;case"YXZ":this._x=d*c*f+u*h*_,this._y=u*h*f-d*c*_,this._z=u*c*_-d*h*f,this._w=u*c*f+d*h*_;break;case"ZXY":this._x=d*c*f-u*h*_,this._y=u*h*f+d*c*_,this._z=u*c*_+d*h*f,this._w=u*c*f-d*h*_;break;case"ZYX":this._x=d*c*f-u*h*_,this._y=u*h*f+d*c*_,this._z=u*c*_-d*h*f,this._w=u*c*f+d*h*_;break;case"YZX":this._x=d*c*f+u*h*_,this._y=u*h*f+d*c*_,this._z=u*c*_-d*h*f,this._w=u*c*f-d*h*_;break;case"XZY":this._x=d*c*f-u*h*_,this._y=u*h*f-d*c*_,this._z=u*c*_+d*h*f,this._w=u*c*f+d*h*_;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],f=t[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-l)*h,this._y=(r-u)*h,this._z=(o-s)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(c-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+u)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(r-u)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+c)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+s*u-r*l,this._y=s*c+o*l+r*a-i*u,this._z=r*c+o*u+i*l-s*a,this._w=o*c-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*s-a*i),c=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*u+o*f-a*c,this.y=i+l*c+a*u-r*f,this.z=s+l*f+r*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new X,Lu=new tr;class vt{static{vt.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,u)}set(e,t,i,s,r,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],d=i[2],h=i[5],_=i[8],x=s[0],p=s[3],m=s[6],S=s[1],D=s[4],E=s[7],T=s[2],C=s[5],O=s[8];return r[0]=o*x+a*S+l*T,r[3]=o*p+a*D+l*C,r[6]=o*m+a*E+l*O,r[1]=u*x+c*S+f*T,r[4]=u*p+c*D+f*C,r[7]=u*m+c*E+f*O,r[2]=d*x+h*S+_*T,r[5]=d*p+h*D+_*C,r[8]=d*m+h*E+_*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*r*c+i*a*l+s*r*u-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*o-a*u,d=a*l-c*r,h=u*r-o*l,_=t*f+i*d+s*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=f*x,e[1]=(s*u-c*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(c*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=h*x,e[7]=(i*l-u*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-s*u,s*l,-s*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ra=new vt,Du=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){const n={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qt&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ks("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ks("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ta]:{primaries:e,whitePoint:i,transfer:na,toXYZ:Du,fromXYZ:Iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:i,transfer:qt,toXYZ:Du,fromXYZ:Iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),n}const Nt=Tm();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ws;class Am{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ws===void 0&&(ws=ia("canvas")),ws.width=e.width,ws.height=e.height;const s=ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ia("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cm=0;class Kc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pa(s[o].image)):r.push(Pa(s[o]))}else r=Pa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Am.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}let Rm=0;const La=new X;class In extends Ms{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,i=Bi,s=Bi,r=gn,o=ds,a=hi,l=Jn,u=In.DEFAULT_ANISOTROPY,c=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ki(),this.name="",this.source=new Kc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(La).x}get height(){return this.source.getSize(La).y}get depth(){return this.source.getSize(La).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Ih;In.DEFAULT_ANISOTROPY=1;class Zt{static{Zt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,u=l[0],c=l[4],f=l[8],d=l[1],h=l[5],_=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+p)<.1&&Math.abs(u+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(u+1)/2,E=(h+1)/2,T=(m+1)/2,C=(c+d)/4,O=(f+x)/4,M=(_+p)/4;return D>E&&D>T?D<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(D),s=C/i,r=O/i):E>T?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=C/s,r=M/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=O/r,s=M/r),this.set(i,s,r,t),this}let S=Math.sqrt((p-_)*(p-_)+(f-x)*(f-x)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(f-x)/S,this.z=(d-c)/S,this.w=Math.acos((u+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pm extends Ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},r=new In(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Kc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends Pm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Vh extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lm extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Qt{static{Qt.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,u,c,f,d,h,_,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,u,c,f,d,h,_,x,p)}set(e,t,i,s,r,o,a,l,u,c,f,d,h,_,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=u,m[6]=c,m[10]=f,m[14]=d,m[3]=h,m[7]=_,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Es.setFromMatrixColumn(e,0).length(),r=1/Es.setFromMatrixColumn(e,1).length(),o=1/Es.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=o*c,h=o*f,_=a*c,x=a*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=h+_*u,t[5]=d-x*u,t[9]=-a*l,t[2]=x-d*u,t[6]=_+h*u,t[10]=o*l}else if(e.order==="YXZ"){const d=l*c,h=l*f,_=u*c,x=u*f;t[0]=d+x*a,t[4]=_*a-h,t[8]=o*u,t[1]=o*f,t[5]=o*c,t[9]=-a,t[2]=h*a-_,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*c,h=l*f,_=u*c,x=u*f;t[0]=d-x*a,t[4]=-o*f,t[8]=_+h*a,t[1]=h+_*a,t[5]=o*c,t[9]=x-d*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*c,h=o*f,_=a*c,x=a*f;t[0]=l*c,t[4]=_*u-h,t[8]=d*u+x,t[1]=l*f,t[5]=x*u+d,t[9]=h*u-_,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*u,_=a*l,x=a*u;t[0]=l*c,t[4]=x-d*f,t[8]=_*f+h,t[1]=f,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=h*f+_,t[10]=d-x*f}else if(e.order==="XZY"){const d=o*l,h=o*u,_=a*l,x=a*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=d*f+x,t[5]=o*c,t[9]=h*f-_,t[2]=_*f-h,t[6]=a*c,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Im)}lookAt(e,t,i){const s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),qi.crossVectors(i,qn),qi.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),qi.crossVectors(i,qn)),qi.normalize(),io.crossVectors(qn,qi),s[0]=qi.x,s[4]=io.x,s[8]=qn.x,s[1]=qi.y,s[5]=io.y,s[9]=qn.y,s[2]=qi.z,s[6]=io.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],d=i[9],h=i[13],_=i[2],x=i[6],p=i[10],m=i[14],S=i[3],D=i[7],E=i[11],T=i[15],C=s[0],O=s[4],M=s[8],g=s[12],w=s[1],U=s[5],N=s[9],$=s[13],W=s[2],L=s[6],y=s[10],v=s[14],P=s[3],I=s[7],G=s[11],F=s[15];return r[0]=o*C+a*w+l*W+u*P,r[4]=o*O+a*U+l*L+u*I,r[8]=o*M+a*N+l*y+u*G,r[12]=o*g+a*$+l*v+u*F,r[1]=c*C+f*w+d*W+h*P,r[5]=c*O+f*U+d*L+h*I,r[9]=c*M+f*N+d*y+h*G,r[13]=c*g+f*$+d*v+h*F,r[2]=_*C+x*w+p*W+m*P,r[6]=_*O+x*U+p*L+m*I,r[10]=_*M+x*N+p*y+m*G,r[14]=_*g+x*$+p*v+m*F,r[3]=S*C+D*w+E*W+T*P,r[7]=S*O+D*U+E*L+T*I,r[11]=S*M+D*N+E*y+T*G,r[15]=S*g+D*$+E*v+T*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],d=e[10],h=e[14],_=e[3],x=e[7],p=e[11],m=e[15],S=l*h-u*d,D=a*h-u*f,E=a*d-l*f,T=o*h-u*c,C=o*d-l*c,O=o*f-a*c;return t*(x*S-p*D+m*E)-i*(_*S-p*T+m*C)+s*(_*D-x*T+m*O)-r*(_*E-x*C+p*O)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(r*c-a*l)+s*(r*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],d=e[10],h=e[11],_=e[12],x=e[13],p=e[14],m=e[15],S=t*a-i*o,D=t*l-s*o,E=t*u-r*o,T=i*l-s*a,C=i*u-r*a,O=s*u-r*l,M=c*x-f*_,g=c*p-d*_,w=c*m-h*_,U=f*p-d*x,N=f*m-h*x,$=d*m-h*p,W=S*$-D*N+E*U+T*w-C*g+O*M;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/W;return e[0]=(a*$-l*N+u*U)*L,e[1]=(s*N-i*$-r*U)*L,e[2]=(x*O-p*C+m*T)*L,e[3]=(d*C-f*O-h*T)*L,e[4]=(l*w-o*$-u*g)*L,e[5]=(t*$-s*w+r*g)*L,e[6]=(p*E-_*O-m*D)*L,e[7]=(c*O-d*E+h*D)*L,e[8]=(o*N-a*w+u*M)*L,e[9]=(i*w-t*N-r*M)*L,e[10]=(_*C-x*E+m*S)*L,e[11]=(f*E-c*C-h*S)*L,e[12]=(a*g-o*U-l*M)*L,e[13]=(t*U-i*g+s*M)*L,e[14]=(x*D-_*T-p*S)*L,e[15]=(c*T-f*D+d*S)*L,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,u=r*o,c=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*o,0,u*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,u=r+r,c=o+o,f=a+a,d=r*u,h=r*c,_=r*f,x=o*c,p=o*f,m=a*f,S=l*u,D=l*c,E=l*f,T=i.x,C=i.y,O=i.z;return s[0]=(1-(x+m))*T,s[1]=(h+E)*T,s[2]=(_-D)*T,s[3]=0,s[4]=(h-E)*C,s[5]=(1-(d+m))*C,s[6]=(p+S)*C,s[7]=0,s[8]=(_+D)*O,s[9]=(p-S)*O,s[10]=(1-(d+x))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Es.set(s[0],s[1],s[2]).length();const a=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);const u=1/o,c=1/a,f=1/l;return li.elements[0]*=u,li.elements[1]*=u,li.elements[2]*=u,li.elements[4]*=c,li.elements[5]*=c,li.elements[6]*=c,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,t.setFromRotationMatrix(li),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ei,l=!1){const u=this.elements,c=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s);let _,x;if(l)_=r/(o-r),x=o*r/(o-r);else if(a===Ei)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Gr)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ei,l=!1){const u=this.elements,c=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s);let _,x;if(l)_=1/(o-r),x=o/(o-r);else if(a===Ei)_=-2/(o-r),x=-(o+r)/(o-r);else if(a===Gr)_=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=_,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Es=new X,li=new Qt,Dm=new X(0,0,0),Im=new X(1,1,1),qi=new X,io=new X,qn=new X,Uu=new Qt,Nu=new tr;class ts{constructor(e=0,t=0,i=0,s=ts.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],c=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-St(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,h),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ts.DEFAULT_ORDER="XYZ";let Zc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Um=0;const Fu=new X,Ts=new tr,Li=new Qt,so=new X,lr=new X,Nm=new X,Fm=new tr,Ou=new X(1,0,0),Bu=new X(0,1,0),ku=new X(0,0,1),zu={type:"added"},Om={type:"removed"},As={type:"childadded",child:null},Da={type:"childremoved",child:null};class dn extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new X,t=new ts,i=new tr,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new vt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(ku,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?so.copy(e):so.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(lr,so,this.up):Li.lookAt(so,lr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(Li),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(zt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),As.child=e,this.dispatchEvent(As),As.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Om),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}dn.DEFAULT_UP=new X(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Kt extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bm={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),m=this._getHandJoint(u,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=c.position.distanceTo(f.position),h=.02,_=.005;u.inputState.pinching&&d>h+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Ua(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=Yc(e,1),t=St(t,0,1),i=St(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ua(o,r,e+1/3),this.g=Ua(o,r,e),this.b=Ua(o,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function i(r){r!==void 0&&parseFloat(r)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){const i=Wh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Nt.workingToColorSpace(Rn.copy(this),e),Math.round(St(Rn.r*255,0,255))*65536+Math.round(St(Rn.g*255,0,255))*256+Math.round(St(Rn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Rn.copy(this),t);const i=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const f=o-a;switch(u=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=bn){Nt.workingToColorSpace(Rn.copy(this),e);const t=Rn.r,i=Rn.g,s=Rn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(ro);const i=Ur(Yi.h,ro.h,t),s=Ur(Yi.s,ro.s,t),r=Ur(Yi.l,ro.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new Je;Je.NAMES=Wh;class km extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ci=new X,Di=new X,Na=new X,Ii=new X,Cs=new X,Rs=new X,Hu=new X,Fa=new X,Oa=new X,Ba=new X,ka=new Zt,za=new Zt,Ha=new Zt;class ii{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ci.subVectors(e,t),s.cross(ci);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ci.subVectors(s,t),Di.subVectors(i,t),Na.subVectors(e,t);const o=ci.dot(ci),a=ci.dot(Di),l=ci.dot(Na),u=Di.dot(Di),c=Di.dot(Na),f=o*u-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,h=(u*l-a*c)*d,_=(o*c-a*l)*d;return r.set(1-h-_,_,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ka.setScalar(0),za.setScalar(0),Ha.setScalar(0),ka.fromBufferAttribute(e,t),za.fromBufferAttribute(e,i),Ha.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ka,r.x),o.addScaledVector(za,r.y),o.addScaledVector(Ha,r.z),o}static isFrontFacing(e,t,i,s){return ci.subVectors(i,t),Di.subVectors(e,t),ci.cross(Di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ci.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ii.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Cs.subVectors(s,i),Rs.subVectors(r,i),Fa.subVectors(e,i);const l=Cs.dot(Fa),u=Rs.dot(Fa);if(l<=0&&u<=0)return t.copy(i);Oa.subVectors(e,s);const c=Cs.dot(Oa),f=Rs.dot(Oa);if(c>=0&&f<=c)return t.copy(s);const d=l*f-c*u;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(i).addScaledVector(Cs,o);Ba.subVectors(e,r);const h=Cs.dot(Ba),_=Rs.dot(Ba);if(_>=0&&h<=_)return t.copy(r);const x=h*u-l*_;if(x<=0&&u>=0&&_<=0)return a=u/(u-_),t.copy(i).addScaledVector(Rs,a);const p=c*_-h*f;if(p<=0&&f-c>=0&&h-_>=0)return Hu.subVectors(r,s),a=(f-c)/(f-c+(h-_)),t.copy(s).addScaledVector(Hu,a);const m=1/(p+x+d);return o=x*m,a=d*m,t.copy(i).addScaledVector(Cs,o).addScaledVector(Rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class si{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),ao.subVectors(this.max,cr),Ps.subVectors(e.a,cr),Ls.subVectors(e.b,cr),Ds.subVectors(e.c,cr),Ki.subVectors(Ls,Ps),Zi.subVectors(Ds,Ls),ns.subVectors(Ps,Ds);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-ns.z,ns.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,ns.z,0,-ns.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-ns.y,ns.x,0];return!Ga(t,Ps,Ls,Ds,ao)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,Ps,Ls,Ds,ao))?!1:(lo.crossVectors(Ki,Zi),t=[lo.x,lo.y,lo.z],Ga(t,Ps,Ls,Ds,ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ui=[new X,new X,new X,new X,new X,new X,new X,new X],ui=new X,oo=new si,Ps=new X,Ls=new X,Ds=new X,Ki=new X,Zi=new X,ns=new X,cr=new X,ao=new X,lo=new X,is=new X;function Ga(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){is.fromArray(n,r);const a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=e.dot(is),u=t.dot(is),c=i.dot(is);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const cn=new X,co=new nt;let zm=0;class $n extends Ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hh,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class $h extends $n{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xh extends $n{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ot extends $n{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Hm=new si,ur=new X,Va=new X;class Xr{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);const t=ur.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ur,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Va)),this.expandByPoint(ur.copy(e.center).sub(Va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gm=0;const ei=new Qt,Wa=new dn,Is=new X,Yn=new si,dr=new si,pn=new X;class on extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(om(e)?Xh:$h)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new vt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Yn.min,dr.min),Yn.expandByPoint(pn),pn.addVectors(Yn.max,dr.max),Yn.expandByPoint(pn)):(Yn.expandByPoint(dr.min),Yn.expandByPoint(dr.max))}Yn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)pn.fromBufferAttribute(a,u),l&&(Is.fromBufferAttribute(e,u),pn.add(Is)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new $n(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[];for(let M=0;M<i.count;M++)a[M]=new X,l[M]=new X;const u=new X,c=new X,f=new X,d=new nt,h=new nt,_=new nt,x=new X,p=new X;function m(M,g,w){u.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),f.fromBufferAttribute(i,w),d.fromBufferAttribute(r,M),h.fromBufferAttribute(r,g),_.fromBufferAttribute(r,w),c.sub(u),f.sub(u),h.sub(d),_.sub(d);const U=1/(h.x*_.y-_.x*h.y);isFinite(U)&&(x.copy(c).multiplyScalar(_.y).addScaledVector(f,-h.y).multiplyScalar(U),p.copy(f).multiplyScalar(h.x).addScaledVector(c,-_.x).multiplyScalar(U),a[M].add(x),a[g].add(x),a[w].add(x),l[M].add(p),l[g].add(p),l[w].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let M=0,g=S.length;M<g;++M){const w=S[M],U=w.start,N=w.count;for(let $=U,W=U+N;$<W;$+=3)m(e.getX($+0),e.getX($+1),e.getX($+2))}const D=new X,E=new X,T=new X,C=new X;function O(M){T.fromBufferAttribute(s,M),C.copy(T);const g=a[M];D.copy(g),D.sub(T.multiplyScalar(T.dot(g))).normalize(),E.crossVectors(C,g);const U=E.dot(l[M])<0?-1:1;o.setXYZW(M,D.x,D.y,D.z,U)}for(let M=0,g=S.length;M<g;++M){const w=S[M],U=w.start,N=w.count;for(let $=U,W=U+N;$<W;$+=3)O(e.getX($+0)),O(e.getX($+1)),O(e.getX($+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const s=new X,r=new X,o=new X,a=new X,l=new X,u=new X,c=new X,f=new X;if(e)for(let d=0,h=e.count;d<h;d+=3){const _=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,d=new u.constructor(l.length*c);let h=0,_=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*c;for(let m=0;m<c;m++)d[_++]=u[h++]}return new $n(d,c,f)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=e(l,i);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const l=[],u=r[a];for(let c=0,f=u.length;c<f;c++){const d=u[c],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,d=u.length;f<d;f++){const h=u[f];c.push(h.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const r=e.morphAttributes;for(const u in r){const c=[],f=r[u];for(let d=0,h=f.length;d<h;d++)c.push(f[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hh,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Nn=new X;class Ti{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $n(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ti(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const $a=new X,Vm=new X,Wm=new vt;class Qi{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=$a.subVectors(i,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta($a),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Wm.getNormalMatrix(e),s=this.coplanarPoint($a).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $m=0;class nr extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Dr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Lh,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Vr extends nr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Us;const hr=new X,Ns=new X,Fs=new X,Os=new nt,fr=new nt,Yh=new Qt,uo=new X,pr=new X,ho=new X,Gu=new nt,Xa=new nt,Vu=new nt;class ra extends dn{constructor(e=new Vr){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new on;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qh(t,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Ti(i,3,0,!1)),Us.setAttribute("uv",new Ti(i,2,3,!1))}this.geometry=Us,this.material=e,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),Yh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Fs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;fo(uo.set(-.5,-.5,0),Fs,o,Ns,s,r),fo(pr.set(.5,-.5,0),Fs,o,Ns,s,r),fo(ho.set(.5,.5,0),Fs,o,Ns,s,r),Gu.set(0,0),Xa.set(1,0),Vu.set(1,1);let a=e.ray.intersectTriangle(uo,pr,ho,!1,hr);if(a===null&&(fo(pr.set(-.5,.5,0),Fs,o,Ns,s,r),Xa.set(0,1),a=e.ray.intersectTriangle(uo,ho,pr,!1,hr),a===null))return;const l=e.ray.origin.distanceTo(hr);l<e.near||l>e.far||t.push({distance:l,point:hr.clone(),uv:ii.getInterpolation(hr,uo,pr,ho,Gu,Xa,Vu,new nt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function fo(n,e,t,i,s,r){Os.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(fr.x=r*Os.x-s*Os.y,fr.y=s*Os.x+r*Os.y):fr.copy(Os),n.copy(e),n.x+=fr.x,n.y+=fr.y,n.applyMatrix4(Yh)}const Ni=new X,qa=new X,po=new X,mo=new X;class Kh{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qa.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(qa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(po),a=mo.dot(this.direction),l=-mo.dot(po),u=mo.lengthSq(),c=Math.abs(1-o*o);let f,d,h,_;if(c>0)if(f=o*l-a,d=o*a-l,_=r*c,f>=0)if(d>=-_)if(d<=_){const x=1/c;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+u}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+u;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+u;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+u):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+u):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+u);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qa).addScaledVector(po,d),h}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);const i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),c>=0?(r=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,s,r){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,f=e.x-o.x,d=e.y-o.y,h=e.z-o.z,_=t.x-o.x,x=t.y-o.y,p=t.z-o.z,m=i.x-o.x,S=i.y-o.y,D=i.z-o.z,E=Math.abs(l),T=Math.abs(u),C=Math.abs(c);let O,M,g,w,U,N,$,W,L,y,v,P;if(E>=T&&E>=C?(g=l,N=f,L=_,P=m,l>=0?(O=u,M=c,w=d,U=h,$=x,W=p,y=S,v=D):(O=c,M=u,w=h,U=d,$=p,W=x,y=D,v=S)):T>=C?(g=u,N=d,L=x,P=S,u>=0?(O=c,M=l,w=h,U=f,$=p,W=_,y=D,v=m):(O=l,M=c,w=f,U=h,$=_,W=p,y=m,v=D)):(g=c,N=h,L=p,P=D,c>=0?(O=l,M=u,w=f,U=d,$=_,W=x,y=m,v=S):(O=u,M=l,w=d,U=f,$=x,W=_,y=S,v=m)),g===0)return null;const I=O/g,G=M/g,F=1/g,re=w-I*N,ie=U-G*N,De=$-I*L,Ue=W-G*L,Xe=y-I*P,V=v-G*P,q=Xe*Ue-V*De,ye=re*V-ie*Xe,He=De*ie-Ue*re;if(s){if(q<0||ye<0||He<0)return null}else if((q<0||ye<0||He<0)&&(q>0||ye>0||He>0))return null;const ze=q+ye+He;if(ze===0)return null;const ft=F*(q*N+ye*L+He*P);return(ze>0?ft<0:ft>0)?null:this.at(ft/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fi extends nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wu=new Qt,ss=new Kh,go=new Xr,$u=new X,_o=new X,vo=new X,xo=new X,Ya=new X,Mo=new X,Xu=new X,yo=new X;class xt extends dn{constructor(e=new on,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let l=0,u=r.length;l<u;l++){const c=a[l],f=r[l];c!==0&&(Ya.fromBufferAttribute(f,e),o?Mo.addScaledVector(Ya,c):Mo.addScaledVector(Ya.sub(t),c))}t.add(Mo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(go.containsPoint(ss.origin)===!1&&(ss.intersectSphere(go,$u)===null||ss.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(Wu.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const p=d[_],m=o[p.materialIndex],S=Math.max(p.start,h.start),D=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let E=S,T=D;E<T;E+=3){const C=a.getX(E),O=a.getX(E+1),M=a.getX(E+2);s=So(this,m,e,i,u,c,f,C,O,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let p=_,m=x;p<m;p+=3){const S=a.getX(p),D=a.getX(p+1),E=a.getX(p+2);s=So(this,o,e,i,u,c,f,S,D,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const p=d[_],m=o[p.materialIndex],S=Math.max(p.start,h.start),D=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let E=S,T=D;E<T;E+=3){const C=E,O=E+1,M=E+2;s=So(this,m,e,i,u,c,f,C,O,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let p=_,m=x;p<m;p+=3){const S=p,D=p+1,E=p+2;s=So(this,o,e,i,u,c,f,S,D,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Xm(n,e,t,i,s,r,o,a){let l;if(e.side===Xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===gs,a),l===null)return null;yo.copy(a),yo.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(yo);return u<t.near||u>t.far?null:{distance:u,point:yo.clone(),object:n}}function So(n,e,t,i,s,r,o,a,l,u){n.getVertexPosition(a,_o),n.getVertexPosition(l,vo),n.getVertexPosition(u,xo);const c=Xm(n,e,t,i,_o,vo,xo,Xu);if(c){const f=new X;ii.getBarycoord(Xu,_o,vo,xo,f),s&&(c.uv=ii.getInterpolatedAttribute(s,a,l,u,f,new nt)),r&&(c.uv1=ii.getInterpolatedAttribute(r,a,l,u,f,new nt)),o&&(c.normal=ii.getInterpolatedAttribute(o,a,l,u,f,new X),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new X,materialIndex:0};ii.getNormal(_o,vo,xo,d.normal),c.face=d,c.barycoord=f}return c}class qm extends In{constructor(e=null,t=1,i=1,s,r,o,a,l,u=wn,c=wn,f,d){super(null,o,a,l,u,c,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rs=new Xr,Ym=new nt(.5,.5),bo=new X;class Jc{constructor(e=new Qi,t=new Qi,i=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],u=r[3],c=r[4],f=r[5],d=r[6],h=r[7],_=r[8],x=r[9],p=r[10],m=r[11],S=r[12],D=r[13],E=r[14],T=r[15];if(s[0].setComponents(u-o,h-c,m-_,T-S).normalize(),s[1].setComponents(u+o,h+c,m+_,T+S).normalize(),s[2].setComponents(u+a,h+f,m+x,T+D).normalize(),s[3].setComponents(u-a,h-f,m-x,T-D).normalize(),i)s[4].setComponents(l,d,p,E).normalize(),s[5].setComponents(u-l,h-d,m-p,T-E).normalize();else if(s[4].setComponents(u-l,h-d,m-p,T-E).normalize(),t===Ei)s[5].setComponents(u+l,h+d,m+p,T+E).normalize();else if(t===Gr)s[5].setComponents(l,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const t=Ym.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zh extends In{constructor(e=[],t=_s,i,s,r,o,a,l,u,c){super(e,t,i,s,r,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ir extends In{constructor(e,t,i,s,r,o,a,l,u){super(e,t,i,s,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wr extends In{constructor(e,t,i=Ri,s,r,o,a=wn,l=wn,u,c=Hi,f=1){if(c!==Hi&&c!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,r,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Km extends Wr{constructor(e,t=Ri,i=_s,s,r,o=wn,a=wn,l,u=Hi){const c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,s,r,o,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Jh extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kn extends on{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],u=[],c=[],f=[];let d=0,h=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(f,2));function _(x,p,m,S,D,E,T,C,O,M,g){const w=E/O,U=T/M,N=E/2,$=T/2,W=C/2,L=O+1,y=M+1;let v=0,P=0;const I=new X;for(let G=0;G<y;G++){const F=G*U-$;for(let re=0;re<L;re++){const ie=re*w-N;I[x]=ie*S,I[p]=F*D,I[m]=W,u.push(I.x,I.y,I.z),I[x]=0,I[p]=0,I[m]=C>0?1:-1,c.push(I.x,I.y,I.z),f.push(re/O),f.push(1-G/M),v+=1}}for(let G=0;G<M;G++)for(let F=0;F<O;F++){const re=d+F+L*G,ie=d+F+L*(G+1),De=d+(F+1)+L*(G+1),Ue=d+(F+1)+L*G;l.push(re,ie,Ue),l.push(ie,De,Ue),P+=6}a.addGroup(h,P,g),h+=P,d+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class jc extends on{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],u=[],c=t/2,f=Math.PI/2*e,d=t,h=2*f+d,_=i*2+r,x=s+1,p=new X,m=new X;for(let S=0;S<=_;S++){let D=0,E=0,T=0,C=0;if(S<=i){const g=S/i,w=g*Math.PI/2;E=-c-e*Math.cos(w),T=e*Math.sin(w),C=-e*Math.cos(w),D=g*f}else if(S<=i+r){const g=(S-i)/r;E=-c+g*t,T=e,C=0,D=f+g*d}else{const g=(S-i-r)/i,w=g*Math.PI/2;E=c+e*Math.sin(w),T=e*Math.cos(w),C=e*Math.sin(w),D=f+d+g*f}const O=Math.max(0,Math.min(1,D/h));let M=0;S===0?M=.5/s:S===_&&(M=-.5/s);for(let g=0;g<=s;g++){const w=g/s,U=w*Math.PI*2,N=Math.sin(U),$=Math.cos(U);m.x=-T*$,m.y=E,m.z=T*N,a.push(m.x,m.y,m.z),p.set(-T*$,C,T*N),p.normalize(),l.push(p.x,p.y,p.z),u.push(w+M,O)}if(S>0){const g=(S-1)*x;for(let w=0;w<s;w++){const U=g+w,N=g+w+1,$=S*x+w,W=S*x+w+1;o.push(U,N,$),o.push(N,W,$)}}}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Qc extends on{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],u=new X,c=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=i+f/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Gn extends on{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),r=Math.floor(r);const c=[],f=[],d=[],h=[];let _=0;const x=[],p=i/2;let m=0;S(),o===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(c),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(h,2));function S(){const E=new X,T=new X;let C=0;const O=(t-e)/i;for(let M=0;M<=r;M++){const g=[],w=M/r,U=w*(t-e)+e;for(let N=0;N<=s;N++){const $=N/s,W=$*l+a,L=Math.sin(W),y=Math.cos(W);T.x=U*L,T.y=-w*i+p,T.z=U*y,f.push(T.x,T.y,T.z),E.set(L,O,y).normalize(),d.push(E.x,E.y,E.z),h.push($,1-w),g.push(_++)}x.push(g)}for(let M=0;M<s;M++)for(let g=0;g<r;g++){const w=x[g][M],U=x[g+1][M],N=x[g+1][M+1],$=x[g][M+1];(e>0||g!==0)&&(c.push(w,U,$),C+=3),(t>0||g!==r-1)&&(c.push(U,N,$),C+=3)}u.addGroup(m,C,0),m+=C}function D(E){const T=_,C=new nt,O=new X;let M=0;const g=E===!0?e:t,w=E===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*w,0),d.push(0,w,0),h.push(.5,.5),_++;const U=_;for(let N=0;N<=s;N++){const W=N/s*l+a,L=Math.cos(W),y=Math.sin(W);O.x=g*y,O.y=p*w,O.z=g*L,f.push(O.x,O.y,O.z),d.push(0,w,0),C.x=L*.5+.5,C.y=y*.5*w+.5,h.push(C.x,C.y),_++}for(let N=0;N<s;N++){const $=T+N,W=U+N;E===!0?c.push(W,W+1,$):c.push(W+1,W,$),M+=3}u.addGroup(m,M,E===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class eu extends on{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),u(i),c(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const D=new X,E=new X,T=new X;for(let C=0;C<t.length;C+=3)h(t[C+0],D),h(t[C+1],E),h(t[C+2],T),l(D,E,T,S)}function l(S,D,E,T){const C=T+1,O=[];for(let M=0;M<=C;M++){O[M]=[];const g=S.clone().lerp(E,M/C),w=D.clone().lerp(E,M/C),U=C-M;for(let N=0;N<=U;N++)N===0&&M===C?O[M][N]=g:O[M][N]=g.clone().lerp(w,N/U)}for(let M=0;M<C;M++)for(let g=0;g<2*(C-M)-1;g++){const w=Math.floor(g/2);g%2===0?(d(O[M][w+1]),d(O[M+1][w]),d(O[M][w])):(d(O[M][w+1]),d(O[M+1][w+1]),d(O[M+1][w]))}}function u(S){const D=new X;for(let E=0;E<r.length;E+=3)D.x=r[E+0],D.y=r[E+1],D.z=r[E+2],D.normalize().multiplyScalar(S),r[E+0]=D.x,r[E+1]=D.y,r[E+2]=D.z}function c(){const S=new X;for(let D=0;D<r.length;D+=3){S.x=r[D+0],S.y=r[D+1],S.z=r[D+2];const E=p(S)/2/Math.PI+.5,T=m(S)/Math.PI+.5;o.push(E,1-T)}_(),f()}function f(){for(let S=0;S<o.length;S+=6){const D=o[S+0],E=o[S+2],T=o[S+4],C=Math.max(D,E,T),O=Math.min(D,E,T);C>.9&&O<.1&&(D<.2&&(o[S+0]+=1),E<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function h(S,D){const E=S*3;D.x=e[E+0],D.y=e[E+1],D.z=e[E+2]}function _(){const S=new X,D=new X,E=new X,T=new X,C=new nt,O=new nt,M=new nt;for(let g=0,w=0;g<r.length;g+=9,w+=6){S.set(r[g+0],r[g+1],r[g+2]),D.set(r[g+3],r[g+4],r[g+5]),E.set(r[g+6],r[g+7],r[g+8]),C.set(o[w+0],o[w+1]),O.set(o[w+2],o[w+3]),M.set(o[w+4],o[w+5]),T.copy(S).add(D).add(E).divideScalar(3);const U=p(T);x(C,w+0,S,U),x(O,w+2,D,U),x(M,w+4,E,U)}}function x(S,D,E,T){T<0&&S.x===1&&(o[D]=S.x-1),E.x===0&&E.z===0&&(o[D]=T/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eu(e.vertices,e.indices,e.radius,e.detail)}}class tu extends eu{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tu(e.radius,e.detail)}}class Vi extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,f=e/a,d=t/l,h=[],_=[],x=[],p=[];for(let m=0;m<c;m++){const S=m*d-o;for(let D=0;D<u;D++){const E=D*f-r;_.push(E,-S,0),x.push(0,0,1),p.push(D/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const D=S+u*m,E=S+u*(m+1),T=S+1+u*(m+1),C=S+1+u*m;h.push(D,E,C),h.push(E,T,C)}this.setIndex(h),this.setAttribute("position",new Ot(_,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.width,e.height,e.widthSegments,e.heightSegments)}}class nu extends on{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let f=e;const d=(t-e)/s,h=new X,_=new nt;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const m=r+p/i*o;h.x=f*Math.cos(m),h.y=f*Math.sin(m),l.push(h.x,h.y,h.z),u.push(0,0,1),_.x=(h.x/t+1)/2,_.y=(h.y/t+1)/2,c.push(_.x,_.y)}f+=d}for(let x=0;x<s;x++){const p=x*(i+1);for(let m=0;m<i;m++){const S=m+p,D=S,E=S+i+1,T=S+i+2,C=S+1;a.push(D,E,C),a.push(E,T,C)}}this.setIndex(a),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class $r extends on{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],f=new X,d=new X,h=[],_=[],x=[],p=[];for(let m=0;m<=i;m++){const S=[],D=m/i,E=o+D*a,T=e*Math.cos(E),C=Math.sqrt(e*e-T*T);let O=0;m===0&&o===0?O=.5/t:m===i&&l===Math.PI&&(O=-.5/t);for(let M=0;M<=t;M++){const g=M/t,w=s+g*r;f.x=-C*Math.cos(w),f.y=T,f.z=C*Math.sin(w),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(g+O,1-D),S.push(u++)}c.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){const D=c[m][S+1],E=c[m][S],T=c[m+1][S],C=c[m+1][S+1];(m!==0||o>0)&&h.push(D,E,C),(m!==i-1||l<Math.PI)&&h.push(E,T,C)}this.setIndex(h),this.setAttribute("position",new Ot(_,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fs extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],f=[],d=new X,h=new X,_=new X;for(let x=0;x<=i;x++){const p=o+x/i*a;for(let m=0;m<=s;m++){const S=m/s*r;h.x=(e+t*Math.cos(p))*Math.cos(S),h.y=(e+t*Math.cos(p))*Math.sin(S),h.z=t*Math.sin(p),u.push(h.x,h.y,h.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),_.subVectors(h,d).normalize(),c.push(_.x,_.y,_.z),f.push(m/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){const m=(s+1)*x+p-1,S=(s+1)*(x-1)+p-1,D=(s+1)*(x-1)+p,E=(s+1)*x+p;l.push(m,S,E),l.push(S,D,E)}this.setIndex(l),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Zm extends on{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new X,r=new X;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const f=l[u],d=f.start,h=f.count;for(let _=d,x=d+h;_<x;_+=3)for(let p=0;p<3;p++){const m=a.getX(_+p),S=a.getX(_+(p+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,S),qu(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,f=3*a+(u+1)%3;s.fromBufferAttribute(o,c),r.fromBufferAttribute(o,f),qu(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ot(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function qu(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function Qs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Yu(s))s.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Yu(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function On(n){const e={};for(let t=0;t<n.length;t++){const i=Qs(n[t]);for(const s in i)e[s]=i[s]}return e}function Yu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}const xs={clone:Qs,merge:On};var jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=Jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Qh extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pi extends nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class e0 extends nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class t0 extends nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class fa extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class n0 extends fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ka=new Qt,Ku=new X,Zu=new X;class iu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jc,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ku),Zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ka,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Ka)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const wo=new X,Eo=new tr,gi=new X;let ef=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,Eo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Eo,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(wo,Eo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Eo,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Ji=new X,Ju=new nt,ju=new nt;class Vn extends ef{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,ju),t.subVectors(ju,Ju)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ir*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class i0 extends iu{constructor(){super(new Vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class tf extends fa{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new i0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class s0 extends iu{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}}class pa extends fa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new s0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ma extends ef{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class r0 extends iu{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qu extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new r0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class o0 extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Bs=-90,ks=1;class a0 extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vn(Bs,ks,e,t);s.layers=this.layers,this.add(s);const r=new Vn(Bs,ks,e,t);r.layers=this.layers,this.add(r);const o=new Vn(Bs,ks,e,t);o.layers=this.layers,this.add(o);const a=new Vn(Bs,ks,e,t);a.layers=this.layers,this.add(a);const l=new Vn(Bs,ks,e,t);l.layers=this.layers,this.add(l);const u=new Vn(Bs,ks,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const u of t)this.remove(u);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,u,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,d,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class l0 extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class c0{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=u0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function u0(){this._document.hidden===!1&&this.reset()}class gc extends qh{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const ed=new Qt;class d0{constructor(e,t,i=0,s=1/0){this.ray=new Kh(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):zt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(e,t=!0,i=[]){return _c(e,this,i,t),i.sort(td),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)_c(e[s],this,i,t);return i.sort(td),i}}function td(n,e){return n.distance-e.distance}function _c(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)_c(r[o],e,t,!0)}}class nf{static{nf.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}}const nd=new X,To=new X,zs=new X,Hs=new X,Za=new X,h0=new X,f0=new X;class p0{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){nd.subVectors(e,this.start),To.subVectors(this.end,this.start);const i=To.dot(To);if(i===0)return 0;let r=To.dot(nd)/i;return t&&(r=St(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=h0,i=f0){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,u=this.end,c=e.end;zs.subVectors(u,a),Hs.subVectors(c,l),Za.subVectors(a,l);const f=zs.dot(zs),d=Hs.dot(Hs),h=Hs.dot(Za);if(f<=s&&d<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(f<=s)r=0,o=h/d,o=St(o,0,1);else{const _=zs.dot(Za);if(d<=s)o=0,r=St(-_/f,0,1);else{const x=zs.dot(Hs),p=f*d-x*x;p!==0?r=St((x*h-_*d)/p,0,1):r=0,o=(x*r+h)/d,o<0?(o=0,r=St(-_/f,0,1)):o>1&&(o=1,r=St((x-_)/f,0,1))}}return t.copy(a).addScaledVector(zs,r),i.copy(l).addScaledVector(Hs,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function id(n,e,t,i){const s=m0(i);switch(t){case Bh:return n*e;case zh:return n*e/s.components*s.byteLength;case Vc:return n*e/s.components*s.byteLength;case vs:return n*e*2/s.components*s.byteLength;case Wc:return n*e*2/s.components*s.byteLength;case kh:return n*e*3/s.components*s.byteLength;case hi:return n*e*4/s.components*s.byteLength;case $c:return n*e*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:case Gl:return Math.max(n,16)*Math.max(e,8)/4;case kl:case Hl:return Math.max(n,8)*Math.max(e,8)/2;case Vl:case Wl:case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $l:case Qo:case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case cc:case uc:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ea:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(n){switch(n){case Jn:case Uh:return{byteLength:1,components:1};case zr:case Nh:case Dn:return{byteLength:2,components:1};case Hc:case Gc:return{byteLength:2,components:4};case Ri:case zc:case wi:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ic}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ic);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sf(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function g0(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,c);else{f.sort((h,_)=>h.start-_.start);let d=0;for(let h=1;h<f.length;h++){const _=f[d],x=f[h];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,_=f.length;h<_;h++){const x=f[h];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,P0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,L0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,G0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,cg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ag=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,n_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,d_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,h_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const __=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,w_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,E_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,T_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,L_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,D_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,F_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,B_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,k_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,G_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,X_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Et={alphahash_fragment:_0,alphahash_pars_fragment:v0,alphamap_fragment:x0,alphamap_pars_fragment:M0,alphatest_fragment:y0,alphatest_pars_fragment:S0,aomap_fragment:b0,aomap_pars_fragment:w0,batching_pars_vertex:E0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:C0,bsdfs:R0,iridescence_fragment:P0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:N0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:k0,common:z0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:W0,emissivemap_fragment:$0,emissivemap_pars_fragment:X0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:K0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:J0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:cg,envmap_vertex:Q0,fog_vertex:eg,fog_pars_vertex:tg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:og,lights_lambert_pars_fragment:ag,lights_pars_begin:lg,lights_toon_fragment:ug,lights_toon_pars_fragment:dg,lights_phong_fragment:hg,lights_phong_pars_fragment:fg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:_g,lights_fragment_end:vg,lightprobes_pars_fragment:xg,logdepthbuf_fragment:Mg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:bg,map_fragment:wg,map_pars_fragment:Eg,map_particle_fragment:Tg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Cg,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Pg,morphcolor_vertex:Lg,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Ug,normal_fragment_begin:Ng,normal_fragment_maps:Fg,normal_pars_fragment:Og,normal_pars_vertex:Bg,normal_vertex:kg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Wg,opaque_fragment:$g,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:Kg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:jg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:e_,shadowmap_vertex:t_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:l_,tonemapping_fragment:c_,tonemapping_pars_fragment:u_,transmission_fragment:d_,transmission_pars_fragment:h_,uv_pars_fragment:f_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:__,background_frag:v_,backgroundCube_vert:x_,backgroundCube_frag:M_,cube_vert:y_,cube_frag:S_,depth_vert:b_,depth_frag:w_,distance_vert:E_,distance_frag:T_,equirect_vert:A_,equirect_frag:C_,linedashed_vert:R_,linedashed_frag:P_,meshbasic_vert:L_,meshbasic_frag:D_,meshlambert_vert:I_,meshlambert_frag:U_,meshmatcap_vert:N_,meshmatcap_frag:F_,meshnormal_vert:O_,meshnormal_frag:B_,meshphong_vert:k_,meshphong_frag:z_,meshphysical_vert:H_,meshphysical_frag:G_,meshtoon_vert:V_,meshtoon_frag:W_,points_vert:$_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:K_,sprite_frag:Z_},Ve={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Wn={basic:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:On([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:On([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Je(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:On([Ve.points,Ve.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:On([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:On([Ve.common,Ve.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:On([Ve.sprite,Ve.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:On([Ve.common,Ve.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:On([Ve.lights,Ve.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Wn.physical={uniforms:On([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const Ao={r:0,b:0,g:0},J_=new Qt,rf=new vt;rf.set(-1,0,0,0,1,0,0,0,1);function j_(n,e,t,i,s,r){const o=new Je(0);let a=s===!0?0:1,l,u,c=null,f=0,d=null;function h(S){let D=S.isScene===!0?S.background:null;if(D&&D.isTexture){const E=S.backgroundBlurriness>0;D=e.get(D,E)}return D}function _(S){let D=!1;const E=h(S);E===null?p(o,a):E&&E.isColor&&(p(E,1),D=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,D){const E=h(D);E&&(E.isCubeTexture||E.mapping===ha)?(u===void 0&&(u=new xt(new kn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Qs(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=E,u.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(D.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(rf),u.material.toneMapped=Nt.getTransfer(E.colorSpace)!==qt,(c!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new xt(new Vi(2,2),new un({name:"BackgroundMaterial",uniforms:Qs(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(E.colorSpace)!==qt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(c!==E||f!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=E,f=E.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,D){S.getRGB(Ao,jh(n)),t.buffers.color.setClear(Ao.r,Ao.g,Ao.b,D,r)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,D=1){o.set(S),a=D,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(o,a)},render:_,addToRenderList:x,dispose:m}}function Q_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(U,N,$,W,L){let y=!1;const v=f(U,W,$,N);r!==v&&(r=v,u(r.object)),y=h(U,W,$,L),y&&_(U,W,$,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(y||o)&&(o=!1,E(U,N,$,W),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function u(U){return n.bindVertexArray(U)}function c(U){return n.deleteVertexArray(U)}function f(U,N,$,W){const L=W.wireframe===!0;let y=i[N.id];y===void 0&&(y={},i[N.id]=y);const v=U.isInstancedMesh===!0?U.id:0;let P=y[v];P===void 0&&(P={},y[v]=P);let I=P[$.id];I===void 0&&(I={},P[$.id]=I);let G=I[L];return G===void 0&&(G=d(l()),I[L]=G),G}function d(U){const N=[],$=[],W=[];for(let L=0;L<t;L++)N[L]=0,$[L]=0,W[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:$,attributeDivisors:W,object:U,attributes:{},index:null}}function h(U,N,$,W){const L=r.attributes,y=N.attributes;let v=0;const P=$.getAttributes();for(const I in P)if(P[I].location>=0){const F=L[I];let re=y[I];if(re===void 0&&(I==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),I==="instanceColor"&&U.instanceColor&&(re=U.instanceColor)),F===void 0||F.attribute!==re||re&&F.data!==re.data)return!0;v++}return r.attributesNum!==v||r.index!==W}function _(U,N,$,W){const L={},y=N.attributes;let v=0;const P=$.getAttributes();for(const I in P)if(P[I].location>=0){let F=y[I];F===void 0&&(I==="instanceMatrix"&&U.instanceMatrix&&(F=U.instanceMatrix),I==="instanceColor"&&U.instanceColor&&(F=U.instanceColor));const re={};re.attribute=F,F&&F.data&&(re.data=F.data),L[I]=re,v++}r.attributes=L,r.attributesNum=v,r.index=W}function x(){const U=r.newAttributes;for(let N=0,$=U.length;N<$;N++)U[N]=0}function p(U){m(U,0)}function m(U,N){const $=r.newAttributes,W=r.enabledAttributes,L=r.attributeDivisors;$[U]=1,W[U]===0&&(n.enableVertexAttribArray(U),W[U]=1),L[U]!==N&&(n.vertexAttribDivisor(U,N),L[U]=N)}function S(){const U=r.newAttributes,N=r.enabledAttributes;for(let $=0,W=N.length;$<W;$++)N[$]!==U[$]&&(n.disableVertexAttribArray($),N[$]=0)}function D(U,N,$,W,L,y,v){v===!0?n.vertexAttribIPointer(U,N,$,L,y):n.vertexAttribPointer(U,N,$,W,L,y)}function E(U,N,$,W){x();const L=W.attributes,y=$.getAttributes(),v=N.defaultAttributeValues;for(const P in y){const I=y[P];if(I.location>=0){let G=L[P];if(G===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(G=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(G=U.instanceColor)),G!==void 0){const F=G.normalized,re=G.itemSize,ie=e.get(G);if(ie===void 0)continue;const De=ie.buffer,Ue=ie.type,Xe=ie.bytesPerElement,V=Ue===n.INT||Ue===n.UNSIGNED_INT||G.gpuType===zc;if(G.isInterleavedBufferAttribute){const q=G.data,ye=q.stride,He=G.offset;if(q.isInstancedInterleavedBuffer){for(let ze=0;ze<I.locationSize;ze++)m(I.location+ze,q.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ze=0;ze<I.locationSize;ze++)p(I.location+ze);n.bindBuffer(n.ARRAY_BUFFER,De);for(let ze=0;ze<I.locationSize;ze++)D(I.location+ze,re/I.locationSize,Ue,F,ye*Xe,(He+re/I.locationSize*ze)*Xe,V)}else{if(G.isInstancedBufferAttribute){for(let q=0;q<I.locationSize;q++)m(I.location+q,G.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let q=0;q<I.locationSize;q++)p(I.location+q);n.bindBuffer(n.ARRAY_BUFFER,De);for(let q=0;q<I.locationSize;q++)D(I.location+q,re/I.locationSize,Ue,F,re*Xe,re/I.locationSize*q*Xe,V)}}else if(v!==void 0){const F=v[P];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(I.location,F);break;case 3:n.vertexAttrib3fv(I.location,F);break;case 4:n.vertexAttrib4fv(I.location,F);break;default:n.vertexAttrib1fv(I.location,F)}}}}S()}function T(){g();for(const U in i){const N=i[U];for(const $ in N){const W=N[$];for(const L in W){const y=W[L];for(const v in y)c(y[v].object),delete y[v];delete W[L]}}delete i[U]}}function C(U){if(i[U.id]===void 0)return;const N=i[U.id];for(const $ in N){const W=N[$];for(const L in W){const y=W[L];for(const v in y)c(y[v].object),delete y[v];delete W[L]}}delete i[U.id]}function O(U){for(const N in i){const $=i[N];for(const W in $){const L=$[W];if(L[U.id]===void 0)continue;const y=L[U.id];for(const v in y)c(y[v].object),delete y[v];delete L[U.id]}}}function M(U){for(const N in i){const $=i[N],W=U.isInstancedMesh===!0?U.id:0,L=$[W];if(L!==void 0){for(const y in L){const v=L[y];for(const P in v)c(v[P].object),delete v[P];delete L[y]}delete $[W],Object.keys($).length===0&&delete i[N]}}}function g(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:g,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfObject:M,releaseStatesOfProgram:O,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function ev(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let h=0;h<c;h++)d+=u[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function tv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==hi&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){const M=O===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Jn&&O!==wi&&!M&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(_t("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),D=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:D,maxFragmentUniforms:E,maxSamples:T,samples:C}}function nv(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Qi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=c(f,d,0)},this.setState=function(f,d,h){const _=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||_===null||_.length===0||r&&!p)r?c(null):u();else{const S=r?0:i,D=S*4;let E=m.clippingState||null;l.value=E,E=c(_,d,D,h);for(let T=0;T!==D;++T)E[T]=t[T];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,h,_){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,_!==!0||p===null){const m=h+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let D=0,E=h;D!==x;++D,E+=4)o.copy(f[D]).applyMatrix4(S,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}const qs=4,iv=6,sv=20,rv=256,mr=new ma,sd=new Je;let Ja=null,ja=0,Qa=0,el=!1;const ov=new X,os=new X;class rd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=ov}=r;Ja=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ja,ja,Qa),this._renderer.xr.enabled=el,e.scissorTest=!1,Gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ja=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Dn,format:hi,colorSpace:ta,depthBuffer:!1},s=od(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=av(r)),this._blurMaterial=cv(r,e,t),this._ggxMaterial=lv(r,e,t)}return s}_compileMaterial(e){const t=new xt(new on,e);this._renderer.compile(t,mr)}_sceneToCubeUV(e,t,i,s,r){const l=new Vn(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(sd),f.toneMapping=Ci,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xt(new kn,new fi({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,p=x.material;let m=!1;const S=e.background;S?S.isColor&&(p.color.copy(S),e.background=null,m=!0):(p.color.copy(sd),m=!0);for(let D=0;D<6;D++){const E=D%3;E===0?(l.up.set(0,u[D],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+c[D],r.y,r.z)):E===1?(l.up.set(0,0,u[D]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+c[D],r.z)):(l.up.set(0,u[D],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+c[D]));const T=this._cubeSize;Gs(s,E*T,D>2?T:0,T,T),f.setRenderTarget(s),m&&f.render(x,l),f.render(e,l)}f.toneMapping=h,f.autoClear=d,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===_s||e.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Gs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,mr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const l=o.uniforms,u=i/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),f=Math.sqrt(u*u-c*c),d=u*1.25,h=f*d,{_lodMax:_}=this,x=this._sizeLods[i],p=3*x*(i>_-qs?i-_+qs:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=_-t,Gs(r,p,m,3*x,2*x),s.setRenderTarget(r),s.render(a,mr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-i,Gs(e,p,m,3*x,2*x),s.setRenderTarget(e),s.render(a,mr)}_blur(e,t,i,s){const r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){const o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=e.texture,u.sigma.value=r,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],f=3*c*(s>this._lodMax-qs?s-this._lodMax+qs:0),d=4*(this._cubeSize-c);Gs(t,f,d,3*c,2*c),o.setRenderTarget(t),o.render(l,mr)}}function av(n){const e=[],t=[];let i=n;const s=n-qs+1+iv;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);const a=1/(o-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,d=6,h=3,_=new Float32Array(h*d*f),x=new Float32Array(h*d*f);for(let m=0;m<f;m++){const S=m%3*2/3-1,D=m>2?0:-1,E=[S,D,0,S+2/3,D,0,S+2/3,D+1,0,S,D,0,S+2/3,D+1,0,S,D+1,0];_.set(E,h*d*m);for(let T=0;T<d;T++){const C=c[T*2]*2-1,O=c[T*2+1]*2-1;m===0?os.set(1,O,C):m===1?os.set(-C,1,-O):m===2?os.set(-C,O,1):m===3?os.set(-1,O,-C):m===4?os.set(-C,-1,O):os.set(C,O,-1),os.toArray(x,(m*d+T)*h)}}const p=new on;p.setAttribute("position",new $n(_,h)),p.setAttribute("outputDirection",new $n(x,h)),t.push(new xt(p,null)),i>qs&&i--}return{lodMeshes:t,sizeLods:e}}function od(n,e,t){const i=new En(n,e,t);return i.texture.mapping=ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function lv(n,e,t){return new un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ga(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function cv(n,e,t){return new un({name:"SphericalGaussianBlur",defines:{SAMPLES:sv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ga(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function ad(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function ld(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function ga(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class of extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new kn(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:Ai});r.uniforms.tEquirect.value=t;const o=new xt(s,r),a=t.minFilter;return t.minFilter===ds&&(t.minFilter=gn),new a0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}function uv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?o(d):r(d)}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===wa||h===Ea)if(e.has(d)){const _=e.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const x=new of(_.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",u),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const h=d.mapping,_=h===wa||h===Ea,x=h===_s||h===Js;if(_||x){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new rd(n)),p=_?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return _&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new rd(n)),p=_?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,h){return h===wa?d.mapping=_s:h===Ea&&(d.mapping=Js),d}function l(d){let h=0;const _=6;for(let x=0;x<_;x++)d[x]!==void 0&&h++;return h===_}function u(d){const h=d.target;h.removeEventListener("dispose",u);const _=e.get(h);_!==void 0&&(e.delete(h),_.dispose())}function c(d){const h=d.target;h.removeEventListener("dispose",c);const _=t.get(h);_!==void 0&&(t.delete(h),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function dv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ks("WebGLRenderer: "+i+" extension not supported."),s}}}function hv(n,e,t,i){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];const h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const h in d)e.update(d[h],n.ARRAY_BUFFER)}function u(f){const d=[],h=f.index,_=f.attributes.position;let x=0;if(_===void 0)return;if(h!==null){const S=h.array;x=h.version;for(let D=0,E=S.length;D<E;D+=3){const T=S[D+0],C=S[D+1],O=S[D+2];d.push(T,C,C,O,O,T)}}else{const S=_.array;x=_.version;for(let D=0,E=S.length/3-1;D<E;D+=3){const T=D+0,C=D+1,O=D+2;d.push(T,C,C,O,O,T)}}const p=new(_.count>=65535?Xh:$h)(d,1);p.version=x;const m=r.get(f);m&&e.remove(m),r.set(f,p)}function c(f){const d=r.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&u(f)}else u(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function fv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function u(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,f*o,h),t.update(d,i,h))}function c(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,h);let x=0;for(let p=0;p<h;p++)x+=d[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function pv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function mv(n,e,t){const i=new WeakMap,s=new Zt;function r(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let g=function(){O.dispose(),i.delete(a),a.removeEventListener("dispose",g)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let D=0;h===!0&&(D=1),_===!0&&(D=2),x===!0&&(D=3);let E=a.attributes.position.count*D,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const C=new Float32Array(E*T*4*f),O=new Vh(C,E,T,f);O.type=wi,O.needsUpdate=!0;const M=D*4;for(let w=0;w<f;w++){const U=p[w],N=m[w],$=S[w],W=E*T*4*w;for(let L=0;L<U.count;L++){const y=L*M;h===!0&&(s.fromBufferAttribute(U,L),C[W+y+0]=s.x,C[W+y+1]=s.y,C[W+y+2]=s.z,C[W+y+3]=0),_===!0&&(s.fromBufferAttribute(N,L),C[W+y+4]=s.x,C[W+y+5]=s.y,C[W+y+6]=s.z,C[W+y+7]=0),x===!0&&(s.fromBufferAttribute($,L),C[W+y+8]=s.x,C[W+y+9]=s.y,C[W+y+10]=s.z,C[W+y+11]=$.itemSize===4?s.w:1)}}d={count:f,texture:O,size:new nt(E,T)},i.set(a,d),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<u.length;x++)h+=u[x];const _=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function gv(n,e,t,i,s){let r=new WeakMap;function o(u){const c=s.render.frame,f=u.geometry,d=e.get(u,f);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){const h=u.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function a(){r=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const _v={[Uc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Fc]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function vv(n,e,t,i,s,r){const o=new En(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new on;u.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ot([0,2,0,0,2,0],2));const c=new Qh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new xt(u,c),d=new ma(-1,1,1,-1,0,1);let h=null,_=null,x=!1,p,m=null,S=[],D=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let C=0;C<S.length;C++){const O=S[C];O.setSize&&O.setSize(E,T)}},this.setEffects=function(E){S=E,D=S.length>0&&S[0].isRenderPass===!0;const T=o.width,C=o.height;S.length>0&&a===null&&(a=new En(T,C,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new En(T,C,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));for(let O=0;O<S.length;O++){const M=S[O];M.setSize&&M.setSize(T,C)}},this.begin=function(E,T){if(x||E.toneMapping===Ci&&S.length===0)return!1;if(m=T,T!==null){const C=T.width,O=T.height;(o.width!==C||o.height!==O)&&this.setSize(C,O)}return D===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=Ci,!0},this.hasRenderPass=function(){return D},this.end=function(E,T){E.toneMapping=p,x=!0;let C=o,O=a;for(let M=0;M<S.length;M++){const g=S[M];g.enabled!==!1&&(g.render(E,O,C,T),g.needsSwap!==!1&&(C=O,O=O===a?l:a))}if(h!==E.outputColorSpace||_!==E.toneMapping){h=E.outputColorSpace,_=E.toneMapping,c.defines={},Nt.getTransfer(h)===qt&&(c.defines.SRGB_TRANSFER="");const M=_v[_];M&&(c.defines[M]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(m),E.render(f,d),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const af=new In,vc=new Wr(1,1),lf=new Vh,cf=new Lm,uf=new Zh,cd=[],ud=[],dd=new Float32Array(16),hd=new Float32Array(9),fd=new Float32Array(4);function sr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=cd[s];if(r===void 0&&(r=new Float32Array(s),cd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _a(n,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function Sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function bv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;fd.set(i),n.uniformMatrix2fv(this.addr,!1,fd),fn(t,i)}}function wv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;hd.set(i),n.uniformMatrix3fv(this.addr,!1,hd),fn(t,i)}}function Ev(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;dd.set(i),n.uniformMatrix4fv(this.addr,!1,dd),fn(t,i)}}function Tv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function Cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function Rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function Pv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Lv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function Dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function Iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function Uv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(vc.compareFunction=t.isReversedDepthBuffer()?qc:Xc,r=vc):r=af,t.setTexture2D(e||r,s)}function Nv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cf,s)}function Fv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||uf,s)}function Ov(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lf,s)}function Bv(n){switch(n){case 5126:return xv;case 35664:return Mv;case 35665:return yv;case 35666:return Sv;case 35674:return bv;case 35675:return wv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Cv;case 35669:case 35673:return Rv;case 5125:return Pv;case 36294:return Lv;case 36295:return Dv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function kv(n,e){n.uniform1fv(this.addr,e)}function zv(n,e){const t=sr(e,this.size,2);n.uniform2fv(this.addr,t)}function Hv(n,e){const t=sr(e,this.size,3);n.uniform3fv(this.addr,t)}function Gv(n,e){const t=sr(e,this.size,4);n.uniform4fv(this.addr,t)}function Vv(n,e){const t=sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wv(n,e){const t=sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $v(n,e){const t=sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Xv(n,e){n.uniform1iv(this.addr,e)}function qv(n,e){n.uniform2iv(this.addr,e)}function Yv(n,e){n.uniform3iv(this.addr,e)}function Kv(n,e){n.uniform4iv(this.addr,e)}function Zv(n,e){n.uniform1uiv(this.addr,e)}function Jv(n,e){n.uniform2uiv(this.addr,e)}function jv(n,e){n.uniform3uiv(this.addr,e)}function Qv(n,e){n.uniform4uiv(this.addr,e)}function ex(n,e,t){const i=this.cache,s=e.length,r=_a(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=vc:o=af;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function tx(n,e,t){const i=this.cache,s=e.length,r=_a(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cf,r[o])}function nx(n,e,t){const i=this.cache,s=e.length,r=_a(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||uf,r[o])}function ix(n,e,t){const i=this.cache,s=e.length,r=_a(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lf,r[o])}function sx(n){switch(n){case 5126:return kv;case 35664:return zv;case 35665:return Hv;case 35666:return Gv;case 35674:return Vv;case 35675:return Wv;case 35676:return $v;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return Kv;case 5125:return Zv;case 36294:return Jv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class rx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bv(t.type)}}class ox{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sx(t.type)}}class ax{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const tl=/(\w+)(\])?(\[|\.)?/g;function pd(n,e){n.seq.push(e),n.map[e.id]=e}function lx(n,e,t){const i=n.name,s=i.length;for(tl.lastIndex=0;;){const r=tl.exec(i),o=tl.lastIndex;let a=r[1];const l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){pd(t,u===void 0?new rx(a,n,e):new ox(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new ax(a),pd(t,f)),t=f}}}class $o{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);lx(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function md(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const cx=37297;let ux=0;function dx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const gd=new vt;function hx(n){Nt._getMatrix(gd,Nt.workingColorSpace,n);const e=`mat3( ${gd.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case na:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _d(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dx(n.getShaderSource(e),a)}else return r}function fx(n,e){const t=hx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const px={[Uc]:"Linear",[Nc]:"Reinhard",[Fc]:"Cineon",[da]:"ACESFilmic",[Bc]:"AgX",[kc]:"Neutral",[Oc]:"Custom"};function mx(n,e){const t=px[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Co=new X;function gx(){Nt.getLuminanceCoefficients(Co);const n=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function vx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Cr(n){return n!==""}function vd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(n){return n.replace(Mx,Sx)}const yx=new Map;function Sx(n,e){let t=Et[e];if(t===void 0){const i=yx.get(e);if(i!==void 0)t=Et[i],_t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return xc(t)}const bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(n){return n.replace(bx,wx)}function wx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Ex={[Lr]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function Tx(n){return Ex[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ax={[_s]:"ENVMAP_TYPE_CUBE",[Js]:"ENVMAP_TYPE_CUBE",[ha]:"ENVMAP_TYPE_CUBE_UV"};function Cx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Ax[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Rx={[Js]:"ENVMAP_MODE_REFRACTION"};function Px(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Lx={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[Kp]:"ENVMAP_BLENDING_ADD"};function Dx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ix(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ux(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Tx(t),u=Cx(t),c=Px(t),f=Dx(t),d=Ix(t),h=_x(t),_=vx(r),x=s.createProgram();let p,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Cr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Cr).join(`
`),m.length>0&&(m+=`
`)):(p=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),m=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?Et.tonemapping_pars_fragment:"",t.toneMapping!==Ci?mx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,fx("linearToOutputTexel",t.outputColorSpace),gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),o=xc(o),o=vd(o,t),o=xd(o,t),a=xc(a),a=vd(a,t),a=xd(a,t),o=Md(o),a=Md(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const D=S+p+o,E=S+m+a,T=md(s,s.VERTEX_SHADER,D),C=md(s,s.FRAGMENT_SHADER,E);s.attachShader(x,T),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function O(U){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(T)||"",W=s.getShaderInfoLog(C)||"",L=N.trim(),y=$.trim(),v=W.trim();let P=!0,I=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,C);else{const G=_d(s,T,"vertex"),F=_d(s,C,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+L+`
`+G+`
`+F)}else L!==""?_t("WebGLProgram: Program Info Log:",L):(y===""||v==="")&&(I=!1);I&&(U.diagnostics={runnable:P,programLog:L,vertexShader:{log:y,prefix:p},fragmentShader:{log:v,prefix:m}})}s.deleteShader(T),s.deleteShader(C),M=new $o(s,x),g=xx(s,x)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let g;this.getAttributes=function(){return g===void 0&&O(this),g};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,cx)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ux++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=C,this}let Nx=0;class Fx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ox(e),t.set(e,i)),i}}class Ox{constructor(e){this.id=Nx++,this.code=e,this.usedTimes=0}}function Bx(n){return n===vs||n===Qo||n===ea}function kx(n,e,t,i,s,r){const o=new Zc,a=new Fx,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer;let d=i.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,g,w,U,N,$){const W=U.fog,L=N.geometry,y=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,v=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,P=e.get(M.envMap||y,v),I=P&&P.mapping===ha?P.image.height:null,G=h[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&_t("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const F=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,re=F!==void 0?F.length:0;let ie=0;L.morphAttributes.position!==void 0&&(ie=1),L.morphAttributes.normal!==void 0&&(ie=2),L.morphAttributes.color!==void 0&&(ie=3);let De,Ue,Xe,V;if(G){const Ht=Wn[G];De=Ht.vertexShader,Ue=Ht.fragmentShader}else{De=M.vertexShader,Ue=M.fragmentShader;const Ht=a.getVertexShaderStage(M),Pt=a.getFragmentShaderStage(M);a.update(M,Ht,Pt),Xe=Ht.id,V=Pt.id}const q=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,ze=N.isBatchedMesh===!0,ft=!!M.map,Gt=!!M.matcap,tt=!!P,Tt=!!M.aoMap,Ut=!!M.lightMap,Mt=!!M.bumpMap&&M.wireframe===!1,Xt=!!M.normalMap,Bt=!!M.displacementMap,en=!!M.emissiveMap,Wt=!!M.metalnessMap,$t=!!M.roughnessMap,j=M.anisotropy>0,Rt=M.clearcoat>0,Lt=M.dispersion>0,z=M.retroreflectivity>0,b=M.iridescence>0,te=M.sheen>0,se=M.transmission>0,ue=j&&!!M.anisotropyMap,Ce=Rt&&!!M.clearcoatMap,Ne=Rt&&!!M.clearcoatNormalMap,he=Rt&&!!M.clearcoatRoughnessMap,de=b&&!!M.iridescenceMap,Oe=b&&!!M.iridescenceThicknessMap,je=te&&!!M.sheenColorMap,Ae=te&&!!M.sheenRoughnessMap,Le=!!M.specularMap,Qe=!!M.specularColorMap,at=!!M.specularIntensityMap,ht=se&&!!M.transmissionMap,J=se&&!!M.thicknessMap,Be=!!M.gradientMap,pe=!!M.alphaMap,ke=M.alphaTest>0,$e=!!M.alphaHash,Me=!!M.extensions;let Ye=Ci;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ye=n.toneMapping);const Ze={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:De,fragmentShader:Ue,defines:M.defines,customVertexShaderID:Xe,customFragmentShaderID:V,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ze,batchingColor:ze&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ft,matcap:Gt,envMap:tt,envMapMode:tt&&P.mapping,envMapCubeUVHeight:I,aoMap:Tt,lightMap:Ut,bumpMap:Mt,normalMap:Xt,displacementMap:Bt,emissiveMap:en,normalMapObjectSpace:Xt&&M.normalMapType===jp,normalMapTangentSpace:Xt&&M.normalMapType===mc,packedNormalMap:Xt&&M.normalMapType===mc&&Bx(M.normalMap.format),metalnessMap:Wt,roughnessMap:$t,anisotropy:j,anisotropyMap:ue,clearcoat:Rt,clearcoatMap:Ce,clearcoatNormalMap:Ne,clearcoatRoughnessMap:he,dispersion:Lt,retroreflection:z,iridescence:b,iridescenceMap:de,iridescenceThicknessMap:Oe,sheen:te,sheenColorMap:je,sheenRoughnessMap:Ae,specularMap:Le,specularColorMap:Qe,specularIntensityMap:at,transmission:se,transmissionMap:ht,thicknessMap:J,gradientMap:Be,opaque:M.transparent===!1&&M.blending===Dr&&M.alphaToCoverage===!1,alphaMap:pe,alphaTest:ke,alphaHash:$e,combine:M.combine,mapUv:ft&&_(M.map.channel),aoMapUv:Tt&&_(M.aoMap.channel),lightMapUv:Ut&&_(M.lightMap.channel),bumpMapUv:Mt&&_(M.bumpMap.channel),normalMapUv:Xt&&_(M.normalMap.channel),displacementMapUv:Bt&&_(M.displacementMap.channel),emissiveMapUv:en&&_(M.emissiveMap.channel),metalnessMapUv:Wt&&_(M.metalnessMap.channel),roughnessMapUv:$t&&_(M.roughnessMap.channel),anisotropyMapUv:ue&&_(M.anisotropyMap.channel),clearcoatMapUv:Ce&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:je&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&_(M.sheenRoughnessMap.channel),specularMapUv:Le&&_(M.specularMap.channel),specularColorMapUv:Qe&&_(M.specularColorMap.channel),specularIntensityMapUv:at&&_(M.specularIntensityMap.channel),transmissionMapUv:ht&&_(M.transmissionMap.channel),thicknessMapUv:J&&_(M.thicknessMap.channel),alphaMapUv:pe&&_(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Xt||j),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(ft||pe),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&Xt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ie,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:$.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:ft&&M.map.isVideoTexture===!0&&Nt.getTransfer(M.map.colorSpace)===qt,decodeVideoTextureEmissive:en&&M.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(M.emissiveMap.colorSpace)===qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ni,flipSided:M.side===Xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Me&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&M.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function p(M){const g=[];if(M.shaderID?g.push(M.shaderID):(g.push(M.customVertexShaderID),g.push(M.customFragmentShaderID)),M.defines!==void 0)for(const w in M.defines)g.push(w),g.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(m(g,M),S(g,M),g.push(n.outputColorSpace)),g.push(M.customProgramCacheKey),g.join()}function m(M,g){M.push(g.precision),M.push(g.outputColorSpace),M.push(g.envMapMode),M.push(g.envMapCubeUVHeight),M.push(g.mapUv),M.push(g.alphaMapUv),M.push(g.lightMapUv),M.push(g.aoMapUv),M.push(g.bumpMapUv),M.push(g.normalMapUv),M.push(g.displacementMapUv),M.push(g.emissiveMapUv),M.push(g.metalnessMapUv),M.push(g.roughnessMapUv),M.push(g.anisotropyMapUv),M.push(g.clearcoatMapUv),M.push(g.clearcoatNormalMapUv),M.push(g.clearcoatRoughnessMapUv),M.push(g.iridescenceMapUv),M.push(g.iridescenceThicknessMapUv),M.push(g.sheenColorMapUv),M.push(g.sheenRoughnessMapUv),M.push(g.specularMapUv),M.push(g.specularColorMapUv),M.push(g.specularIntensityMapUv),M.push(g.transmissionMapUv),M.push(g.thicknessMapUv),M.push(g.combine),M.push(g.fogExp2),M.push(g.sizeAttenuation),M.push(g.morphTargetsCount),M.push(g.morphAttributeCount),M.push(g.numSunLights),M.push(g.numDirLights),M.push(g.numPointLights),M.push(g.numSpotLights),M.push(g.numSpotLightMaps),M.push(g.numHemiLights),M.push(g.numRectAreaLights),M.push(g.numSunLightShadows),M.push(g.numDirLightShadows),M.push(g.numPointLightShadows),M.push(g.numSpotLightShadows),M.push(g.numSpotLightShadowsWithMaps),M.push(g.numLightProbes),M.push(g.shadowMapType),M.push(g.toneMapping),M.push(g.numClippingPlanes),M.push(g.numClipIntersection),M.push(g.depthPacking)}function S(M,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function D(M){const g=h[M.type];let w;if(g){const U=Wn[g];w=xs.clone(U.uniforms)}else w=M.uniforms;return w}function E(M,g){let w=c.get(g);return w!==void 0?++w.usedTimes:(w=new Ux(n,g,M,s),u.push(w),c.set(g,w)),w}function T(M){if(--M.usedTimes===0){const g=u.indexOf(M);u[g]=u[u.length-1],u.pop(),c.delete(M.cacheKey),M.destroy()}}function C(M){a.remove(M)}function O(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:D,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:O}}function zx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Hx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Sd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bd(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,_,x,p,m){let S=n[e];return S===void 0?(S={id:d.id,object:d,geometry:h,material:_,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},n[e]=S):(S.id=d.id,S.object=d,S.geometry=h,S.material=_,S.materialVariant=o(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=p,S.group=m),e++,S}function l(d,h,_,x,p,m,S){S.reversedDepth===!0&&(p=-p);const D=a(d,h,_,x,p,m);_.transmission>0?i.push(D):_.transparent===!0?s.push(D):t.push(D)}function u(d,h,_,x,p,m){const S=a(d,h,_,x,p,m);_.transmission>0?i.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function c(d,h){t.length>1&&t.sort(d||Hx),i.length>1&&i.sort(h||Sd),s.length>1&&s.sort(h||Sd)}function f(){for(let d=e,h=n.length;d<h;d++){const _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:u,finish:f,sort:c}}function Gx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new bd,n.set(i,[o])):s>=r.length?(o=new bd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Vx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Je};break;case"SpotLight":t={position:new X,direction:new X,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Wx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let $x=0;function Xx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qx(n){const e=new Vx,t=Wx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new X);const s=new X,r=new Qt,o=new Qt;function a(u){let c=0,f=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let h=0,_=0,x=0,p=0,m=0,S=0,D=0,E=0,T=0,C=0,O=0,M=0,g=0,w=0;u.sort(Xx);for(let N=0,$=u.length;N<$;N++){const W=u[N],L=W.color,y=W.intensity,v=W.distance;let P=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===vs?P=W.shadow.map.texture:P=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)c+=L.r*y,f+=L.g*y,d+=L.b*y;else if(W.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(W.sh.coefficients[I],y);w++}else if(W.isSunLight){const I=e.get(W);if(I.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const G=W.shadow,F=t.get(W);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[_]=F,i.sunShadowMap[_]=P;const re=G.getViewportCount();for(let ie=0;ie<re;ie++)i.sunShadowMatrix[x+ie]=G.getMatrix(ie),i.sunShadowCascade[x+ie]=G._cascadeData[ie];x+=re,_++}i.sun[h]=I,h++}else if(W.isDirectionalLight){const I=e.get(W);if(I.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const G=W.shadow,F=t.get(W);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=P,i.directionalShadowMatrix[p]=W.shadow.matrix,T++}i.directional[p]=I,p++}else if(W.isSpotLight){const I=e.get(W);I.position.setFromMatrixPosition(W.matrixWorld),I.color.copy(L).multiplyScalar(y),I.distance=v,I.coneCos=Math.cos(W.angle),I.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),I.decay=W.decay,i.spot[S]=I;const G=W.shadow;if(W.map&&(i.spotLightMap[M]=W.map,M++,G.updateMatrices(W),W.castShadow&&g++),i.spotLightMatrix[S]=G.matrix,W.castShadow){const F=t.get(W);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,i.spotShadow[S]=F,i.spotShadowMap[S]=P,O++}S++}else if(W.isRectAreaLight){const I=e.get(W);I.color.copy(L).multiplyScalar(y),I.halfWidth.set(W.width*.5,0,0),I.halfHeight.set(0,W.height*.5,0),i.rectArea[D]=I,D++}else if(W.isPointLight){const I=e.get(W);if(I.color.copy(W.color).multiplyScalar(W.intensity),I.distance=W.distance,I.decay=W.decay,W.castShadow){const G=W.shadow,F=t.get(W);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=P,i.pointShadowMatrix[m]=W.shadow.matrix,C++}i.point[m]=I,m++}else if(W.isHemisphereLight){const I=e.get(W);I.skyColor.copy(W.color).multiplyScalar(y),I.groundColor.copy(W.groundColor).multiplyScalar(y),i.hemi[E]=I,E++}}D>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;const U=i.hash;(U.sunLength!==h||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==S||U.rectAreaLength!==D||U.hemiLength!==E||U.numSunShadows!==_||U.numDirectionalShadows!==T||U.numPointShadows!==C||U.numSpotShadows!==O||U.numSpotMaps!==M||U.numLightProbes!==w)&&(i.sun.length=h,i.directional.length=p,i.spot.length=S,i.rectArea.length=D,i.point.length=m,i.hemi.length=E,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=O,i.spotShadowMap.length=O,i.spotLightMatrix.length=O+M-g,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=g,i.numLightProbes=w,U.sunLength=h,U.directionalLength=p,U.pointLength=m,U.spotLength=S,U.rectAreaLength=D,U.hemiLength=E,U.numSunShadows=_,U.numDirectionalShadows=T,U.numPointShadows=C,U.numSpotShadows=O,U.numSpotMaps=M,U.numLightProbes=w,i.version=$x++)}function l(u,c){let f=0,d=0,h=0,_=0,x=0,p=0;const m=c.matrixWorldInverse;for(let S=0,D=u.length;S<D;S++){const E=u[S];if(E.isSunLight){const T=i.sun[f];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),f++}else if(E.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(E.isSpotLight){const T=i.spot[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),_++}else if(E.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),h++}else if(E.isHemisphereLight){const T=i.hemi[p];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function wd(n){const e=new qx(n),t=[],i=[],s=[];function r(d){f.camera=d,t.length=0,i.length=0,s.length=0}function o(d){t.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){e.setup(t)}function c(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:u,setupLightsView:c,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Yx(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new wd(n),e.set(s,[a])):r>=o.length?(a=new wd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],jx=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Ed=new Qt,gr=new X,nl=new X;function Qx(n,e,t){let i=new Jc;const s=new nt,r=new nt,o=new Zt,a=new e0,l=new t0,u={},c=t.maxTextureSize,f={[gs]:Xn,[Xn]:gs,[ni]:ni},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Kx,fragmentShader:Zx}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const _=new on;_.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let m=this.type;this.render=function(C,O,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===Rp&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);const g=n.getRenderTarget(),w=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ai),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const $=m!==this.type;$&&O.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(L=>L.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,L=C.length;W<L;W++){const y=C[W],v=y.shadow;if(v===void 0){_t("WebGLShadowMap:",y,"has no shadow.");continue}if(v.autoUpdate===!1&&v.needsUpdate===!1)continue;s.copy(v.mapSize);const P=v.getFrameExtents();s.multiply(P),r.copy(v.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/P.x),s.x=r.x*P.x,v.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/P.y),s.y=r.y*P.y,v.mapSize.y=r.y));const I=n.state.buffers.depth.getReversed();if(v.camera._reversedDepth=I,v.map===null||$===!0){if(v.map!==null&&(v.map.depthTexture!==null&&(v.map.depthTexture.dispose(),v.map.depthTexture=null),v.map.dispose()),this.type===Ar){if(y.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}v.map=new En(s.x,s.y,{format:vs,type:Dn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),v.map.texture.name=y.name+".shadowMap",v.map.depthTexture=new Wr(s.x,s.y,wi),v.map.depthTexture.name=y.name+".shadowMapDepth",v.map.depthTexture.format=Hi,v.map.depthTexture.compareFunction=null,v.map.depthTexture.minFilter=wn,v.map.depthTexture.magFilter=wn}else y.isPointLight?(v.map=new of(s.x),v.map.depthTexture=new Km(s.x,Ri)):(v.map=new En(s.x,s.y),v.map.depthTexture=new Wr(s.x,s.y,Ri)),v.map.depthTexture.name=y.name+".shadowMap",v.map.depthTexture.format=Hi,this.type===Lr?(v.map.depthTexture.compareFunction=I?qc:Xc,v.map.depthTexture.minFilter=gn,v.map.depthTexture.magFilter=gn):(v.map.depthTexture.compareFunction=null,v.map.depthTexture.minFilter=wn,v.map.depthTexture.magFilter=wn);v.camera.updateProjectionMatrix()}v.map.isWebGLCubeRenderTarget!==!0&&(v.map.width!==s.x||v.map.height!==s.y)&&v.map.setSize(s.x,s.y);const G=v.map.isWebGLCubeRenderTarget?6:v.getViewportCount();y.isPointLight!==!0&&v.updateMatrices(y,M);for(let F=0;F<G;F++){const re=v.getCamera(F);if(y.isPointLight){const ie=v.camera,De=v.matrix,Ue=y.distance||ie.far;Ue!==ie.far&&(ie.far=Ue,ie.updateProjectionMatrix()),gr.setFromMatrixPosition(y.matrixWorld),ie.position.copy(gr),nl.copy(ie.position),nl.add(Jx[F]),ie.up.copy(jx[F]),ie.lookAt(nl),ie.updateMatrixWorld(),De.makeTranslation(-gr.x,-gr.y,-gr.z),Ed.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),v._frustum.setFromProjectionMatrix(Ed,ie.coordinateSystem,ie.reversedDepth)}if(v.map.isWebGLCubeRenderTarget)n.setRenderTarget(v.map,F),n.clear();else{F===0&&(n.setRenderTarget(v.map),n.clear());const ie=v.getViewport(F);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),N.viewport(o)}i=v.getFrustum(F),E(O,M,re,y,this.type)}v.isPointLightShadow!==!0&&this.type===Ar&&S(v,M),v.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(g,w,U)};function S(C,O){const M=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null?C.mapPass=new En(s.x,s.y,{format:vs,type:Dn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(O,null,M,d,x,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(O,null,M,h,x,null)}function D(C,O,M,g){let w=null;const U=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)w=U;else if(w=M.isPointLight===!0?l:a,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const N=w.uuid,$=O.uuid;let W=u[N];W===void 0&&(W={},u[N]=W);let L=W[$];L===void 0&&(L=w.clone(),W[$]=L,O.addEventListener("dispose",T)),w=L}if(w.visible=O.visible,w.wireframe=O.wireframe,g===Ar?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:f[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=n.properties.get(w);N.light=M}return w}function E(C,O,M,g,w){if(C.visible===!1)return;if(C.layers.test(O.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===Ar)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);const $=e.update(C),W=C.material;if(Array.isArray(W)){const L=$.groups;for(let y=0,v=L.length;y<v;y++){const P=L[y],I=W[P.materialIndex];if(I&&I.visible){const G=D(C,I,g,w);C.onBeforeShadow(n,C,O,M,$,G,P),n.renderBufferDirect(M,null,$,G,C,P),C.onAfterShadow(n,C,O,M,$,G,P)}}}else if(W.visible){const L=D(C,W,g,w);C.onBeforeShadow(n,C,O,M,$,L,null),n.renderBufferDirect(M,null,$,L,C,null),C.onAfterShadow(n,C,O,M,$,L,null)}}const N=C.children;for(let $=0,W=N.length;$<W;$++)E(N[$],O,M,g,w)}function T(C){C.target.removeEventListener("dispose",T);for(const M in u){const g=u[M],w=C.target.uuid;w in g&&(g[w].dispose(),delete g[w])}}}function e1(n,e){function t(){let J=!1;const Be=new Zt;let pe=null;const ke=new Zt(0,0,0,0);return{setMask:function($e){pe!==$e&&!J&&(n.colorMask($e,$e,$e,$e),pe=$e)},setLocked:function($e){J=$e},setClear:function($e,Me,Ye,Ze,Ht){Ht===!0&&($e*=Ze,Me*=Ze,Ye*=Ze),Be.set($e,Me,Ye,Ze),ke.equals(Be)===!1&&(n.clearColor($e,Me,Ye,Ze),ke.copy(Be))},reset:function(){J=!1,pe=null,ke.set(-1,0,0,0)}}}function i(){let J=!1,Be=!1,pe=null,ke=null,$e=null;return{setReversed:function(Me){if(Be!==Me){const Ye=e.get("EXT_clip_control");Me?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Be=Me;const Ze=$e;$e=null,this.setClear(Ze)}},getReversed:function(){return Be},setTest:function(Me){Me?q(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(Me){pe!==Me&&!J&&(n.depthMask(Me),pe=Me)},setFunc:function(Me){if(Be&&(Me=cm[Me]),ke!==Me){switch(Me){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Il:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ke=Me}},setLocked:function(Me){J=Me},setClear:function(Me){$e!==Me&&($e=Me,Be&&(Me=1-Me),n.clearDepth(Me))},reset:function(){J=!1,pe=null,ke=null,$e=null,Be=!1}}}function s(){let J=!1,Be=null,pe=null,ke=null,$e=null,Me=null,Ye=null,Ze=null,Ht=null;return{setTest:function(Pt){J||(Pt?q(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Pt){Be!==Pt&&!J&&(n.stencilMask(Pt),Be=Pt)},setFunc:function(Pt,An,_n){(pe!==Pt||ke!==An||$e!==_n)&&(n.stencilFunc(Pt,An,_n),pe=Pt,ke=An,$e=_n)},setOp:function(Pt,An,_n){(Me!==Pt||Ye!==An||Ze!==_n)&&(n.stencilOp(Pt,An,_n),Me=Pt,Ye=An,Ze=_n)},setLocked:function(Pt){J=Pt},setClear:function(Pt){Ht!==Pt&&(n.clearStencil(Pt),Ht=Pt)},reset:function(){J=!1,Be=null,pe=null,ke=null,$e=null,Me=null,Ye=null,Ze=null,Ht=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},f={},d={},h=new WeakMap,_=[],x=null,p=!1,m=null,S=null,D=null,E=null,T=null,C=null,O=null,M=new Je(0,0,0),g=0,w=!1,U=null,N=null,$=null,W=null,L=null;const y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let v=!1,P=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(I)[1]),v=P>=1):I.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),v=P>=2);let G=null,F={};const re=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),De=new Zt().fromArray(re),Ue=new Zt().fromArray(ie);function Xe(J,Be,pe,ke){const $e=new Uint8Array(4),Me=n.createTexture();n.bindTexture(J,Me),n.texParameteri(J,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(J,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<pe;Ye++)J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?n.texImage3D(Be,0,n.RGBA,1,1,ke,0,n.RGBA,n.UNSIGNED_BYTE,$e):n.texImage2D(Be+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$e);return Me}const V={};V[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(kr),Mt(!1),Xt(wu),q(n.CULL_FACE),Tt(Ai);function q(J){c[J]!==!0&&(n.enable(J),c[J]=!0)}function ye(J){c[J]!==!1&&(n.disable(J),c[J]=!1)}function He(J,Be){return d[J]!==Be?(n.bindFramebuffer(J,Be),d[J]=Be,J===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Be),J===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Be),!0):!1}function ze(J,Be){let pe=_,ke=!1;if(J){pe=h.get(Be),pe===void 0&&(pe=[],h.set(Be,pe));const $e=J.textures;if(pe.length!==$e.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ye=$e.length;Me<Ye;Me++)pe[Me]=n.COLOR_ATTACHMENT0+Me;pe.length=$e.length,ke=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,ke=!0);ke&&n.drawBuffers(pe)}function ft(J){return x!==J?(n.useProgram(J),x=J,!0):!1}const Gt={[$s]:n.FUNC_ADD,[Lp]:n.FUNC_SUBTRACT,[Dp]:n.FUNC_REVERSE_SUBTRACT};Gt[Ip]=n.MIN,Gt[Up]=n.MAX;const tt={[Np]:n.ZERO,[Fp]:n.ONE,[Op]:n.SRC_COLOR,[Ph]:n.SRC_ALPHA,[Vp]:n.SRC_ALPHA_SATURATE,[Hp]:n.DST_COLOR,[kp]:n.DST_ALPHA,[Bp]:n.ONE_MINUS_SRC_COLOR,[Lh]:n.ONE_MINUS_SRC_ALPHA,[Gp]:n.ONE_MINUS_DST_COLOR,[zp]:n.ONE_MINUS_DST_ALPHA,[Wp]:n.CONSTANT_COLOR,[$p]:n.ONE_MINUS_CONSTANT_COLOR,[Xp]:n.CONSTANT_ALPHA,[qp]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(J,Be,pe,ke,$e,Me,Ye,Ze,Ht,Pt){if(J===Ai){p===!0&&(ye(n.BLEND),p=!1);return}if(p===!1&&(q(n.BLEND),p=!0),J!==Pp){if(J!==m||Pt!==w){if((S!==$s||T!==$s)&&(n.blendEquation(n.FUNC_ADD),S=$s,T=$s),Pt)switch(J){case Dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jo:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",J);break}else switch(J){case Dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",J);break}D=null,E=null,C=null,O=null,M.set(0,0,0),g=0,m=J,w=Pt}return}$e=$e||Be,Me=Me||pe,Ye=Ye||ke,(Be!==S||$e!==T)&&(n.blendEquationSeparate(Gt[Be],Gt[$e]),S=Be,T=$e),(pe!==D||ke!==E||Me!==C||Ye!==O)&&(n.blendFuncSeparate(tt[pe],tt[ke],tt[Me],tt[Ye]),D=pe,E=ke,C=Me,O=Ye),(Ze.equals(M)===!1||Ht!==g)&&(n.blendColor(Ze.r,Ze.g,Ze.b,Ht),M.copy(Ze),g=Ht),m=J,w=!1}function Ut(J,Be){J.side===ni?ye(n.CULL_FACE):q(n.CULL_FACE);let pe=J.side===Xn;Be&&(pe=!pe),Mt(pe),J.blending===Dr&&J.transparent===!1?Tt(Ai):Tt(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);const ke=J.stencilWrite;a.setTest(ke),ke&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),en(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(J){U!==J&&(J?n.frontFace(n.CW):n.frontFace(n.CCW),U=J)}function Xt(J){J!==Ap?(q(n.CULL_FACE),J!==N&&(J===wu?n.cullFace(n.BACK):J===Cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),N=J}function Bt(J){J!==$&&(v&&n.lineWidth(J),$=J)}function en(J,Be,pe){J?(q(n.POLYGON_OFFSET_FILL),(W!==Be||L!==pe)&&(W=Be,L=pe,o.getReversed()&&(Be=-Be),n.polygonOffset(Be,pe))):ye(n.POLYGON_OFFSET_FILL)}function Wt(J){J?q(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function $t(J){J===void 0&&(J=n.TEXTURE0+y-1),G!==J&&(n.activeTexture(J),G=J)}function j(J,Be,pe){pe===void 0&&(G===null?pe=n.TEXTURE0+y-1:pe=G);let ke=F[pe];ke===void 0&&(ke={type:void 0,texture:void 0},F[pe]=ke),(ke.type!==J||ke.texture!==Be)&&(G!==pe&&(n.activeTexture(pe),G=pe),n.bindTexture(J,Be||V[J]),ke.type=J,ke.texture=Be)}function Rt(){const J=F[G];J!==void 0&&J.type!==void 0&&(n.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(J){zt("WebGLState:",J)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(J){zt("WebGLState:",J)}}function b(){try{n.texSubImage2D(...arguments)}catch(J){zt("WebGLState:",J)}}function te(){try{n.texSubImage3D(...arguments)}catch(J){zt("WebGLState:",J)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(J){zt("WebGLState:",J)}}function ue(){try{n.compressedTexSubImage3D(...arguments)}catch(J){zt("WebGLState:",J)}}function Ce(){try{n.texStorage2D(...arguments)}catch(J){zt("WebGLState:",J)}}function Ne(){try{n.texStorage3D(...arguments)}catch(J){zt("WebGLState:",J)}}function he(){try{n.texImage2D(...arguments)}catch(J){zt("WebGLState:",J)}}function de(){try{n.texImage3D(...arguments)}catch(J){zt("WebGLState:",J)}}function Oe(J){return f[J]!==void 0?f[J]:n.getParameter(J)}function je(J,Be){f[J]!==Be&&(n.pixelStorei(J,Be),f[J]=Be)}function Ae(J){De.equals(J)===!1&&(n.scissor(J.x,J.y,J.z,J.w),De.copy(J))}function Le(J){Ue.equals(J)===!1&&(n.viewport(J.x,J.y,J.z,J.w),Ue.copy(J))}function Qe(J,Be){let pe=u.get(Be);pe===void 0&&(pe=new WeakMap,u.set(Be,pe));let ke=pe.get(J);ke===void 0&&(ke=n.getUniformBlockIndex(Be,J.name),pe.set(J,ke))}function at(J,Be){const ke=u.get(Be).get(J);l.get(Be)!==ke&&(n.uniformBlockBinding(Be,ke,J.__bindingPointIndex),l.set(Be,ke))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},G=null,F={},d={},h=new WeakMap,_=[],x=null,p=!1,m=null,S=null,D=null,E=null,T=null,C=null,O=null,M=new Je(0,0,0),g=0,w=!1,U=null,N=null,$=null,W=null,L=null,De.set(0,0,n.canvas.width,n.canvas.height),Ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ye,bindFramebuffer:He,drawBuffers:ze,useProgram:ft,setBlending:Tt,setMaterial:Ut,setFlipSided:Mt,setCullFace:Xt,setLineWidth:Bt,setPolygonOffset:en,setScissorTest:Wt,activeTexture:$t,bindTexture:j,unbindTexture:Rt,compressedTexImage2D:Lt,compressedTexImage3D:z,texImage2D:he,texImage3D:de,pixelStorei:je,getParameter:Oe,updateUBOMapping:Qe,uniformBlockBinding:at,texStorage2D:Ce,texStorage3D:Ne,texSubImage2D:b,texSubImage3D:te,compressedTexSubImage2D:se,compressedTexSubImage3D:ue,scissor:Ae,viewport:Le,reset:ht}}function t1(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new nt,c=new WeakMap,f=new Set;let d;const h=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(z,b){return _?new OffscreenCanvas(z,b):ia("canvas")}function p(z,b,te){let se=1;const ue=Lt(z);if((ue.width>te||ue.height>te)&&(se=te/Math.max(ue.width,ue.height)),se<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const Ce=Math.floor(se*ue.width),Ne=Math.floor(se*ue.height);d===void 0&&(d=x(Ce,Ne));const he=b?x(Ce,Ne):d;return he.width=Ce,he.height=Ne,he.getContext("2d").drawImage(z,0,0,Ce,Ne),_t("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ce+"x"+Ne+")."),he}else return"data"in z&&_t("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),z;return z}function m(z){return z.generateMipmaps}function S(z){n.generateMipmap(z)}function D(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(z,b,te,se,ue,Ce=!1){if(z!==null){if(n[z]!==void 0)return n[z];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ne;se&&(Ne=e.get("EXT_texture_norm16"),Ne||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=b;if(b===n.RED&&(te===n.FLOAT&&(he=n.R32F),te===n.HALF_FLOAT&&(he=n.R16F),te===n.UNSIGNED_BYTE&&(he=n.R8),te===n.UNSIGNED_SHORT&&Ne&&(he=Ne.R16_EXT),te===n.SHORT&&Ne&&(he=Ne.R16_SNORM_EXT)),b===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(he=n.R8UI),te===n.UNSIGNED_SHORT&&(he=n.R16UI),te===n.UNSIGNED_INT&&(he=n.R32UI),te===n.BYTE&&(he=n.R8I),te===n.SHORT&&(he=n.R16I),te===n.INT&&(he=n.R32I)),b===n.RG&&(te===n.FLOAT&&(he=n.RG32F),te===n.HALF_FLOAT&&(he=n.RG16F),te===n.UNSIGNED_BYTE&&(he=n.RG8),te===n.UNSIGNED_SHORT&&Ne&&(he=Ne.RG16_EXT),te===n.SHORT&&Ne&&(he=Ne.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(he=n.RG8UI),te===n.UNSIGNED_SHORT&&(he=n.RG16UI),te===n.UNSIGNED_INT&&(he=n.RG32UI),te===n.BYTE&&(he=n.RG8I),te===n.SHORT&&(he=n.RG16I),te===n.INT&&(he=n.RG32I)),b===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(he=n.RGB8UI),te===n.UNSIGNED_SHORT&&(he=n.RGB16UI),te===n.UNSIGNED_INT&&(he=n.RGB32UI),te===n.BYTE&&(he=n.RGB8I),te===n.SHORT&&(he=n.RGB16I),te===n.INT&&(he=n.RGB32I)),b===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),te===n.UNSIGNED_INT&&(he=n.RGBA32UI),te===n.BYTE&&(he=n.RGBA8I),te===n.SHORT&&(he=n.RGBA16I),te===n.INT&&(he=n.RGBA32I)),b===n.RGB&&(te===n.UNSIGNED_SHORT&&Ne&&(he=Ne.RGB16_EXT),te===n.SHORT&&Ne&&(he=Ne.RGB16_SNORM_EXT),te===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),b===n.RGBA){const de=Ce?na:Nt.getTransfer(ue);te===n.FLOAT&&(he=n.RGBA32F),te===n.HALF_FLOAT&&(he=n.RGBA16F),te===n.UNSIGNED_BYTE&&(he=de===qt?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT&&Ne&&(he=Ne.RGBA16_EXT),te===n.SHORT&&Ne&&(he=Ne.RGBA16_SNORM_EXT),te===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function T(z,b){let te;return z?b===null||b===Ri||b===Hr?te=n.DEPTH24_STENCIL8:b===wi?te=n.DEPTH32F_STENCIL8:b===zr&&(te=n.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ri||b===Hr?te=n.DEPTH_COMPONENT24:b===wi?te=n.DEPTH_COMPONENT32F:b===zr&&(te=n.DEPTH_COMPONENT16),te}function C(z,b){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==wn&&z.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?b.mipmaps.length:1}function O(z){const b=z.target;b.removeEventListener("dispose",O),g(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&f.delete(b)}function M(z){const b=z.target;b.removeEventListener("dispose",M),U(b)}function g(z){const b=i.get(z);if(b.__webglInit===void 0)return;const te=z.source,se=h.get(te);if(se){const ue=se[b.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(z),Object.keys(se).length===0&&h.delete(te)}i.remove(z)}function w(z){const b=i.get(z);n.deleteTexture(b.__webglTexture);const te=z.source,se=h.get(te);delete se[b.__cacheKey],o.memory.textures--}function U(z){const b=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let ue=0;ue<b.__webglFramebuffer[se].length;ue++)n.deleteFramebuffer(b.__webglFramebuffer[se][ue]);else n.deleteFramebuffer(b.__webglFramebuffer[se]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)n.deleteFramebuffer(b.__webglFramebuffer[se]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let se=0;se<b.__webglColorRenderbuffer.length;se++)b.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[se]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const te=z.textures;for(let se=0,ue=te.length;se<ue;se++){const Ce=i.get(te[se]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),o.memory.textures--),i.remove(te[se])}i.remove(z)}let N=0;function $(){N=0}function W(){return N}function L(z){N=z}function y(){const z=N;return z>=s.maxTextures&&_t("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,z}function v(z){const b=[];return b.push(z.wrapS),b.push(z.wrapT),b.push(z.wrapR||0),b.push(z.magFilter),b.push(z.minFilter),b.push(z.anisotropy),b.push(z.internalFormat),b.push(z.format),b.push(z.type),b.push(z.generateMipmaps),b.push(z.premultiplyAlpha),b.push(z.flipY),b.push(z.unpackAlignment),b.push(z.colorSpace),b.join()}function P(z,b){const te=i.get(z);if(z.isVideoTexture&&j(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&te.__version!==z.version){const se=z.image;if(se===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(te,z,b);return}}else z.isExternalTexture&&(te.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+b)}function I(z,b){const te=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&te.__version!==z.version){ye(te,z,b);return}else z.isExternalTexture&&(te.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+b)}function G(z,b){const te=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&te.__version!==z.version){ye(te,z,b);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+b)}function F(z,b){const te=i.get(z);if(z.isCubeDepthTexture!==!0&&z.version>0&&te.__version!==z.version){He(te,z,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+b)}const re={[jo]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Bl]:n.MIRRORED_REPEAT},ie={[wn]:n.NEAREST,[Zp]:n.NEAREST_MIPMAP_NEAREST,[no]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[Ta]:n.LINEAR_MIPMAP_NEAREST,[ds]:n.LINEAR_MIPMAP_LINEAR},De={[em]:n.NEVER,[rm]:n.ALWAYS,[tm]:n.LESS,[Xc]:n.LEQUAL,[nm]:n.EQUAL,[qc]:n.GEQUAL,[im]:n.GREATER,[sm]:n.NOTEQUAL};function Ue(z,b){if(b.type===wi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===Ta||b.magFilter===no||b.magFilter===ds||b.minFilter===gn||b.minFilter===Ta||b.minFilter===no||b.minFilter===ds)&&_t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,re[b.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,re[b.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,re[b.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,ie[b.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,ie[b.minFilter]),b.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,De[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===wn||b.minFilter!==no&&b.minFilter!==ds||b.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(z,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Xe(z,b){let te=!1;z.__webglInit===void 0&&(z.__webglInit=!0,b.addEventListener("dispose",O));const se=b.source;let ue=h.get(se);ue===void 0&&(ue={},h.set(se,ue));const Ce=v(b);if(Ce!==z.__cacheKey){ue[Ce]===void 0&&(ue[Ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ue[Ce].usedTimes++;const Ne=ue[z.__cacheKey];Ne!==void 0&&(ue[z.__cacheKey].usedTimes--,Ne.usedTimes===0&&w(b)),z.__cacheKey=Ce,z.__webglTexture=ue[Ce].texture}return te}function V(z,b,te){return Math.floor(Math.floor(z/te)/b)}function q(z,b,te,se){const Ce=z.updateRanges;if(Ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,te,se,b.data);else{Ce.sort((je,Ae)=>je.start-Ae.start);let Ne=0;for(let je=1;je<Ce.length;je++){const Ae=Ce[Ne],Le=Ce[je],Qe=Ae.start+Ae.count,at=V(Le.start,b.width,4),ht=V(Ae.start,b.width,4);Le.start<=Qe+1&&at===ht&&V(Le.start+Le.count-1,b.width,4)===at?Ae.count=Math.max(Ae.count,Le.start+Le.count-Ae.start):(++Ne,Ce[Ne]=Le)}Ce.length=Ne+1;const he=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),Oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let je=0,Ae=Ce.length;je<Ae;je++){const Le=Ce[je],Qe=Math.floor(Le.start/4),at=Math.ceil(Le.count/4),ht=Qe%b.width,J=Math.floor(Qe/b.width),Be=at,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,ht,J,Be,pe,te,se,b.data)}z.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe)}}function ye(z,b,te){let se=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(se=n.TEXTURE_3D);const ue=Xe(z,b),Ce=b.source;t.bindTexture(se,z.__webglTexture,n.TEXTURE0+te);const Ne=i.get(Ce);if(Ce.version!==Ne.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+te),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const pe=Nt.getPrimaries(Nt.workingColorSpace),ke=b.colorSpace===es?null:Nt.getPrimaries(b.colorSpace),$e=b.colorSpace===es||pe===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let de=p(b.image,!1,s.maxTextureSize);de=Rt(b,de);const Oe=r.convert(b.format,b.colorSpace),je=r.convert(b.type);let Ae=E(b.internalFormat,Oe,je,b.normalized,b.colorSpace,b.isVideoTexture);Ue(se,b);let Le;const Qe=b.mipmaps,at=b.isVideoTexture!==!0,ht=Ne.__version===void 0||ue===!0,J=Ce.dataReady,Be=C(b,de);if(b.isDepthTexture)Ae=T(b.format===hs,b.type),ht&&(at?t.texStorage2D(n.TEXTURE_2D,1,Ae,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ae,de.width,de.height,0,Oe,je,null));else if(b.isDataTexture)if(Qe.length>0){at&&ht&&t.texStorage2D(n.TEXTURE_2D,Be,Ae,Qe[0].width,Qe[0].height);for(let pe=0,ke=Qe.length;pe<ke;pe++)Le=Qe[pe],at?J&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Le.width,Le.height,Oe,je,Le.data):t.texImage2D(n.TEXTURE_2D,pe,Ae,Le.width,Le.height,0,Oe,je,Le.data);b.generateMipmaps=!1}else at?(ht&&t.texStorage2D(n.TEXTURE_2D,Be,Ae,de.width,de.height),J&&q(b,de,Oe,je)):t.texImage2D(n.TEXTURE_2D,0,Ae,de.width,de.height,0,Oe,je,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ae,Qe[0].width,Qe[0].height,de.depth);for(let pe=0,ke=Qe.length;pe<ke;pe++)if(Le=Qe[pe],b.format!==hi)if(Oe!==null)if(at){if(J)if(b.layerUpdates.size>0){const $e=id(Le.width,Le.height,b.format,b.type);for(const Me of b.layerUpdates){const Ye=Le.data.subarray(Me*$e/Le.data.BYTES_PER_ELEMENT,(Me+1)*$e/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Me,Le.width,Le.height,1,Oe,Ye)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Le.width,Le.height,de.depth,Oe,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Ae,Le.width,Le.height,de.depth,0,Le.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Le.width,Le.height,de.depth,Oe,je,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Ae,Le.width,Le.height,de.depth,0,Oe,je,Le.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{at&&ht&&t.texStorage2D(n.TEXTURE_2D,Be,Ae,Qe[0].width,Qe[0].height);for(let pe=0,ke=Qe.length;pe<ke;pe++)Le=Qe[pe],b.format!==hi?Oe!==null?at?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,Le.width,Le.height,Oe,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Ae,Le.width,Le.height,0,Le.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?J&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Le.width,Le.height,Oe,je,Le.data):t.texImage2D(n.TEXTURE_2D,pe,Ae,Le.width,Le.height,0,Oe,je,Le.data)}else if(b.isDataArrayTexture)if(at){if(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ae,de.width,de.height,de.depth),J)if(b.layerUpdates.size>0){const pe=id(de.width,de.height,b.format,b.type);for(const ke of b.layerUpdates){const $e=de.data.subarray(ke*pe/de.data.BYTES_PER_ELEMENT,(ke+1)*pe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,de.width,de.height,1,Oe,je,$e)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Oe,je,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,de.width,de.height,de.depth,0,Oe,je,de.data);else if(b.isData3DTexture)at?(ht&&t.texStorage3D(n.TEXTURE_3D,Be,Ae,de.width,de.height,de.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Oe,je,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,de.width,de.height,de.depth,0,Oe,je,de.data);else if(b.isFramebufferTexture){if(ht)if(at)t.texStorage2D(n.TEXTURE_2D,Be,Ae,de.width,de.height);else{let pe=de.width,ke=de.height;for(let $e=0;$e<Be;$e++)t.texImage2D(n.TEXTURE_2D,$e,Ae,pe,ke,0,Oe,je,null),pe>>=1,ke>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const pe=n.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),de.parentNode!==pe){pe.appendChild(de),f.add(b),pe.onpaint=ke=>{const $e=ke.changedElements;for(const Me of f)$e.includes(Me.image)&&(Me.needsUpdate=!0)},pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,de);else{const $e=n.RGBA,Me=n.RGBA,Ye=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,Me,Ye,de)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Qe.length>0){if(at&&ht){const pe=Lt(Qe[0]);t.texStorage2D(n.TEXTURE_2D,Be,Ae,pe.width,pe.height)}for(let pe=0,ke=Qe.length;pe<ke;pe++)Le=Qe[pe],at?J&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Oe,je,Le):t.texImage2D(n.TEXTURE_2D,pe,Ae,Oe,je,Le);b.generateMipmaps=!1}else if(at){if(ht){const pe=Lt(de);t.texStorage2D(n.TEXTURE_2D,Be,Ae,pe.width,pe.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Oe,je,de)}else t.texImage2D(n.TEXTURE_2D,0,Ae,Oe,je,de);m(b)&&S(se),Ne.__version=Ce.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version}function He(z,b,te){if(b.image.length!==6)return;const se=Xe(z,b),ue=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+te);const Ce=i.get(ue);if(ue.version!==Ce.__version||se===!0){t.activeTexture(n.TEXTURE0+te);const Ne=Nt.getPrimaries(Nt.workingColorSpace),he=b.colorSpace===es?null:Nt.getPrimaries(b.colorSpace),de=b.colorSpace===es||Ne===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Oe=b.isCompressedTexture||b.image[0].isCompressedTexture,je=b.image[0]&&b.image[0].isDataTexture,Ae=[];for(let Me=0;Me<6;Me++)!Oe&&!je?Ae[Me]=p(b.image[Me],!0,s.maxCubemapSize):Ae[Me]=je?b.image[Me].image:b.image[Me],Ae[Me]=Rt(b,Ae[Me]);const Le=Ae[0],Qe=r.convert(b.format,b.colorSpace),at=r.convert(b.type),ht=E(b.internalFormat,Qe,at,b.normalized,b.colorSpace),J=b.isVideoTexture!==!0,Be=Ce.__version===void 0||se===!0,pe=ue.dataReady;let ke=C(b,Le);Ue(n.TEXTURE_CUBE_MAP,b);let $e;if(Oe){J&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,ht,Le.width,Le.height);for(let Me=0;Me<6;Me++){$e=Ae[Me].mipmaps;for(let Ye=0;Ye<$e.length;Ye++){const Ze=$e[Ye];b.format!==hi?Qe!==null?J?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,0,0,Ze.width,Ze.height,Qe,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,ht,Ze.width,Ze.height,0,Ze.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,0,0,Ze.width,Ze.height,Qe,at,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,ht,Ze.width,Ze.height,0,Qe,at,Ze.data)}}}else{if($e=b.mipmaps,J&&Be){$e.length>0&&ke++;const Me=Lt(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,ht,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(je){J?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ae[Me].width,Ae[Me].height,Qe,at,Ae[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ht,Ae[Me].width,Ae[Me].height,0,Qe,at,Ae[Me].data);for(let Ye=0;Ye<$e.length;Ye++){const Ht=$e[Ye].image[Me].image;J?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,0,0,Ht.width,Ht.height,Qe,at,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,ht,Ht.width,Ht.height,0,Qe,at,Ht.data)}}else{J?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Qe,at,Ae[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ht,Qe,at,Ae[Me]);for(let Ye=0;Ye<$e.length;Ye++){const Ze=$e[Ye];J?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,0,0,Qe,at,Ze.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,ht,Qe,at,Ze.image[Me])}}}m(b)&&S(n.TEXTURE_CUBE_MAP),Ce.__version=ue.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version}function ze(z,b,te,se,ue,Ce){const Ne=r.convert(te.format,te.colorSpace),he=r.convert(te.type),de=E(te.internalFormat,Ne,he,te.normalized,te.colorSpace),Oe=i.get(b),je=i.get(te);if(je.__renderTarget=b,!Oe.__hasExternalTextures){const Ae=Math.max(1,b.width>>Ce),Le=Math.max(1,b.height>>Ce);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ce,de,Ae,Le,b.depth,0,Ne,he,null):t.texImage2D(ue,Ce,de,Ae,Le,0,Ne,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,z),$t(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ue,je.__webglTexture,0,Wt(b)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ue,je.__webglTexture,Ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(z,b,te){if(n.bindRenderbuffer(n.RENDERBUFFER,z),b.depthBuffer){const se=b.depthTexture,ue=se&&se.isDepthTexture?se.type:null,Ce=T(b.stencilBuffer,ue),Ne=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$t(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(b),Ce,b.width,b.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(b),Ce,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,z)}else{const se=b.textures;for(let ue=0;ue<se.length;ue++){const Ce=se[ue],Ne=r.convert(Ce.format,Ce.colorSpace),he=r.convert(Ce.type),de=E(Ce.internalFormat,Ne,he,Ce.normalized,Ce.colorSpace);$t(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(b),de,b.width,b.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(b),de,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,de,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(z,b,te){const se=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,z),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(b.depthTexture);if(ue.__renderTarget=b,(!ue.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),se){if(ue.__webglInit===void 0&&(ue.__webglInit=!0,b.depthTexture.addEventListener("dispose",O)),ue.__webglTexture===void 0){ue.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,b.depthTexture);const Oe=r.convert(b.depthTexture.format),je=r.convert(b.depthTexture.type);let Ae;b.depthTexture.format===Hi?Ae=n.DEPTH_COMPONENT24:b.depthTexture.format===hs&&(Ae=n.DEPTH24_STENCIL8);for(let Le=0;Le<6;Le++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,b.width,b.height,0,Oe,je,null)}}else P(b.depthTexture,0);const Ce=ue.__webglTexture,Ne=Wt(b),he=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+te:n.TEXTURE_2D,de=b.depthTexture.format===hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Hi)$t(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,he,Ce,0,Ne):n.framebufferTexture2D(n.FRAMEBUFFER,de,he,Ce,0);else if(b.depthTexture.format===hs)$t(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,he,Ce,0,Ne):n.framebufferTexture2D(n.FRAMEBUFFER,de,he,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(z){const b=i.get(z),te=z.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==z.depthTexture){const se=z.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),se){const ue=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,se.removeEventListener("dispose",ue)};se.addEventListener("dispose",ue),b.__depthDisposeCallback=ue}b.__boundDepthTexture=se}if(z.depthTexture&&!b.__autoAllocateDepthBuffer)if(te)for(let se=0;se<6;se++)Gt(b.__webglFramebuffer[se],z,se);else{const se=z.texture.mipmaps;se&&se.length>0?Gt(b.__webglFramebuffer[0],z,0):Gt(b.__webglFramebuffer,z,0)}else if(te){b.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[se]),b.__webglDepthbuffer[se]===void 0)b.__webglDepthbuffer[se]=n.createRenderbuffer(),ft(b.__webglDepthbuffer[se],z,!1);else{const ue=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=b.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ce)}}else{const se=z.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ft(b.__webglDepthbuffer,z,!1);else{const ue=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ce)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(z,b,te){const se=i.get(z);b!==void 0&&ze(se.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&tt(z)}function Ut(z){const b=z.texture,te=i.get(z),se=i.get(b);z.addEventListener("dispose",M);const ue=z.textures,Ce=z.isWebGLCubeRenderTarget===!0,Ne=ue.length>1;if(Ne||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=b.version,o.memory.textures++),Ce){te.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0){te.__webglFramebuffer[he]=[];for(let de=0;de<b.mipmaps.length;de++)te.__webglFramebuffer[he][de]=n.createFramebuffer()}else te.__webglFramebuffer[he]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){te.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)te.__webglFramebuffer[he]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let he=0,de=ue.length;he<de;he++){const Oe=i.get(ue[he]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),o.memory.textures++)}if(z.samples>0&&$t(z)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let he=0;he<ue.length;he++){const de=ue[he];te.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[he]);const Oe=r.convert(de.format,de.colorSpace),je=r.convert(de.type),Ae=E(de.internalFormat,Oe,je,de.normalized,de.colorSpace,z.isXRRenderTarget===!0),Le=Wt(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Ae,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,te.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(te.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)ze(te.__webglFramebuffer[he][de],z,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else ze(te.__webglFramebuffer[he],z,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(b)&&S(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let he=0,de=ue.length;he<de;he++){const Oe=ue[he],je=i.get(Oe);let Ae=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Ae=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,je.__webglTexture),Ue(Ae,Oe),ze(te.__webglFramebuffer,z,Oe,n.COLOR_ATTACHMENT0+he,Ae,0),m(Oe)&&S(Ae)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(he=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,se.__webglTexture),Ue(he,b),b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)ze(te.__webglFramebuffer[de],z,b,n.COLOR_ATTACHMENT0,he,de);else ze(te.__webglFramebuffer,z,b,n.COLOR_ATTACHMENT0,he,0);m(b)&&S(he),t.unbindTexture()}z.depthBuffer&&tt(z)}function Mt(z){const b=z.textures;for(let te=0,se=b.length;te<se;te++){const ue=b[te];if(m(ue)){const Ce=D(z),Ne=i.get(ue).__webglTexture;t.bindTexture(Ce,Ne),S(Ce),t.unbindTexture()}}}const Xt=[],Bt=[];function en(z){if(z.samples>0){if($t(z)===!1){const b=z.textures,te=z.width,se=z.height;let ue=n.COLOR_BUFFER_BIT;const Ce=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(z),he=b.length>1;if(he)for(let Oe=0;Oe<b.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);const de=z.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Oe=0;Oe<b.length;Oe++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Oe]);const je=i.get(b[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,te,se,0,0,te,se,ue,n.NEAREST),l===!0&&(Xt.length=0,Bt.length=0,Xt.push(n.COLOR_ATTACHMENT0+Oe),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&(Xt.push(Ce),Bt.push(Ce),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Bt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Oe=0;Oe<b.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Oe]);const je=i.get(b[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){const b=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Wt(z){return Math.min(s.maxSamples,z.samples)}function $t(z){const b=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function j(z){const b=o.render.frame;c.get(z)!==b&&(c.set(z,b),z.update())}function Rt(z,b){const te=z.colorSpace,se=z.format,ue=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||te!==ta&&te!==es&&(Nt.getTransfer(te)===qt?(se!==hi||ue!==Jn)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",te)),b}function Lt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(u.width=z.naturalWidth||z.width,u.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(u.width=z.displayWidth,u.height=z.displayHeight):(u.width=z.width,u.height=z.height),u}this.allocateTextureUnit=y,this.resetTextureUnits=$,this.getTextureUnits=W,this.setTextureUnits=L,this.setTexture2D=P,this.setTexture2DArray=I,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=Tt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=$t,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function n1(n,e){function t(i,s=es){let r;const o=Nt.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uh)return n.BYTE;if(i===Nh)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===zc)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===Bh)return n.ALPHA;if(i===kh)return n.RGB;if(i===hi)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===zh)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===$c)return n.RGBA_INTEGER;if(i===Ho||i===Go||i===Vo||i===Wo)if(o===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===zl||i===Hl||i===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===Wl||i===$l||i===Xl||i===ql||i===Qo||i===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vl||i===Wl)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$l)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xl)return r.COMPRESSED_R11_EAC;if(i===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qo)return r.COMPRESSED_RG11_EAC;if(i===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kl||i===Zl||i===Jl||i===jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ql)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ic)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lc)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cc||i===uc||i===dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===cc)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===fc||i===ea||i===pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class r1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Jh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new un({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o1 extends Ms{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,u=null,c=null,f=null,d=null,h=null,_=null;const x=typeof XRWebGLBinding<"u",p=new r1,m={},S=t.getContextAttributes();let D=null,E=null;const T=[],C=[],O=new nt;let M=null,g=null;const w=new Vn;w.viewport=new Zt;const U=new Vn;U.viewport=new Zt;const N=[w,U],$=new l0;let W=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let q=T[V];return q===void 0&&(q=new Ia,T[V]=q),q.getTargetRaySpace()},this.getControllerGrip=function(V){let q=T[V];return q===void 0&&(q=new Ia,T[V]=q),q.getGripSpace()},this.getHand=function(V){let q=T[V];return q===void 0&&(q=new Ia,T[V]=q),q.getHandSpace()};function y(V){const q=C.indexOf(V.inputSource);if(q===-1)return;const ye=T[q];ye!==void 0&&(ye.update(V.inputSource,V.frame,u||o),ye.dispatchEvent({type:V.type,data:V.inputSource}))}function v(){s.removeEventListener("select",y),s.removeEventListener("selectstart",y),s.removeEventListener("selectend",y),s.removeEventListener("squeeze",y),s.removeEventListener("squeezestart",y),s.removeEventListener("squeezeend",y),s.removeEventListener("end",v),s.removeEventListener("inputsourceschange",P);for(let V=0;V<T.length;V++){const q=C[V];q!==null&&(C[V]=null,T[V].disconnect(q))}W=null,L=null,p.reset();for(const V in m)delete m[V];if(e.setRenderTarget(D),h=null,d=null,f=null,s=null,E=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(O.width,O.height,!1),g!==null){const V=g.camera;V.fov=g.fov,V.zoom=g.zoom,V.updateProjectionMatrix(),g=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(V){u=V},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",y),s.addEventListener("selectstart",y),s.addEventListener("selectend",y),s.addEventListener("squeeze",y),s.addEventListener("squeezestart",y),s.addEventListener("squeezeend",y),s.addEventListener("end",v),s.addEventListener("inputsourceschange",P),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(O),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,He=null,ze=null;S.depth&&(ze=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=S.stencil?hs:Hi,He=S.stencil?Hr:Ri);const ft={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ft),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new En(d.textureWidth,d.textureHeight,{format:hi,type:Jn,depthTexture:new Wr(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),E=new En(h.framebufferWidth,h.framebufferHeight,{format:hi,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function P(V){for(let q=0;q<V.removed.length;q++){const ye=V.removed[q],He=C.indexOf(ye);He>=0&&(C[He]=null,T[He].disconnect(ye))}for(let q=0;q<V.added.length;q++){const ye=V.added[q];let He=C.indexOf(ye);if(He===-1){for(let ft=0;ft<T.length;ft++)if(ft>=C.length){C.push(ye),He=ft;break}else if(C[ft]===null){C[ft]=ye,He=ft;break}if(He===-1)break}const ze=T[He];ze&&ze.connect(ye)}}const I=new X,G=new X;function F(V,q,ye){I.setFromMatrixPosition(q.matrixWorld),G.setFromMatrixPosition(ye.matrixWorld);const He=I.distanceTo(G),ze=q.projectionMatrix.elements,ft=ye.projectionMatrix.elements,Gt=ze[14]/(ze[10]-1),tt=ze[14]/(ze[10]+1),Tt=(ze[9]+1)/ze[5],Ut=(ze[9]-1)/ze[5],Mt=(ze[8]-1)/ze[0],Xt=(ft[8]+1)/ft[0],Bt=Gt*Mt,en=Gt*Xt,Wt=He/(-Mt+Xt),$t=Wt*-Mt;if(q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX($t),V.translateZ(Wt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ze[10]===-1)V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const j=Gt+Wt,Rt=tt+Wt,Lt=Bt-$t,z=en+(He-$t),b=Tt*tt/Rt*j,te=Ut*tt/Rt*j;V.projectionMatrix.makePerspective(Lt,z,b,te,j,Rt),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function re(V,q){q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let q=V.near,ye=V.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),$.near=U.near=w.near=q,$.far=U.far=w.far=ye,(W!==$.near||L!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),W=$.near,L=$.far),$.layers.mask=V.layers.mask|6,w.layers.mask=$.layers.mask&-5,U.layers.mask=$.layers.mask&-3;const He=V.parent,ze=$.cameras;re($,He);for(let ft=0;ft<ze.length;ft++)re(ze[ft],He);ze.length===2?F($,w,U):$.projectionMatrix.copy(w.projectionMatrix),g===null&&V.isPerspectiveCamera&&(g={camera:V,fov:V.fov,zoom:V.zoom}),ie(V,$,He)};function ie(V,q,ye){ye===null?V.matrix.copy(q.matrixWorld):(V.matrix.copy(ye.matrixWorld),V.matrix.invert(),V.matrix.multiply(q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=js*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh($)},this.getCameraTexture=function(V){return m[V]};let De=null;function Ue(V,q){if(c=q.getViewerPose(u||o),_=q,c!==null){const ye=c.views;h!==null&&(e.setRenderTargetFramebuffer(E,h.framebuffer),e.setRenderTarget(E));let He=!1;ye.length!==$.cameras.length&&($.cameras.length=0,He=!0);for(let tt=0;tt<ye.length;tt++){const Tt=ye[tt];let Ut=null;if(h!==null)Ut=h.getViewport(Tt);else{const Xt=f.getViewSubImage(d,Tt);Ut=Xt.viewport,tt===0&&(e.setRenderTargetTextures(E,Xt.colorTexture,Xt.depthStencilTexture),e.setRenderTarget(E))}let Mt=N[tt];Mt===void 0&&(Mt=new Vn,Mt.layers.enable(tt),Mt.viewport=new Zt,N[tt]=Mt),Mt.matrix.fromArray(Tt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(Tt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),tt===0&&($.matrix.copy(Mt.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),He===!0&&$.cameras.push(Mt)}const ze=s.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const tt=f.getDepthInformation(ye[0]);tt&&tt.isValid&&tt.texture&&p.init(tt,s.renderState)}if(ze&&ze.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let tt=0;tt<ye.length;tt++){const Tt=ye[tt].camera;if(Tt){let Ut=m[Tt];Ut||(Ut=new Jh,m[Tt]=Ut);const Mt=f.getCameraImage(Tt);Ut.sourceTexture=Mt}}}}for(let ye=0;ye<T.length;ye++){const He=C[ye],ze=T[ye];He!==null&&ze!==void 0&&ze.update(He,q,u||o)}De&&De(V,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),_=null}const Xe=new sf;Xe.setAnimationLoop(Ue),this.setAnimationLoop=function(V){De=V},this.dispose=function(){}}}const a1=new Qt,df=new vt;df.set(-1,0,0,0,1,0,0,0,1);function l1(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,jh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,D,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,D):m.isSpriteMaterial?u(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=e.get(m),D=S.envMap,E=S.envMapRotation;D&&(p.envMap.value=D,p.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(E)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(df),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,D){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=D*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function c1(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,T){const C=T.program;i.uniformBlockBinding(E,C)}function u(E,T){let C=s[E.id];C===void 0&&(p(E),C=c(E),s[E.id]=C,E.addEventListener("dispose",S));const O=T.program;i.updateUBOMapping(E,O);const M=e.render.frame;r[E.id]!==M&&(d(E),r[E.id]=M)}function c(E){const T=f();E.__bindingPointIndex=T;const C=n.createBuffer(),O=E.__size,M=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,O,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,C),C}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const T=s[E.id],C=E.uniforms,O=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,g=C.length;M<g;M++){const w=C[M];if(Array.isArray(w))for(let U=0,N=w.length;U<N;U++)h(w[U],M,U,O);else h(w,M,0,O)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,T,C,O){if(x(E,T,C,O)===!0){const M=E.__offset,g=E.value;if(Array.isArray(g)){let w=0;for(let U=0;U<g.length;U++){const N=g[U],$=m(N);_(N,E.__data,w),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(w+=$.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(g,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,E.__data)}}function _(E,T,C){typeof E=="number"||typeof E=="boolean"?T[0]=E:E.isMatrix3?(T[0]=E.elements[0],T[1]=E.elements[1],T[2]=E.elements[2],T[3]=0,T[4]=E.elements[3],T[5]=E.elements[4],T[6]=E.elements[5],T[7]=0,T[8]=E.elements[6],T[9]=E.elements[7],T[10]=E.elements[8],T[11]=0):ArrayBuffer.isView(E)?T.set(new E.constructor(E.buffer,E.byteOffset,T.length)):E.toArray(T,C)}function x(E,T,C,O){const M=E.value,g=T+"_"+C;if(O[g]===void 0)return typeof M=="number"||typeof M=="boolean"?O[g]=M:ArrayBuffer.isView(M)?O[g]=M.slice():O[g]=M.clone(),!0;{const w=O[g];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return O[g]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(E){const T=E.uniforms;let C=0;const O=16;for(let g=0,w=T.length;g<w;g++){const U=Array.isArray(T[g])?T[g]:[T[g]];for(let N=0,$=U.length;N<$;N++){const W=U[N],L=Array.isArray(W.value)?W.value:[W.value];for(let y=0,v=L.length;y<v;y++){const P=L[y],I=m(P),G=C%O,F=G%I.boundary,re=G+F;C+=F,re!==0&&O-re<I.storage&&(C+=O-re),W.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=C,C+=I.storage}}}const M=C%O;return M>0&&(C+=O-M),E.__size=C,E.__cache={},this}function m(E){const T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(T.boundary=16,T.storage=E.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",E),T}function S(E){const T=E.target;T.removeEventListener("dispose",S);const C=o.indexOf(T.__bindingPointIndex);o.splice(C,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function D(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:u,dispose:D}}const u1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _i=null;function d1(){return _i===null&&(_i=new qm(u1,16,16,vs,Dn),_i.name="DFG_LUT",_i.minFilter=gn,_i.magFilter=gn,_i.wrapS=Bi,_i.wrapT=Bi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}class h1{constructor(e={}){const{canvas:t=am(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Jn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const x=h,p=new Set([$c,Wc,Vc]),m=new Set([Jn,Ri,zr,Hr,Hc,Gc]),S=new Uint32Array(4),D=new Int32Array(4),E=new X;let T=null,C=null;const O=[],M=[];let g=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let U=!1,N=null,$=null,W=null,L=null;this._outputColorSpace=bn;let y=0,v=0,P=null,I=-1,G=null;const F=new Zt,re=new Zt;let ie=null;const De=new Je(0);let Ue=0,Xe=t.width,V=t.height,q=1,ye=null,He=null;const ze=new Zt(0,0,Xe,V),ft=new Zt(0,0,Xe,V);let Gt=!1;const tt=new Jc;let Tt=!1,Ut=!1;const Mt=new Qt,Xt=new X,Bt=new Zt,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function $t(){return P===null?q:1}let j=i;function Rt(A,K){return t.getContext(A,K)}let Lt,z,b,te,se,ue,Ce,Ne,he,de,Oe,je,Ae,Le,Qe,at,ht,J,Be,pe,ke,$e,Me;try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ic}`),t.addEventListener("webglcontextlost",Ht,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",An,!1),j===null){const K="webgl2";if(j=Rt(K,A),j===null)throw Rt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(A){throw t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",An,!1),zt("WebGLRenderer: "+A.message),A}function Ye(){Lt=new dv(j),Lt.init(),ke=new n1(j,Lt),z=new tv(j,Lt,e,ke),b=new e1(j,Lt),z.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),$=j.createFramebuffer(),W=j.createFramebuffer(),L=j.createFramebuffer(),te=new pv(j),se=new zx,ue=new t1(j,Lt,b,se,z,ke,te),Ce=new uv(w),Ne=new g0(j),$e=new Q_(j,Ne),he=new hv(j,Ne,te,$e),de=new gv(j,he,Ne,$e,te),J=new mv(j,z,ue),Qe=new nv(se),Oe=new kx(w,Ce,Lt,z,$e,Qe),je=new l1(w,se),Ae=new Gx,Le=new Yx(Lt),ht=new j_(w,Ce,b,de,_,l),at=new Qx(w,de,z),Me=new c1(j,te,z,b),Be=new ev(j,Lt,te),pe=new fv(j,Lt,te),te.programs=Oe.programs,w.capabilities=z,w.extensions=Lt,w.properties=se,w.renderLists=Ae,w.shadowMap=at,w.state=b,w.info=te}x!==Jn&&(g=new vv(x,t.width,t.height,a,s,r));const Ze=new o1(w,j);this.xr=Ze,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const A=Lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(Xe,V,!1))},this.getSize=function(A){return A.set(Xe,V)},this.setSize=function(A,K,Z=!0){if(Ze.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=A,V=K,t.width=Math.floor(A*q),t.height=Math.floor(K*q),Z===!0&&(t.style.width=A+"px",t.style.height=K+"px"),g!==null&&g.setSize(t.width,t.height),this.setViewport(0,0,A,K)},this.getDrawingBufferSize=function(A){return A.set(Xe*q,V*q).floor()},this.setDrawingBufferSize=function(A,K,Z){Xe=A,V=K,q=Z,t.width=Math.floor(A*Z),t.height=Math.floor(K*Z),this.setViewport(0,0,A,K)},this.setEffects=function(A){if(x===Jn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let K=0;K<A.length;K++)if(A[K].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}g.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,K,Z,Q){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,K,Z,Q),b.viewport(F.copy(ze).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,K,Z,Q){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,K,Z,Q),b.scissor(re.copy(ft).multiplyScalar(q).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(A){b.setScissorTest(Gt=A)},this.setOpaqueSort=function(A){ye=A},this.setTransparentSort=function(A){He=A},this.getClearColor=function(A){return A.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(A=!0,K=!0,Z=!0){let Q=0;if(A){let ee=!1;if(P!==null){const Pe=P.texture.format;ee=p.has(Pe)}if(ee){const Pe=P.texture.type,ge=m.has(Pe),_e=ht.getClearColor(),ae=ht.getClearAlpha(),xe=_e.r,ve=_e.g,qe=_e.b;ge?(S[0]=xe,S[1]=ve,S[2]=qe,S[3]=ae,j.clearBufferuiv(j.COLOR,0,S)):(D[0]=xe,D[1]=ve,D[2]=qe,D[3]=ae,j.clearBufferiv(j.COLOR,0,D))}else Q|=j.COLOR_BUFFER_BIT}K&&(Q|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(Q|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&j.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",An,!1),ht.dispose(),Ae.dispose(),Le.dispose(),se.dispose(),Ce.dispose(),de.dispose(),$e.dispose(),Me.dispose(),Oe.dispose(),Ze.dispose(),Ze.removeEventListener("sessionstart",k),Ze.removeEventListener("sessionend",H),le.stop()};function Ht(A){A.preventDefault(),sa("WebGLRenderer: Context Lost."),U=!0}function Pt(){sa("WebGLRenderer: Context Restored."),U=!1;const A=te.autoReset,K=at.enabled,Z=at.autoUpdate,Q=at.needsUpdate,ee=at.type;Ye(),te.autoReset=A,at.enabled=K,at.autoUpdate=Z,at.needsUpdate=Q,at.type=ee}function An(A){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _n(A){const K=A.target;K.removeEventListener("dispose",_n),Wi(K)}function Wi(A){$i(A),se.remove(A)}function $i(A){const K=se.get(A).programs;K!==void 0&&(K.forEach(function(Z){Oe.releaseProgram(Z)}),A.isShaderMaterial&&Oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,K,Z,Q,ee,Pe){K===null&&(K=en);const ge=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,_e=Dt(A,K,Z,Q,ee);b.setMaterial(Q,ge);let ae=Z.index,xe=1;if(Q.wireframe===!0){if(ae=he.getWireframeAttribute(Z),ae===void 0)return;xe=2}const ve=Z.drawRange,qe=Z.attributes.position;let We=ve.start*xe,wt=(ve.start+ve.count)*xe;Pe!==null&&(We=Math.max(We,Pe.start*xe),wt=Math.min(wt,(Pe.start+Pe.count)*xe)),ae!==null?(We=Math.max(We,0),wt=Math.min(wt,ae.count)):qe!=null&&(We=Math.max(We,0),wt=Math.min(wt,qe.count));const dt=wt-We;if(dt<0||dt===1/0)return;$e.setup(ee,Q,_e,Z,ae);let lt,pt=Be;if(ae!==null&&(lt=Ne.get(ae),pt=pe,pt.setIndex(lt)),ee.isMesh)Q.wireframe===!0?(b.setLineWidth(Q.wireframeLinewidth*$t()),pt.setMode(j.LINES)):pt.setMode(j.TRIANGLES);else if(ee.isLine){let Vt=Q.linewidth;Vt===void 0&&(Vt=1),b.setLineWidth(Vt*$t()),ee.isLineSegments?pt.setMode(j.LINES):ee.isLineLoop?pt.setMode(j.LINE_LOOP):pt.setMode(j.LINE_STRIP)}else ee.isPoints?pt.setMode(j.POINTS):ee.isSprite&&pt.setMode(j.TRIANGLES);if(ee.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))pt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Vt=ee._multiDrawStarts,Re=ee._multiDrawCounts,It=ee._multiDrawCount,mt=ae?Ne.get(ae).bytesPerElement:1,rn=se.get(Q).currentProgram.getUniforms();for(let nn=0;nn<It;nn++)rn.setValue(j,"_gl_DrawID",nn),pt.render(Vt[nn]/mt,Re[nn])}else if(ee.isInstancedMesh)pt.renderInstances(We,dt,ee.count);else if(Z.isInstancedBufferGeometry){const Vt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Re=Math.min(Z.instanceCount,Vt);pt.renderInstances(We,dt,Re)}else pt.render(We,dt)};function ys(A,K,Z,Q){N!==null&&A.isNodeMaterial&&N.setObject(Q,A),Tt===!0&&Qe.setState(A,Z,!1),A.transparent===!0&&A.side===ni&&A.forceSinglePass===!1?(A.side=Xn,A.needsUpdate=!0,Ee(A,K,Q),A.side=gs,A.needsUpdate=!0,Ee(A,K,Q),A.side=ni):Ee(A,K,Q)}this.compile=function(A,K,Z=null){Z===null&&(Z=A),N!==null&&N.renderStart(A,K,Z),C=Le.get(Z),C.init(K),M.push(C),Z.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(C.pushLight(ee),ee.castShadow&&C.pushShadow(ee))}),A!==Z&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(C.pushLight(ee),ee.castShadow&&C.pushShadow(ee))}),C.setupLights(),N!==null&&N.updateLights(C.state.lightsArray),Ut=this.localClippingEnabled,Tt=Qe.init(this.clippingPlanes,Ut),Tt===!0&&Qe.setGlobalState(this.clippingPlanes,K),N!==null&&at.render(C.state.shadowsArray,Z,K);const Q=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Pe=ee.material;if(Pe)if(Array.isArray(Pe))for(let ge=0;ge<Pe.length;ge++){const _e=Pe[ge];ys(_e,Z,K,ee),Q.add(_e)}else ys(Pe,Z,K,ee),Q.add(Pe)}),C=M.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(A,K,Z=null){const Q=this.compile(A,K,Z);return new Promise(ee=>{function Pe(){if(Q.forEach(function(ge){const ae=se.get(ge).currentProgram;(ae===void 0||ae.isReady())&&Q.delete(ge)}),Q.size===0){ee(A);return}setTimeout(Pe,10)}Lt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Xi=null;function ri(A){Xi&&Xi(A)}function k(){le.stop()}function H(){le.start()}const le=new sf;le.setAnimationLoop(ri),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(A){Xi=A,Ze.setAnimationLoop(A),A===null?le.stop():le.start()},Ze.addEventListener("sessionstart",k),Ze.addEventListener("sessionend",H),this.render=function(A,K){if(K!==void 0&&K.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(A,K);const Z=Ze.enabled===!0&&Ze.isPresenting===!0,Q=g!==null&&(P===null||Z)&&g.begin(w,P);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ze.enabled===!0&&Ze.isPresenting===!0&&(g===null||g.isCompositing()===!1)&&(Ze.cameraAutoUpdate===!0&&Ze.updateCamera(K),K=Ze.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,K,P),C=Le.get(A,M.length),C.init(K),C.state.textureUnits=ue.getTextureUnits(),M.push(C),Mt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),tt.setFromProjectionMatrix(Mt,Ei,K.reversedDepth),Ut=this.localClippingEnabled,Tt=Qe.init(this.clippingPlanes,Ut),T=Ae.get(A,O.length),T.init(),O.push(T),Ze.enabled===!0&&Ze.isPresenting===!0){const ge=w.xr.getDepthSensingMesh();ge!==null&&Ie(ge,K,-1/0,w.sortObjects)}Ie(A,K,0,w.sortObjects),T.finish(),N!==null&&N.updateLights(C.state.lightsArray),w.sortObjects===!0&&T.sort(ye,He),Wt=Ze.enabled===!1||Ze.isPresenting===!1||Ze.hasDepthSensing()===!1,Wt&&ht.addToRenderList(T,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Tt===!0&&Qe.beginShadows();const ee=C.state.shadowsArray;if(at.render(ee,A,K),Tt===!0&&Qe.endShadows(),(Q&&g.hasRenderPass())===!1){const ge=T.opaque,_e=T.transmissive;if(C.setupLights(),K.isArrayCamera){const ae=K.cameras;if(_e.length>0)for(let xe=0,ve=ae.length;xe<ve;xe++){const qe=ae[xe];be(ge,_e,A,qe)}Wt&&ht.render(A);for(let xe=0,ve=ae.length;xe<ve;xe++){const qe=ae[xe];we(T,A,qe,qe.viewport)}}else _e.length>0&&be(ge,_e,A,K),Wt&&ht.render(A),we(T,A,K)}P!==null&&v===0&&(ue.updateMultisampleRenderTarget(P),ue.updateRenderTargetMipmap(P)),Q&&g.end(w),A.isScene===!0&&A.onAfterRender(w,A,K),$e.resetDefaultState(),I=-1,G=null,M.pop(),M.length>0?(C=M[M.length-1],ue.setTextureUnits(C.state.textureUnits),Tt===!0&&Qe.setGlobalState(w.clippingPlanes,C.state.camera)):C=null,O.pop(),O.length>0?T=O[O.length-1]:T=null,N!==null&&N.renderEnd()};function Ie(A,K,Z,Q){if(A.visible===!1)return;if(A.layers.test(K.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(K);else if(A.isLightProbeGrid)C.pushLightProbeGrid(A);else if(A.isLight)C.pushLight(A),A.castShadow&&C.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(tt)){Q&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Mt);const ge=de.update(A),_e=A.material;_e.visible&&T.push(A,ge,_e,Z,Bt.z,null,K)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(tt))){const ge=de.update(A),_e=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Bt.copy(ge.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(Mt)),Array.isArray(_e)){const ae=ge.groups;for(let xe=0,ve=ae.length;xe<ve;xe++){const qe=ae[xe],We=_e[qe.materialIndex];We&&We.visible&&T.push(A,ge,We,Z,Bt.z,qe,K)}}else _e.visible&&T.push(A,ge,_e,Z,Bt.z,null,K)}}const Pe=A.children;for(let ge=0,_e=Pe.length;ge<_e;ge++)Ie(Pe[ge],K,Z,Q)}function we(A,K,Z,Q){const{opaque:ee,transmissive:Pe,transparent:ge}=A;C.setupLightsView(Z),Tt===!0&&Qe.setGlobalState(w.clippingPlanes,Z),Q&&b.viewport(F.copy(Q)),ee.length>0&&Te(ee,K,Z),Pe.length>0&&Te(Pe,K,Z),ge.length>0&&Te(ge,K,Z),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function be(A,K,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[Q.id]===void 0){const We=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[Q.id]=new En(1,1,{generateMipmaps:!0,type:We?Dn:Jn,minFilter:ds,samples:Math.max(4,z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}const Pe=C.state.transmissionRenderTarget[Q.id],ge=Q.viewport||F;Pe.setSize(ge.z*w.transmissionResolutionScale,ge.w*w.transmissionResolutionScale);const _e=w.getRenderTarget(),ae=w.getActiveCubeFace(),xe=w.getActiveMipmapLevel();w.setRenderTarget(Pe),w.getClearColor(De),Ue=w.getClearAlpha(),Ue<1&&w.setClearColor(16777215,.5),w.clear(),Wt&&ht.render(Z);const ve=w.toneMapping;w.toneMapping=Ci;const qe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),C.setupLightsView(Q),Tt===!0&&Qe.setGlobalState(w.clippingPlanes,Q),Te(A,Z,Q),ue.updateMultisampleRenderTarget(Pe),ue.updateRenderTargetMipmap(Pe),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let wt=0,dt=K.length;wt<dt;wt++){const lt=K[wt],{object:pt,geometry:Vt,material:Re,group:It}=lt;if(Re.side===ni&&pt.layers.test(Q.layers)){const mt=Re.side;Re.side=Xn,Re.needsUpdate=!0,Fe(pt,Z,Q,Vt,Re,It),Re.side=mt,Re.needsUpdate=!0,We=!0}}We===!0&&(ue.updateMultisampleRenderTarget(Pe),ue.updateRenderTargetMipmap(Pe))}w.setRenderTarget(_e,ae,xe),w.setClearColor(De,Ue),qe!==void 0&&(Q.viewport=qe),w.toneMapping=ve}function Te(A,K,Z){const Q=K.isScene===!0?K.overrideMaterial:null;for(let ee=0,Pe=A.length;ee<Pe;ee++){const ge=A[ee],{object:_e,geometry:ae,group:xe}=ge;let ve=ge.material;ve.allowOverride===!0&&Q!==null&&(ve=Q),_e.layers.test(Z.layers)&&Fe(_e,K,Z,ae,ve,xe)}}function Fe(A,K,Z,Q,ee,Pe){N!==null&&ee.isNodeMaterial&&N.setObject(A,ee),A.onBeforeRender(w,K,Z,Q,ee,Pe),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(w,K,Z,Q,A,Pe),ee.transparent===!0&&ee.side===ni&&ee.forceSinglePass===!1?(ee.side=Xn,ee.needsUpdate=!0,w.renderBufferDirect(Z,K,Q,ee,A,Pe),ee.side=gs,ee.needsUpdate=!0,w.renderBufferDirect(Z,K,Q,ee,A,Pe),ee.side=ni):w.renderBufferDirect(Z,K,Q,ee,A,Pe),A.onAfterRender(w,K,Z,Q,ee,Pe)}function Ee(A,K,Z){K.isScene!==!0&&(K=en);const Q=se.get(A),ee=C.state.lights,Pe=C.state.shadowsArray,ge=ee.state.version,_e=Oe.getParameters(A,ee.state,Pe,K,Z,C.state.lightProbeGridArray),ae=Oe.getProgramCacheKey(_e);let xe=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?K.environment:null,Q.fog=K.fog;const ve=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=Ce.get(A.envMap||Q.environment,ve),Q.envMapRotation=Q.environment!==null&&A.envMap===null?K.environmentRotation:A.envMapRotation,xe===void 0&&(A.addEventListener("dispose",_n),xe=new Map,Q.programs=xe);let qe=xe.get(ae);if(qe!==void 0){if(Q.currentProgram===qe&&Q.lightsStateVersion===ge)return it(A,_e),qe}else _e.uniforms=Oe.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,Z,_e),A.onBeforeCompile(_e,w),qe=Oe.acquireProgram(_e,ae),xe.set(ae,qe),Q.uniforms=_e.uniforms;const We=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=Qe.uniform),it(A,_e),Q.needsLights=bt(A),Q.lightsStateVersion=ge,Q.needsLights&&(We.ambientLightColor.value=ee.state.ambient,We.lightProbe.value=ee.state.probe,We.sunLights.value=ee.state.sun,We.sunLightShadows.value=ee.state.sunShadow,We.directionalLights.value=ee.state.directional,We.directionalLightShadows.value=ee.state.directionalShadow,We.spotLights.value=ee.state.spot,We.spotLightShadows.value=ee.state.spotShadow,We.rectAreaLights.value=ee.state.rectArea,We.ltc_1.value=ee.state.rectAreaLTC1,We.ltc_2.value=ee.state.rectAreaLTC2,We.pointLights.value=ee.state.point,We.pointLightShadows.value=ee.state.pointShadow,We.hemisphereLights.value=ee.state.hemi,We.sunShadowMatrix.value=ee.state.sunShadowMatrix,We.sunShadowCascade.value=ee.state.sunShadowCascade,We.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,We.spotLightMatrix.value=ee.state.spotLightMatrix,We.spotLightMap.value=ee.state.spotLightMap,We.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.lightProbeGrid=C.state.lightProbeGridArray.length>0,Q.currentProgram=qe,Q.uniformsList=null,qe}function ot(A){if(A.uniformsList===null){const K=A.currentProgram.getUniforms();A.uniformsList=$o.seqWithValue(K.seq,A.uniforms)}return A.uniformsList}function it(A,K){const Z=se.get(A);Z.outputColorSpace=K.outputColorSpace,Z.batching=K.batching,Z.batchingColor=K.batchingColor,Z.instancing=K.instancing,Z.instancingColor=K.instancingColor,Z.instancingMorph=K.instancingMorph,Z.skinning=K.skinning,Z.morphTargets=K.morphTargets,Z.morphNormals=K.morphNormals,Z.morphColors=K.morphColors,Z.morphTargetsCount=K.morphTargetsCount,Z.numClippingPlanes=K.numClippingPlanes,Z.numIntersection=K.numClipIntersection,Z.vertexAlphas=K.vertexAlphas,Z.vertexTangents=K.vertexTangents,Z.toneMapping=K.toneMapping}function rt(A,K){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;E.setFromMatrixPosition(K.matrixWorld);for(let Z=0,Q=A.length;Z<Q;Z++){const ee=A[Z];if(ee.texture!==null&&ee.boundingBox.containsPoint(E))return ee}return null}function Dt(A,K,Z,Q,ee){K.isScene!==!0&&(K=en),ue.resetTextureUnits();const Pe=K.fog,ge=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?K.environment:null,_e=P===null?w.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Nt.workingColorSpace,ae=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,xe=Ce.get(Q.envMap||ge,ae),ve=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,qe=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),We=!!Z.morphAttributes.position,wt=!!Z.morphAttributes.normal,dt=!!Z.morphAttributes.color;let lt=Ci;Q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(lt=w.toneMapping);const pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Vt=pt!==void 0?pt.length:0,Re=se.get(Q),It=C.state.lights;if(Tt===!0&&(Ut===!0||A!==G)){const kt=A===G&&Q.id===I;Qe.setState(Q,A,kt)}let mt=!1;Q.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==It.state.version||Re.outputColorSpace!==_e||ee.isBatchedMesh&&Re.batching===!1||!ee.isBatchedMesh&&Re.batching===!0||ee.isBatchedMesh&&Re.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Re.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Re.instancing===!1||!ee.isInstancedMesh&&Re.instancing===!0||ee.isSkinnedMesh&&Re.skinning===!1||!ee.isSkinnedMesh&&Re.skinning===!0||ee.isInstancedMesh&&Re.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Re.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Re.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Re.instancingMorph===!1&&ee.morphTexture!==null||Re.envMap!==xe||Q.fog===!0&&Re.fog!==Pe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Qe.numPlanes||Re.numIntersection!==Qe.numIntersection)||Re.vertexAlphas!==ve||Re.vertexTangents!==qe||Re.morphTargets!==We||Re.morphNormals!==wt||Re.morphColors!==dt||Re.toneMapping!==lt||Re.morphTargetsCount!==Vt||!!Re.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,Re.__version=Q.version);let rn=Re.currentProgram;mt===!0&&(rn=Ee(Q,K,ee),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,rn,Re));let nn=!1,vn=!1,oi=!1;const st=rn.getUniforms(),yt=Re.uniforms;if(b.useProgram(rn.program)&&(nn=!0,vn=!0,oi=!0),Q.id!==I&&(I=Q.id,vn=!0),Re.needsLights){const kt=rt(C.state.lightProbeGridArray,ee);Re.lightProbeGrid!==kt&&(Re.lightProbeGrid=kt,vn=!0)}if(nn||G!==A){b.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),st.setValue(j,"projectionMatrix",A.projectionMatrix),st.setValue(j,"viewMatrix",A.matrixWorldInverse);const zn=st.map.cameraPosition;zn!==void 0&&zn.setValue(j,Xt.setFromMatrixPosition(A.matrixWorld)),z.logarithmicDepthBuffer&&st.setValue(j,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&st.setValue(j,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,vn=!0,oi=!0)}if(Re.needsLights&&(It.state.sunShadowMap.length>0&&st.setValue(j,"sunShadowMap",It.state.sunShadowMap,ue),It.state.directionalShadowMap.length>0&&st.setValue(j,"directionalShadowMap",It.state.directionalShadowMap,ue),It.state.spotShadowMap.length>0&&st.setValue(j,"spotShadowMap",It.state.spotShadowMap,ue),It.state.pointShadowMap.length>0&&st.setValue(j,"pointShadowMap",It.state.pointShadowMap,ue)),ee.isSkinnedMesh){st.setOptional(j,ee,"bindMatrix"),st.setOptional(j,ee,"bindMatrixInverse");const kt=ee.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),st.setValue(j,"boneTexture",kt.boneTexture,ue))}ee.isBatchedMesh&&(st.setOptional(j,ee,"batchingTexture"),st.setValue(j,"batchingTexture",ee._matricesTexture,ue),st.setOptional(j,ee,"batchingIdTexture"),st.setValue(j,"batchingIdTexture",ee._indirectTexture,ue),st.setOptional(j,ee,"batchingColorTexture"),ee._colorsTexture!==null&&st.setValue(j,"batchingColorTexture",ee._colorsTexture,ue));const an=Z.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&J.update(ee,Z,rn),(vn||Re.receiveShadow!==ee.receiveShadow)&&(Re.receiveShadow=ee.receiveShadow,st.setValue(j,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&K.environment!==null&&(yt.envMapIntensity.value=K.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=d1()),vn){if(st.setValue(j,"toneMappingExposure",w.toneMappingExposure),Re.needsLights&&Ft(yt,oi),Pe&&Q.fog===!0&&je.refreshFogUniforms(yt,Pe),je.refreshMaterialUniforms(yt,Q,q,V,C.state.transmissionRenderTarget[A.id]),Re.needsLights&&Re.lightProbeGrid){const kt=Re.lightProbeGrid;yt.probesSH.value=kt.texture,yt.probesMin.value.copy(kt.boundingBox.min),yt.probesMax.value.copy(kt.boundingBox.max),yt.probesResolution.value.copy(kt.resolution)}$o.upload(j,ot(Re),yt,ue)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&($o.upload(j,ot(Re),yt,ue),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&st.setValue(j,"center",ee.center),st.setValue(j,"modelViewMatrix",ee.modelViewMatrix),st.setValue(j,"normalMatrix",ee.normalMatrix),st.setValue(j,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){const kt=Q.uniformsGroups;for(let zn=0,Un=kt.length;zn<Un;zn++){const mi=kt[zn];Me.update(mi,rn),Me.bind(mi,rn)}}return rn}function Ft(A,K){A.ambientLightColor.needsUpdate=K,A.lightProbe.needsUpdate=K,A.sunLights.needsUpdate=K,A.sunLightShadows.needsUpdate=K,A.directionalLights.needsUpdate=K,A.directionalLightShadows.needsUpdate=K,A.pointLights.needsUpdate=K,A.pointLightShadows.needsUpdate=K,A.spotLights.needsUpdate=K,A.spotLightShadows.needsUpdate=K,A.rectAreaLights.needsUpdate=K,A.hemisphereLights.needsUpdate=K}function bt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,K,Z){const Q=se.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),se.get(A.texture).__webglTexture=K,se.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,K){const Z=se.get(A);Z.__webglFramebuffer=K,Z.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(A,K=0,Z=0){P=A,y=K,v=Z;let Q=null,ee=!1,Pe=!1;if(A){const _e=se.get(A);if(_e.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(j.FRAMEBUFFER,_e.__webglFramebuffer),F.copy(A.viewport),re.copy(A.scissor),ie=A.scissorTest,b.viewport(F),b.scissor(re),b.setScissorTest(ie),I=-1;return}else if(_e.__webglFramebuffer===void 0)ue.setupRenderTarget(A);else if(_e.__hasExternalTextures)ue.rebindTextures(A,se.get(A.texture).__webglTexture,se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ve=A.depthTexture;if(_e.__boundDepthTexture!==ve){if(ve!==null&&se.has(ve)&&(A.width!==ve.image.width||A.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(A)}}const ae=A.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Pe=!0);const xe=se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(xe[K])?Q=xe[K][Z]:Q=xe[K],ee=!0):A.samples>0&&ue.useMultisampledRTT(A)===!1?Q=se.get(A).__webglMultisampledFramebuffer:Array.isArray(xe)?Q=xe[Z]:Q=xe,F.copy(A.viewport),re.copy(A.scissor),ie=A.scissorTest}else F.copy(ze).multiplyScalar(q).floor(),re.copy(ft).multiplyScalar(q).floor(),ie=Gt;if(Z!==0&&(Q=$),b.bindFramebuffer(j.FRAMEBUFFER,Q)&&b.drawBuffers(A,Q),b.viewport(F),b.scissor(re),b.setScissorTest(ie),ee){const _e=se.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e.__webglTexture,Z)}else if(Pe){const _e=K;for(let ae=0;ae<A.textures.length;ae++){const xe=se.get(A.textures[ae]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+ae,xe.__webglTexture,Z,_e)}}else if(A!==null&&Z!==0){const _e=se.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,_e.__webglTexture,Z)}I=-1};function Jt(A){const K=se.get(A);return(K.__readFormat!==A.format||K.__readType!==A.type)&&(K.__readFormat=A.format,K.__readType=A.type,K.__formatReadable=z.textureFormatReadable(A.format),K.__typeReadable=z.textureTypeReadable(A.type)),K}this.readRenderTargetPixels=function(A,K,Z,Q,ee,Pe,ge,_e=0){if(!(A&&A.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ge!==void 0&&(ae=ae[ge]),ae){b.bindFramebuffer(j.FRAMEBUFFER,ae);try{const xe=A.textures[_e],ve=xe.format,qe=xe.type;A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+_e);const We=Jt(xe);if(We.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=A.width-Q&&Z>=0&&Z<=A.height-ee&&j.readPixels(K,Z,Q,ee,ke.convert(ve),ke.convert(qe),Pe)}finally{const xe=P!==null?se.get(P).__webglFramebuffer:null;b.bindFramebuffer(j.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(A,K,Z,Q,ee,Pe,ge,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ge!==void 0&&(ae=ae[ge]),ae)if(K>=0&&K<=A.width-Q&&Z>=0&&Z<=A.height-ee){b.bindFramebuffer(j.FRAMEBUFFER,ae);const xe=A.textures[_e],ve=xe.format,qe=xe.type;A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+_e);const We=Jt(xe);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,wt),j.bufferData(j.PIXEL_PACK_BUFFER,Pe.byteLength,j.STREAM_READ),j.readPixels(K,Z,Q,ee,ke.convert(ve),ke.convert(qe),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const dt=P!==null?se.get(P).__webglFramebuffer:null;b.bindFramebuffer(j.FRAMEBUFFER,dt);const lt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await lm(j,lt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,wt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Pe),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(wt),j.deleteSync(lt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,K=null,Z=0){const Q=Math.pow(2,-Z),ee=Math.floor(A.image.width*Q),Pe=Math.floor(A.image.height*Q),ge=K!==null?K.x:0,_e=K!==null?K.y:0;ue.setTexture2D(A,0),j.copyTexSubImage2D(j.TEXTURE_2D,Z,0,0,ge,_e,ee,Pe),b.unbindTexture()},this.copyTextureToTexture=function(A,K,Z=null,Q=null,ee=0,Pe=0){let ge,_e,ae,xe,ve,qe,We,wt,dt;const lt=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(Z!==null)ge=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,ae=Z.isBox3?Z.max.z-Z.min.z:1,xe=Z.min.x,ve=Z.min.y,qe=Z.isBox3?Z.min.z:0;else{const yt=Math.pow(2,-ee);ge=Math.floor(lt.width*yt),_e=Math.floor(lt.height*yt),A.isDataArrayTexture?ae=lt.depth:A.isData3DTexture?ae=Math.floor(lt.depth*yt):ae=1,xe=0,ve=0,qe=0}Q!==null?(We=Q.x,wt=Q.y,dt=Q.z):(We=0,wt=0,dt=0);const pt=ke.convert(K.format),Vt=ke.convert(K.type);let Re;K.isData3DTexture?(ue.setTexture3D(K,0),Re=j.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ue.setTexture2DArray(K,0),Re=j.TEXTURE_2D_ARRAY):(ue.setTexture2D(K,0),Re=j.TEXTURE_2D),b.activeTexture(j.TEXTURE0),b.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,K.flipY),b.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),b.pixelStorei(j.UNPACK_ALIGNMENT,K.unpackAlignment);const It=b.getParameter(j.UNPACK_ROW_LENGTH),mt=b.getParameter(j.UNPACK_IMAGE_HEIGHT),rn=b.getParameter(j.UNPACK_SKIP_PIXELS),nn=b.getParameter(j.UNPACK_SKIP_ROWS),vn=b.getParameter(j.UNPACK_SKIP_IMAGES);b.pixelStorei(j.UNPACK_ROW_LENGTH,lt.width),b.pixelStorei(j.UNPACK_IMAGE_HEIGHT,lt.height),b.pixelStorei(j.UNPACK_SKIP_PIXELS,xe),b.pixelStorei(j.UNPACK_SKIP_ROWS,ve),b.pixelStorei(j.UNPACK_SKIP_IMAGES,qe);const oi=A.isDataArrayTexture||A.isData3DTexture,st=K.isDataArrayTexture||K.isData3DTexture;if(A.isDepthTexture){const yt=se.get(A),an=se.get(K),kt=se.get(yt.__renderTarget),zn=se.get(an.__renderTarget);b.bindFramebuffer(j.READ_FRAMEBUFFER,kt.__webglFramebuffer),b.bindFramebuffer(j.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let Un=0;Un<ae;Un++)oi&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,se.get(A).__webglTexture,ee,qe+Un),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,se.get(K).__webglTexture,Pe,dt+Un)),j.blitFramebuffer(xe,ve,ge,_e,We,wt,ge,_e,j.DEPTH_BUFFER_BIT,j.NEAREST);b.bindFramebuffer(j.READ_FRAMEBUFFER,null),b.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||se.has(A)){const yt=se.get(A),an=se.get(K);b.bindFramebuffer(j.READ_FRAMEBUFFER,W),b.bindFramebuffer(j.DRAW_FRAMEBUFFER,L);for(let kt=0;kt<ae;kt++)oi?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,yt.__webglTexture,ee,qe+kt):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,yt.__webglTexture,ee),st?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,an.__webglTexture,Pe,dt+kt):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,an.__webglTexture,Pe),ee!==0?j.blitFramebuffer(xe,ve,ge,_e,We,wt,ge,_e,j.COLOR_BUFFER_BIT,j.NEAREST):st?j.copyTexSubImage3D(Re,Pe,We,wt,dt+kt,xe,ve,ge,_e):j.copyTexSubImage2D(Re,Pe,We,wt,xe,ve,ge,_e);b.bindFramebuffer(j.READ_FRAMEBUFFER,null),b.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else st?A.isDataTexture||A.isData3DTexture?j.texSubImage3D(Re,Pe,We,wt,dt,ge,_e,ae,pt,Vt,lt.data):K.isCompressedArrayTexture?j.compressedTexSubImage3D(Re,Pe,We,wt,dt,ge,_e,ae,pt,lt.data):j.texSubImage3D(Re,Pe,We,wt,dt,ge,_e,ae,pt,Vt,lt):A.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Pe,We,wt,ge,_e,pt,Vt,lt.data):A.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Pe,We,wt,lt.width,lt.height,pt,lt.data):j.texSubImage2D(j.TEXTURE_2D,Pe,We,wt,ge,_e,pt,Vt,lt);b.pixelStorei(j.UNPACK_ROW_LENGTH,It),b.pixelStorei(j.UNPACK_IMAGE_HEIGHT,mt),b.pixelStorei(j.UNPACK_SKIP_PIXELS,rn),b.pixelStorei(j.UNPACK_SKIP_ROWS,nn),b.pixelStorei(j.UNPACK_SKIP_IMAGES,vn),Pe===0&&K.generateMipmaps&&j.generateMipmap(Re),b.unbindTexture()},this.initRenderTarget=function(A){se.get(A).__webglFramebuffer===void 0&&ue.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ue.setTextureCube(A,0):A.isData3DTexture?ue.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ue.setTexture2DArray(A,0):ue.setTexture2D(A,0),b.unbindTexture()},this.resetState=function(){y=0,v=0,P=null,b.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}}const Xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class rr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const f1=new ma(-1,1,1,-1,0,1);class p1 extends on{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}}const m1=new p1;class va{constructor(e){this._mesh=new xt(m1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,f1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class g1 extends rr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof un?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xs.clone(e.uniforms),this.material=new un({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new va(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Td extends rr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class _1 extends rr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class v1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new nt);this._width=i.width,this._height=i.height,t=new En(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new g1(Xo),this.copyPass.material.blending=Ai,this.timer=new c0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Td!==void 0&&(o instanceof Td?i=!0:o instanceof _1&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class x1 extends rr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Je}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const M1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class er extends rr{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new nt(e.x,e.y):new nt(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new En(r,o,{type:Dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new En(r,o,{type:Dn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new En(r,o,{type:Dn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=M1;this.highPassUniforms=xs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new un({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xs.clone(Xo.uniforms),this.blendMaterial=new un({uniforms:this.copyUniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader,premultipliedAlpha:!0,blending:Jo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new fi,this._fsQuad=new va(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=er.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=er.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const s=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;s.push((o*a+(o+1)*l)/u),r.push(u)}return new un({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new un({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}er.BlurDirectionX=new nt(1,0);er.BlurDirectionY=new nt(0,1);const Ro={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class y1 extends rr{constructor(){super(),this.isOutputPass=!0,this.uniforms=xs.clone(Ro.uniforms),this.material=new Qh({name:Ro.name,uniforms:this.uniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader}),this._fsQuad=new va(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Nt.getTransfer(this._outputColorSpace)===qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===da?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Oc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const _r=new X;function ti(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;_r.copy(e),_r[i]=0,_r.normalize();const u=.5*o/(o+a),c=1-_r.angleTo(n)/l;return Math.sign(_r[t])===1?c*u:a/(o+a)+u+u*(1-c)}class su extends kn{constructor(e=1,t=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new X,u=new X,c=new X(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,_=f.length/6,x=new X,p=.5/o;for(let m=0,S=0;m<f.length;m+=3,S+=2)switch(l.fromArray(f,m),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),f[m+0]=c.x*Math.sign(l.x)+u.x*r,f[m+1]=c.y*Math.sign(l.y)+u.y*r,f[m+2]=c.z*Math.sign(l.z)+u.z*r,d[m+0]=u.x,d[m+1]=u.y,d[m+2]=u.z,Math.floor(m/_)){case 0:x.set(1,0,0),h[S+0]=ti(x,u,"z","y",r,i),h[S+1]=1-ti(x,u,"y","z",r,t);break;case 1:x.set(-1,0,0),h[S+0]=1-ti(x,u,"z","y",r,i),h[S+1]=1-ti(x,u,"y","z",r,t);break;case 2:x.set(0,1,0),h[S+0]=1-ti(x,u,"x","z",r,e),h[S+1]=ti(x,u,"z","x",r,i);break;case 3:x.set(0,-1,0),h[S+0]=1-ti(x,u,"x","z",r,e),h[S+1]=1-ti(x,u,"z","x",r,i);break;case 4:x.set(0,0,1),h[S+0]=1-ti(x,u,"x","y",r,e),h[S+1]=1-ti(x,u,"y","x",r,t);break;case 5:x.set(0,0,-1),h[S+0]=ti(x,u,"x","y",r,e),h[S+1]=1-ti(x,u,"y","x",r,t);break}}static fromJSON(e){return new su(e.width,e.height,e.depth,e.segments,e.radius)}}const Ad=new Map,ru=new WeakSet,S1=n=>ru.has(n);function fe(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:r=1}={}){const o=[n,e,t,i,s,r].join("|");let a=Ad.get(o);return a||(a=new pi({color:n,roughness:e,metalness:t}),i&&(a.emissive=new Je(i),a.emissiveIntensity=s),r<1&&(a.transparent=!0,a.opacity=r),ru.add(a),Ad.set(o,a)),a}function Se(n,e,t,i,{r:s=.02}={}){const r=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),o=r>.002?new su(n,e,t,2,r):new kn(n,e,t);return o.translate(0,e/2,0),new xt(o,i)}function Ct(n,e,t,i,s=28){const r=new Gn(n,e,t,s);return r.translate(0,t/2,0),new xt(r,i)}function oe(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function oa(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Cd=2.4;function hf(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new ir(t);return i.wrapS=i.wrapT=jo,i.colorSpace=bn,i.anisotropy=8,i}function ff(n,e){const t=new Je(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function Rd(n){return hf(1024,(e,t)=>{const i=oa(n.length*97+n.charCodeAt(3)),s=16,r=t/s;for(let o=0;o<s;o++){let a=-i()*t*.5;for(;a<t;){const l=t*(.35+i()*.35);e.fillStyle=ff(n,(i()-.5)*.09),e.fillRect(a,o*r,l,r),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,o*r,1.5,r),e.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=o*r+i()*r;e.beginPath(),e.moveTo(a,c),e.lineTo(a+l,c+(i()-.5)*3),e.stroke()}a+=l}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,o*r,t,1.5)}})}function Pd(n,e,t){return hf(512,(i,s)=>{const r=oa(e*31+n.charCodeAt(2)),o=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let l=0;l<e;l++)i.fillStyle=ff(n,(r()-.5)*.05),i.fillRect(a*o+2,l*o+2,o-4,o-4)})}const Ld={oak:()=>Rd("#c7a47c"),walnut:()=>Rd("#94705a"),tile:()=>Pd("#d5dade",4,"#aab0b8"),stone:()=>Pd("#a2a7ae",3,"#7c828b")},Po=new Map;function b1(n){const e=Ld[n]?n:"oak";return Po.has(e)||(Po.set(e,new pi({map:Ld[e](),roughness:e==="tile"||e==="stone"?.55:.75})),ru.add(Po.get(e))),Po.get(e)}function w1(n,e){const t=new Vi(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let o=0;o<i.count;o++)s.setXY(o,i.getX(o)/Cd,i.getZ(o)/Cd);const r=new xt(t,b1(e));return r.receiveShadow=!0,r}const Xs=.2,pf=.1,Dd=.14,Vs=1e-4,Id=.15,Ud=.05,E1=.28,vr=n=>Math.round(n*1e3);function T1(n){const e=new Map,t=(a,l)=>{const u=`${a}:${vr(l)}`;return e.has(u)||e.set(u,{axis:a,c:l,edges:[],openings:[]}),e.get(u)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${vr(a.from[1])}`:`z:${vr(a.from[0])}`,c=e.get(u);if(!c)continue;const f=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...f),b:Math.max(...f)})}const i=[];for(const a of e.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[vr(c.a),vr(c.b)]))].sort((c,f)=>c-f).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const f=(l[c]+l[c+1])/2,d=a.edges.filter(x=>x.a<f&&f<x.b);if(!d.length||d.length>1&&d.every(x=>x.room===d[0].room))continue;const h={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(x=>x.a<f&&f<x.b)||null},_=u[u.length-1];_&&Math.abs(_.b-h.a)<Vs&&_.kind===h.kind&&_.inside===h.inside&&_.opening===h.opening?_.b=h.b:u.push(h)}u.forEach((c,f)=>{c.freeA=!(u[f-1]&&Math.abs(u[f-1].b-c.a)<Vs),c.freeB=!(u[f+1]&&Math.abs(u[f+1].a-c.b)<Vs)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",r=a=>(a.kind==="exterior"?Xs:pf)/2,o=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<Vs&&u.a-Vs<=a.c&&a.c<=u.b+Vs);for(const a of i)a.extA=a.freeA?Math.max(0,...o(a,a.a).map(r)):0,a.extB=a.freeB?Math.max(0,...o(a,a.b).map(r)):0;return i}function A1(n){const e=[];for(const{x:i,z:s,w:r,d:o}of n){const a=[[i,s,i+r,s,"h",-1],[i,s+o,i+r,s+o,"h",1],[i,s,i,s+o,"v",-1],[i+r,s,i+r,s+o,"v",1]];for(const[l,u,c,f,d,h]of a){const _=d==="h"?u:l;let x=[[d==="h"?l:u,d==="h"?c:f]];for(const p of n){if(!(d==="h"?h<0?Math.abs(p.z+p.d-_)<1e-6:Math.abs(p.z-_)<1e-6:h<0?Math.abs(p.x+p.w-_)<1e-6:Math.abs(p.x-_)<1e-6))continue;const[S,D]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];x=x.flatMap(([E,T])=>[[E,Math.min(T,S)],[Math.max(E,D),T]].filter(([C,O])=>O-C>1e-6))}for(const[p,m]of x)e.push(d==="h"?[p,_,m,_]:[_,p,_,m])}}return e}function C1(n,e=n.levels[0]){const t=new Kt,i=[],s=e.wallHeight,r=Math.min(n.interiorWallHeight,s),o=n.roomParts.filter(g=>g.level===e.id),a=n.openings.filter(g=>g.level===e.id),{minX:l,minZ:u,maxX:c,maxZ:f}=e.bounds;if(e.elevation===0){const g=Se(c-l+.7,.3,f-u+.7,fe("#141927",{rough:.9}),{r:.12});oe(g,(l+c)/2,-.305,(u+f)/2),g.receiveShadow=!0,t.add(g)}else{const g=fe("#1d2232",{rough:.9});for(const w of o){const U=Se(w.w+Xs,Zo-.01,w.d+Xs,g,{r:0});oe(U,w.x+w.w/2,-Zo,w.z+w.d/2),U.receiveShadow=!0,t.add(U)}}for(const g of o){const w=w1(g,g.floor);w.userData={kind:"room",id:g.id},i.push(w),t.add(w)}const d=new fi({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:ni}),h=r+.06;for(const g of new Set(o.filter(w=>w.active===!1).map(w=>w.id))){const w=o.filter(U=>U.id===g);for(const U of w){const N=new xt(new Vi(U.w,U.d),d);N.rotation.x=-Math.PI/2,N.position.set(U.x+U.w/2,h+.002,U.z+U.d/2),N.renderOrder=5,t.add(N)}for(const[U,N,$,W]of A1(w)){const L=Math.hypot($-U,W-N),y=new xt(new Vi(L,h),d);y.position.set((U+$)/2,h/2+.002,(N+W)/2),N===W?y.rotation.y=0:y.rotation.y=Math.PI/2,y.renderOrder=5,t.add(y)}}const _=fe("#e7e3db",{rough:.95}),x=fe("#262b3a",{rough:.8}),p=[_,_,x,_,_,_],m=new fi({colorWrite:!1,depthWrite:!1}),S=new pi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),D=fe("#2c3142",{rough:.6}),E=(g,w,U,N,$,W,L=p,y=t)=>{const v=U-w,P=g.axis==="x"?new kn(v,$-N,W):new kn(W,$-N,v),I=new xt(P,L),G=(w+U)/2;return I.position.set(g.axis==="x"?G:g.c,(N+$)/2,g.axis==="x"?g.c:G),I.castShadow=I.receiveShadow=!0,y.add(I),I},T=new Map,C=(g,w)=>{const U=`${g},${w}`;if(!T.has(U)){const N={nx:g,nz:w,tall:new Kt,curb:new Kt,near:null,up:1};t.add(N.tall,N.curb),T.set(U,N)}return T.get(U)};for(const g of T1({roomParts:o,openings:a})){const w=g.kind==="exterior",U=w?Xs:pf,N=g.a-g.extA,$=g.b+g.extB,W=g.opening?.type;let L=t;if(w&&W!=="open"){const v=(P,I)=>{const G=E(g,N,$,P,I,U+.02,m,t);G.receiveShadow=!1};W==="window"?(v(0,g.opening.sill),v(Math.min(g.opening.head,s),s+.05)):v(0,s+.05)}if(w){const v=C(g.axis==="z"?-g.inside:0,g.axis==="x"?-g.inside:0);W!=="door"&&E(g,N,$,0,Dd,U,p,v.curb),L=v.tall}if(W==="door"||W==="open")continue;const y=w?s:r;if(W==="window"&&w){const{sill:v,head:P}=g.opening;E(g,N,$,0,v,U,p,L),E(g,N,$,Math.min(P,s),s,U,p,L);const I=E(g,N,$,v,P,.03,S,L);I.castShadow=!1;const G=.05,F=[[N,N+G,v,P],[$-G,$,v,P],[N,$,v,v+G],[N,$,P-G,P]];$-N>1.2&&F.push([(N+$)/2-G/2,(N+$)/2+G/2,v,P]);for(const[re,ie,De,Ue]of F)E(g,re,ie,De,Ue,.07,D,L);continue}W!=="window"&&(E(g,N,$,0,y,U,p,L),!w&&r<s&&(E(g,N,$,r,s,.04,m).receiveShadow=!1))}for(const g of o){const w=new xt(new kn(g.w+Xs,.06,g.d+Xs),m);w.position.set(g.x+g.w/2,s+.03,g.z+g.d/2),w.castShadow=!0,t.add(w)}const O=Dd/s,M=g=>{const w=g.up===0;g.curb.visible=w,g.tall.visible=!w,g.tall.scale.y=O+(1-O)*g.up*g.up*(3-2*g.up)};return{group:t,floors:i,glass:S,view(g,w){for(const U of T.values()){const N=U.nx*g+U.nz*w;U.near===null?(U.near=N>Id,U.up=U.near?0:1,M(U)):U.near=N>Id+(U.near?-Ud:Ud)}},update(g){let w=!1,U=!1;for(const N of T.values()){const $=N.near?0:1;if(N.up===$)continue;const W=g/E1;N.up=$>N.up?Math.min($,N.up+W):Math.max($,N.up-W),M(N),N.up===$?U=!0:w=!0}return w?"moving":U?"stopped":null}}}const as="#a98459",Ws="#5a4334",ji="#eceae5",mn="#1b1c21",xr="#9a9fa8",sn=(...n)=>{const e=new Kt;return e.add(...n.flat().filter(Boolean)),e};function qo(n,e=.75){return`#${new Je(n).multiplyScalar(e).getHexString()}`}function Mi(n,e,t,i,s=.06,r=.022){const o=[];for(const a of[-1,1])for(const l of[-1,1])o.push(oe(Ct(r,r*.8,t,i,10),a*(n/2-s),0,l*(e/2-s)));return o}function Nd(n,e,t,i){const s=fe(t,{rough:1}),r=fe(qo(t,.82),{rough:1}),o=.2,a=n-o*2,l=[...Mi(n,e,.1,fe(mn,{rough:.5}),.08),oe(Se(n,.2,e,r,{r:.05}),0,.1,0),oe(Se(a,.52,.24,r,{r:.09}),0,.3,-e/2+.12)];for(const c of[-1,1])l.push(oe(Se(o,.36,e,r,{r:.08}),c*(n/2-o/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const f=-a/2+u*(c+.5);l.push(oe(Se(u-.02,.17,e-.3,s,{r:.06}),f,.3,.1));const d=oe(Se(u-.04,.36,.16,s,{r:.07}),f,.46,-e/2+.3);d.rotation.x=-.14,l.push(d)}return sn(l)}function Fd(n=mn){const e=fe(n,{rough:.7}),t=oe(Se(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,sn(...Mi(.42,.42,.44,e,.04,.015),oe(Se(.44,.05,.44,e,{r:.02}),0,.42,0),t)}function ls(n,e,t,i,s,r){const o=[];for(let a=1;a<s;a++)o.push(oe(Se(.008,e,.006,r,{r:0}),-n/2+n/s*a,t,i));return o}const mf={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=sn(oe(Se(n[0],.016,n[1],fe(e,{rough:1}),{r:.006}),0,0,0),oe(Se(n[0]-.24,.018,n[1]-.24,fe(qo(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=Nd(n,.95,e,n>2?3:2),i=oe(Se(.36,.36,.12,fe("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return Nd(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=fe(as,{rough:.6});return sn(oe(Se(n,.04,.58,e,{r:.015}),0,.36,0),oe(Se(n-.16,.02,.44,fe(mn,{rough:.5}),{r:.008}),0,.14,0),...Mi(n,.58,.36,fe(mn,{rough:.5}),.07,.015),oe(Se(.24,.035,.17,fe("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),oe(Ct(.05,.04,.09,fe(ji,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new pi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return sn(oe(Se(n,.36,.4,fe(Ws,{rough:.6}),{r:.015}),0,.1,0),...Mi(n,.4,.1,fe(mn),.08,.015),...ls(n,.3,.13,.2,3,fe(mn)),oe(Se(e+.03,t+.03,.035,fe(mn,{rough:.4}),{r:.008}),0,.72,-.15),oe(Se(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),oe(Se(.5,.07,.09,fe("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return sn(oe(Se(n,.36,.4,fe(Ws,{rough:.6}),{r:.015}),0,.1,0),...Mi(n,.4,.1,fe(mn),.08,.015),...ls(n,.3,.13,.2,3,fe(mn)))},sideboard({width:n=1.6}){return sn(...Mi(n,.42,.16,fe(mn),.07,.015),oe(Se(n,.6,.42,fe(as,{rough:.6}),{r:.015}),0,.16,0),...ls(n,.54,.19,.21,4,fe(Ws)),oe(Ct(.07,.05,.26,fe("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),oe(Se(.3,.05,.2,fe("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=fe("#b48d63",{rough:.55}),s=sn(oe(Se(n,.05,.95,i,{r:.02}),0,.71,0),...Mi(n,.95,.71,fe(mn,{rough:.5}),.1,.028),oe(Ct(.16,.1,.07,fe(ji,{rough:.4})),0,.76,0)),r=Math.ceil(e/2);for(let o=0;o<e;o++){const a=o<r?1:-1,l=o<r?o:o-r,u=o<r?r:e-r,c=Fd("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:e=3}){const t=sn(oe(Se(n-.12,.88,.62,fe("#39424f",{rough:.7}),{r:.015}),0,0,-.04),oe(Se(n,.05,.86,fe("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(sn(oe(Ct(.16,.16,.012,fe(mn,{rough:.4})),s,0,.62),oe(Ct(.015,.015,.64,fe(xr,{rough:.3,metal:.8}),10),s,0,.62),oe(Ct(.17,.15,.05,fe("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=fe("#e4e1da",{rough:.6}),i=fe("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),r=sn(oe(Se(n,.86,.6,t,{r:.008}),0,0,0),...ls(n,.78,.06,.3,s,i),oe(Se(n+.02,.04,.63,fe("#33363d",{rough:.35}),{r:.008}),0,.86,.005),oe(Se(.58,.012,.5,fe("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),oe(Se(.5,.012,.38,fe(xr,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),oe(Ct(.015,.015,.24,fe(xr,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&r.add(oe(Se(n,.72,.35,t,{r:.008}),0,1.48,-.125),...ls(n,.66,1.51,.05,s,i),oe(Se(.7,.1,.42,fe("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),r},fridge(){const n=fe("#c5c9d0",{rough:.35,metal:.5});return sn(oe(Se(.7,1.92,.68,n,{r:.025}),0,0,0),oe(Se(.66,.008,.005,fe("#7c8088"),{r:0}),0,1.25,.34),oe(Se(.02,.5,.03,fe("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),oe(Se(.02,.4,.03,fe("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=fe("#f1efea",{rough:1}),s=sn(oe(Se(n+.1,.26,2.1+.04,fe(Ws,{rough:.7}),{r:.03}),0,.04,0),oe(Se(n+.16,1.02,.1,fe(qo(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),oe(Se(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),oe(Se(n+.05,.13,2.1*.63,fe(e,{rough:1}),{r:.06}),0,.4,2.1*.17),oe(Se(n+.06,.05,.3,fe(qo(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const r of[-1,1]){const o=oe(Se(n/2-.14,.13,.42,i,{r:.06}),r*n/4,.46,-.6900000000000001);o.rotation.x=-.18,s.add(o)}return s},nightstand(){return sn(oe(Se(.46,.44,.4,fe(as,{rough:.6}),{r:.015}),0,.06,0),...Mi(.46,.4,.06,fe(mn),.06,.014),oe(Se(.4,.006,.005,fe(Ws),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=sn(...Mi(n,.45,.1,fe(mn),.06,.015),oe(Se(n,.74,.45,fe(ji,{rough:.6}),{r:.015}),0,.1,0),oe(Ct(.09,.07,.18,fe("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(oe(Se(n-.06,.006,.005,fe("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=oa(Math.round(n*1e3)),t=[fe("#3f7d52",{rough:.9}),fe("#4f9462",{rough:.9}),fe("#35694a",{rough:.9})],i=sn(oe(Ct(.17,.12,.3,fe("#d7d0c4",{rough:.8})),0,0,0),oe(Ct(.15,.15,.02,fe("#3a2c22",{rough:1})),0,.285,0),oe(Ct(.015,.02,n*.55,fe("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let r=0;r<s;r++){const o=r/(s-1),a=.5+o*(n-.62),l=.28*Math.sin(Math.PI*(.25+o*.7)),u=e()*Math.PI*2,c=new xt(new tu(.13+e()*.1,1),t[r%3]);c.position.set(Math.cos(u)*l*e(),a,Math.sin(u)*l*e()),c.scale.y=.75+e()*.3,i.add(c)}return i},vanity({width:n=1}){const e=new pi({color:"#b9c7dc",roughness:.12,metalness:.9});return sn(oe(Se(n,.62,.48,fe(as,{rough:.6}),{r:.012}),0,.2,0),...ls(n,.56,.23,.24,2,fe(Ws)),oe(Se(n+.03,.04,.5,fe(ji,{rough:.25}),{r:.012}),0,.82,0),oe(Ct(.19,.15,.1,fe(ji,{rough:.2})),0,.86,.02),oe(Ct(.012,.012,.2,fe(xr,{rough:.2,metal:.9}),10),0,.86,-.18),oe(Se(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return sn(oe(Se(1.7,.56,.78,fe(ji,{rough:.25}),{r:.1}),0,0,0),oe(Se(1.5,.02,.58,fe("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),oe(Ct(.014,.014,.2,fe(xr,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=fe(ji,{rough:.25}),e=oe(Ct(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=oe(Ct(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,sn(oe(Se(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4}){const e=Fd("#2b2e37");return e.position.z=.5,e.rotation.y=Math.PI,sn(oe(Se(n,.04,.65,fe(as,{rough:.55}),{r:.012}),0,.72,0),...Mi(n,.65,.72,fe(mn),.06,.02),oe(Se(.56,.34,.025,fe(mn,{rough:.3}),{r:.008}),0,.86,-.18),oe(Se(.2,.1,.12,fe(mn),{r:.008}),0,.76,-.18),e)},wardrobe({width:n=1.6,height:e=2.1}){return sn(oe(Se(n,e,.6,fe(ji,{rough:.6}),{r:.015}),0,0,0),...ls(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),fe("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=oa(Math.round(n*100+e*7)),i=fe(as,{rough:.6}),s=sn(oe(Se(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(oe(Se(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const r=Math.round(e/.38),o=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=r;a++){const l=(e-.03)*(a/r);if(s.add(oe(Se(n,.03,.32,i,{r:0}),0,l,0)),a===r)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+t()*.04,f=.2+t()*.1;s.add(oe(Se(c,f,.2,fe(o[Math.floor(t()*o.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,t()<.12&&(u+=.12)}}return s},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,r=e/i,o=fe("#d9d4cb",{rough:.9}),a=fe(as,{rough:.6}),l=new Kt;for(let h=0;h<i;h++){const _=e/2-r*(h+.5);l.add(oe(Se(n,s*h+s-.03,r,o,{r:0}),0,0,_)),l.add(oe(Se(n+.02,.03,r+.02,a,{r:.008}),0,s*(h+1)-.03,_))}const u=fe(mn,{rough:.5}),c=Math.atan2(t,e),f=Math.hypot(t,e),d=oe(Se(.04,.04,f,u,{r:.015}),n/2-.03,t/2+.9,0);d.rotation.x=c,l.add(d);for(const h of[.1,.5,.9])l.add(oe(Se(.025,.9,.025,u,{r:0}),n/2-.03,t*h,e/2-e*h));return l}},aa=Object.keys(mf);function R1(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];default:return[.6,.6]}}function P1(n){const e=new Kt;for(const t of n){const i=mf[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);if(Array.isArray(t.suiteSize)&&t.suiteSize.every(o=>Number.isFinite(o)&&o>0)){const o=new si().setFromObject(s).getSize(new X);o.x>0&&o.z>0&&s.scale.set(t.suiteSize[0]/o.x,1,t.suiteSize[1]/o.z)}s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=Gi.degToRad(t.rot||0);const r=s.userData.flat;s.traverse(o=>{o.isMesh&&(o.castShadow=!r,o.receiveShadow=!0)}),e.add(s)}return e}const il=n=>n==null?[]:Array.isArray(n)?n:[n],sl=n=>n.split(".")[1]||"",L1=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),D1={s:1,sec:1,min:60,h:3600};function Od(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function I1(n){const e=Tn(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},r=new Map;for(const[p,m]of Object.entries(s))m?.device_id&&r.set(m.device_id,[...r.get(m.device_id)||[],p]);const o=p=>s[p]?.device_id?r.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>e.callWS?.({type:"automation/config",entity_id:p}).then(m=>[p,m?.config],()=>[p,null])));let f=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{f=new Map((await e.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{f=new Map}const h=p=>typeof p!="string"?null:p.includes(".")?p:f?.get(p)||null,_=p=>il(p).map(h).filter(Boolean),x=(p,m)=>{const S=p.action??p.service;return typeof S=="string"&&/\.turn_off$/.test(S)?[..._(p.target?.entity_id),..._(p.entity_id),..._(p.data?.entity_id)].includes(m):p.type==="turn_off"&&h(p.entity_id)===m};for(const[p,m]of c){if(!m)continue;const S=il(m.actions??m.action).filter(D=>D&&D.enabled!==!1);for(const D of il(m.triggers??m.trigger)){if(!D||D.enabled===!1)continue;const E=D.trigger??D.platform;if(E==="state"&&String(D.to)==="on"||E==="device"&&D.type==="turned_on")for(const C of _(D.entity_id)){const O=S.findIndex(w=>x(w,C));if(O<0)continue;const M=Od(D.for);let g=null;if(M)g={mode:"for",delay:M};else{const w=S.slice(0,O).filter(U=>U.delay!=null).reduce((U,N)=>U+(Od(N.delay)??NaN),0);w>0&&(g={mode:"delay",delay:w})}g&&l.set(C,[...l.get(C)||[],{...g,automation:p,name:i[p]?.attributes?.friendly_name||m.alias||p}])}}}for(const p of n.lights){const m=p.link?.service==="homeassistant"?p.link.id:null;if(!m)continue;const S=o(m),D=sl(m),E=(w,U)=>S.find(N=>a(N)===w)||(i[U]?U:null),T={entity:m,autos:l.get(m)||[]},C=E("auto_off_at",`sensor.${D}_auto_off_at`);C&&(T.tplink={at:C,enabled:E("auto_off_enabled",`switch.${D}_auto_off_enabled`),minutes:E("auto_off_minutes",`number.${D}_turn_off_in`)});const O=S.filter(w=>w.startsWith("number.")&&/timer|countdown/i.test(`${w} ${s[w]?.name||""}`)),M=(w,U)=>{let N=0;for(;N<w.length&&w[N]===U[N];)N++;return N},g=O.sort((w,U)=>M(sl(U),D)-M(sl(w),D))[0];g&&(T.countdown=g),(T.tplink||T.countdown||T.autos.length)&&t.set(p.id,T)}return t}function U1(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!L1(s))return null;const r=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const l=Date.parse(e[n.tplink.at]?.state),u=Number(e[n.tplink.minutes]?.state);l>t&&r.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=e[n.countdown],u=Number(l?.state)*(D1[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,f=i.get(n.countdown),d=f&&f.since===s.last_changed?Math.max(f.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>t&&r.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=e[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const f=Date.parse(u.attributes.last_triggered);f>=Date.parse(s.last_changed)-1e4&&(c=f+l.delay*1e3)}c>t&&r.push({ends:c,total:l.delay,how:l.name})}if(!r.length)return null;const o=r.sort((l,u)=>l.ends-u.ends)[0],a=(o.ends-t)/1e3;return{left:a,total:Math.max(o.total,a),how:o.how}}function gf(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function N1(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=r=>String(r).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function rl(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function F1(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const r=new Map;let o=!1;const a=async()=>{try{s=await I1(n)}catch{s=new Map}o||e?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=Tn()?.states;if(!c||!s.size)return;const f=new Map;for(const[d,h]of s){const _=U1(h,c,Date.now(),r);_&&f.set(d,_)}t?.(f)},i);return()=>{o=!0,clearInterval(u),clearInterval(l)}}const Lo=128,O1=.024;function B1(){const n=document.createElement("canvas");n.width=n.height=Lo;const e=n.getContext("2d"),t=new ir(n);t.colorSpace=bn;const i=new ra(new Vr({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(O1),i.renderOrder=11,i.visible=!1;let s="";function r(o){const a=Math.max(0,Math.min(1,o.left/(o.total||o.left||1))),l=gf(o.left),u=o.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const f=Lo/2;return e.clearRect(0,0,Lo,Lo),e.beginPath(),e.arc(f,f,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(f,f,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(f,f,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=u?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,e.fillText(l,f,f-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",f,f+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:r}}const Mr=[[2200,new Je("#ff9438")],[3e3,new Je("#ffbd7a")],[4200,new Je("#ffe2c2")],[6500,new Je("#dfe9ff")]];function k1(n,e=new Je){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<Mr.length-1;i++){const[s,r]=Mr[i],[o,a]=Mr[i+1];if(t<=o)return e.copy(r).lerp(a,(t-s)/(o-s))}return e.copy(Mr[Mr.length-1][1])}function Yo(n,e=new Je){return n.color?e.set(n.color):k1(n.temp,e)}const Fi="#23262e";function yn(){return new pi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function ol(n,e){const t=new tf(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function yr(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:r=0}={}){const o=new pa(16777215,0,i,2);return o.position.set(s,e,r),t&&(o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.08,o.shadow.camera.far=9,o.shadow.bias=-.003,o.shadow.normalBias=.03,o.shadow.radius=4),o.userData.max=n,o.userData.canShadow=o.castShadow,o}const z1={ceiling(n,e){const t=n.y??e-.14;return{parts:[oe(Ct(.012,.012,e-t-.05,fe(Fi),8),0,t+.05,0)],glow:[oe(Ct(.27,.27,.055,yn(),40),0,t,0)],lights:[ol(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new xt(new $r(.17,32,20),yn());return i.position.set(0,t,0),{parts:[oe(Ct(.006,.006,e-t-.15,fe(Fi),6),0,t+.15,0),oe(Ct(.04,.05,.05,fe(Fi,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[ol(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>oe(Ct(.055,.045,.1,yn(),20),s,t-.05,0));return{parts:[oe(Se(.95,.03,.05,fe(Fi,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[ol(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=Ct(.14,.19,.3,yn(),32);return{parts:[oe(Ct(.15,.16,.025,fe(Fi,{rough:.4,metal:.5})),0,0,0),oe(Ct(.011,.011,1.3,fe(Fi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[oe(e,0,1.28,0)],lights:[yr(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[oe(Ct(.065,.075,.02,fe(Fi,{rough:.4,metal:.5})),0,e,0),oe(Ct(.01,.01,.18,fe(Fi,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[oe(Ct(.085,.125,.17,yn(),28),0,e+.18,0)],lights:[yr(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let r=0;r<i;r++){const o=-t/2+t/i*(r+.5);s.push(yr((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:o,z:.05}))}return{parts:[],glow:[oe(Se(t,.022,.022,yn(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},switch(n){const e=n.y??1.2;return{parts:[oe(Se(.085,.125,.012,fe("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[oe(Se(.032,.062,.014,yn(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=fe("#3a3d44",{rough:.6});return{parts:[oe(Se(.075,.12,.012,fe("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),oe(Se(.03,.028,.004,t,{r:.003}),0,e+.014,.118),oe(Se(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[oe(Se(.012,.012,.006,yn(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=fe("#9aa0a8",{rough:.35,metal:.7}),s=new Kt;for(let r=0;r<4;r++){const o=oe(Se(.62,.012,.13,fe("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Kt;a.add(o),a.rotation.y=r*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[oe(Ct(.012,.012,e-t-.12,i,8),0,t+.12,0),oe(Ct(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[oe(new xt(new $r(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),yn()),0,t+.04,0)],lights:n.hasLight===!1?[]:[yr(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=fe("#1c1e22",{rough:.55}),r=fe("#2c3036",{rough:.45,metal:.3}),o=(x,p,m,S,D)=>{const E=new xt(x,p);return E.position.set(m,S,D),E},a=(x,p,m,S=r)=>o(new fs(x,p,6,48),S,0,t,m),l=o(new Gn(i,i,.11,48,1,!0),s,0,t,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=ni;const u=x=>Array.from({length:8},(p,m)=>{const S=o(new Gn(.0025,.0025,i*2-.01,4),r,0,t,x);return S.rotation.z=m*Math.PI/8,S}),c=o(new Gn(.065,.075,.07,28),s,0,t,-.085);c.rotation.x=Math.PI/2;const f=o(new Gn(.035,.035,.008,24),fe("#3a3e46",{rough:.4,metal:.4}),0,t,.06);f.rotation.x=Math.PI/2;const d=new Kt;for(let x=0;x<3;x++){const p=new Kt;p.add(oe(Se(.12,.075,.006,fe("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=x*Math.PI*2/3,d.add(p)}d.position.set(0,t,.012);const h=x=>oe(Se(.022,t-e+.01,.035,s,{r:.008}),x,e+.02,0),_=x=>{const p=o(new Gn(.026,.026,.02,20),r,x,t,0);return p.rotation.z=Math.PI/2,p};return{parts:[oe(Se(.38,.035,.2,s,{r:.016}),0,e,-.01),oe(Ct(.022,.022,.014,r,20),.12,e+.035,.05),h(-i-.014),h(i+.014),_(-i-.03),_(i+.03),l,c,f,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=fe(Fi,{rough:.5,metal:.3}),t=new Kt;for(let i=0;i<3;i++){const s=new Kt;s.add(oe(Se(.16,.06,.01,fe("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[oe(Ct(.16,.18,.03,e,24),0,0,0),oe(Ct(.015,.015,.97,e,8),0,.03,0),oe(Ct(.07,.07,.12,e,20),0,1,0),oe(new xt(new fs(.2,.008,6,40),e),0,1.05,.09),t],glow:[oe(Se(.02,.02,.01,yn()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new pi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1});return{parts:[oe(Se(t+.03,t*.58,.04,fe("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[oe(Se(.3,.02,.18,fe("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),oe(Se(.06,.03,.03,fe("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[oe(Se(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:.3,lights:[yr(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[oe(Se(t,.065,.12,fe("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),oe(Se(t-.04,.045,.004,fe("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[oe(Se(.05,.008,.004,yn(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=fe("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[oe(Ct(.11,.12,.02,t,20),0,0,0),oe(Ct(.012,.012,e-.1,t,8),0,.02,0)],oe(Se(.14,.2,.13,t,{r:.015}),0,e-.1,0),oe(Ct(.045,.045,.006,fe("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),oe(Ct(.018,.018,.006,fe("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[oe(Se(.012,.012,.004,yn()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return Bd(n,"#9cc8ff")},fridge(){const n=fe("#c5c9d0",{rough:.35,metal:.5}),e=fe("#70747c",{metal:.7,rough:.3});return{parts:[oe(Se(.7,1.92,.68,n,{r:.025}),0,0,0),oe(Se(.66,.008,.005,fe("#7c8088"),{r:0}),0,1.25,.34),oe(Se(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),oe(Se(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[oe(Se(.06,.02,.006,yn(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Bd(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[oe(Se(.07,.05,.025,fe("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[oe(Se(.012,.012,.004,yn(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},bike(){const n=fe("#2b3038",{rough:.35,metal:.6}),e=fe("#15171b",{rough:.8}),t=fe("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,r=.57,o=(C,O,M=.022,g=n)=>{const w=new X(0,C[0],C[1]),U=new X(0,O[0],O[1]),N=new xt(new Gn(M,M,w.distanceTo(U),12),g);return N.position.copy(w).add(U).multiplyScalar(.5),N.quaternion.setFromUnitVectors(new X(0,1,0),U.clone().sub(w).normalize()),N},a=C=>{const O=[],M=new xt(new fs(i,.03,10,48),e),g=new xt(new fs(i-.035,.011,8,48),t);for(const U of[M,g])U.rotation.y=Math.PI/2,U.position.set(0,s,C),O.push(U);for(let U=0;U<8;U++){const N=new xt(new Gn(.003,.003,(i-.04)*2,4),t);N.rotation.x=U*Math.PI/8,N.position.set(0,s,C),O.push(N)}const w=new xt(new Gn(.03,.03,.1,16),t);return w.rotation.z=Math.PI/2,w.position.set(0,s,C),O.push(w),O},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],f=[.7,.46],d=new xt(new Gn(.075,.075,.07,24),fe("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-r);const h=new xt(new Gn(.09,.09,.008,28),t);h.rotation.z=Math.PI/2,h.position.set(.05,l[0],l[1]);const _=o([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,t);_.position.x=.07;const x=Math.atan2(f[1]-l[1],f[0]-l[0]),p=[(l[0]+f[0])/2,(l[1]+f[1])/2],m=[Math.sin(x)*.06,-Math.cos(x)*.06],S=new xt(new kn(.09,.4,.085),fe("#1d2026",{rough:.45}));S.rotation.x=x,S.position.set(0,p[0]+m[0]*.9,p[1]+m[1]*.9);const D=new xt(new kn(.094,.16,.012),yn());D.rotation.x=x,D.position.set(0,p[0]+m[0]*1.55,p[1]+m[1]*1.55);const E=oe(Se(.15,.05,.26,e,{r:.02}),0,.93,-.28),T=new xt(new Gn(.014,.014,.62,12),e);return T.rotation.z=Math.PI/2,T.position.set(0,1.02,.34),{parts:[...a(-r),...a(r),d,h,_,S,E,T,o(l,f,.03),o(l,u,.024),o(u,c,.022),o(f,c,.03),o(l,[s,-r],.015),o([u[0]-.03,u[1]-.01],[s,-r],.014),o(f,[s,r],.018),o(u,[.93,-.25],.014,t),o(c,[1.02,.34],.016)],glow:[D],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[oe(Se(e,e,e,fe("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[oe(Se(.03,.03,.006,yn()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function Bd(n,e){const r=fe("#eef0f2",{rough:.45}),o=fe("#b9bec7",{rough:.25,metal:.8}),a=fe("#2a2e36",{rough:.5}),l=new Kt,u=new pi({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),c=oe(new xt(new Qc(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const h=oe(Se(.025,.1,.01,fe("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),_=new Kt;_.add(h),_.rotation.z=d*Math.PI*2/3,l.add(_)}l.position.set(0,.4,.6/2+.012);const f=new xt(new fs(.17,.022,10,40),o);return f.position.set(0,.4,.6/2+.012),{parts:[oe(Se(.6,.85,.6,r,{r:.03}),0,0,0),oe(Se(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),oe(Ct(.03,.03,.02,o,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),f,l],glow:[c,oe(Se(.03,.012,.006,yn(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Sr=null;function H1(){if(Sr)return Sr;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),Sr=new ir(n),Sr.userData.shared=!0,Sr}const kd=new Je,zd={switch:.14,outlet:.14};class G1{constructor(e,t){this.cfg=e,this.id=e.id;const i=z1[e.type](e,t);this.group=new Kt,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=Gi.degToRad(e.rot||0),this.model=new Kt,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l);this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new ra(new Vr({map:H1(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],zd[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,zd[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,r,o,a]=i.hit;this.hit=new xt(new kn(s,r,o),new fi),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Je("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,Yo(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=B1(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),t=!0}return this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,r=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||r>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow)s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(kd.set("#5b6b93")),s.color.copy(kd.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}const Hd=new si,Do=new X;class _f extends o0{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ot(e,3)),this.setAttribute("uv",new Ot(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new gc(t,6,1);return this.setAttribute("instanceStart",new Ti(i,3,0)),this.setAttribute("instanceEnd",new Ti(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new gc(t,6,1);return this.setAttribute("instanceColorStart",new Ti(i,3,0)),this.setAttribute("instanceColorEnd",new Ti(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Zm(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Hd.setFromBufferAttribute(t),this.boundingBox.union(Hd))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Do.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Do)),Do.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Do));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Ve.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new nt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Wn.line={uniforms:xs.merge([Ve.common,Ve.fog,Ve.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class vf extends un{constructor(e){super({type:"LineMaterial",uniforms:xs.clone(Wn.line.uniforms),vertexShader:Wn.line.vertexShader,fragmentShader:Wn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const al=new Zt,Gd=new X,Vd=new X,xn=new Zt,Mn=new Zt,vi=new Zt,ll=new X,cl=new Qt,Sn=new p0,Wd=new X,Io=new si,Uo=new Xr,xi=new Zt;let Si,ps;function $d(n,e,t){return xi.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),xi.multiplyScalar(1/xi.w),xi.x=ps/t.width,xi.y=ps/t.height,xi.applyMatrix4(n.projectionMatrixInverse),xi.multiplyScalar(1/xi.w),Math.abs(Math.max(xi.x,xi.y))}function V1(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Sn.start.fromBufferAttribute(s,a),Sn.end.fromBufferAttribute(r,a),Sn.applyMatrix4(t);const u=new X,c=new X;Si.distanceSqToSegment(Sn.start,Sn.end,c,u),c.distanceTo(u)<ps*.5&&e.push({point:c,pointOnLine:u,distance:Si.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function W1(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),f=-e.near;Si.at(1,vi),vi.w=1,vi.applyMatrix4(e.matrixWorldInverse),vi.applyMatrix4(i),vi.multiplyScalar(1/vi.w),vi.x*=r.x/2,vi.y*=r.y/2,vi.z=0,ll.copy(vi),cl.multiplyMatrices(e.matrixWorldInverse,o);for(let d=0,h=c;d<h;d++){if(xn.fromBufferAttribute(l,d),Mn.fromBufferAttribute(u,d),xn.w=1,Mn.w=1,xn.applyMatrix4(cl),Mn.applyMatrix4(cl),xn.z>f&&Mn.z>f)continue;if(xn.z>f){const D=xn.z-Mn.z,E=(xn.z-f)/D;xn.lerp(Mn,E)}else if(Mn.z>f){const D=Mn.z-xn.z,E=(Mn.z-f)/D;Mn.lerp(xn,E)}xn.applyMatrix4(i),Mn.applyMatrix4(i),xn.multiplyScalar(1/xn.w),Mn.multiplyScalar(1/Mn.w),xn.x*=r.x/2,xn.y*=r.y/2,Mn.x*=r.x/2,Mn.y*=r.y/2,Sn.start.copy(xn),Sn.start.z=0,Sn.end.copy(Mn),Sn.end.z=0;const x=Sn.closestPointToPointParameter(ll,!0);Sn.at(x,Wd);const p=Gi.lerp(xn.z,Mn.z,x),m=p>=-1&&p<=1,S=ll.distanceTo(Wd)<ps*.5;if(m&&S){Sn.start.fromBufferAttribute(l,d),Sn.end.fromBufferAttribute(u,d),Sn.start.applyMatrix4(o),Sn.end.applyMatrix4(o);const D=new X,E=new X;Si.distanceSqToSegment(Sn.start,Sn.end,E,D),t.push({point:E,pointOnLine:D,distance:Si.origin.distanceTo(E),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class $1 extends xt{constructor(e=new _f,t=new vf({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)Gd.fromBufferAttribute(t,o),Vd.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Gd.distanceTo(Vd);const r=new gc(s,2,1);return e.setAttribute("instanceDistanceStart",new Ti(r,1,0)),e.setAttribute("instanceDistanceEnd",new Ti(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Si=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;ps=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Uo.copy(a.boundingSphere).applyMatrix4(o);let u;if(i)u=ps*.5;else{const f=Math.max(s.near,Uo.distanceToPoint(Si.origin));u=$d(s,f,l.resolution)}if(Uo.radius+=u,Si.intersectsSphere(Uo)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Io.copy(a.boundingBox).applyMatrix4(o);let c;if(i)c=ps*.5;else{const f=Math.max(s.near,Io.distanceToPoint(Si.origin));c=$d(s,f,l.resolution)}Io.expandByScalar(c),Si.intersectsBox(Io)!==!1&&(i?V1(this,t):W1(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(al),this.material.uniforms.resolution.value.set(al.z,al.w))}}const jn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},ul={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},X1={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},xf={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},No=72,q1=2.5,Y1=.02;class K1{constructor(e){this.cfg=e,this.id=e.id,this.group=new Kt,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=xf[e.wall];const t=new Kt;t.position.z=.1+.105;const i=fe("#f3f4f6",{rough:.35});this.led=new pi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=Se(.8,.012,.075,fe("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Kt,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),t.add(oe(Se(.94,.29,.21,i,{r:.05}),0,-.145,0),oe(Se(.82,.03,.09,fe("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),oe(Se(.9,.004,.006,fe("#c9ccd2"),{r:0}),0,.02,.105),oe(Se(.085,.022,.006,this.led,{r:.003}),.34,-.06,.105),this.flapPivot),t.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.wash=new pa(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const s=new _f;s.setPositions(new Float32Array(No*6)),s.setColors(new Float32Array(No*6)),this.flowPos=s.attributes.instanceStart.data,this.flowCol=s.attributes.instanceColorStart.data,this.flowPos.setUsage(Au),this.flowCol.setUsage(Au),this.flow=new $1(s,new vf({linewidth:2.4,vertexColors:!0,blending:Jo,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Y1-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.seeds=Array.from({length:No},(r,o)=>({phase:o*.618034%1,u:o*.381966%1*2-1,speed:.8+o*.7548%1*.5,wobble:o*2.399%(Math.PI*2)})),this.hit=new xt(new kn(1.2,.6,.6),new fi),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Je(jn.cool),this.goalColor=this.color.clone(),this.speed=ul.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.goalColor.set(jn[e.mode]||jn.cool),this.speed=ul[e.fan]??ul.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:X1[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=Gi.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;return this.flow.visible=i,i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=Gi.degToRad(this.angle),s=Math.sin(i),r=Math.cos(i),{r:o,g:a,b:l}=this.color,u=(c,f,d,h)=>{const _=q1*f,x=.36+.5*f,p=Math.sin(this.clock*1.6+c.wobble+f*5)*.035*f,m=-s*_-.35*f*f,S=Math.max(0,this.floorY-m);d[h]=c.u*(x+S*.5)+p,d[h+1]=m+S,d[h+2]=r*_+S*.6};for(let c=0;c<No;c++){const f=this.seeds[c],d=(f.phase+this.clock*this.speed*f.speed)%1,h=Math.max(0,d-.085);u(f,d,e.array,c*6),u(f,h,e.array,c*6+3);const _=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;t.array[c*6]=o*_,t.array[c*6+1]=a*_,t.array[c*6+2]=l*_,t.array[c*6+3]=o*_*.1,t.array[c*6+4]=a*_*.1,t.array[c*6+5]=l*_*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class Z1{constructor(e){this.cfg=e,this.id=e.id,this.group=new Kt,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=xf[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new ir(this.canvas),this.tex.colorSpace=bn;const t=new Kt;t.position.z=.11,this.led=new pi({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(oe(Se(.11,.14,.022,fe("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),oe(new xt(new Vi(.084,.105),new fi({map:this.tex,toneMapped:!1})),0,.008,.0125),oe(Se(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new pa(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new xt(new kn(.45,.45,.4),new fi),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Je(jn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new Je(jn[e.mode]||jn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set(jn[e.mode]||jn.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const J1=n=>n.type==="thermostat"?new Z1(n):new K1(n),la=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Pn=.04,j1=1/0,Q1=.45,Xd=.6;function qd(n,e,t,i){const s=2*i+1;let r=Float32Array.from(n);const o=new Float32Array(e*t);for(let a=0;a<3;a++){for(let l=0;l<t;l++){const u=l*e;let c=0;for(let f=0;f<=i&&f<e;f++)c+=r[u+f];for(let f=0;f<e;f++)o[u+f]=c/s,f+i+1<e&&(c+=r[u+f+i+1]),f-i>=0&&(c-=r[u+f-i])}for(let l=0;l<e;l++){let u=0;for(let c=0;c<=i&&c<t;c++)u+=o[c*e+l];for(let c=0;c<t;c++)r[c*e+l]=u/s,c+i+1<t&&(u+=o[(c+i+1)*e+l]),c-i>=0&&(u-=o[(c-i)*e+l])}}return r}const Yd=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function eM(n,e,t){const i=new Kt,s=new Map,{minX:r,minZ:o,maxX:a,maxZ:l}=t.bounds,u=Math.max(1,Math.ceil((a-r)/Pn)),c=Math.max(1,Math.ceil((l-o)/Pn)),f=n.roomParts.filter(T=>T.level===t.id),d=[...new Set(f.map(T=>T.id))],h=new Int16Array(u*c).fill(-1);for(const T of f){const C=d.indexOf(T.id),O=Math.max(0,Math.floor((T.x-r)/Pn)),M=Math.min(u,Math.ceil((T.x+T.w-r)/Pn)),g=Math.max(0,Math.floor((T.z-o)/Pn)),w=Math.min(c,Math.ceil((T.z+T.d-o)/Pn));for(let U=g;U<w;U++)h.fill(C,U*u+O,U*u+M)}const _=new Set(e.flatMap(T=>T.members)),x=n.lights.filter(T=>T.level===t.id&&!T.plate&&(_.has(T.id)||!T.dumb&&!T.device));if(!x.length)return{group:i,meshes:s};const p=x.map(T=>d.indexOf(T.room)),m=d.map((T,C)=>x.map((O,M)=>M).filter(O=>p[O]===C)),S=new Int16Array(u*c).fill(-1),D=new Float32Array(u*c).fill(1/0);for(let T=0;T<c;T++){const C=o+(T+.5)*Pn;for(let O=0;O<u;O++){const M=h[T*u+O];if(M<0)continue;const g=r+(O+.5)*Pn;let w=1/0,U=-1;for(const N of m[M]){const $=g-x[N].pos[0],W=C-x[N].pos[1],L=$*$+W*W;L<w&&(w=L,U=N)}S[T*u+O]=U,D[T*u+O]=Math.sqrt(w)}}const E=Math.max(1,Math.round(Q1/Pn));return e.forEach((T,C)=>{const O=new Set(x.map((V,q)=>T.members.includes(V.id)?q:-1).filter(V=>V>=0));if(!O.size)return;const M=new Set([...O].map(V=>d.indexOf(x[V].room)));let g=0;const w=[...O];for(let V=0;V<w.length;V++)for(let q=V+1;q<w.length;q++)g=Math.max(g,Math.hypot(x[w[V]].pos[0]-x[w[q]].pos[0],x[w[V]].pos[1]-x[w[q]].pos[1]));const U=Math.max(Xd+.3,Math.min(j1,1.05*g/2)),N=new Float32Array(u*c);for(let V=0;V<u*c;V++)O.has(S[V])&&D[V]<U&&M.has(h[V])&&(N[V]=1);for(const V of O){const[q,ye]=x[V].pos,He=Math.ceil(Xd/Pn),ze=Math.round((q-r)/Pn),ft=Math.round((ye-o)/Pn);for(let Gt=Math.max(0,ft-He);Gt<Math.min(c,ft+He+1);Gt++)for(let tt=Math.max(0,ze-He);tt<Math.min(u,ze+He+1);tt++)(tt-ze)**2+(Gt-ft)**2<=He*He&&M.has(h[Gt*u+tt])&&(N[Gt*u+tt]=1)}const $=new Float32Array(u*c);for(let V=0;V<u*c;V++)M.has(h[V])&&($[V]=1);const W=qd(N,u,c,E),L=qd($,u,c,E),y=new Float32Array(u*c);for(let V=0;V<u*c;V++)y[V]=$[V]&&L[V]>.001?W[V]/L[V]:0;const v=document.createElement("canvas");v.width=u,v.height=c;const P=v.getContext("2d"),I=P.createImageData(u,c),G=new Je(T.color||la[C%la.length]),[F,re,ie]=[G.r*255,G.g*255,G.b*255];for(let V=0;V<u*c;V++){const q=y[V],ye=Yd(.4,.5,q),He=ye*(1-Yd(.5,.62,q)),ze=ye*.32+He*.68;I.data[V*4]=F,I.data[V*4+1]=re,I.data[V*4+2]=ie,I.data[V*4+3]=Math.round(ze*255)}P.putImageData(I,0,0);const De=new ir(v);De.colorSpace=bn;const Ue=new xt(new Vi(u*Pn,c*Pn),new fi({map:De,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Ue.rotation.x=-Math.PI/2,Ue.position.set(r+u*Pn/2,.008+(e.length-C)*.002,o+c*Pn/2),Ue.renderOrder=2+e.length-C;const Xe=new Uint8Array(u*c);for(let V=0;V<u*c;V++)Xe[V]=y[V]>.45?1:0;Ue.userData={kind:"zone",id:T.id,level:0,goal:0,mask:Xe,W:u,H:c},i.add(Ue),s.set(T.id,Ue)}),{group:i,meshes:s}}const tM=4;function nM(){const n=new pi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new xt(new jc(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new xt(new $r(.12,20,14),n);t.position.y=1.08+.12;const i=new Kt;i.add(e,t);const s=new xt(new nu(.22,.3,40),new fi({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:ni}));s.rotation.x=-Math.PI/2,s.position.y=.01;const r=new Kt;return r.add(i,s),r.visible=!1,{g:r,person:i,mat:n,ring:s}}function iM(n,e){const t=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),r=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),o=(l,u,c)=>l.find(f=>u>=f.x&&u<=f.x+f.w&&c>=f.z&&c<=f.z+f.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=nM();e(l.level)?.add(u.g),t.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new X,lying:!1})}function a(l,u){const{cfg:c}=l,f=s(c.room);if(u.inBed){const p=i.filter(m=>o(f,m.pos[0],m.pos[1])).sort((m,S)=>Math.hypot(m.pos[0]-c.pos[0],m.pos[1]-c.pos[1])-Math.hypot(S.pos[0]-c.pos[0],S.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=Gi.degToRad(p.rot||0),!0}l.lying=!1;const d=Gi.degToRad(c.rot||0);let h,_;if(Number.isFinite(u.distance)&&u.distance>0)h=c.pos[0]+Math.sin(d)*u.distance,_=c.pos[1]+Math.cos(d)*u.distance;else{const p=f[0];h=p?p.x+p.w/2:c.pos[0],_=p?p.z+p.d/2:c.pos[1]}let x=null;for(const p of f){const m=Math.min(Math.max(h,p.x+.3),p.x+p.w-.3),S=Math.min(Math.max(_,p.z+.3),p.z+p.d-.3),D=Math.hypot(m-h,S-_);(!x||D<x.d)&&(x={d:D,cx:m,cz:S})}return x&&(h=x.cx,_=x.cz),l.target.set(h,0,_),l.yaw=Math.atan2(c.pos[0]-h,c.pos[1]-_),!0}return{figures:t,set(l,u){const c=t.get(l);if(!c)return;c.state=u;const f=!r.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=f?1:0,f&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of t.values()){const f=1-Math.exp(-l*tM);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*f,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const Mf=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],sM=n=>Mf.some(e=>n[e]),rM=n=>n.userData?.live===!0;function yf(n){return!rM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function oM(n){return yf(n)?["bake",n.type,...Mf.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function dl(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let h=d.parent;h;h=h.parent)if(h===n||e(h))return h;return n},s=(d,h)=>{for(let _=d;_&&_!==h;_=_.parent)if(!_.visible)return!1;return!0},r=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&r.push(d)});const o=new Map,a=[],l=[],u=new Qt;for(const d of r){if(e(d)||t(d)||d.userData.batched)continue;const h=i(d);if(!s(d,h))continue;const _=d.geometry;if(!_?.attributes?.position||_.attributes.position.itemSize!==3||_.isInstancedBufferGeometry)continue;const x=_.index?_.toNonIndexed():_.clone();l.push(x),x.attributes.normal||x.computeVertexNormals(),u.copy(h.matrixWorld).invert().multiply(d.matrixWorld),x.applyMatrix4(u);const p=u.determinant()<0,m=x.attributes.position.count,S=[].concat(d.material),D=Array.isArray(d.material)&&x.groups.length?x.groups:[{start:0,count:m,materialIndex:0}];let E=!1;for(const T of D){const C=S[T.materialIndex];if(!C)continue;const O=Math.min(T.count,m-T.start);if(O<=0)continue;const M=`${oM(C)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;o.has(h)||o.set(h,new Map);const g=o.get(h);g.has(M)||g.set(M,{mat:C,bake:yf(C),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),g.get(M).parts.push({g:x,start:T.start,count:O,color:C.color,vc:C.vertexColors,flip:p}),E=!0}E&&a.push(d)}const c=[],f=[];for(const[d,h]of o)for(const _ of h.values()){const x=_.parts.reduce((g,w)=>g+w.count,0),p=sM(_.mat),m=new Float32Array(x*3),S=new Float32Array(x*3),D=p?new Float32Array(x*2):null,E=_.bake?new Float32Array(x*3):null;let T=0;for(const g of _.parts){const w=g.g.attributes.position,U=g.g.attributes.normal,N=g.g.attributes.uv,$=g.g.attributes.color;for(let W=0;W<g.count;W++){let L=g.start+W;if(g.flip){const v=W%3;v&&(L+=v===1?1:-1)}const y=T+W;if(m[y*3]=w.getX(L),m[y*3+1]=w.getY(L),m[y*3+2]=w.getZ(L),S[y*3]=U.getX(L),S[y*3+1]=U.getY(L),S[y*3+2]=U.getZ(L),D&&(D[y*2]=N?N.getX(L):0,D[y*2+1]=N?N.getY(L):0),E){let v=g.color.r,P=g.color.g,I=g.color.b;g.vc&&$&&(v*=$.getX(L),P*=$.getY(L),I*=$.getZ(L)),E[y*3]=v,E[y*3+1]=P,E[y*3+2]=I}}T+=g.count}const C=new on;C.setAttribute("position",new $n(m,3)),C.setAttribute("normal",new $n(S,3)),D&&C.setAttribute("uv",new $n(D,2)),E&&C.setAttribute("color",new $n(E,3)),C.computeBoundingSphere(),C.computeBoundingBox(),f.push(C);let O=_.mat;_.bake&&(O=_.mat.clone(),O.vertexColors=!0,O.color.setRGB(1,1,1),f.push(O));const M=new xt(C,O);M.castShadow=_.cast,M.receiveShadow=_.recv,M.renderOrder=_.order,M.layers.mask=_.layers,M.userData.batched=!0,_.mat.colorWrite===!1&&(M.userData.blocker=!0),M.matrixAutoUpdate=!1,d.add(M),c.push(M)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of f)d.dispose();c.length=0}}}const hl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,aM=`
uniform sampler2D tex;
uniform vec2 texel;
uniform float threshold;
uniform float knee;
varying vec2 vUv;
void main() {
  vec3 c = 0.25 * (texture2D(tex, vUv + texel * vec2(-1.0, -1.0)).rgb + texture2D(tex, vUv + texel * vec2(1.0, -1.0)).rgb
                 + texture2D(tex, vUv + texel * vec2(-1.0, 1.0)).rgb + texture2D(tex, vUv + texel * vec2(1.0, 1.0)).rgb);
  if (threshold > 0.0) {
    float l = max(c.r, max(c.g, c.b));
    float s = clamp(l - threshold + knee, 0.0, 2.0 * knee);
    s = s * s / (4.0 * knee + 1e-4);
    c *= max(s, l - threshold) / max(l, 1e-4);
  }
  gl_FragColor = vec4(c, 1.0);
}`,lM=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,cM=`
uniform sampler2D tScene;
uniform sampler2D tPrev;  // house3d: the last soft (moving) frame, faded out after a sharp redraw
uniform float mixAmt;     // 0 = tPrev, 1 = tScene
uniform sampler2D tGlow0;
uniform sampler2D tGlow1;
uniform sampler2D tGlow2;
uniform float strength;
varying vec2 vUv;
void main() {
  vec3 glow = texture2D(tGlow0, vUv).rgb + texture2D(tGlow1, vUv).rgb + texture2D(tGlow2, vUv).rgb;
  vec3 base = mix(texture2D(tPrev, vUv).rgb, texture2D(tScene, vUv).rgb, mixAmt);
  gl_FragColor = vec4(base + strength * glow, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Fo=(n,e,t={})=>new En(Math.max(1,n),Math.max(1,e),{type:Dn,minFilter:gn,magFilter:gn,depthBuffer:!1,...t});class uM{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:r=0}={}){this.renderer=e,this.samples=r,this.sceneA=Fo(4,4,{depthBuffer:!0,samples:r}),this.sceneB=Fo(4,4,{depthBuffer:!0,samples:r}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Fo(4,4),b:Fo(4,4)})),this.down=new un({uniforms:{tex:{value:null},texel:{value:new nt},threshold:{value:i},knee:{value:s}},vertexShader:hl,fragmentShader:aM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new un({uniforms:{tex:{value:null},dir:{value:new nt}},vertexShader:hl,fragmentShader:lM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new un({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:hl,fragmentShader:cM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new va(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),r=Math.ceil(t/4);for(const o of this.levels)o.a.setSize(s,r),o.b.setSize(s,r),s=Math.max(1,Math.ceil(s/2)),r=Math.max(1,Math.ceil(r/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const r=this.down.uniforms,o=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],f=u===0?this.scene:this.levels[u-1].a;r.tex.value=f.texture,r.texel.value.set(1/f.width,1/f.height),r.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),o.tex.value=c.a.texture,o.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),o.tex.value=c.b.texture,o.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Mc=null;const yc={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Kd="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function dM(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const r=n.indexOf("#pragma unroll_loop_end",s),o=n.indexOf(t,s),a=n.indexOf(Kd,o);if(r<0||o<0||o>r||a<0||a>r)return null;const l=o+t.length,u=a+Kd.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function hM({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(Mc)return;Mc={lightCull:n,oneTapLampShadows:e};const t=Et;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[r,o,a,l]of s){const u=dM(i,o,a,l);u?(i=u,yc[r]=!0):console.warn(`[house3d] lightCull: ${r} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),r=s<0?-1:i.indexOf("float getPointShadow(",s+10),o=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=o<0?-1:i.indexOf(") * 0.2;",o);o>0&&a>o&&(r<0||a<r)?(t.shadowmap_pars_fragment=`${i.slice(0,o)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,yc.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const fM=()=>Mc,Sc="house3d.quality",pM=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR/i;function mM(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function gM(){try{const n=localStorage.getItem(Sc);return n==="low"||n==="high"?n:null}catch{return null}}function _M(n){try{n==="low"||n==="high"?localStorage.setItem(Sc,n):localStorage.removeItem(Sc)}catch{}}function vM(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&_M(n==="auto"?null:n);const e=mM(),t=gM();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:pM.test(e)||i,source:"auto",gpu:e}}const ms=vM();console.info(`[house3d] quality: ${ms.low?"low":"high"} (${ms.source}; GPU: ${ms.gpu||"unknown"})`);const Sf="house3d:layout",ou="house3d.gfx",bf=n=>{try{return localStorage.getItem(n)}catch{return null}},au=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function wf(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=bf(Sf);return e==="split"||e==="stack"?e:null}function xM(n){au(Sf,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const Ef={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},Tf={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},MM=ms.low?{...Ef}:{...Tf},Zd={low:{...Ef},full:{...Tf}};function lu(){try{return JSON.parse(bf(ou)||"{}")||{}}catch{return{}}}const Kn=()=>({...MM,...lu()});function Jd(n){return au(ou,JSON.stringify({...lu(),...n})),Kn()}function yM(){return au(ou,null),Kn()}const SM=()=>Object.keys(lu()).length>0;function bc(){document.documentElement.classList.toggle("lowpower",!!Kn().flatUI)}const bM="#0a0e1a",Fn=Gi.degToRad,br=Gi.clamp,wM=6,EM=89,jd=.3,Qd=1.2,Oo=1,TM=.35;function Af(n,e,t,{onHover:i,onPick:s,onHold:r=null,onAmbiguous:o=null,onLevel:a=()=>{},onView:l=()=>{},level:u,background:c=bM,renderer:f=null,graphics:d=null}){const h={...Kn(),...d};hM({lightCull:!!h.lightCull,oneTapLampShadows:!!h.fastShaders});const _=fM(),x=f||new h1({canvas:n,antialias:h.antialias,alpha:!1,powerPreference:"high-performance"}),p=new AbortController,m=(R,Y,ne={})=>n.addEventListener(R,Y,{...ne,signal:p.signal});x.setPixelRatio(Math.min(window.devicePixelRatio||1,h.pixelRatio)),x.toneMapping=da,x.toneMappingExposure=1.05,x.shadowMap.enabled=!0,x.shadowMap.type=Lr,x.shadowMap.autoUpdate=!1;const S=new km;S.background=new Je(c);const D=new Vn(24,1,.5,120),{minX:E,minZ:T,maxX:C,maxZ:O}=e.bounds,M=new X((E+C)/2,0,(T+O)/2),g=Math.max(C-E,O-T),w=new Map(e.levels.map(R=>[R.id,R]));let U=w.get(u)||e.levels[0];const N=e.camera.azimuth,$=e.camera.elevation,W=[];let L=null,y=3,v=!1;const P=new Map,I=new Map;let G=null;const F=.15;for(const R of e.levels){const Y=new Kt;Y.position.y=R.elevation;const ne=C1(e,R),ce=P1(e.furniture.filter(me=>me.level===R.id));Y.add(ne.group,ce),S.add(Y),P.set(R.id,{group:Y,house:ne}),h.batch&&(W.push(dl(ne.group,{isScope:me=>me.parent===ne.group&&me.isGroup})),W.push(dl(ce)))}const re=W.flatMap(R=>R.made.filter(Y=>Y.userData.blocker));for(const R of re)R.visible=!1;const ie=new Map,De=iM(e,R=>P.get(R)?.group),Ue=[],Xe=[];for(const R of e.lights){const Y=new G1(R,w.get(R.level).wallHeight);ie.set(R.id,Y),P.get(R.level).group.add(Y.group);for(const ne of Y.lights)ne.userData.canShadow&&(ne.shadow.autoUpdate=!1,Ue.push(ne.shadow),Xe.push(ne))}const V={ceiling:0,pendant:1,floor:2,spots:3,table:4,strip:9},q=Math.max(1,Math.min(8,x.capabilities.maxTextures-7)),ye=()=>h.lampShadows?Math.max(0,Math.min(q,h.lampShadowCap??q)):0,He=R=>R.lights.some(Y=>Y.intensity>0);function ze(R){if(h.shadowMix!==!1)return null;if(L?.castShadow)return"SpotLight";for(const Y of R){const ne=Y.lights.find(ce=>ce.userData.canShadow);if(ne)return ne.type}return null}const ft=(R,Y)=>R.lights.some(ne=>ne.userData.canShadow&&(!Y||ne.type===Y));function Gt(){const R=[...ie.values()].filter(me=>me.cfg.level===U.id).sort((me,Ge)=>(h.lightBudget?He(Ge)-He(me):0)||(V[me.cfg.type]??9)-(V[Ge.cfg.type]??9)),Y=ze(R),ne=[],ce=new Set;for(const me of R){if(ne.length>=ye())break;ft(me,Y)&&!ce.has(me.cfg.room)&&(ne.push(me),ce.add(me.cfg.room))}for(const me of R){if(ne.length>=ye())break;ft(me,Y)&&!ne.includes(me)&&ne.push(me)}for(const me of ie.values()){const Ge=ne.includes(me);for(const Ke of me.lights)Ke.userData.canShadow&&(Ke.castShadow=Ge&&(!Y||Ke.type===Y))}}const tt=new Map;for(const R of e.acs){const Y=J1(R);tt.set(R.id,Y),P.get(R.level).group.add(Y.group)}if(h.batch){const R=Y=>Y.userData?.anim===!0;for(const Y of[...ie.values(),...tt.values()])W.push(dl(Y.group,{isScope:R}))}let Tt=[];function Ut(){for(const[R,{group:Y}]of P)Y.visible=w.get(R).elevation<=U.elevation;for(const R of[...ie.values(),...tt.values()])R.group.visible=R.cfg.level===U.id;Tt=[...[...ie.values()].filter(R=>R.group.visible).map(R=>R.hit),...[...tt.values()].filter(R=>R.group.visible).map(R=>R.hit),...P.get(U.id).house.floors],Gt(),Bt.target.position.set(M.x,U.elevation,M.z),G?.(),y=3}function Mt(R){const Y=Fn(N),ne=Math.sin(Y)*3.2+1.5,ce=Math.cos(Y)*3.2-1.5,me=Fn(R-N),Ge=Math.cos(me),Ke=Math.sin(me);Bt.position.set(M.x+ne*Ge+ce*Ke,U.elevation+10,M.z+ce*Ge-ne*Ke)}const Xt=new n0(9348863,724503,.025);S.add(Xt);const Bt=new Qu(11124991,.035);Bt.castShadow=!1,Bt.shadow.mapSize.set(2048,2048);const en=Bt.shadow.camera;en.left=en.bottom=-g*.85,en.right=en.top=g*.85,en.near=1,en.far=30,Ut(),Bt.shadow.bias=-8e-4,Bt.shadow.normalBias=.04,Bt.shadow.radius=4,S.add(Bt,Bt.target);const Wt=Fn(e.north||0),$t=new X(Math.sin(Wt),0,-Math.cos(Wt)),j=new X(Math.cos(Wt),0,Math.sin(Wt)),Rt=new Qu(16771010,0);Rt.castShadow=!0,L=Rt,Rt.shadow.mapSize.setScalar(h.sunDetail),Object.assign(Rt.shadow.camera,{left:-g*.85,bottom:-g*.85,right:g*.85,top:g*.85,near:1,far:40}),Rt.shadow.bias=-8e-4,Rt.shadow.normalBias=.04,Rt.shadow.radius=3,S.add(Rt,Rt.target);const Lt=new Map;for(const R of e.openings){if(R.type!=="window")continue;const Y=R.from[1]===R.to[1],ne=Math.abs(Y?R.to[0]-R.from[0]:R.to[1]-R.from[1]),ce=[(R.from[0]+R.to[0])/2,(R.from[1]+R.to[1])/2],me=(Ge,Ke)=>e.roomParts.find(et=>et.level===R.level&&Ge>et.x&&Ge<et.x+et.w&&Ke>et.z&&Ke<et.z+et.d);for(const Ge of[1,-1]){const Ke=Y?0:Ge,et=Y?Ge:0,ct=me(ce[0]-Ke*.15,ce[1]-et*.15);!ct||me(ce[0]+Ke*.15,ce[1]+et*.15)||(Lt.has(ct.id)||Lt.set(ct.id,[]),Lt.get(ct.id).push({nx:Ke,nz:et,area:ne*Math.max(.3,(R.head??2.1)-(R.sill??.85)),level:R.level,mid:ce,len:ne,sill:R.sill??.85,head:R.head??2.1}))}}const z=[];for(const[R,Y]of Lt){const ne=e.roomParts.filter(At=>At.id===R),ce=Math.min(...ne.map(At=>At.x)),me=Math.max(...ne.map(At=>At.x+At.w)),Ge=Math.min(...ne.map(At=>At.z)),Ke=Math.max(...ne.map(At=>At.z+At.d)),et=w.get(ne[0].level),ct=new pa(16773596,0,Math.max(me-ce,Ke-Ge)*1.3,1.4);ct.position.set((ce+me)/2,et.elevation+et.wallHeight*.75,(Ge+Ke)/2),S.add(ct),z.push({light:ct,wins:Y,level:et.id})}const b=[];for(const R of Lt.values())for(const Y of R){const ne=w.get(Y.level),ce=ne.elevation+(Y.sill+Y.head)/2,me=new tf(14674687,0,7,1.05,1,1.6);me.position.set(Y.mid[0]+Y.nx*.25,ce,Y.mid[1]+Y.nz*.25),me.target.position.set(Y.mid[0]-Y.nx*2.4,ne.elevation,Y.mid[1]-Y.nz*2.4),me.castShadow=!1,me.visible=h.windowLight,S.add(me,me.target),b.push({beam:me,w:Y,level:ne.id})}const te=(R,Y=null)=>{const ne=document.createElement("canvas");ne.width=ne.height=128;const ce=ne.getContext("2d");if(Y)ce.fillStyle="rgba(10,14,24,.75)",ce.beginPath(),ce.arc(64,64,46,0,Math.PI*2),ce.fill(),ce.fillStyle=R,ce.font="bold 64px system-ui, sans-serif",ce.textAlign="center",ce.textBaseline="middle",ce.fillText(Y,64,68);else{const Ge=ce.createRadialGradient(64,64,0,64,64,64);Ge.addColorStop(0,R),Ge.addColorStop(.25,R),Ge.addColorStop(1,"rgba(255,200,120,0)"),ce.fillStyle=Ge,ce.fillRect(0,0,128,128)}const me=new ir(ne);return me.colorSpace=bn,me},se=new ra(new Vr({map:te("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));se.scale.setScalar(g*.16),se.visible=!1,S.add(se);const ue=new ra(new Vr({map:te("#ff6b5a","N"),transparent:!0,depthWrite:!1}));ue.scale.setScalar(.9),S.add(ue);let Ce=null;function Ne(){const R=new X(M.x,U.elevation,M.z);ue.position.copy(R).addScaledVector($t,g*.5+.45).setY(U.elevation+.35);const Y=Ce?Fn(Ce.elevation):-1,ne=Math.max(0,Math.sin(Y)),ce=Math.min(1,Math.max(0,Ce?Ce.elevation/25:0)),me=Ce?Fn(Ce.azimuth):0,Ge=$t.clone().multiplyScalar(Math.cos(me)).addScaledVector(j,Math.sin(me)).multiplyScalar(Math.cos(Y)).setY(Math.sin(Y)).normalize();Rt.position.copy(R).addScaledVector(Ge,18),Rt.target.position.copy(R),Rt.intensity=ne>0?.6+2.6*ce:0;for(const Ke of z){let et=0,ct=0;for(const At of Ke.wins)et+=At.area,ct+=At.area*Math.max(0,At.nx*Ge.x+At.nz*Ge.z);Ke.light.intensity=ne>0&&Ke.level===U.id?ce*(.2*et+.8*ct):0,Ke.light.color.set("#dfe9ff").lerp(new Je("#ffe2b8"),Math.min(1,ct/Math.max(et,.01)))}Rt.color.set("#ff9a52").lerp(new Je("#fff3dc"),ce),Bt.intensity=.035*(1-ce),Xt.intensity=.025+.695*ce;for(const{beam:Ke,w:et,level:ct}of b){const At=Math.max(0,et.nx*Ge.x+et.nz*Ge.z)*Math.cos(Y);Ke.intensity=ne>0&&ct===U.id?ce*et.area*(2.2+9*At):0,Ke.color.set("#dfeaff").lerp(new Je("#ffd7a0"),Math.min(1,At*1.5))}for(const Ke of P.values()){const et=Ke.house.glass;et&&(et.emissive.set("#3d5fae").lerp(new Je("#e6f0ff"),ce),et.emissiveIntensity=.5+1.1*ce,et.opacity=.22+.25*ce)}Xt.color.set("#8ea6ff").lerp(new Je("#bcd4ff"),ce),se.visible=ne>0,se.position.copy(R).addScaledVector(Ge,g*1.15),se.material.color.set("#ffb36b").lerp(new Je("#ffffff"),ce)}Ne(),G=Ne;let he=null,de=null;function Oe(){if(de){for(const R of de.passes)R.dispose?.();de.dispose(),he?.dispose(),de=null,he=null}}function je(){de||(he=new En(4,4,{type:Dn,samples:4}),de=new v1(x,he),de.addPass(new x1(S,D)),de.addPass(new er(new nt(4,4),.34,.5,1)),de.addPass(new y1),de.setPixelRatio(x.getPixelRatio()),we&&be&&de.setSize(we,be))}let Ae=null;const Le=new nt;function Qe(){Ae||(Ae=new uM(x,{samples:h.glowSamples??0}),x.getDrawingBufferSize(Le),Ae.setSize(Le.x,Le.y))}const at={PointLight:3,SpotLight:2},ht={PointLight:0,SpotLight:0},J=new Set(b.map(R=>R.beam));let Be=null,pe=!1,ke="";const $e=R=>{for(let Y=R.parent;Y;Y=Y.parent)if(!Y.visible)return!1;return!0};function Me(){if(Be||(Be=[],S.traverse(R=>{(R.isPointLight||R.isSpotLight)&&Be.push(R)})),!h.lightBudget){if(pe){for(const R of Be)R.visible=J.has(R)?h.windowLight:!0;pe=!1}return}if(pe=!0,h.shadowMix===!1&&L){const R=!!h.sunShadows&&L.intensity>0;L.castShadow!==R&&(L.castShadow=R,x.shadowMap.needsUpdate=!0)}if(h.lampShadows){const R=[...ie.values()].filter(Y=>Y.cfg.level===U.id&&He(Y)).map(Y=>Y.cfg.id).join(",")+`|sun:${!!L?.castShadow}`;if(R!==ke){ke=R;const Y=new Map(Xe.map(ce=>[ce,ce.castShadow]));Gt();let ne=!1;for(const[ce,me]of Y)ce.castShadow!==me&&(ce.shadow.needsUpdate=!0,ne=!0);ne&&(x.shadowMap.needsUpdate=!0)}}for(const R of["PointLight","SpotLight"]){const Y=[],ne=[];for(const me of Be)if(me.type===R){if(J.has(me)&&!h.windowLight){me.visible=!1;continue}$e(me)&&(me.intensity>0||me.castShadow?Y:ne).push(me)}ht[R]=Math.max(ht[R],at[R],Y.length);let ce=ht[R]-Y.length;for(const me of Y)me.visible=!0;for(const me of ne)me.visible=ce>0,ce--}}let Ye=null,Ze=[];const Ht={calls:0,tris:0},Pt=x.getContext();let An=0,_n=0,Wi=null;function $i(){S.traverse(R=>{R.isLight&&R.shadow?.map&&(R.shadow.map.dispose(),R.shadow.map=null,R.shadow.needsUpdate=!0)}),x.shadowMap.needsUpdate=!0,y=3}function ys(R){if(R<An)return;An=R+2e3;const Y=Pt.getError();for(let ne=0;ne<8&&Pt.getError()!==Pt.NO_ERROR;ne++);if(Y!==Pt.INVALID_OPERATION&&Y!==Pt.OUT_OF_MEMORY){_n=0;return}_n++,_n===2?(console.warn(`[house3d] GL error ${Y} on every frame: freeing and rebuilding the shadow maps`),h.glowLite&&de&&Oe(),$i()):_n===4&&h.lampShadows&&(Wi=`lamp shadows off for this session (GL error ${Y})`,console.warn(`[house3d] ${Wi}`),h.lampShadows=!1,ke="",Gt(),$i())}const Xi=R=>{const Y=Ye?performance.now():0;Ye&&Ze.push(Y),Ye&&x.info.reset(),ri(R),ys(performance.now()),Ye&&(Ye.push(performance.now()-Y),Ht.calls=x.info.render.calls,Ht.tris=x.info.render.triangles)},ri=R=>{Me();const Y=re.length>0&&x.shadowMap.needsUpdate;if(Y)for(const ne of re)ne.visible=!0;if(h.glow?h.glowLite?(Qe(),Ae.render(S,D)):(je(),de.render(R)):x.render(S,D),Y)for(const ne of re)ne.visible=!1};let k=0;const H={az:N,el:$,dist:30,target:M.clone(),goal:{az:N,el:$,dist:30,target:M.clone()},zoom:1,focus:null,pan:new X,framed:M.clone()},le={az:N,el:$,zoom:1,pan:new X},Ie=(R,Y)=>Y+((R-Y)%360+540)%360-180;let we=1,be=1,Te=0,Fe=0;const Ee=new X,ot=new X,it=new X,rt=new X;function Dt(R,Y){const ne=Fn(R),ce=Fn(Y);rt.set(-Math.sin(ne)*Math.cos(ce),-Math.sin(ce),-Math.cos(ne)*Math.cos(ce)),ot.set(Math.cos(ne),0,-Math.sin(ne)),it.crossVectors(ot,rt)}function Ft(R,Y,ne,ce){Dt(Y,ne);const me=R.getCenter(new X),Ge=Math.max(.3,(be-Te-Fe)/be),Ke=Math.tan(Fn(D.fov/2))*ce*Ge,et=Math.tan(Fn(D.fov/2))*D.aspect*ce;let ct=0;for(let At=0;At<8;At++){Ee.set(At&1?R.max.x:R.min.x,At&2?R.max.y:R.min.y,At&4?R.max.z:R.min.z).sub(me);const Hn=Ee.dot(rt);ct=Math.max(ct,Math.abs(Ee.dot(ot))/et-Hn,Math.abs(Ee.dot(it))/Ke-Hn)}return{dist:ct,center:me}}function bt(){const R=H.focus;let Y,ne=.96;const ce=U.elevation,me=U.wallHeight;if(R?.kind==="room"){const ct=e.rooms.find(At=>At.id===R.id);Y=new si(new X(ct.x,ce,ct.z),new X(ct.x+ct.w,ce+me*.75,ct.z+ct.d)),ne=.84}else if(R?.kind==="ac"){const ct=tt.get(R.id),At=ct.group.getWorldPosition(new X),Hn=new X(0,0,1).applyQuaternion(ct.group.quaternion);Y=new si().setFromCenterAndSize(new X(At.x+Hn.x*1.3,ce+1.25,At.z+Hn.z*1.3),new X(3.6,2.6,3.6)),ne=.92}else{const ct=U.bounds;Y=new si(new X(ct.minX,ce,ct.minZ),new X(ct.maxX,ce+me*.8,ct.maxZ))}const{dist:Ge,center:Ke}=Ft(Y,H.goal.az,H.goal.el,ne);H.goal.dist=Ge*H.zoom,H.framed.copy(Ke);const et=U.bounds;H.goal.target.copy(Ke).add(H.pan),H.goal.target.x=br(H.goal.target.x,et.minX-Oo,et.maxX+Oo),H.goal.target.z=br(H.goal.target.z,et.minZ-Oo,et.maxZ+Oo),H.pan.subVectors(H.goal.target,Ke)}function Jt(R,Y,ne){const ce=Fn(H.goal.az),me=2*ne*Math.tan(Fn(D.fov/2))/be,Ge=-Y*me/Math.max(TM,Math.sin(Fn(H.goal.el)));return{x:Math.cos(ce)*R*me-Math.sin(ce)*Ge,z:-Math.sin(ce)*R*me-Math.cos(ce)*Ge}}let A=!1;function K(){const R=Math.abs(Ie(H.goal.az,N)-N)>1||Math.abs(H.goal.el-$)>1||Math.abs(H.zoom-1)>.01||H.pan.lengthSq()>.01;R!==A&&(A=R,l(R))}function Z(){H.focus?.kind!=="ac"&&(le.az=H.goal.az,le.el=H.goal.el),H.focus||(le.zoom=H.zoom,le.pan.copy(H.pan)),K()}function Q(R,Y=!1){const ne=It||mt||performance.now()<vn,ce=Y?1:1-Math.exp(-R*(ne?28:5.5)),me=H.goal,Ge=Math.abs(me.az-H.az)+Math.abs(me.el-H.el)+Math.abs(me.dist-H.dist)*2+H.target.distanceTo(me.target)*4,Ke=be/(2*Math.tan(Fn(D.fov)/2)),et=g*.5;k=(Fn(Math.abs(me.az-H.az)+Math.abs(me.el-H.el))*ce*et/H.dist+Math.abs(me.dist-H.dist)*ce/H.dist*(et/H.dist)+H.target.distanceTo(me.target)*ce/H.dist)*Ke,H.az+=(me.az-H.az)*ce,H.el+=(me.el-H.el)*ce,H.dist+=(me.dist-H.dist)*ce,H.target.lerp(me.target,ce),Dt(H.az,H.el),D.position.copy(H.target).addScaledVector(rt,-H.dist),D.up.set(0,1,0),D.lookAt(H.target);const ct=Fn(H.az);for(const{house:At}of P.values())At.view(Math.sin(ct),Math.cos(ct));return Mt(H.az),Ge>.002}function ee(R){let Y=!1;for(const{house:ne}of P.values()){const ce=ne.update(R);ce&&(Y=!0),ce==="stopped"&&(v=!0)}return Y}function Pe(R={}){let Y=0;for(const[ne,ce]of ie)ce.apply(t.state.lights[ne],{...R,delay:R.stagger?.25+Y++*.06:0});for(const[ne,ce]of tt)ce.apply(t.state.acs[ne],R);jt()}const ge=t.on(R=>{R.type!=="tick"&&(R.type==="light"?ie.get(R.id).apply(t.state.lights[R.id]):R.type==="ac"?tt.get(R.id).apply(t.state.acs[R.id]):Pe(),jt())}),_e=new d0,ae=new nt;let xe=null,ve=null;function qe(R,{zones:Y=!1}={}){const ne=n.getBoundingClientRect();ae.set((R.clientX-ne.left)/ne.width*2-1,-((R.clientY-ne.top)/ne.height)*2+1),_e.setFromCamera(ae,D);const ce=_e.intersectObjects(Tt,!1),me=ce.find(Ge=>Ge.object.userData.kind!=="room");if(me)return me.object.userData;if(Y){const Ge=[...I].filter(([et])=>et.startsWith(`${U.id}|`)).map(([,et])=>et);let Ke=null;for(const et of _e.intersectObjects(Ge,!1)){const ct=et.object.userData;if(!ct.mask||!et.uv)continue;const At=Math.min(ct.W-1,Math.floor(et.uv.x*ct.W)),Hn=Math.min(ct.H-1,Math.floor((1-et.uv.y)*ct.H));ct.mask[At+Hn*ct.W]&&(!Ke||et.object.renderOrder>Ke.renderOrder)&&(Ke=et.object)}if(Ke)return{kind:"group",id:Ke.userData.id,x:R.clientX-ne.left,y:R.clientY-ne.top}}return ce.length?ce[0].object.userData:null}const We=36;function wt(R){const Y=n.getBoundingClientRect(),ne=R.clientX-Y.left,ce=R.clientY-Y.top;ae.set(ne/Y.width*2-1,-(ce/Y.height)*2+1),_e.setFromCamera(ae,D);const me=new Map;for(const Ge of _e.intersectObjects(Tt,!1)){const Ke=Ge.object.userData;Ke.kind!=="room"&&me.set(`${Ke.kind}|${Ke.id}`,{kind:Ke.kind,id:Ke.id,d:0})}for(const Ge of[...ie.values(),...tt.values()]){if(!Ge.group.visible||(Ge.anchor(Ee).project(D),Ee.z>1))continue;const Ke=Math.hypot((Ee.x*.5+.5)*we-ne,(-Ee.y*.5+.5)*be-ce),et=Ge.hit.userData,ct=`${et.kind}|${et.id}`;Ke<We&&(!me.has(ct)||me.get(ct).d>Ke)&&me.set(ct,{kind:et.kind,id:et.id,d:Ke})}return[...me.values()].sort((Ge,Ke)=>Ge.d-Ke.d)}function dt(R){return R?.kind==="light"?ie.get(R.id):R?.kind==="ac"?tt.get(R.id):null}function lt(R){const Y=dt(R);return Y?(Y.anchor(Ee).project(D),{x:(Ee.x*.5+.5)*we,y:(-Ee.y*.5+.5)*be}):null}function pt(R,Y){for(const[ne,ce]of I)ne.endsWith(`|${R}`)&&(ce.userData.goal=Y?1:F)}function Vt(R){if(xe?.kind===R?.kind&&xe?.id===R?.id)return;const ne=dt(xe);ne&&(ne.hoverGoal=0),xe?.kind==="group"&&pt(xe.id,!1),xe=R&&R.kind!=="room"?R:null;const ce=dt(xe);ce&&(ce.hoverGoal=1),xe?.kind==="group"&&pt(xe.id,!0),n.style.cursor=xe?"pointer":ve?.moved?"grabbing":"grab",i(xe?{...xe,...lt(xe)}:null),jt()}const Re=new Map;let It=null,mt=null,rn=null,nn=0,vn=0;const oi=()=>{const[R,Y=R]=Re.values();return[R,Y]},st=()=>{const[R,Y]=oi();return Math.max(1,Math.hypot(R.x-Y.x,R.y-Y.y))},yt=(R,Y)=>{const ne=n.getBoundingClientRect();return{x:R-ne.left-we/2,y:Y-ne.top-be/2-(Te-Fe)/2}},an=()=>{const[R,Y]=oi();return yt((R.x+Y.x)/2,(R.y+Y.y)/2)},kt=R=>{const Y=Jt(R.x,R.y,H.goal.dist);return{x:H.goal.target.x+Y.x,z:H.goal.target.z+Y.z}};function zn(R,Y){const ne=Jt(Y.x,Y.y,H.goal.dist);H.pan.set(R.x-ne.x-H.framed.x,0,R.z-ne.z-H.framed.z),bt(),Z(),jt()}function Un(R,Y,ne){H.zoom=br(R,jd,Qd),bt(),zn(Y,ne)}function mi(){It={fingers:Math.min(2,Re.size),spread:st(),zoom:H.zoom,spot:kt(an())}}const Nf=()=>Un(It.zoom*It.spread/st(),It.spot,an());m("pointerdown",R=>{n.setPointerCapture(R.pointerId),Re.set(R.pointerId,{x:R.clientX,y:R.clientY});const Y=R.pointerType==="mouse"&&(R.button===1||R.button===2||R.shiftKey);if(Re.size===2||Y){mi(),ve=null,Vt(null),Y&&(n.style.cursor="grabbing");return}if(Re.size>2)return;ve={x:R.clientX,y:R.clientY,az:H.goal.az,el:H.goal.el,moved:!1};const ne=r?qe(R,{zones:!0}):null,ce=o?wt(R):[];if(ne&&ne.kind!=="room"||ce.length>1){const me=ve,Ge={x:R.clientX,y:R.clientY};me.hold=setTimeout(()=>{ve!==me||me.moved||(me.held=!0,ce.length>1?o(ce,Ge,"hold"):(dt(ne)?.bump?.(),r(ne)),jt())},450)}}),m("pointermove",R=>{if(Re.has(R.pointerId)&&Re.set(R.pointerId,{x:R.clientX,y:R.clientY}),It){Re.size>=It.fingers&&Nf();return}if(ve){const Y=R.clientX-ve.x,ne=R.clientY-ve.y;!ve.moved&&Math.hypot(Y,ne)>5&&(ve.moved=!0,clearTimeout(ve.hold),Vt(null),n.style.cursor="grabbing"),ve.moved&&(H.goal.az=ve.az-Y*.35,H.goal.el=br(ve.el+ne*.3,wM,EM),bt(),Z(),jt());return}Vt(qe(R,{zones:!0}))}),m("pointerup",R=>{if(Re.delete(R.pointerId),It){Re.size?Re.size>=2&&mi():(It=null,n.style.cursor="grab");return}if(!ve)return;const Y=ve.moved||ve.held;if(clearTimeout(ve.hold),ve=null,n.style.cursor="grab",Y)return;if(o){const ce=wt(R);if(ce.length>1){o(ce,{x:R.clientX,y:R.clientY},"tap"),jt();return}}const ne=qe(R);if(!ne){s(null);return}ne.kind==="light"&&ie.get(ne.id).bump(),s(ne),jt()}),m("pointercancel",R=>{Re.delete(R.pointerId),Re.size?It&&Re.size>=2&&mi():(It=null,n.style.cursor="grab"),ve&&clearTimeout(ve.hold),ve=null}),m("contextmenu",R=>R.preventDefault()),m("pointerleave",()=>{ve||Vt(null)}),m("wheel",R=>{R.preventDefault();const Y=R.ctrlKey||R.metaKey,ne=R.deltaMode===1||R.deltaX===0&&R.wheelDeltaY!==0&&R.wheelDeltaY%120===0;R.timeStamp-nn>160&&(rn=ne?"zoom":"pan"),nn=R.timeStamp,vn=performance.now()+200;const ce=R.deltaMode===1?16:1;if(Y||rn==="zoom"){const Ge=yt(R.clientX,R.clientY);Un(H.zoom*Math.exp(R.deltaY*ce*(Y?.0075:.0015)),kt(Ge),Ge);return}const me=Jt(R.deltaX*ce,R.deltaY*ce,H.goal.dist);H.pan.x+=me.x,H.pan.z+=me.z,bt(),Z(),jt()},{passive:!1}),m("gesturestart",R=>{if(Re.size)return;R.preventDefault();const Y=yt(R.clientX,R.clientY);mt={zoom:H.zoom,spot:kt(Y),m:Y}}),m("gesturechange",R=>{mt&&(R.preventDefault(),Un(mt.zoom/R.scale,mt.spot,mt.m))}),m("gestureend",()=>{mt=null}),n.style.cursor="grab";let ai=0,xa=0,Ss=0,or=!1,uu=N;function jt(R=2){Ss=Math.max(Ss,R),or&&!ai&&(xa=performance.now(),Yr=0,ai=requestAnimationFrame(ya))}let qr=0,Yr=0;function Ff(R){if(!(h.maxFps>0))return!1;const Y=1e3/h.maxFps;return qr+=Yr?R-Yr:Y,Yr=R,qr<Y-1.5?!0:(qr=Math.min(qr-Y,Y),!1)}const Ma=.08,Of=.5,ar=()=>Math.min(window.devicePixelRatio||1,h.pixelRatio),du=()=>h.motionPixelRatio>0?Math.min(ar(),h.motionPixelRatio):ar();let Kr=Ma,bs=0;function hu(R,Y=!1,ne=!1){return!Y&&R===bs?!1:(bs=R,x.setPixelRatio(R),x.setSize(we,be,!1),de?.setPixelRatio(R),de?.setSize(we,be),Ae&&(x.getDrawingBufferSize(Le),Ae.setSize(Le.x,Le.y,ne)),!0)}function ya(R){if(ai=0,Ff(R)){or&&(ai=requestAnimationFrame(ya));return}const Y=Math.min(.05,(R-xa)/1e3);xa=R;let ne=Q(Y);Kr=ne&&k>=Of||ve?0:Kr+Y;const ce=Kr<Ma?du():ar(),me=ce>bs&&bs>0&&h.sharpFade>0&&!!Ae&&h.glow&&h.glowLite;hu(ce,!1,me)&&(ne=!0,me&&Ae.startFade(h.sharpFade)),Ae?.fading&&(ne=!0),ne=ee(Y)||ne;for(const Ge of ie.values())ne=Ge.update(Y)||ne;for(const Ge of tt.values())ne=Ge.update(Y)||ne;ne=De.update(Y)||ne;for(const Ge of I.values()){const Ke=Ge.material.opacity,et=Ge.userData.goal;Math.abs(Ke-et)>.005?(Ge.material.opacity=Ke+(et-Ke)*(1-Math.exp(-Y*8)),ne=!0):Ke!==et&&(Ge.material.opacity=et,ne=!0)}if(y>0||!ne&&(v||Math.abs(H.az-uu)>1)){if(y>0||v)for(const Ge of Ue)Ge.needsUpdate=!0;x.shadowMap.needsUpdate=!0,y=Math.max(0,y-1),v=!1,uu=H.az,ne=!0}(ne||Ss>0)&&(Xi(Y),Ss=Math.max(0,Ss-1),xe&&ne&&i({...xe,...lt(xe)})),or&&(ne||Ss>0||bs!==ar())&&(ai=requestAnimationFrame(ya))}function Zr(){const R=n.getBoundingClientRect();!R.width||!R.height||(we=R.width,be=R.height,hu(Kr<Ma?du():ar(),!0),D.aspect=we/be,D.setViewOffset(we,be,0,-(Te-Fe)/2,we,be),D.updateProjectionMatrix(),bt(),jt(3))}const Jr={lights:ie,acs:tt,zoneMeshes:I,setInsets(R,Y){Te=R,Fe=Y,Zr()},resize:Zr,get level(){return U.id},get zoomPercent(){return 100/H.zoom},setZoomPercent(R){Number.isFinite(R)&&(H.zoom=br(100/Math.max(1,R),jd,Qd),bt(),Z(),jt(3))},setLevel(R){const Y=w.get(R);!Y||Y===U||(U=Y,Ut(),H.focus&&pu(H.focus)!==U.id&&(H.focus=null),Mt(H.az),bt(),Z(),jt(4),a(U.id))},focus(R){const Y=R&&pu(R);Y&&Y!==U.id&&Jr.setLevel(Y),H.focus=R,H.zoom=R?1:le.zoom,R?H.pan.set(0,0,0):H.pan.copy(le.pan),H.goal.az=Ie(R?.kind==="ac"?fu(tt.get(R.id).cfg):le.az,H.goal.az),H.goal.el=R?.kind==="ac"?30:le.el,bt(),K(),jt()},setTimers(R){let Y=!1;for(const[ne,ce]of ie)Y=ce.setTimer(R.get(ne)||null)||Y;Y&&jt(2)},setPresence(R,Y){De.set(R,Y),ie.get(R)?.apply({on:!!(Y?.present||Y?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),jt(3)},setGraphics(R){const Y=h.batch;if(Object.assign(h,R),("pixelRatio"in R||"motionPixelRatio"in R)&&Zr(),("glow"in R||"glowLite"in R)&&h.glow&&(h.glowLite?Qe():je()),"glowSamples"in R&&Ae&&(Ae.dispose(),Ae=null),h.glowLite&&de&&Oe(),"shadowMix"in R&&h.shadowMix!==!1&&(Rt.castShadow=h.sunShadows),"lampShadows"in R||"lampShadowCap"in R||"lightBudget"in R||"shadowMix"in R){ke="",Gt();for(const ne of Ue)ne.needsUpdate=!0}if("sunShadows"in R&&(Rt.castShadow=h.sunShadows),"sunDetail"in R&&(Rt.shadow.mapSize.setScalar(h.sunDetail),Rt.shadow.map?.dispose(),Rt.shadow.map=null),"windowLight"in R)for(const{beam:ne}of b)ne.visible=h.windowLight;return y=3,x.shadowMap.needsUpdate=!0,jt(4),"antialias"in R&&R.antialias!==x.getContextAttributes()?.antialias||"batch"in R&&!!R.batch!=!!Y||"fastShaders"in R&&!!R.fastShaders!==_.oneTapLampShadows||"lightCull"in R&&!!R.lightCull!==_.lightCull},get graphics(){return{...h,drawnPixelRatio:x.getPixelRatio(),size:[Math.round(we),Math.round(be)],fault:Wi}},measure(R=3){return new Promise(Y=>{const ne=H.goal.az;let ce=0;const me=performance.now(),Ge=Ke=>{ce++,H.goal.az=ne+(Ke-me)/1e3*40,bt(),jt(2),Ke-me<R*1e3?requestAnimationFrame(Ge):(H.goal.az=ne,bt(),jt(3),Y(Math.round(ce/(Ke-me)*1e4)/10))};requestAnimationFrame(Ge)})},bench(R=4){return new Promise(Y=>{const ne=H.goal.az;Ye=[],Ze=[],x.info.autoReset=!1;const ce=performance.now(),me=(Ke,et)=>{const ct=[...Ke].sort((At,Hn)=>At-Hn);return ct.length?Math.round(ct[Math.min(ct.length-1,Math.floor(ct.length*et))]*10)/10:null},Ge=Ke=>{if(H.goal.az=ne+(Ke-ce)/1e3*40,bt(),jt(2),Ke-ce<R*1e3){requestAnimationFrame(Ge);return}const et=Ye,ct=Ze,At=ct.slice(1).map((Hn,Bf)=>Hn-ct[Bf]);Ye=null,x.info.autoReset=!0,H.goal.az=ne,bt(),jt(3),Y({fps:Math.round(ct.length/((Ke-ce)/1e3)*10)/10,frameMed:me(At,.5),frameP90:me(At,.9),frameP99:me(At,.99),maxFps:h.maxFps||0,cpuMed:me(et,.5),cpuP90:me(et,.9),calls:Ht.calls,tris:Ht.tris,programs:x.info.programs?.length,lights:Be?.filter(Hn=>Hn.visible&&$e(Hn)).length??null,fastShaders:{...yc},renderPixelRatio:bs,graphics:Jr.graphics})};requestAnimationFrame(Ge)})},setSun(R){Ce=R&&Number.isFinite(R.azimuth)&&Number.isFinite(R.elevation)?R:null,Ne(),y=2,jt(3)},setGroups(R){for(const Y of I.values())Y.parent?.remove(Y),Y.material.map?.dispose(),Y.material.dispose(),Y.geometry.dispose();I.clear();for(const Y of e.levels){const{group:ne,meshes:ce}=eM(e,R,Y);P.get(Y.id).group.add(ne);for(const[me,Ge]of ce)Ge.userData.goal=F,Ge.material.opacity=F,I.set(`${Y.id}|${me}`,Ge)}jt(3)},showGroup(R,Y){for(const[ne,ce]of I)ne.endsWith(`|${R}`)&&(ce.userData.goal=Y?1:F);jt()},highlight(R,Y){const ne=ie.get(R);return ne?(ne.cfg.level!==U.id&&Jr.setLevel(ne.cfg.level),ne.highlight(Y),jt(),!0):!1},resetView(){le.az=N,le.el=$,le.zoom=1,le.pan.set(0,0,0),H.zoom=1,H.pan.set(0,0,0),H.goal.az=Ie(H.focus?.kind==="ac"?fu(tt.get(H.focus.id).cfg):N,H.goal.az),H.goal.el=H.focus?.kind==="ac"?30:$,bt(),K(),jt()},intro(){Pe({instant:!0});for(const R of ie.values())R.level=0,R.write();for(const R of tt.values())R.power=0;Pe({stagger:!0}),bt(),H.az=H.goal.az-16,H.el=H.goal.el+9,H.dist=H.goal.dist*1.28,H.target.copy(H.goal.target),jt(4)},setRunning(R){or=R,R?jt(4):ai&&(cancelAnimationFrame(ai),ai=0)},renderer:x,dispose({keepRenderer:R=!1}={}){ge(),p.abort(),or=!1,ai&&cancelAnimationFrame(ai),ai=0,Oe(),he?.dispose(),Ae?.dispose();for(const ce of W)ce.dispose();if(!R){x.dispose(),x.forceContextLoss();return}const Y=new Set,ne=ce=>{ce&&!Y.has(ce)&&(Y.add(ce),ce.dispose())};S.traverse(ce=>{ne(ce.geometry);for(const me of[].concat(ce.material||[]))if(!S1(me)){for(const Ge of Object.values(me))Ge?.isTexture&&!Ge.userData.shared&&ne(Ge);ne(me)}ce.isLight&&ce.shadow?.map&&ce.shadow.dispose()}),S.environment?.isTexture&&ne(S.environment),S.background?.isTexture&&ne(S.background)},settle(R=6){for(let Y=0;Y<R;Y+=.05){Q(.05),ee(.05);for(const ne of ie.values())ne.update(.05);for(const ne of tt.values())ne.update(.05)}for(const Y of Ue)Y.needsUpdate=!0;x.shadowMap.needsUpdate=!0,Xi(0)}},fu=R=>N+(AM[R.wall]??0);function pu(R){return R.kind==="room"?e.rooms.find(Y=>Y.id===R.id)?.level:(R.kind==="ac"?tt:ie).get(R.id)?.cfg.level}return Pe({instant:!0}),Zr(),Q(0,!0),Jr}const AM={north:-14,west:14,south:0,east:0};function B(n,e,...t){const[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[o,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(o.startsWith("on"))r.addEventListener(o.slice(2),a);else if(o==="style")Object.assign(r.style,a);else if(o==="vars")for(const[l,u]of Object.entries(a))r.style.setProperty(l,u);else r.setAttribute(o,a===!0?"":a);for(const o of t.flat(1/0))o==null||o===!1||r.append(o instanceof Node?o:document.createTextNode(String(o)));return r}const Bn=(n,e,t)=>Math.min(t,Math.max(e,n));function Bo({min:n,max:e,step:t=1,value:i,gradient:s,compact:r=!1,labels:o,onInput:a,detent:l=t}){const u=B("div.slider-fill"),c=B("div.slider-thumb"),f=B("div.slider-track",{vars:{"--gradient":s}},u,c),d=B(`div.slider${r?".compact":""}`,f,o?B("div.slider-scale",B("span",o[0]),B("span",o[1])):null);let h=i;const _=S=>{h=S,x(),a(h)},x=()=>{d.style.setProperty("--p",String(Bn((h-n)/(e-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${f.clientWidth}px`)).observe(f);const p=S=>{const D=f.getBoundingClientRect(),E=D.height,T=Bn((S.clientX-D.left-E/2)/(D.width-E),0,1),C=n+T*(e-n);return Bn(Math.round(C/t)*t,n,e)};f.addEventListener("pointerdown",S=>{f.setPointerCapture(S.pointerId),d.classList.add("dragging");const D=p(S);D!==h&&_(D)}),f.addEventListener("pointermove",S=>{if(!d.classList.contains("dragging"))return;const D=p(S);D!==h&&_(D)});const m=()=>d.classList.remove("dragging");return f.addEventListener("pointerup",m),f.addEventListener("pointercancel",m),x(),{el:d,set(S){S!==h&&!d.classList.contains("dragging")&&(h=S,x())}}}function CM(n,e,t,{onClose:i}={}){const s=B("div.menu");let r=!1;const o=()=>{r||(r=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(e.contains(p.target)&&p.stopPropagation(),o())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),o())};for(const p of t){if(p==="-"){s.append(B("hr"));continue}s.append(B(`button${p.selected?".selected":""}`,{onclick:()=>{o(),p.action()}},B("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=e.getBoundingClientRect(),f=s.offsetWidth,d=s.offsetHeight,h=c.top-u.top<d+16,_=Bn(c.right-u.left-f,10,u.width-f-10);s.style.left=`${_}px`,s.style.top=h?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const x=Bn((c.left+c.width/2-u.left-_)/f*100,10,90);return s.style.setProperty("--origin",`${x}% ${h?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),o}function RM(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,r=Math.max(t,i,s),o=r-Math.min(t,i,s);let a=0;return o>0&&(r===t?a=(i-s)/o%6:r===i?a=(s-t)/o+2:a=(t-i)/o+4,a=(a*60+360)%360),{h:a,s:r===0?0:o/r,v:r}}function fl(n,e,t=1){const i=s=>{const r=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(r,4-r,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const pl=.12;function PM({value:n,onInput:e}){const t=B("div.pad-thumb"),i=B("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const r=(u,c,f)=>{i.classList.remove("empty"),t.style.left=`${u*100}%`,t.style.top=`${c*100}%`,t.style.background=f},o=u=>{const c=u&&RM(u);if(!c){i.classList.add("empty");return}r(c.h/360,Bn((1-c.s)/(1-pl),0,1),fl(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),f=Bn((u.clientX-c.left)/c.width,0,1),d=Bn((u.clientY-c.top)/c.height,0,1),h=fl(Math.min(359.9,f*360),1-d*(1-pl),1);r(f,d,h),e(h)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const f=Bn((parseFloat(t.style.left)||0)/100+c[0],0,1),d=Bn((parseFloat(t.style.top)||0)/100+c[1],0,1),h=fl(Math.min(359.9,f*360),1-d*(1-pl),1);r(f,d,h),e(h)}),o(n),{el:i,set(u){s||o(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cf=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const r=Cf(s);i.appendChild(r)}),i},DM=(n,e={})=>{const i={...LM,...e};return Cf(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ml=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gl=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=[["path",{d:"M17 17H4a2 2 0 0 1-2-2V5c0-1.5 1-2 1-2"}],["path",{d:"M22 15V5a2 2 0 0 0-2-2H9"}],["path",{d:"M8 21h8"}],["path",{d:"M12 17v4"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const th=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dy=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ih=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],rh={power:Iy,screenOff:Ay,sun:eS,sofa:qy,film:sy,moon:Cy,door:ty,ceiling:dy,pendant:py,spots:eh,floor:fy,table:hy,strip:ih,cool:Xy,heat:ry,dry:iy,fan:gl,auto:Ny,wind:uS,leaf:_y,down:WM,back:$M,plus:Dy,minus:Ty,thermo:nS,sliders:Wy,check:VM,home:ly,settings:zy,ac:UM,folder:oy,plug:th,dim:Qy,bright:jy,tv:rS,bed:kM,palette:Ry,sparkles:ih,close:dS,shield:Hy,link:vy,copy:QM,chat:wy,book:HM,terminal:tS,rotate:Fy,globe:ay,laptop:my,clock:JM,box:ml,download:ny,undo:oS,activity:IM,key:uy,external:OM,camera:GM,stop:Jy,homeassistant:cy,phone:$y,radar:nh,ok:ZM,alert:KM,next:XM,unlink:aS,spinner:My,bridge:By,bulb:eh,list:xy,trash:sS,fit:ky,redo:Uy,map:Sy,opening:ey,furniture:FM,layers:gy,stairs:YM,rotateCw:Oy,zoomIn:hS,zoomOut:fS,split:Zy,duplicate:jM,window:NM,room:Ky,switch:iS,outlet:th,ceilingFan:gl,speaker:Yy,soundbar:BM,appliance:ml,washer:sh,dryer:sh,fridge:ml,maximize:by,minimize:Ey,lock:yy,presence:nh,bike:zM,floorFan:gl,volume:lS,muted:cS,play:Ly,pause:Py,skipBack:Gy,skipFwd:Vy,up:qM};function ut(n,e=18,t=1.8){const i=DM(rh[n]||rh.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const wc="house3d:kiosk",Ec="house3d-kiosk",pS=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,mS=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function Rf(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function oh(n,e){if(!n||n.getElementById(Ec))return!!n;const t=document.createElement("style");return t.id=Ec,t.textContent=e,n.appendChild(t),!0}function ah(n){n?.getElementById(Ec)?.remove()}const cu=()=>{try{return localStorage.getItem(wc)==="1"}catch{return!1}};function Pf(){const{main:n,root:e}=Rf(),t=oh(n,pS),i=oh(e,mS);return t&&i}function Lf(){const{main:n,root:e}=Rf();ah(n),ah(e)}function gS(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function _S(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function vS(){const n=!cu();try{n?localStorage.setItem(wc,"1"):localStorage.removeItem(wc)}catch{}return n?(gS(),{on:n,ok:Pf()}):(Lf(),_S(),{on:n,ok:!0})}function xS(){if(cu()){let n=0;const e=setInterval(()=>{(Pf()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",Lf)}const _l={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},MS={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},yS={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},lh=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],SS="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",ch="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",bS="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",vl=new Je("#17274f"),us=new Je,xl=n=>`#${n.getHexString()}`;function Ml(n,e){if(n.type==="bike")return e.on?"Charging":"Not charging";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function wS(n,e){const t=Bn((n-e.min)/(e.max-e.min),0,1);return us.set("#1c4fc0").lerp(new Je("#8a3d12"),t).clone()}function ES(n,e,t,{onFocus:i,onMenu:s}){const{state:r}=t,o={room:"all",sheet:null,level:e.levels[0].id};let a=null;const l=new Map(e.rooms.map(k=>[k.id,k.name])),u=e.lights.filter(k=>!k.plate&&!k.dumb&&!k.device);let c=new Map,f=new Map;const d=[];function h(k,H){const le=k.members.filter(Ie=>t.lightCfg.get(Ie)?.critical);if(!le.length){p.toggle(k,H);return}for(const Ie of k.members)le.includes(Ie)||t.setLight(Ie,{on:H});F(`${k.name}: left ${le.map(Ie=>t.lightCfg.get(Ie).name).join(", ")} as it is (critical)`)}let _=0;const x=k=>(k?.link?.id||"").startsWith("media_player.");let p=null,m=new Map;const S=new Map(e.rooms.map(k=>[k.id,k.level])),D=e.levels.length>1,E=B("canvas",{tabindex:-1}),T=B("div.tooltip"),C=B("div.home-sub"),O=B("button.round.screen-btn",{title:"Screen off, like its timeout (tap to wake)","aria-label":"Screen off",hidden:!0,onclick:()=>Lt()},ut("screenOff",18,2)),M=B("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(M)},ut("settings",17)),g=B("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(g,"scan")},ut("camera",17)),w=B("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(w,"kiosk")},ut(cu()?"minimize":"maximize",17)),U=B("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(U,"layout")},ut("split",17)),N=B("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(N,"agent")},ut("sparkles",13,2.2),B("span","AI")),$=B("div.scenes"),W=B("div.groups");W.style.display="none";const L=B("div.rooms"),y=B("span.title"),v=B("div.grid"),P=B("section.panel",$,W,L,B("div.list-head",y,B("button.pill",{onclick:()=>Wt(!0)},"All on"),B("button.pill",{onclick:()=>Wt(!1)},"All off")),B("div.devices",v)),I=B("section.sheet.hidden");I.inert=!0;const G=B("div.panel-toast");function F(k,H=null){G.replaceChildren(...H?[B("span.toast-ai",ut("sparkles",13,2.2),H),B("span",k)]:[k]),G.classList.toggle("ai",!!H),G.classList.add("show"),clearTimeout(G.timer),G.timer=setTimeout(()=>G.classList.remove("show"),3200)}const re=B("div.confirm.hidden"),ie=B("div.ring.hidden"),De=new Map,Ue=B("div.floors",{role:"group","aria-label":"Floors",hidden:!D},e.levels.map(k=>{const H=B("span.count.zero","0"),le=B("button.floor",{"aria-label":k.name,onclick:()=>{Xt(k.id)}},B("span",k.name),H);return De.set(k.id,{b:le,count:H}),le})),Xe=B("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{a?.resetView()}},ut("fit",15,2)),V=B("div.card-clip",B("div.stage",E,Ue,Xe),B("div.tint"),B("header.top",B("div.home",B("div.home-text",B("div.home-name",{title:e.name},e.name),C)),N,w,U,g,M,O),T,P,I,G,re,ie),q=B("div.card.booting",B("div.notch"),V);n.replaceChildren(q);const ye=new Map;for(const k of e.scenes){const H=B("button.scene",{onclick:()=>{t.applyScene(k.id)}},ut(k.icon,19),k.name);ye.set(k.id,H),$.append(H)}e.scenes.length||($.style.display="none");const He="house3d:room",ze=120*1e3,ft=()=>{try{return localStorage.getItem(He)||null}catch{return null}},Gt=k=>{try{k?localStorage.setItem(He,k):localStorage.removeItem(He)}catch{}};let tt=Date.now();for(const k of["pointerdown","keydown","wheel"])n.addEventListener(k,()=>{tt=Date.now()},{capture:!0,passive:!0});function Tt(){const k=ft();k&&Ut.has(k)&&o.room!==k&&Mt(k)}setInterval(()=>{!o.sheet&&ft()&&Date.now()-tt>ze&&Tt()},15e3);const Ut=new Map;for(const k of[{id:"all",name:"All"},...e.rooms.filter(H=>!H.hidden&&H.active!==!1)]){const H=B("span.count.zero","0"),le=B("button.room",{onclick:()=>{Mt(k.id)}},k.name,H);Ut.set(k.id,{b:le,count:H}),L.append(le)}function Mt(k){k!=="all"&&!Ut.has(k)||(o.room===k&&(k="all"),o.room=k,je(),ri(),Ut.get(k).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(k==="all"?null:{kind:"room",id:k}))}function Xt(k){o.room!=="all"&&S.get(o.room)!==k&&(o.room="all",je()),a?.setLevel(k),Bt(k)}function Bt(k){o.level!==k&&(o.level=k,D&&o.room==="all"&&je(),ri())}function en(k){return o.room==="all"||k.room===o.room}function Wt(k){if(o.room==="all"){t.setAllLights(k);return}for(const H of u)H.room===o.room&&!H.critical&&t.setLight(H.id,{on:k})}let $t,j=0;function Rt(){if($t!==void 0&&($t||Date.now()-j<1e4))return $t;j=Date.now();const k=Tn();let H=null;try{H=window.parent?.browser_mod?.browserID||localStorage.getItem("browser_mod-browser-id")}catch{}if($t=null,!k||!H)return $t;for(const[le,Ie]of Object.entries(k.states))if(le.startsWith("sensor.")&&le.endsWith("_browser_id")&&Ie.state===H){const we=`light.${le.slice(7,-11)}_screen`;if(k.states[we]){$t=we;break}}return $t}function Lt(){const k=Rt();if(!k){F("This screen is not set up in Browser Mod");return}Pi("light","turn_off",{},k).catch(H=>F(`Screen off: ${H.message||H}`))}const z=new Map;function b(k){const H=k.capabilities.includes("brightness"),le=()=>k.capabilities.length>0||x(k)||c.has(k.id),Ie=B("div.tile-sub"),we=Zn?null:B("button.tile-more",{"aria-label":`${k.name} settings`,onclick:Ee=>{Ee.stopPropagation(),Le({kind:"light",id:k.id})}},ut("sliders",15)),be=B(`div.tile${H?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":k.name},B("div.bubble",ut(k.plate||k.device||k.capabilities.length?k.type:"plug",19)),B("div.tile-text",B("div.tile-name",k.name),Ie),k.critical?B("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},ut("lock",14,2.2)):null,we,B("div.tile-level"));let Te=null;be.addEventListener("pointerdown",Ee=>{if(Ee.target.closest(".tile-more")||Ee.button!==0)return;be.setPointerCapture(Ee.pointerId);const ot=r.lights[k.id];Te={x:Ee.clientX,y:Ee.clientY,start:ot.on?ot.brightness:0,moved:!1,step:null},be.classList.add("pressed"),Zn&&le()&&(Te.hold=setTimeout(()=>{!Te||Te.moved||(Te=null,be.classList.remove("pressed"),Le({kind:"light",id:k.id}))},420))}),be.addEventListener("pointermove",Ee=>{if(!Te)return;const ot=Ee.clientX-Te.x;if(Math.hypot(ot,Ee.clientY-Te.y)>8&&clearTimeout(Te.hold),!Te.moved&&H&&Math.abs(ot)>6&&Math.abs(ot)>Math.abs(Ee.clientY-Te.y)&&(Te.moved=!0,be.classList.add("dragging")),Te.moved){const it=Bn(Te.start+ot/be.clientWidth,0,1),rt=Math.round(it*20);rt!==Te.step&&(Te.step,Te.step=rt),t.setLight(k.id,it<.04?{on:!1}:{on:!0,brightness:it})}});const Fe=Ee=>{if(!Te)return;const ot=!Te.moved&&Ee.type==="pointerup";clearTimeout(Te.hold),Te=null,be.classList.remove("pressed","dragging"),ot&&Ne(k.id)};return be.addEventListener("pointerup",Fe),be.addEventListener("pointercancel",Fe),be.addEventListener("keydown",Ee=>{(Ee.key===" "||Ee.key==="Enter")&&(Ee.preventDefault(),Ne(k.id))}),{el:be,cfg:k,kind:"light",update(){const Ee=r.lights[k.id];be.classList.toggle("on",Ee.on),be.style.setProperty("--c",xl(Yo(Ee,us))),be.style.setProperty("--level",Ee.on?String(Ee.brightness):"0");const ot=f.get(k.id),it=ot?`${Ml(k,Ee)} · off in ${gf(ot.left)}`:Ml(k,Ee);Ie.textContent=o.room==="all"?`${it} · ${l.get(k.room)}`:it,be.classList.toggle("timing",!!ot),we&&(we.hidden=!le())}}}function te(k){const H=B("div.tile-sub"),le=B("div.value"),Ie=B("div.bubble"),we=Fe=>Ee=>{Ee.stopPropagation();const ot=r.acs[k.id];t.setAC(k.id,{on:!0,target:ot.target+Fe})},be=B("div.tile.ac",{role:"button",tabindex:0,"aria-label":k.name,onclick:()=>Le({kind:"ac",id:k.id})},Ie,B("div.tile-text",B("div.tile-name",k.name),H),k.critical?B("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},ut("lock",14,2.2)):null,B("div.stepper",B("button",{"aria-label":"Cooler",onclick:we(-1)},ut("minus",15,2.2)),le,B("button",{"aria-label":"Warmer",onclick:we(1)},ut("plus",15,2.2))),B("button.mini-power",{"aria-label":`${k.name} power`,onclick:Fe=>{Fe.stopPropagation();const Ee=!r.acs[k.id].on;Oe(k,Ee,()=>{t.setAC(k.id,{on:Ee})})}},ut("power",16,2.2)));be.addEventListener("keydown",Fe=>{Fe.key==="Enter"&&Le({kind:"ac",id:k.id})});let Te=null;return{el:be,cfg:k,kind:"ac",update(){const Fe=r.acs[k.id];be.classList.toggle("on",Fe.on),be.classList.toggle("idle",Fe.on&&Fe.idle),be.style.setProperty("--c",jn[Fe.mode]),Te!==Fe.mode&&(Ie.replaceChildren(ut(k.type==="thermostat"?"thermo":Fe.mode,19)),Te=Fe.mode),le.textContent=`${Fe.target}°`,H.textContent=`${Fe.on?Fe.idle?"Idle":_l[Fe.mode]:"Off"} · Room ${Fe.roomTemp.toFixed(Zn?0:1)}°`}}}for(const k of e.acs)z.set(k.id,te(k));const se=new Set(e.lights.filter(k=>bi(k)).map(k=>k.id)),ue=new Set(e.lights.filter(k=>k.plate).map(k=>k.id)),Ce=k=>k.plate?se.has(k.id):k.dumb?se.has(k.poweredBy)&&ue.has(k.poweredBy):!0;for(const k of e.lights)Ce(k)&&z.set(k.id,b(k));function Ne(k){const H=t.lightCfg.get(k);Oe(H,!r.lights[k].on,()=>{a?.lights.get(k)?.bump(),t.toggleLight(k)})}const he=k=>["tv","soundbar"].includes(k?.type)||(k?.link?.id||"").startsWith("media_player."),de=(k,H)=>k?.confirm===!0||he(k)&&k?.confirm!==!1||!H&&k?.confirmOff===!0;function Oe(k,H,le){if(!de(k,H)){le();return}const Ie=()=>{re.classList.add("hidden"),re.replaceChildren()};re.replaceChildren(B("div.confirm-box",B("div.confirm-title",`Turn ${k.name} ${H?"on":"off"}?`),B("div.confirm-actions",B("button.pill",{onclick:Ie},"Cancel"),B("button.pill.primary",{onclick:()=>{Ie(),le()}},H?"Turn on":"Turn off")))),re.classList.remove("hidden");const we=performance.now();re.onclick=be=>{be.target===re&&performance.now()-we>450&&Ie()}}function je(){const k=[];let H=0;const le=we=>{we.el.style.setProperty("--i",H++),k.push(we.el)},Ie=[...e.levels].sort((we,be)=>(be.id===o.level)-(we.id===o.level));for(const we of Ie){const be=k.length;for(const Te of e.rooms){if(Te.level!==we.id||o.room!=="all"&&Te.id!==o.room)continue;const Fe=[...z.values()].filter(Ee=>Ee.cfg.room===Te.id);Fe.length&&(Fe.filter(Ee=>Ee.kind==="ac").forEach(le),Fe.filter(Ee=>Ee.kind==="light").forEach(le))}D&&o.room==="all"&&k.length>be&&k.splice(be,0,B("div.level-label",we.name))}k.length?Zn&&e.lights.some(we=>we.capabilities.length&&en(we))&&k.push(B("div.grid-hint","Touch and hold a light for brightness and colour")):k.push(B("div.group-label","No devices in this room yet")),v.replaceChildren(...k),v.parentElement.scrollTop=0}let Ae=null;function Le(k){o.sheet=k,k.kind==="group"&&p?.show(m.get(k.id),!0),Ae=k.kind==="display"?Be():k.kind==="ac"?J(k.id):k.kind==="group"?An(k.id):x(t.lightCfg.get(k.id))?Pt(k.id):Wi(k.id),clearInterval(_),Ae.live&&(_=setInterval(()=>Ae?.update(),1e3)),I.replaceChildren(...Ae.nodes),P.classList.add("hidden"),I.classList.remove("hidden"),P.inert=!0,I.inert=!1,q.classList.add("detail"),$i(),k.kind!=="display"&&i(k.kind==="ac"?k:{kind:"room",id:t.lightCfg.get(k.kind==="group"?m.get(k.id).members[0]:k.id).room}),ri()}function Qe(){return o.sheet?(clearInterval(_),o.sheet.kind==="group"&&p?.show(m.get(o.sheet.id),!1),o.sheet=null,Ae=null,I.classList.add("hidden"),P.classList.remove("hidden"),P.inert=!1,I.inert=!0,q.classList.remove("detail"),i(o.room==="all"?null:{kind:"room",id:o.room}),ri(),!0):!1}function at(k,H,le){return B("div.sheet-head",B("button.round",{"aria-label":"Back",onclick:Qe},ut("back",19,2.2)),B("div.sheet-title",B("div.sheet-name",k),H),le)}function ht(k){const H=B("span.num"),le=B("div.big",H,B("small",k));let Ie=null;return{el:le,set(we,be){le.classList.toggle("off",be),we!==Ie&&(Ie!==null&&(H.classList.remove("tick-up","tick-down"),H.offsetWidth,H.classList.add(we>Ie?"tick-up":"tick-down")),H.textContent=we,Ie=we)}}}function J(k){const H=t.acCfg.get(k),le=()=>r.acs[k],Ie=Z=>t.setAC(k,Z),we=t.acCfg.get(k),be=B("div.sheet-sub"),Te=B("button.round.power",{"aria-label":"Power",onclick:()=>{const Z=!le().on;Oe(we,Z,()=>{Ie({on:Z})})}},ut("power",21,2.2)),Fe=ht("°C"),Ee=B("button.toggle-chip",{onclick:()=>{Ie({eco:!le().eco})}},ut("leaf",17),"Eco Mode",B("span.switch")),ot=Bo({min:H.min,max:H.max,value:le().target,gradient:SS,labels:[`${H.min}°`,`${H.max}°`],onInput:Z=>Ie({on:!0,target:Z})}),it=()=>t.acFeatures(k),rt=(Z,Q,ee,Pe,ge)=>{const _e=B("div.option-value");let ae=B("span");const xe=B("button.option",{onclick:()=>{xe.classList.add("open"),CM(V,xe,Pe().map(qe=>({label:ee[qe],selected:le()[Z]===qe,icon:le()[Z]===qe?ut("check",16,2.4):null,action:()=>{Ie(Z==="mode"?{on:!0,mode:qe}:{[Z]:qe})}})),{onClose:()=>xe.classList.remove("open")})}},ae,B("span.corner",ut("down",15,2.2)),B("div.option-label",Q),_e);let ve=null;return{el:xe,update(){_e.textContent=ee[le()[Z]];const qe=ge||le().mode;if(ve!==qe){const We=ut(qe,24,1.6);ae.replaceWith(We),ae=We,ve=qe}}}},Dt=rt("mode","Mode",_l,()=>it().modes,null),Ft=rt("fan",Zn?"Fan":"Fan speed",MS,()=>it().fans,"fan"),bt=rt("swing","Airflow",yS,()=>bp,"wind"),Jt=B("div.option-value"),A=B("button.option",{onclick:()=>{Ie({sleep:!le().sleep})}},ut("moon",24,1.6),B("span.corner.dot"),B("div.option-label","Sleep"),Jt),K=B("div.options",Dt.el,Ft.el,A,bt.el);return{nodes:[at(H.name,be,Te),B("div.readout",Fe.el,Ee),B("div.slider-row",B("button.round",{"aria-label":"Cooler",onclick:()=>{Ie({on:!0,target:le().target-1})}},ut("minus",18,2.2)),ot.el,B("button.round",{"aria-label":"Warmer",onclick:()=>{Ie({on:!0,target:le().target+1})}},ut("plus",18,2.2))),K],update(){const Z=le(),Q=it(),ee=[[Dt.el,Q.modes.length>0],[Ft.el,Q.fans.length>0],[A,Q.sleep],[bt.el,Q.swing]];for(const[Pe,ge]of ee)Pe.hidden=!ge;Ee.hidden=!Q.eco,K.style.gridTemplateColumns=`repeat(${ee.filter(([,Pe])=>Pe).length||1}, 1fr)`,Te.classList.toggle("on",Z.on),be.replaceChildren(ut("thermo",14),"Room ",B("b",`${Z.roomTemp.toFixed(1)}°C`),B("span.live",{style:{background:Z.on?jn[Z.mode]:"rgba(255,255,255,.25)",boxShadow:Z.on&&!Z.idle?`0 0 8px ${jn[Z.mode]}`:"none"}})),Fe.set(Z.target,!Z.on),ot.set(Z.target),Ee.classList.toggle("on",Z.eco),Dt.update(),Ft.update(),bt.update(),A.classList.toggle("active",Z.sleep),Jt.textContent=Z.sleep?"On":"Off"}}}function Be(){const k=B("div.sheet-sub"),H=()=>a?a.graphics:Kn();let le=null;const Ie=ae=>{Jd(ae),bc(),a?.setGraphics(ae)&&F("This one takes effect after a refresh (button below)"),_e.update()},we=(ae,xe,ve)=>{const qe=B("div.disp-seg");return{el:qe,draw:()=>qe.replaceChildren(...ae.map(([wt,dt])=>B(`button.pill${xe()===wt?".on":""}`,{onclick:()=>{ve(wt)}},dt)))}},be=(()=>{const ae=B("button.disp-toggle",{onclick:()=>{Ie({maxFps:(H().maxFps||0)>0?0:60})}},B("span.disp-knob"),B("span",B("b","Lock to 60 fps"),B("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:ae,draw:()=>ae.classList.toggle("on",(H().maxFps||0)>0)}})(),Te=(ae,xe,ve)=>{const qe=B("button.disp-toggle",{onclick:()=>{Ie({[ae]:!H()[ae]})}},B("span.disp-knob"),B("span",B("b",xe),ve?B("small",ve):null));return{el:qe,draw:()=>qe.classList.toggle("on",!!H()[ae])}},Fe=we([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],wf,ae=>{xM(ae),_e.update()}),Ee=we([[null,"Whole home"],...[...Ut.keys()].filter(ae=>ae!=="all").map(ae=>[ae,l.get(ae)])],ft,ae=>{Gt(ae),ae&&Tt(),_e.update()}),ot=we([["low","Low power"],["full","Full"],["device","Device default"]],()=>SM()?Object.entries(Zd).find(([,ae])=>Object.entries(ae).every(([xe,ve])=>Kn()[xe]===ve))?.[0]||null:"device",ae=>{const xe=ae==="device"?yM():Jd(Zd[ae]);bc(),a?.setGraphics({...xe})&&F("This one takes effect after a refresh (button below)"),_e.update()}),it=we([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>Kn().pixelRatio,ae=>Ie({pixelRatio:ae})),rt=we([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>Kn().motionPixelRatio>0?Kn().motionPixelRatio:null,ae=>Ie({motionPixelRatio:ae})),Dt=we([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>Kn().sharpFade??0,ae=>Ie({sharpFade:ae})),Ft=we([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>Kn().sunDetail,ae=>Ie({sunDetail:ae})),bt=we([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>Kn().lampShadowCap,ae=>Ie({lampShadowCap:ae})),Jt=we([[0,"Off"],[4,"4×"]],()=>Kn().glowSamples,ae=>Ie({glowSamples:ae})),A=[be,Te("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Te("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Te("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Te("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Te("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],K=[Te("glow","Glow","bloom around lit lamps"),Te("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Te("sunShadows","Sun shadows"),Te("windowLight","Window light","soft daylight beams"),Te("antialias","Smooth edges","MSAA; after a refresh"),Te("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],Z=B("span.disp-fps","—"),Q=B("p.timer-note.disp-note.disp-fault"),ee=B("button.pill",{onclick:async()=>{a&&(ee.disabled=!0,Z.textContent="measuring for 4 s…",le=a.bench?await a.bench(4):{fps:await a.measure(3)},ee.disabled=!1,_e.update())}},ut("activity",14),"Benchmark"),Pe=B("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},ut("rotate",14),"Refresh dashboard (load updates)"),_e={nodes:[at("Display",k,null),B("div.field-label",B("span","Layout")),Fe.el,B("div.field-label",B("span","Room on this device")),Ee.el,B("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),B("div.field-label",B("span","Graphics on this device")),ot.el,B("div.field-label",B("span","Resolution when still (pixels per screen point)")),it.el,B("div.field-label",B("span","Resolution while moving")),rt.el,B("div.field-label",B("span","Sharpen after moving")),Dt.el,B("div.disp-toggles",K.map(ae=>ae.el)),B("div.field-label",B("span","Sun shadow detail")),Ft.el,B("div.field-label",B("span","Performance")),B("div.disp-toggles",A.map(ae=>ae.el)),B("div.field-label",B("span","Lamps casting shadows, at most")),bt.el,B("div.field-label",B("span","Glow smoothing (MSAA; costly on old tablets)")),Jt.el,B("div.disp-row",ee,Z),Q,Pe,B("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const ae=H();Fe.draw(),Ee.draw(),ot.draw(),it.draw(),rt.draw(),Dt.draw(),Ft.draw(),bt.draw(),Jt.draw();for(const qe of[...K,...A])qe.draw();k.replaceChildren(`${ms.gpu||"GPU unknown"} · started ${ms.low?"low power":"full"} (${ms.source})`),Q.hidden=!ae.fault,Q.textContent=ae.fault?`Graphics fallback: ${ae.fault}. Refresh to try again.`:"";const xe=ae.size?`${ae.size[0]}×${ae.size[1]}`:"",ve=le;Z.textContent=ve==null?`drawing ${xe} at ${ae.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${ve.fps} fps`,ve.frameP90!=null?`p90 ${ve.frameP90} ms`:null,ve.calls!=null?`${ve.calls} draws`:null,ve.cpuMed!=null?`CPU ${ve.cpuMed} ms`:null,ve.renderPixelRatio?`while moving at ${ve.renderPixelRatio}× (${xe})`:`${xe} at ${ae.drawnPixelRatio}×`,ve.fastShaders?`fast shaders ${Object.values(ve.fastShaders).filter(Boolean).length}/${Object.keys(ve.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return _e}const pe={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},ke=k=>k?.tvColour?{...k.tvColour}:{...pe},$e=k=>k?.tvColour?e.lights.find(H=>H.id===k.tvColour.light&&H.follow):e.lights.find(H=>H.follow),Me=()=>e.lights.filter(k=>(k.capabilities||[]).includes("color")&&k.link?.service==="homeassistant"&&String(k.link.id||"").startsWith("light.")),Ye=k=>!!tn(`script.lamp_step_${String(k).split(".")[1]}`)||/KAJPLATS/i.test(vu(k));function Ze(k){let H=!1;for(const le of e.lights){if(le.type!=="tv")continue;const Ie=$e(le),we=tn(ke(le).target)?.state;if(!(!Ie||!we)){if(we===k.link?.id)return Ie.follow;Ie.id===k.id&&(H=!0)}}return H?null:k.follow||null}function Ht(k){const H=ke(k);if(!tn(H.interval)&&!tn(H.band))return null;const le=$e(k),Ie=(ge,_e)=>Pi("input_number","set_value",{value:_e},ge).catch(ae=>F(ae.message||String(ae))),we=ge=>e.lights.find(_e=>_e.link?.id===ge)?.name||tn(ge)?.attributes?.friendly_name||ge,be=()=>tn(H.target)?tn(H.target).state:null,Te=B("b"),Fe=le?B("button.disp-toggle",{onclick:ge=>{ge.currentTarget.classList.toggle("on"),Pi("input_boolean","toggle",{},le.follow).catch(_e=>F(_e.message||String(_e)))}},B("span.disp-knob"),B("span",Te,B("small","takes the colour of the top of the screen"))):null,Ee=async ge=>{const _e=tn(H.target)?.attributes?.options||[];try{_e.includes(ge)||await Pi("input_select","set_options",{options:[..._e,ge]},H.target),await Pi("input_select","select_option",{option:ge},H.target)}catch(ae){F(ae.message||String(ae))}},ot=B("div.field-label",B("span","Light that follows")),it=B("div.tv-target");let rt=null;const Dt=()=>{const ge=be();ot.style.display=it.style.display=ge==null?"none":"";const _e=Me(),ae=JSON.stringify([ge,_e.map(ve=>[ve.id,ve.name])]);if(ge==null||ae===rt)return;rt=ae;const xe=_e.filter((ve,qe)=>_e.findIndex(We=>We.link.id===ve.link.id)===qe).map(ve=>[ve.link.id,ve.name]);if(xe.some(([ve])=>ve===ge)||xe.push([ge,we(ge)]),xe.length<=4)it.replaceChildren(B("div.disp-seg",...xe.map(([ve,qe])=>B(`button.pill${ve===ge?".on":""}`,{onclick:()=>{Ee(ve)}},qe))));else{const ve=B("select.media-select",{"aria-label":"Light that follows",onchange:()=>Ee(ve.value)},...xe.map(([qe,We])=>B("option",{value:qe},We)));ve.value=ge,it.replaceChildren(ve)}},Ft=(ge,_e)=>{const ae=B("div.disp-seg");let xe=null;return{row:ae,draw:()=>{const qe=Number(tn(ge)?.state);qe!==xe&&(xe=qe,ae.replaceChildren(..._e.map(([We,wt])=>B(`button.pill${qe===We?".on":""}`,{onclick:()=>{Ie(ge,We)}},wt))))}}},bt=Ft(H.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Jt=Ft(H.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),A=Ft(H.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),K=B("div.field-label",B("span","Fade")),Z=B("p.timer-note","This lamp can’t fade; steps only."),Q=B("span"),ee=B("span");return{el:B("div.tv-colour",Fe,ot,it,B("div.field-label",B("span","Colour sampled every"),Q),bt.row,B("div.field-label",B("span","Top band of the picture"),ee),Jt.row,B("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){Fe?.classList.toggle("on",tn(le.follow)?.state==="on");const ge=be();Fe&&(Te.textContent=`${ge?we(ge):le.name} follows the picture`),Dt();const _e=!!(ge&&tn(H.fade)),ae=_e&&!Ye(ge);K.style.display=A.row.style.display=ae?"":"none",Z.style.display=_e&&!ae?"":"none",_e&&!ae&&(Z.textContent=/KAJPLATS/i.test(vu(ge))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ae&&A.draw(),bt.draw(),Jt.draw();const xe=Number(tn(H.interval)?.state),ve=Number(tn(H.band)?.state);Q.textContent=Number.isFinite(xe)?xe===0?"as fast as it can":`${xe} s + sampling`:"—",ee.textContent=Number.isFinite(ve)?`top ${ve} %`:"—"}}}function Pt(k){const H=t.lightCfg.get(k),le=H.link.id,Ie=()=>tn(le),we=(dt,lt)=>Qr(le,dt,lt).catch(pt=>F(`${H.name}: ${pt.message||pt.code||pt}`)),be=B("div.sheet-sub"),Te=B("button.round.power",{"aria-label":"Power",onclick:()=>Ne(k)},ut("power",21,2.2)),Fe=ht("%"),Ee=[at(H.name,be,Te),B("div.readout",Fe.el)];let ot=0;const it=Bo({min:0,max:100,value:Math.round((Ie()?.attributes?.volume_level??0)*100),gradient:ch,detent:5,onInput:dt=>{ot=Date.now(),Fe.set(dt,!1),clearTimeout(it.t),it.t=setTimeout(()=>we("volume_set",{volume_level:dt/100}),150)}}),rt=B("button.round",{"aria-label":"Mute",onclick:()=>{we("volume_mute",{is_volume_muted:!Ie()?.attributes?.is_volume_muted})}},ut("speaker",18)),Dt=B("div.slider-row",rt,it.el,B("button.round",{"aria-label":"Louder",onclick:()=>{we("volume_up")}},ut("plus",18))),Ft=B("div.media-transport",B("button.round",{"aria-label":"Previous",onclick:()=>we("media_previous_track")},ut("skipBack",18,2.2)),B("button.round.play",{"aria-label":"Play or pause",onclick:()=>{we("media_play_pause")}},ut("play",20,2.2)),B("button.round",{"aria-label":"Next",onclick:()=>we("media_next_track")},ut("skipFwd",18,2.2))),bt=Ft.children[1],Jt=B("select.media-select",{onchange:()=>we("select_source",{source:Jt.value})}),A=B("select.media-select",{onchange:()=>we("select_sound_mode",{sound_mode:A.value})}),K=B("label.media-field",B("span","Input"),Jt),Z=B("label.media-field",B("span","Sound mode"),A),Q=B("div.sheet-note");let ee=null,Pe=null,ge=null,_e=null,ae=null,xe=null;if(H.remote||H.volumeScript){const dt=st=>Pi("remote","send_command",{command:st},H.remote).catch(yt=>F(`Remote: ${yt.message||yt.code||yt}`)),lt=st=>(H.volumeScript?Pi("script",H.volumeScript.replace(/^script\./,""),{steps:st}):Qr(le,st>0?"volume_up":"volume_down")).catch(yt=>F(`Volume: ${yt.message||yt.code||yt}`)),pt=(st,yt,an,kt="")=>{let zn=0;const Un=()=>{clearInterval(zn),zn=0};return B(`button.round${kt}`,{"aria-label":st,onpointerdown:mi=>{mi.preventDefault(),an(),Un(),zn=setInterval(an,260)},onpointerup:Un,onpointerleave:Un,onpointercancel:Un,oncontextmenu:mi=>mi.preventDefault()},yt)},Vt=(st,yt,an,kt="")=>B(`button.round${kt}`,{"aria-label":st,onclick:()=>{an()}},yt);Pe=H.volumeScript?e.lights.find(st=>st.type==="soundbar"&&st.room===H.room&&st.link?.service==="homeassistant"&&st.link.id.startsWith("media_player."))?.link.id||null:le;const Re=Pe;ge=B("div.vol-track",B("i.vol-fill")),_e=B("span.vol-pct",""),ae=B("button.vol-mute",{"aria-label":"Mute",onclick:()=>{Re&&Qr(Re,"volume_mute",{is_volume_muted:!tn(Re)?.attributes?.is_volume_muted}).catch(st=>F(`Mute: ${st.message||st.code||st}`))}},ut("volume",20,2));let It=null;const mt=st=>{const yt=ge.getBoundingClientRect();return Bn(1-(st.clientY-yt.top)/yt.height,0,1)},rn=st=>{ot=Date.now(),ge.style.setProperty("--v",String(st)),_e.textContent=`${Math.round(st*100)}%`};ge.addEventListener("pointerdown",st=>{!Re||tn(Re)?.attributes?.volume_level==null||(st.preventDefault(),ge.setPointerCapture(st.pointerId),It=!0,rn(mt(st)))}),ge.addEventListener("pointermove",st=>{It&&rn(mt(st))});const nn=st=>{if(!It)return;It=null;const yt=mt(st);rn(yt),Qr(Re,"volume_set",{volume_level:Math.round(yt*100)/100}).catch(an=>F(`Volume: ${an.message||an.code||an}`))};ge.addEventListener("pointerup",nn),ge.addEventListener("pointercancel",()=>{It=null});const vn=H.remote?B("div.dpad-ring",pt("Up",ut("up",26,2.4),()=>dt("DPAD_UP"),".arrow.up"),pt("Left",ut("back",26,2.4),()=>dt("DPAD_LEFT"),".arrow.left"),pt("Right",ut("next",26,2.4),()=>dt("DPAD_RIGHT"),".arrow.right"),pt("Down",ut("down",26,2.4),()=>dt("DPAD_DOWN"),".arrow.down"),Vt("OK",B("span","OK"),()=>dt("DPAD_CENTER"),".ok")):null;xe=H.remote?Vt("Play or pause",ut("play",20,2.2),()=>dt("MEDIA_PLAY_PAUSE")):null;const oi=H.remote?B("div.remote-keys",Vt("Back",ut("undo",20,2.2),()=>dt("BACK")),Vt("Home",ut("home",20,2),()=>dt("HOME")),xe):null;ee=B("div.remote-body",B("div.remote-main",vn,oi),B("div.vol-pill",ae,pt("Volume up",ut("plus",20,2.4),()=>lt(1),".vol-key"),ge,pt("Volume down",ut("minus",20,2.4),()=>lt(-1),".vol-key"),_e))}const ve=H.type==="tv"?Ht(H):null,qe=B("div.field-label",B("span","Volume")),We=B("div.field-label",B("span","Playback"));Ee.push(...ee?[B("div.field-label",B("span","Remote")),ee]:[],qe,Dt,We,Ft,...ve?[B("div.field-label",B("span","Backlight from the picture")),ve.el]:[],K,Z,Q);const wt=(dt,lt,pt)=>{const Vt=JSON.stringify(lt);dt.dataset.key!==Vt&&(dt.dataset.key=Vt,dt.replaceChildren(...lt.map(Re=>B("option",{value:Re},Re)))),pt!=null&&document.activeElement!==dt&&(dt.value=pt)};return{nodes:Ee,live:!0,update(){const dt=Ie(),lt=dt?.attributes||{},pt=r.lights[k].on;Te.classList.toggle("on",pt);const Vt=[lt.app_name,lt.media_title].filter(Boolean).join(" · ");be.replaceChildren(l.get(H.room)," · ",B("b",dt?dt.state==="unavailable"?"Offline":dt.state[0].toUpperCase()+dt.state.slice(1):"Not found"),Vt?` · ${Vt}`:"");const It=lt.volume_level!=null&&!H.volumeScript&&!ee;Dt.style.display=qe.style.display=It?"":"none",It&&Date.now()-ot>2500&&(it.set(Math.round(lt.volume_level*100)),Fe.set(Math.round(lt.volume_level*100),!pt||lt.is_volume_muted)),It||Fe.set(pt?100:0,!pt),Ee[1].style.display=ee?"none":"",rt.classList.toggle("on",!!lt.is_volume_muted);const mt=dt?.state==="playing";bt.replaceChildren(ut(mt?"pause":"play",20,2.2)),xe?.replaceChildren(ut(mt?"pause":"play",20,2.2));const rn=["playing","paused","buffering"].includes(dt?.state)||!!lt.media_title;if(We.style.display=Ft.style.display=rn?"":"none",ge){const nn=Pe?tn(Pe)?.attributes||{}:{},vn=nn.volume_level!=null;ge.classList.toggle("unknown",!vn),vn&&Date.now()-ot>2500&&(ge.style.setProperty("--v",String(nn.volume_level)),_e.textContent=nn.is_volume_muted?"muted":`${Math.round(nn.volume_level*100)}%`),vn||(_e.textContent=""),ae.replaceChildren(ut(nn.is_volume_muted?"muted":"volume",20,2)),ae.classList.toggle("on",!!nn.is_volume_muted)}K.style.display=Array.isArray(lt.source_list)&&lt.source_list.length?"":"none",Array.isArray(lt.source_list)&&wt(Jt,lt.source_list,lt.source),Z.style.display=Array.isArray(lt.sound_mode_list)&&lt.sound_mode_list.length?"":"none",Array.isArray(lt.sound_mode_list)&&wt(A,lt.sound_mode_list,lt.sound_mode),Q.textContent=dt?`${le}${lt.source?` · input ${lt.source}`:""}`:`${le} is not in Home Assistant right now`,ve?.update()}}}function An(k){const H=m.get(k),le=H.members.filter(be=>r.lights[be]),Ie=[...new Set(le.flatMap(be=>t.lightCfg.get(be).capabilities))],we=()=>r.lights[le.find(be=>r.lights[be].on)||le[0]];return Wi(le[0],{name:H.name,caps:Ie,s:we,set:be=>{for(const Te of le)t.setLight(Te,be)},toggle:()=>{const be=!le.some(Te=>r.lights[Te].on);h(H,be)},sub:()=>{const be=le.filter(Te=>r.lights[Te].on).length;return[`Group · ${le.length} lamps`," · ",B("b",be?`${be} on`:"Off")]}})}function _n(k){const H=c.get(k);if(!H)return null;const le=B("span.timer-text"),Ie=B("i"),we=(it,rt,Dt,Ft)=>Pi(it,rt,Dt,Ft).catch(bt=>F(bt.message||String(bt))),be=[B("div.timer-line",ut("clock",15,2.2),le),B("div.timer-bar",Ie)];let Te=null,Fe=null;const Ee=H.tplink;if(Ee?.enabled||Ee?.minutes){const it=[];if(Ee.enabled&&(Te=B("button.disp-toggle.timer-auto",{onclick:()=>{we("switch","toggle",{},Ee.enabled)}},B("span.disp-knob"),B("span",B("b","Auto-off"),B("small","the plug switches itself off after a while"))),it.push(Te)),Ee.minutes){Fe=B("span.timer-mins");const rt=Dt=>()=>{const Ft=tn(Ee.minutes),bt=Ft?.attributes||{},Jt=Math.min(bt.max??1440,Math.max(bt.min??1,(Number(Ft?.state)||0)+Dt));we("number","set_value",{value:Jt},Ee.minutes)};it.push(B("div.timer-step",B("button.round",{"aria-label":"15 minutes less",onclick:rt(-15)},ut("minus",16,2.4)),Fe,B("button.round",{"aria-label":"15 minutes more",onclick:rt(15)},ut("plus",16,2.4))))}be.push(...it)}if(H.countdown){const it=()=>tn(H.countdown),rt=()=>({s:1,sec:1,min:60,h:3600})[it()?.attributes?.unit_of_measurement]||1,Dt=Ft=>()=>{we("number","set_value",{value:Math.round(Ft/rt())},H.countdown)};be.push(B("div.timer-pills",B("span.timer-pre","Turn off in"),B("button.pill",{onclick:Dt(1800)},"30 min"),B("button.pill",{onclick:Dt(3600)},"1 h"),B("button.pill",{onclick:Dt(2*3600)},"2 h"),B("button.pill",{onclick:Dt(0)},"Cancel")))}for(const it of H.autos)be.push(B("p.timer-note",`“${it.name}” switches it off ${rl(it.delay)} after it comes on.`));const ot=B("div.timer-box",...be);return{el:ot,update(){const it=f.get(k);if(ot.classList.toggle("running",!!it),it)le.replaceChildren("Turns off in ",B("b",N1(it.left)),B("span.timer-how",` · ${it.how}`)),Ie.style.width=`${Math.max(0,Math.min(100,it.left/it.total*100))}%`;else{const rt=Ee?.enabled?tn(Ee.enabled)?.state==="on":!!Ee,Dt=Number(tn(Ee?.minutes)?.state);le.replaceChildren(Ee&&rt&&Dt>0?`Auto-off ${rl(Dt*60)} after it comes on`:H.autos.length?"Switched off by an automation after a while":Ee&&!rt?"Auto-off is off":"No timer running"),Ie.style.width="0%"}if(Te?.classList.toggle("on",tn(Ee.enabled)?.state==="on"),Fe){const rt=Number(tn(Ee.minutes)?.state);Fe.textContent=Number.isFinite(rt)?`after ${rl(rt*60)}`:"—"}}}}function Wi(k,H=null){const le=H?{...t.lightCfg.get(k),name:H.name,capabilities:H.caps}:t.lightCfg.get(k),Ie=H?H.s:()=>r.lights[k],we=H?H.set:Z=>t.setLight(k,Z),be=le.capabilities,Te=B("div.sheet-sub"),Fe=B("button.round.power",{"aria-label":"Power",onclick:()=>H?H.toggle():Ne(k)},ut("power",21,2.2)),Ee=ht("%"),ot=[at(le.name,Te,Fe),B("div.readout",Ee.el)],it={};be.includes("brightness")&&(it.brightness=Bo({min:5,max:100,value:Math.round(Ie().brightness*100),gradient:ch,detent:5,onInput:Z=>we({on:!0,brightness:Z/100})}),ot.push(B("div.slider-row",B("button.round",{"aria-label":"Dimmer",onclick:()=>{we({on:!0,brightness:Ie().brightness-.1})}},ut("dim",18)),it.brightness.el,B("button.round",{"aria-label":"Brighter",onclick:()=>{we({on:!0,brightness:Ie().brightness+.1})}},ut("bright",18)))));let rt=null;be.includes("temp")&&(rt=B("span"),it.temp=Bo({min:2200,max:6500,step:100,value:Ie().temp,gradient:bS,compact:!0,detent:500,onInput:Z=>we({on:!0,temp:Z})}),ot.push(B("div.field-label",B("span","Colour temperature"),rt),B("div.slider-row",it.temp.el)));let Dt=null;const Ft=H?null:Ze(le);Ft&&(Dt=B("button.disp-toggle.follow",{onclick:()=>{Dt.classList.toggle("on"),Pi("input_boolean","toggle",{},Ft).catch(Z=>F(Z.message||String(Z)))}},B("span.disp-knob"),B("span",B("b",le.followLabel||"Follow the TV picture"),B("small","its colour comes from the top of the TV screen"))),ot.push(Dt));const bt=H?null:_n(k);bt&&ot.push(bt.el);let Jt=[],A=null,K=null;return be.includes("color")?(K=B("span"),A=PM({value:Ie().color,onInput:Z=>we({on:!0,color:Z})}),Jt=lh.map(Z=>B("button.swatch",{"aria-label":`Colour ${Z}`,vars:{"--sw":Z},onclick:()=>{we({on:!0,color:Z})}})),ot.push(B("div.field-label",B("span","Colour"),K),A.el,B("div.swatches",Jt))):ot.push(B("div.sheet-note",ut(le.type,20),`${l.get(le.room)} · drag across a light tile to dim it, or ${Zn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:ot,live:!!Dt,update(){const Z=Ie();Fe.classList.toggle("on",Z.on),Dt&&Dt.classList.toggle("on",tn(Ft)?.state==="on"),bt?.update(),H?Te.replaceChildren(...H.sub()):Te.replaceChildren(l.get(le.room)," · ",B("b",Z.on?"On":"Off")),Ee.set(be.includes("brightness")?Math.round(Z.brightness*100):Z.on?100:0,!Z.on),it.brightness?.set(Math.round(Z.brightness*100)),it.temp?.set(Z.temp),rt&&(rt.textContent=Z.color?"—":`${Z.temp} K`),Jt.forEach((Q,ee)=>Q.classList.toggle("selected",Z.color?.toLowerCase()===lh[ee])),A?.set(Z.color),K&&(K.textContent=Z.color?Z.color.toUpperCase():"White")}}}function $i(){T.classList.remove("show")}function ys(k){if(!k){$i();return}let H,le,Ie,we;if(k.kind==="light"){const be=t.lightCfg.get(k.id),Te=r.lights[k.id];H=be.name,le=Ml(be,Te),Ie=Te.on,we=xl(Yo(Te,us))}else if(k.kind==="group"){const be=m.get(k.id);if(!be){$i();return}const Te=be.members.filter(Fe=>r.lights[Fe]?.on).length;H=be.name,le=`${Te}/${be.members.length} on · hold for controls`,Ie=Te>0,we=be.color||"#7fb0ff"}else{const be=t.acCfg.get(k.id),Te=r.acs[k.id];H=be.name,le=Te.on?`${Te.idle?"Idle":_l[Te.mode]} ${Te.target}°`:"Off",Ie=Te.on&&!Te.idle,we=jn[Te.mode]}T.replaceChildren(B("i.dot"),H,B("span",le)),T.classList.toggle("on",Ie),T.style.setProperty("--dot",we),T.style.left=`${Bn(k.x,70,q.clientWidth-70)}px`,T.style.top=`${Math.max(64,k.y)}px`,T.classList.add("show")}function Xi(){if(o.sheet?.kind==="ac"){const le=r.acs[o.sheet.id];return le.on?le.mode==="cool"||le.mode==="heat"||le.mode==="auto"?wS(le.target,t.acCfg.get(o.sheet.id)):new Je(jn[le.mode]).multiplyScalar(.38):vl.clone().multiplyScalar(.8)}const k=new Je(0,0,0);let H=0;for(const le of e.lights){const Ie=r.lights[le.id];if(!Ie.on)continue;const we=le.capabilities.includes("brightness")?Ie.brightness:1;Yo(Ie,us),k.r+=us.r*we,k.g+=us.g*we,k.b+=us.b*we,H+=we}return H?(k.multiplyScalar(.42/H),vl.clone().lerp(k,Bn(H/3.5,.25,.8))):vl.clone()}function ri(){const k=u.map(Fe=>r.lights[Fe.id]),H=k.filter(Fe=>Fe.on).length,le=Object.values(r.acs).filter(Fe=>Fe.on),Ie=H>0||le.length>0;C.replaceChildren(B("span.hs-count",B("span.live",{style:Ie?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),B("b",`${H} of ${k.length}`)),B("span.hs-label",`lights on${le.length?` · AC ${le[0].target}°`:""}`)),O.hidden=!Rt();for(const[Fe,Ee]of ye)Ee.classList.toggle("active",t.sceneActive(Fe));for(const[Fe,{b:Ee,count:ot}]of Ut){Ee.classList.toggle("active",o.room===Fe);const it=u.filter(rt=>(Fe==="all"||rt.room===Fe)&&r.lights[rt.id].on).length;ot.textContent=it,ot.classList.toggle("zero",it===0||Fe==="all")}for(const[Fe,{b:Ee,count:ot}]of De){Ee.classList.toggle("active",o.level===Fe),Ee.setAttribute("aria-pressed",String(o.level===Fe));const it=u.filter(rt=>rt.level===Fe&&r.lights[rt.id].on).length;ot.textContent=it,ot.classList.toggle("zero",it===0)}const we=u.filter(en),be=we.filter(Fe=>r.lights[Fe.id].on).length;y.replaceChildren(B("b",o.room==="all"?"Whole home":l.get(o.room)),` · ${be} of ${we.length} on`);for(const Fe of z.values())Fe.update();for(const Fe of d)Fe();Ae?.update();const Te=xl(Xi());q.style.setProperty("--mood",Te)}return t.on(()=>ri()),window.addEventListener("keydown",k=>{k.key==="Escape"&&!Qe()&&s(null,"escape")}),je(),ri(),{canvas:E,card:q,attach(k){a=k,q.classList.remove("booting"),Bt(k.level),Tt()},setTimerSources(k){c=k;for(const H of k.keys())z.get(H)?.update()},setTimers(k){const H=new Set([...f.keys(),...k.keys()]);f=k;for(const le of H)z.get(le)?.update();o.sheet?.kind==="light"&&(H.has(o.sheet.id)||c.has(o.sheet.id))&&Ae?.update()},levelShown:Bt,viewMoved(k){Xe.classList.toggle("show",k)},showTooltip:ys,openSheet:Le,closeSheet:Qe,selectRoom:Mt,toggleLight:Ne,get room(){return o.room},setNotch(k){q.style.setProperty("--notch-x",`${k}px`)},setAgentLive(k){N.hidden=!k},relayout(){q.classList.remove("relayout"),q.offsetWidth,q.classList.add("relayout"),clearTimeout(q.relayoutTimer),q.relayoutTimer=setTimeout(()=>q.classList.remove("relayout"),600)},setGroups(k,H){d.length=0,p=H,m=new Map(k.map(le=>[le.id,le])),W.replaceChildren(...k.map(le=>{const Ie=B("span.group-dot",{style:{background:le.color}}),we=B("span.group-n");let be=0,Te=!1;const Fe=B("button.group",{title:`${le.name}: ${le.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Te){Te=!1;return}const Ee=!le.members.some(ot=>r.lights[ot]?.on);h(le,Ee),H.show(le,!0),setTimeout(()=>H.show(le,!1),1600)},onpointerdown:()=>{Te=!1,be=setTimeout(()=>{Te=!0,Le({kind:"group",id:le.id})},450)},onpointerup:()=>clearTimeout(be),onpointercancel:()=>clearTimeout(be),onpointerenter:()=>H.show(le,!0),onpointerleave:()=>{clearTimeout(be),o.sheet?.id!==le.id&&H.show(le,!1)},oncontextmenu:Ee=>Ee.preventDefault()},Ie,B("span.group-name",le.name),we);return d.push(()=>{const Ee=le.members.filter(ot=>r.lights[ot]?.on).length;Fe.classList.toggle("on",Ee>0),we.textContent=`${Ee}/${le.members.length}`}),Fe})),W.style.display=k.length?"":"none",ri()},confirmPower:Oe,setKioskIcon(k){w.replaceChildren(ut(k?"minimize":"maximize",17))},choose(k,H,le,{onHover:Ie=()=>{}}={}){const we=q.getBoundingClientRect(),be=H.x-we.left,Te=H.y-we.top,Fe=k.length,Ee=Fe<=2?62:Fe<=4?74:88,ot=()=>{ie.classList.add("hidden"),ie.replaceChildren(),Ie(null)},it=k.slice(0,8).map((rt,Dt)=>{const Ft=rt.kind==="ac"?t.acCfg.get(rt.id):t.lightCfg.get(rt.id),bt=-Math.PI/2+Dt*2*Math.PI/Math.min(Fe,8),Jt=rt.kind==="ac"?r.acs[rt.id]?.on:r.lights[rt.id]?.on,A=(Ft?.name||rt.id).length>16?`${(Ft?.name||rt.id).slice(0,15)}…`:Ft?.name||rt.id;return B(`button.ring-item${Jt?".on":""}`,{style:{left:`${be+Math.cos(bt)*Ee}px`,top:`${Te+Math.sin(bt)*Ee}px`},onclick:K=>{K.stopPropagation(),ot(),le(rt)},onpointerenter:()=>Ie(rt),onpointerleave:()=>Ie(null)},B("span.ring-icon",ut(rt.kind==="ac"?Ft?.type==="thermostat"?"thermo":"ac":Ft?.type||"bulb",17)),B("span.ring-name",A))});ie.replaceChildren(B("div.ring-dot",{style:{left:`${be}px`,top:`${Te}px`}}),...it),ie.classList.remove("hidden"),ie.onpointerdown=rt=>{rt.target===ie&&ot()}},toast:F,anchorMenu:V}}const Tc=["sun","sofa","film","moon","door","bed","tv","sparkles"],Ac=["north","south","east","west"],TS=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],uh=["id","name","room","type","pos","y","rot","length","capabilities","color"],dh=["id","name","room","wall","pos","y","min","max"];class Df extends Error{}const gt=n=>{throw new Df(n)},Oi=n=>typeof n=="number"&&Number.isFinite(n),ca=n=>Array.isArray(n)&&n.length===2&&n.every(Oi),yi=n=>Math.round(n*100)/100,Nr=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function AS(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(Br.some(s=>i[s])){for(const s of Br)delete i[s];i.linked=!0}return e}function CS(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,Nr(s,Br)]));for(const s of n[t]||[]){delete s.linked;for(const r of Br)delete s[r];Object.assign(s,i.get(s.id)||{})}}return n}function Ko(n,e){(!n||typeof n!="object")&&gt(`${e}: a furniture item must be an object`),aa.includes(n.type)||gt(`${e}: unknown furniture type "${n.type}". Use one of: ${aa.join(", ")}`),ca(n.pos)||gt(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=Nr(n,TS);t.pos=t.pos.map(yi),t.rot!=null&&(Oi(t.rot)||gt(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(Oi(t[i])&&t[i]>.1&&t[i]<12)&&gt(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(ca(t.size)&&t.size.every(i=>i>.1&&i<15))&&gt(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&gt(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&gt(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function Fr(n,[e,t],i){const s=Lc(n)[0].id;return(n.rooms||[]).find(r=>(i==null||(r.level??s)===i)&&e>=r.rect[0]-.01&&e<=r.rect[0]+r.rect[2]+.01&&t>=r.rect[1]-.01&&t<=r.rect[1]+r.rect[3]+.01)}const Cc=(n,e)=>e?.level??Lc(n)[0].id,yl=(n,e,t)=>Cc(n,e)===Cc(n,t);function cs(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&gt(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function hh(n,e){return Array.isArray(n)&&n.length===4&&n.every(Oi)&&n[2]>.3&&n[3]>.3||gt(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(yi)}function RS(n,e){(!Array.isArray(e)||!e.length)&&gt('"operations" must be a non-empty list');const t=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])t[c]=t[c]||[];const i=t.furniture.length,s=t.openings.length,r=new Set,o=new Set,a=[],l=[],u=(c,f)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&gt(`${f}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),r.has(c.index)&&gt(`${f}: furniture #${c.index} is already removed in this edit`),c.index);return e.forEach((c,f)=>{const d=`Operation ${f+1} (${c?.op})`;switch((!c||typeof c!="object")&&gt(`Operation ${f+1} must be an object`),c.op){case"set_home":{c.name!=null&&(t.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(Oi(c.outdoorTemp)||gt(`${d}: outdoorTemp must be a number`),t.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(Oi(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||gt(`${d}: wallHeight must be 1.8–6 m`),t.wallHeight=c.wallHeight),c.camera!=null&&(t.camera={...t.camera,...Nr(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&gt(`${d}: "id" must be a short word like "office"`),t.rooms.some(_=>_.id===c.id)&&gt(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!Tr.includes(c.floor)&&gt(`${d}: "floor" must be one of ${Tr.join(", ")}`);const h={id:c.id,name:String(c.name||c.id),rect:hh(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(h.level=String(c.level)),t.rooms.push(h),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const h=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&gt(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const x of["rooms","furniture","openings"])for(const p of t[x])p.level??="ground"}let _=t.levels.find(x=>x.id===c.id);h&&_&&gt(`${d}: a floor "${c.id}" already exists`),!h&&!_&&gt(`${d}: there is no floor "${c.id}". Floors: ${t.levels.map(x=>x.id).join(", ")}`),h&&(_={id:c.id,name:String(c.name||c.id)},c.below?t.levels.unshift(_):t.levels.push(_)),c.name!=null&&(_.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(Oi(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||gt(`${d}: wallHeight must be 1.8–6 m`),_.wallHeight=c.wallHeight),l.push(`${h?"added":"changed"} floor ${_.name}`);break}case"update_room":{const h=t.rooms[cs(t.rooms,c.id,"room")];if(c.name!=null&&(h.name=String(c.name)),c.rect!=null){const _=hh(c.rect,d),[x,p]=[_[0]-h.rect[0],_[1]-h.rect[1]];if(c.moveContents!==!1&&(x||p)){const m=S=>Fr({rooms:[h]},S);for(const S of t.furniture)yl(t,S,h)&&m(S.pos)&&(S.pos=[yi(S.pos[0]+x),yi(S.pos[1]+p)]);for(const S of[...t.lights,...t.acs])S.room===h.id&&(S.pos=[yi(S.pos[0]+x),yi(S.pos[1]+p)])}h.rect=_}c.floor!=null&&(Tr.includes(c.floor)||gt(`${d}: "floor" must be one of ${Tr.join(", ")}`),h.floor=c.floor),l.push(`updated room ${h.name}`);break}case"remove_room":{const h=cs(t.rooms,c.id,"room");[...t.lights,...t.acs].filter(p=>p.room===c.id).some(bi)&&gt(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const x=t.rooms[h];t.furniture.forEach((p,m)=>{m<i&&yl(t,p,x)&&Fr({rooms:[x]},p.pos)&&r.add(m)}),t.lights=t.lights.filter(p=>p.room!==c.id),t.acs=t.acs.filter(p=>p.room!==c.id),t.rooms.splice(h,1),l.push(`removed room ${x.name}`);break}case"furnish_room":{const h=t.rooms[cs(t.rooms,c.room,"room")];Array.isArray(c.items)||gt(`${d}: "items" must be a list of furniture`),t.furniture.forEach((_,x)=>{x<i&&Array.isArray(_.pos)&&yl(t,_,h)&&Fr({rooms:[h]},_.pos)?.id===h.id&&r.add(x)}),c.items.forEach((_,x)=>a.push(Ko(h.level&&!_?.level?{..._,level:h.level}:_,`${d}, item ${x+1}`))),l.push(`refurnished ${h.name} (${c.items.length} pieces)`);break}case"add_furniture":{const h=c.items||[c.item];h.forEach((_,x)=>a.push(Ko(_,`${d}, item ${x+1}`))),l.push(`added ${h.map(_=>_.type).join(", ")}`);break}case"update_furniture":{const h=u(c,d);t.furniture[h]=Ko({...t.furniture[h],...c.set||{}},d),l.push(`changed ${t.furniture[h].type} #${h}`);break}case"remove_furniture":{const h=u(c,d);r.add(h),l.push(`removed ${t.furniture[h].type} #${h}`);break}case"add_opening":{const h=c.type||"door";["door","window","open"].includes(h)||gt(`${d}: "type" must be door, window or open`),(!ca(c.from)||!ca(c.to))&&gt(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&gt(`${d}: an opening must be horizontal or vertical`);const _={type:h,from:c.from.map(yi),to:c.to.map(yi)};c.level!=null&&(_.level=String(c.level)),h==="window"&&(Oi(c.sill)&&(_.sill=c.sill),Oi(c.head)&&(_.head=c.head)),t.openings.push(_),l.push(`added a ${h}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&gt(`${d}: "index" must be 0–${s-1}`),o.add(c.index),l.push(`removed ${t.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const h=c.op==="add_light",_=h?t.lights:t.acs,x=Nr(c,h?uh:dh);(typeof x.id!="string"||!x.id)&&gt(`${d}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(p=>p.id===x.id)&&gt(`${d}: id "${x.id}" is taken`),h&&!Pl.includes(x.type)&&gt(`${d}: "type" must be one of ${Pl.join(", ")}`),!h&&!Ac.includes(x.wall)&&gt(`${d}: "wall" must be one of ${Ac.join(", ")}`),_.push(x),l.push(`added ${h?"light":"AC"} ${x.name||x.id}`);break}case"update_light":case"update_ac":{const h=c.op==="update_light",_=h?t.lights:t.acs,x=cs(_,c.id,h?"light":"AC"),p=Nr(c.set,(h?uh:dh).filter(m=>m!=="id"));(Br.some(m=>c.set?.[m])||c.set?.linked!=null)&&gt(`${d}: links to real devices are made in the editor, not here`),Object.assign(_[x],p),l.push(`changed ${_[x].name||_[x].id}`);break}case"remove_light":case"remove_ac":{const h=c.op==="remove_light",_=h?t.lights:t.acs,x=cs(_,c.id,h?"light":"AC");bi(_[x])&&gt(`${d}: "${_[x].name}" is a real device; unlink it in the editor before removing it`);const[p]=_.splice(x,1);for(const m of t.scenes)delete m[h?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const h=c.op==="add_scene",_=h?c:{...t.scenes[cs(t.scenes,c.id,"scene")],...c.set||{}};h&&t.scenes.some(p=>p.id===c.id)&&gt(`${d}: a scene "${c.id}" already exists`),(typeof _.id!="string"||!_.id)&&gt(`${d}: "id" is required`),_.icon!=null&&!Tc.includes(_.icon)&&gt(`${d}: "icon" must be one of ${Tc.join(", ")}`);const x={id:_.id,name:String(_.name||_.id),icon:_.icon||"sparkles",lights:_.lights||{},acs:_.acs||{}};for(const[p,m]of Object.entries(x.lights))p!=="*"&&!t.lights.some(S=>S.id===p)&&gt(`${d}: unknown light "${p}"`),m.brightness!=null&&!(m.brightness>0&&m.brightness<=1)&&gt(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(x.acs))p!=="*"&&!t.acs.some(m=>m.id===p)&&gt(`${d}: unknown AC "${p}"`);h?t.scenes.push(x):t.scenes[t.scenes.findIndex(p=>p.id===c.id)]=x,l.push(`${h?"added":"changed"} scene ${x.name}`);break}case"remove_scene":{const h=cs(t.scenes,c.id,"scene");l.push(`removed scene ${t.scenes[h].name}`),t.scenes.splice(h,1);break}default:gt(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((c,f)=>!r.has(f)).concat(a),t.openings=t.openings.filter((c,f)=>!o.has(f)),{plan:t,changes:l,warnings:If(t)}}function If(n){try{Dc(structuredClone(n))}catch(t){gt(t.message)}const e=[];n.furniture.forEach((t,i)=>{aa.includes(t.type)||gt(`Furniture #${i} has unknown type "${t.type}"`),Fr(n,t.pos,Cc(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&Fr({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function PS(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&gt('"plan" must be a floor plan object with a "rooms" list');const t=CS(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,r)=>Ko(s,`Furniture #${r}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>bi(s)&&![...t.lights||[],...t.acs||[]].some(r=>r.id===s.id));return i.length&&gt(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:If(t)}}const LS={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Sl(){return aa.map(n=>{const[e,t]=R1({type:n});return{type:n,footprint:[yi(e),yi(t)],about:LS[n]||n}})}const wr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Er={warm:2700,neutral:4e3,cool:6500},ko=(n,e,t)=>Math.min(t,Math.max(e,n)),fh=n=>`${Math.round(n*100)}%`;class Rc extends Error{}const Ln=n=>{throw new Rc(n)};function DS({store:n,config:e,raw:t,render:i,onAction:s}){const{state:r}=n,o=new Map(e.rooms.map(v=>[v.id,v.name]));function a(v){const P=v.capabilities;return P.length?[P.includes("brightness")&&"dims",P.includes("temp")&&"white temperature",P.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(v,P=r.lights[v.id]){if(!P.on)return"off";const I=["on"];return v.capabilities.includes("brightness")&&I.push(fh(P.brightness)),P.color&&v.capabilities.includes("color")?I.push(`colour ${P.color}`):v.capabilities.includes("temp")&&I.push(`${P.temp} K`),I.join(", ")}function u(v,P=r.acs[v.id]){const I=`room ${P.roomTemp.toFixed(1)}°C`;return P.on?`on, ${P.mode}, target ${P.target}°C, fan ${P.fan} (${I})`:`off (${I})`}const c=v=>({id:v.id,name:v.name,room:v.room,type:v.type,abilities:v.capabilities,real:bi(v),...r.lights[v.id],brightness:Math.round(r.lights[v.id].brightness*100)}),f=v=>({id:v.id,name:v.name,room:v.room,real:bi(v),min:v.min,max:v.max,modes:n.acFeatures(v.id).modes,fans:n.acFeatures(v.id).fans,on:r.acs[v.id].on,target:r.acs[v.id].target,mode:r.acs[v.id].mode,fan:r.acs[v.id].fan,roomTemp:r.acs[v.id].roomTemp});function d(){const v=e.lights.filter(F=>r.lights[F.id].on).length,P=e.acs.filter(F=>r.acs[F.id].on).length,I=e.scenes.find(F=>F.id===r.scene),G=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${v} on), ${e.acs.length} air conditioners (${P} running).${I?` Active scene: ${I.name}.`:""}`];for(const F of e.rooms){const re=e.lights.filter(De=>De.room===F.id),ie=e.acs.filter(De=>De.room===F.id);if(!re.length&&!ie.length){G.push("",`${F.name} [${F.id}] — no devices`);continue}G.push("",`${F.name} [${F.id}]`);for(const De of re)G.push(`  • ${De.name} [${De.id}] — light (${De.type}; ${a(De)}): ${l(De)}`);for(const De of ie)G.push(`  • ${De.name} [${De.id}] — air conditioner (${De.min}–${De.max}°C): ${u(De)}`)}return e.scenes.length&&G.push("",`Scenes: ${e.scenes.map(F=>`${F.name} [${F.id}]`).join(", ")}`),G.join(`
`)}function h(){return{home:e.name,scene:r.scene,rooms:e.rooms.map(v=>({id:v.id,name:v.name,lights:e.lights.filter(P=>P.room===v.id).map(c),acs:e.acs.filter(P=>P.room===v.id).map(f)})),scenes:e.scenes.map(v=>({id:v.id,name:v.name}))}}const _=v=>String(v).toLowerCase().replace(/[\s_-]+/g," ").trim();function x(v,P,I){v==null&&Ln(`Say which ${I} to change: ids, room ids, names, or "all".`);const G=Array.isArray(v)?v:[v];G.length||Ln(`The list of ${I} is empty.`);const F=new Set;for(const re of G){const ie=_(re);if(ie==="all"||ie==="*"||ie==="everything"){for(const q of P)F.add(q);continue}const De=P.find(q=>q.id===re);if(De){F.add(De);continue}const Ue=e.rooms.find(q=>q.id===re||_(q.name)===ie);if(Ue){const q=P.filter(ye=>ye.room===Ue.id);q.length||Ln(`${Ue.name} has no ${I}.`);for(const ye of q)F.add(ye);continue}const Xe=P.filter(q=>_(q.name)===ie||_(`${o.get(q.room)} ${q.name}`)===ie);if(Xe.length===1){F.add(Xe[0]);continue}const V=P.filter(q=>_(`${o.get(q.room)} ${q.name} ${q.id}`).includes(ie));if((Xe.length>1||V.length>1)&&Ln(`"${re}" matches several ${I}: ${(Xe.length>1?Xe:V).map(q=>`${q.name} [${q.id}]`).join(", ")}. Use an id.`),V.length===1){F.add(V[0]);continue}Ln(`No ${I.replace(/s$/,"")} matches "${re}". Known: ${P.map(q=>`${q.name} [${q.id}]`).join(", ")}.`)}return[...F]}function p(v){const P=_(v);if(wr[P])return wr[P];const I=String(v).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(I)?I.toLowerCase():(Ln(`Colour "${v}" is not understood. Use #rrggbb or one of ${Object.keys(wr).join(", ")}.`),null)}function m(v){const P=x(v.lights??v.targets??v.target,e.lights,"lights"),I=[],G=[];for(const F of P){const re=F.capabilities,ie={};if(v.on!=null&&(ie.on=!!v.on),v.brightness!=null){const De=Number(v.brightness);Number.isFinite(De)||Ln('"brightness" is a percentage, 1–100.'),re.includes("brightness")?(ie.brightness=ko(De>1||De===0?De/100:De,.05,1),ie.on??=!0):I.push(`${F.name} cannot dim.`)}v.white!=null&&v.color_temperature==null&&(v.color_temperature=Er[_(v.white)]??Ln('"white" is warm, neutral or cool.')),v.color_temperature!=null&&(re.includes("temp")?(ie.temp=ko(Number(v.color_temperature),2200,6500),ie.color=null,ie.on??=!0):I.push(`${F.name} has no adjustable white.`)),v.color!=null&&(re.includes("color")?(ie.color=p(v.color),ie.on??=!0):I.push(`${F.name} cannot change colour.`)),v.toggle&&(ie.on=!r.lights[F.id].on),Object.keys(ie).length&&(n.setLight(F.id,ie),G.push(F))}return!G.length&&!I.length&&Ln('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:G,notes:I}}function S(v){const P=x(v.acs??v.targets??v.target,e.acs,"air conditioners"),I=[],G=[];for(const F of P){const re=n.acFeatures(F.id),ie={};if(v.temperature!=null){const De=Math.round(Number(v.temperature));Number.isFinite(De)||Ln('"temperature" is in °C.'),(De<F.min||De>F.max)&&I.push(`${F.name} goes from ${F.min} to ${F.max}°C; set to ${ko(De,F.min,F.max)}.`),ie.target=ko(De,F.min,F.max)}v.mode!=null&&(re.modes.includes(v.mode)||Ln(`${F.name} modes: ${re.modes.join(", ")}.`),ie.mode=v.mode),v.fan!=null&&(re.fans.includes(v.fan)||Ln(`${F.name} fan speeds: ${re.fans.join(", ")}.`),ie.fan=v.fan),v.on!=null?ie.on=!!v.on:Object.keys(ie).length&&(ie.on=!0),Object.keys(ie).length&&(n.setAC(F.id,ie),G.push(F))}return G.length||Ln('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:G,notes:I}}function D(v){const P=_(v.scene??""),I=e.scenes.find(G=>G.id===v.scene||_(G.name)===P);return I||Ln(`No scene "${v.scene}". Scenes: ${e.scenes.map(G=>`${G.name} [${G.id}]`).join(", ")||"none"}.`),n.applyScene(I.id),I}function E(v,P,I){return[...v.map(F=>I==="light"?`${o.get(F.room)} · ${F.name}: ${l(F)}`:`${o.get(F.room)} · ${F.name}: ${u(F)}`),...P].join(`
`)}function T(v,P){const I=v.map(re=>re.name),G=I.length>3?`${I.length} ${P==="light"?"lights":"ACs"}`:I.join(", ");if(P==="light"){const re=v.filter(Xe=>r.lights[Xe.id].on).length,ie=re===v.length?"On":re===0?"Off":"Set",De=r.lights[v[0].id],Ue=v.length===1&&De.on&&v[0].capabilities.includes("brightness")?` · ${fh(De.brightness)}`:"";return`${ie}: ${G}${Ue}`}const F=r.acs[v[0].id];return F.on?`${G} → ${F.target}° ${F.mode}`:`Off: ${G}`}const C={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},O={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Sl().map(v=>v.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},M=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:h(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:C,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Er)},color:{type:"string",description:`#rrggbb or ${Object.keys(wr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(v){const{changed:P,notes:I}=m(v);return{text:E(P,I,"light")||I.join(`
`),summary:P.length?T(P,"light"):I[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...C,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Ah},fan:{type:"string",enum:Ch}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(v){const{changed:P,notes:I}=S(v);return{text:E(P,I,"ac"),summary:T(P,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(v){const P=D(v),I=e.lights.filter(G=>r.lights[G.id].on);return{text:`Scene "${P.name}" is on. Lights on now: ${I.map(G=>`${G.name} (${l(G)})`).join(", ")||"none"}.`,summary:`Scene · ${P.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const v=AS(t),P=(v.furniture||[]).map((I,G)=>({index:G,...I}));return{text:`${ph}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Sl().map(I=>`  ${I.type} — [${I.footprint.join(", ")}] — ${I.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...v,furniture:P},null,1)}`,data:{plan:{...v,furniture:P},catalogue:Sl()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Tr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:O},item:O,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Pl.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Ac},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Tc},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(v){const{plan:P,changes:I,warnings:G}=RS(t,v.operations);return{text:`Saved: ${I.join("; ")}. The 3D model on the user's screen is updating now.`+(G.length?`
Check: ${G.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:v.note||IS(I.join(", ")),savePlan:P}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(v){const P=typeof v.plan=="string"?JSON.parse(v.plan):v.plan;for(const F of P?.furniture||[])delete F.index;const{plan:I,warnings:G}=PS(t,P);return{text:"Saved. The 3D model on the user's screen is updating now."+(G.length?`
Check: ${G.join("; ")}.`:""),summary:v.note||"Replaced the floor plan",savePlan:I}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(v){v.room&&!e.rooms.some(F=>F.id===v.room)&&Ln(`No room "${v.room}".`);const P=await i?.(v.room||null);P||Ln("The 3D view cannot draw right now.");const[I,G]=P.split(",");return{image:{data:G,mimeType:I.slice(5).split(";")[0]},text:`The 3D model${v.room?` of ${o.get(v.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],g=(v,P)=>v.group==="read"||v.group==="control"&&P?.control!==!1||v.group==="edit"&&P?.edit!==!1;function w(v){return M.filter(P=>g(P,v)).map(({name:P,title:I,description:G,inputSchema:F,annotations:re})=>({name:P,title:I,description:G,inputSchema:F,annotations:re}))}async function U(v,P,I,G){const F=M.find(re=>re.name===v);if(!F)return N(`Unknown tool "${v}". Tools: ${w(I).map(re=>re.name).join(", ")}.`,`Unknown tool ${v}`);if(!g(F,I))return N(`The owner of this home has not allowed ${F.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${F.title}`);try{const re=await F.run(P||{});F.group==="control"&&s?.({client:G,summary:re.summary});const ie=[];re.image&&ie.push({type:"image",...re.image}),ie.push({type:"text",text:re.text});const De={content:ie,isError:!1,summary:re.summary,quiet:re.quiet||!1};return re.data&&(De.structuredContent=re.data),re.savePlan&&(De.savePlan=re.savePlan),re.undo&&(De.undo=!0),De}catch(re){return!(re instanceof Rc)&&!(re instanceof Df)&&!(re instanceof SyntaxError)&&console.error(re),N(re.message,`${F.title} failed: ${re.message.length>80?`${re.message.slice(0,78)}…`:re.message}`)}}function N(v,P){return{content:[{type:"text",text:`Error: ${v}`}],isError:!0,summary:P}}function $(v,P,I,G){const[F,re,ie,De]=v,Ue=(V,q)=>({text:`${V}

${W(P)}`,summary:q,ok:!0}),Xe=(V,q=400)=>({text:`Not done: ${V}

The guide with every link: ${P}`,status:q,ok:!1,summary:`Link refused: ${V}`});try{if(F==="state"||!F)return{text:`${d()}

${W(P)}`,summary:"Looked at the home",ok:!0};if(I?.control===!1)return Xe("the owner has not allowed controlling devices through this link.",403);let V;if(F==="light"){const q={lights:[re]};if(ie==="on"||ie==="off")q.on=ie==="on";else if(ie==="toggle")q.toggle=!0;else if(ie==="brightness")q.brightness=Number(De);else if(Er[ie])q.color_temperature=Er[ie];else if(ie==="kelvin")q.color_temperature=Number(De);else if(ie==="color")q.color=De;else return Xe(`unknown light action "${ie}".`);return V=m(q),s?.({client:G,summary:T(V.changed,"light")}),Ue(`Done.
${E(V.changed,V.notes,"light")}`,T(V.changed,"light"))}if(F==="ac"){const q={acs:[re]};if(ie==="on"||ie==="off")q.on=ie==="on";else if(ie==="temp")q.temperature=Number(De);else if(ie==="mode")q.mode=De;else if(ie==="fan")q.fan=De;else return Xe(`unknown AC action "${ie}".`);return V=S(q),s?.({client:G,summary:T(V.changed,"ac")}),Ue(`Done.
${E(V.changed,V.notes,"ac")}`,T(V.changed,"ac"))}if(F==="scene"){const q=D({scene:re});return s?.({client:G,summary:`Scene · ${q.name}`}),Ue(`Done. Scene "${q.name}" is on.`,`Scene · ${q.name}`)}if(F==="room"||F==="all"){const q=F==="room"?re:"all",[ye,He]=F==="room"?[ie,De]:[re,ie];if(F==="all"&&ye==="off"){n.setAllLights(!1);for(const ze of e.acs)n.setAC(ze.id,{on:!1});return s?.({client:G,summary:"Everything off"}),Ue("Done. Every light and air conditioner is off.","Everything off")}if(ye==="lights"&&(He==="on"||He==="off")){V=m({lights:[q],on:He==="on"});const ze=`${He==="on"?"On":"Off"}: ${q==="all"?"all lights":`${o.get(q)||q} lights`}`;return s?.({client:G,summary:ze}),Ue(`Done.
${E(V.changed,V.notes,"light")}`,ze)}if(ye==="acs"&&(He==="on"||He==="off")){V=S({acs:[q],on:He==="on"});const ze=`${He==="on"?"On":"Off"}: ${q==="all"?"all ACs":`${o.get(q)||q} ACs`}`;return s?.({client:G,summary:ze}),Ue(`Done.
${E(V.changed,V.notes,"ac")}`,ze)}}return Xe(`"${v.join("/")}" is not an action link.`,404)}catch(V){return V instanceof Rc||console.error(V),Xe(V.message)}}const W=v=>`The home now:
${d()}

All actions: ${v}`;function L(v){const P=[v?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",v?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${P.length?` and ${P.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(v?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function y(v,P){const I=P?.control!==!1,G=P?.edit!==!1,F=[];if(F.push(`# House Control — ${e.name}`,""),F.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),F.push("## Rules",""),F.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),F.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),F.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),F.push("- Air conditioners may be infrared: the state below is what was last sent to them."),I||F.push("- The owner made this link read-only for devices: you can look, but not switch anything."),F.push(""),F.push("## How to act",""),F.push("Use the first of these that you can:",""),F.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${v}/mcp\` (Streamable HTTP, no sign-in). Tools: ${w(P).map(re=>re.name).join(", ")}.`),F.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${v}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${v}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${v}/api/tools\`; OpenAPI: \`${v}/openapi.json\`.`),F.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${v}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),F.push(""),F.push("## The home right now","","```",d(),"```",""),F.push(`Fresh state at any time: ${v}/do/state`,""),I){F.push("## Action links",""),F.push("### Everything"),F.push(`- All lights on: ${v}/do/all/lights/on`),F.push(`- All lights off: ${v}/do/all/lights/off`),e.acs.length&&F.push(`- Every air conditioner off: ${v}/do/all/acs/off`),F.push(`- Everything off (lights and air conditioners): ${v}/do/all/off`);for(const re of e.scenes)F.push(`- Scene "${re.name}": ${v}/do/scene/${encodeURIComponent(re.id)}`);for(const re of e.rooms){const ie=e.lights.filter(Ue=>Ue.room===re.id),De=e.acs.filter(Ue=>Ue.room===re.id);if(!(!ie.length&&!De.length)){F.push("",`### ${re.name}`),ie.length>1&&F.push(`- All ${re.name} lights: on ${v}/do/room/${re.id}/lights/on · off ${v}/do/room/${re.id}/lights/off`);for(const Ue of ie){const Xe=`${v}/do/light/${encodeURIComponent(Ue.id)}`,V=[`on ${Xe}/on`,`off ${Xe}/off`];if(Ue.capabilities.includes("brightness"))for(const q of[10,30,50,75,100])V.push(`${q}% ${Xe}/brightness/${q}`);if(Ue.capabilities.includes("temp"))for(const q of Object.keys(Er))V.push(`${q} white ${Xe}/${q}`);if(Ue.capabilities.includes("color"))for(const q of Object.keys(wr))V.push(`${q} ${Xe}/color/${q}`);F.push(`- ${Ue.name} [${l(Ue)}]: ${V.join(" · ")}`)}for(const Ue of De){const Xe=`${v}/do/ac/${encodeURIComponent(Ue.id)}`,V=n.acFeatures(Ue.id),q=[];for(let ye=Math.max(Ue.min,17);ye<=Math.min(Ue.max,28);ye++)q.push(`${ye}° ${Xe}/temp/${ye}`);F.push(`- ${Ue.name} [${u(Ue)}]: on ${Xe}/on · off ${Xe}/off`),F.push(`  - temperature (switches it on): ${q.join(" · ")}`),F.push(`  - mode: ${V.modes.map(ye=>`${ye} ${Xe}/mode/${ye}`).join(" · ")}`),F.push(`  - fan: ${V.fans.map(ye=>`${ye} ${Xe}/fan/${ye}`).join(" · ")}`)}}}F.push("")}if(G){F.push("## Changing the home itself (the 3D model)",""),F.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),F.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${v}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),F.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),F.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),F.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const re=e.rooms[0]?.id||"living";F.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${re}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),F.push(ph,"")}return F.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),F.join(`
`)}return{async handle(v){const{op:P,permissions:I,base:G,client:F}=v;switch(P){case"tools":return{tools:w(I)};case"call":return U(v.tool,v.arguments,I,F);case"guide":return{text:y(G,I)};case"instructions":return{text:L(I)};case"link":return $(v.path||[],G,I,F);default:return{error:`Unknown request ${P}`}}}}}const IS=n=>n.charAt(0).toUpperCase()+n.slice(1),ph=`Floor plan rules:
- Metres, seen from above. x grows to the east (right), z grows to the south (down). Heights are metres above the floor.
- A room is a rectangle "rect": [x, z, width, depth]. Rooms that touch share a wall; an L-shaped room is two rooms.
- Furniture: "type", "pos" [x, z] = centre of the piece, "rot" in degrees. At rot 0 a piece's back is to the north and its front faces south (+z);
  rot 90 faces east, -90 faces west, 180 faces north. A sofa against the east wall facing a TV on the west wall: sofa rot -90, TV rot 90.
  "width" is the size along its front; depth comes from the type. Keep pieces inside their room, about 5 cm off the walls.
- Openings: doors, windows and open gaps sit on walls, given by two end points "from"/"to" on that wall line.
- Lights: "type" ceiling, pendant, spots, floor, table or strip; "capabilities" any of brightness, temp, color (none = plain switch).
- Air conditioners hang on a wall: "wall" north/south/east/west and "pos" on that wall line.
- Devices marked "linked": true are real hardware: keep their ids, do not remove them.
- A home on several floors lists them in "levels", lowest first; rooms, furniture and openings carry "level" (the floor's id),
  lamps and ACs are on their room's floor. Every floor uses the same x/z grid, so an upper room sits right above the one under it.
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,US=720,mh=360,gh=480,NS=600;function FS(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(gh,Math.max(mh,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=US&&n>e*.8){const s=Math.min(gh,Math.max(mh,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=NS&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const OS=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end,BS=120*1e3,_h=.45,bl=8,kS=350;function zS({root:n,card:e,header:t,stage:i,panel:s,sheet:r}){const o=document.createElement("div");o.className="pull-grip",o.setAttribute("role","button"),o.setAttribute("aria-label","Controls: full height or half"),e.querySelector(".card-clip").append(o);let a=!1,l=!1,u=Date.now();const c=()=>i.getBoundingClientRect().height-34,f=()=>Math.round(t.getBoundingClientRect().bottom-e.getBoundingClientRect().top+6);function d(y){y==null?e.style.removeProperty("--pull-top"):e.style.setProperty("--pull-top",`${Math.round(y)}px`)}function h(y){l=!!y&&a,n.classList.toggle("pull-full",l),n.classList.toggle("pull-up",l),d(l?f():null),o.setAttribute("aria-expanded",String(l))}let _=null;o.addEventListener("pointerdown",y=>{if(!a||y.pointerType==="mouse"&&y.button!==0)return;y.preventDefault(),o.setPointerCapture(y.pointerId);const v=l?f():c();_={id:y.pointerId,y0:y.clientY,top0:v,top:v,moved:!1,hist:[[y.timeStamp,y.clientY]]},n.classList.add("pulling","pull-up")}),o.addEventListener("pointermove",y=>{if(!_||y.pointerId!==_.id)return;const v=y.clientY-_.y0;Math.abs(v)>4&&(_.moved=!0),_.top=p(_.top0+v),d(_.top),_.hist.push([y.timeStamp,y.clientY]),_.hist.length>6&&_.hist.shift()});const x=y=>{if(!_||y.pointerId!==_.id)return;const v=_;if(_=null,n.classList.remove("pulling"),!v.moved){h(!l);return}S(v.top,m(v.hist))};o.addEventListener("pointerup",x),o.addEventListener("pointercancel",x);function p(y){const v=f(),P=c();return y<v?v-(v-y)/3:y>P?P+(y-P)/3:y}function m(y){if(y.length<2)return 0;const[v,P]=y[0],[I,G]=y[y.length-1];return I-v>0?(G-P)/(I-v):0}function S(y,v){if(v<-_h)return h(!0);if(v>_h)return h(!1);h(y<(f()+c())/2)}const D=y=>y.closest(".devices")||y.closest(".sheet");function E(y,v){for(let P=y;P&&P!==v;P=P.parentElement){const I=getComputedStyle(P).touchAction;if(I==="none"||I==="pan-x"||I==="pinch-zoom"||P.matches("input, textarea, select, .slider, .pad, .vol-pill"))return!0}return!1}let T=null,C=null,O=-1e9;function M(y){C=y.pointerType==="touch"?{id:y.pointerId,target:y.target}:null}function g(){if(!C)return;const{id:y,target:v}=C;C=null,v.dispatchEvent(new PointerEvent("pointercancel",{bubbles:!0,pointerId:y,pointerType:"touch",isPrimary:!0}))}function w(y){performance.now()-O<450&&(y.stopPropagation(),y.preventDefault())}function U(y){if(T=null,!a||!l||_||y.touches.length!==1)return;const v=y.currentTarget,P=y.target;if(!(P instanceof Element)||E(P,v))return;const I=D(P);if(I&&I.scrollTop>1)return;const G=y.touches[0];T={x0:G.clientX,y0:G.clientY,engaged:!1,top:f(),hist:[[y.timeStamp,G.clientY]]}}function N(y){if(!T)return;const v=y.touches[0],P=v.clientX-T.x0,I=v.clientY-T.y0;if(!T.engaged){if(I<-2||Math.abs(P)>Math.max(bl,I)){T=null;return}if(y.cancelable&&y.preventDefault(),I<bl)return;T.engaged=!0,n.classList.add("pulling"),g()}y.cancelable&&y.preventDefault(),T.top=p(f()+I-bl),d(T.top),T.hist.push([y.timeStamp,v.clientY]),T.hist.length>6&&T.hist.shift()}function $(){if(!T)return;const y=T;if(T=null,!y.engaged)return;O=performance.now(),n.classList.remove("pulling"),m(y.hist)>.25||y.top-f()>70?h(!1):h(!0)}const W={t:-1e9,sticky:!1,prev:0,falling:0,acc:0};function L(y){if(!a||!l||!(y.target instanceof Element))return;const v=D(y.target),P=!v||v.scrollTop<=1,I=y.deltaY*(y.deltaMode===1?16:y.deltaMode===2?400:1),G=Math.abs(I),F=W;if(y.timeStamp-F.t>kS&&Object.assign(F,{sticky:!P,prev:0,falling:0,acc:0}),F.t=y.timeStamp,!P||I>=0){P||(F.sticky=!0),Object.assign(F,{prev:G,falling:0,acc:0});return}if(F.sticky)if(F.falling>=3&&G>F.prev*1.5+2)F.sticky=!1;else{F.falling=G<=F.prev?F.falling+1:0,F.prev=G;return}F.prev=G,F.acc+=G,F.acc>=40&&h(!1)}for(const y of[s,r])y.addEventListener("pointerdown",M,{capture:!0,passive:!0}),y.addEventListener("click",w,{capture:!0}),y.addEventListener("touchstart",U,{passive:!0}),y.addEventListener("touchmove",N,{passive:!1}),y.addEventListener("touchend",$),y.addEventListener("touchcancel",$),y.addEventListener("wheel",L,{passive:!1});for(const y of["pointerdown","keydown","wheel"])n.addEventListener(y,()=>{u=Date.now()},{capture:!0,passive:!0});return setInterval(()=>{l&&Date.now()-u>BS&&h(!1)},15e3),window.addEventListener("resize",()=>{l&&d(f())}),{setEnabled(y){a=!!y,n.classList.toggle("pullable",a),a||h(!1)},get full(){return l},setFull:h}}function HS(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const r=e.lights.filter(a=>a.room===s).map(a=>a.id),o=t.on??!r.some(a=>n.state.lights[a].on);for(const a of r)n.setLight(a,{on:o});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(r=>r.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const GS=900;let wl=0,vh=0;function VS(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function xh(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function Mh(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const El=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function WS(){const n=VS();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(xh(n)){Mh(n,e),wl=i+GS,El(t);return}if(i<wl){El(t);return}e!=="pointermove"&&i-vh>1e3&&(vh=i,Mh(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<wl||xh(n))&&El(t)},{capture:!0,passive:!1})}}Gf();bc();const yh=[62,50],Ys=document.getElementById("app");Zn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Zn&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}function $S(){const n=document.body.appendChild(B("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function XS(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function qS(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Or(n,e){console.error(e),Ys.replaceChildren(B("div.fatal",B("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",B("code",String(e?.message||e)))),String(e?.message||e)}async function YS(){let n,e;try{e=await Eh(),n=Dc(structuredClone(e))}catch(y){Or("Could not open this home",y);return}const t=Tp(n);ep(n);const i=[...n.lights,...n.acs].some(bi);if(!t.restored&&!i){const y=n.scenes.find(v=>v.id==="cozy")||n.scenes[1]||n.scenes[0];y&&t.applyScene(y.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const r=ES(Ys,n,t,{onFocus:y=>s?.focus(y),onMenu:(y,v)=>{if(v!=="escape"){if(v!=="agent")if(v==="scan")XS("scan",r.room!=="all"?r.room:null);else if(v==="kiosk"){const{on:P,ok:I}=vS();r.setKioskIcon(P),r.toast(I?P?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else v==="layout"?r.openSheet({kind:"display"}):qS()}}});try{let Ue=function(V){if(V.kind==="ac"||V.kind==="group"){r.openSheet({kind:V.kind,id:V.id});return}const q=t.lightCfg.get(V.id);if(q.dumb||q.plate&&!bi(q)){Xe(V);return}r.openSheet({kind:"light",id:V.id})},Xe=function(V){if(V)if(V.kind==="light"){const q=t.lightCfg.get(V.id);if(q.dumb){const ye=q.poweredBy&&t.lightCfg.get(q.poweredBy);ye&&s.highlight(ye.id),r.toast(ye?`${q.name} is powered by ${ye.name}${bi(ye)?"":" (a plain switch)"}`:`${q.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(q.plate&&!bi(q)){s.highlight(q.id,2);const ye=n.lights.filter(He=>He.poweredBy===q.id).map(He=>He.name);r.toast(`${q.name} is a plain switch${ye.length?` for ${ye.join(", ")}`:""}`);for(const He of n.lights)He.poweredBy===q.id&&s.highlight(He.id,2);return}r.confirmPower(q,!t.state.lights[V.id].on,()=>{t.toggleLight(V.id);for(const ye of n.lights)ye.poweredBy===V.id&&s.highlight(ye.id,2)})}else V.kind==="ac"?r.openSheet(V):V.kind==="room"&&r.selectRoom(V.id)};s=Af(r.canvas,n,t,{level:KS(n),onLevel(V){r.levelShown(V);try{localStorage.setItem(Uf(n),V)}catch{}},onHover:r.showTooltip,onView:r.viewMoved,onPick:V=>Xe(V),onAmbiguous:(V,q,ye)=>r.choose(V,q,He=>ye==="hold"?Ue(He):Xe(He),{onHover:He=>{He?.kind==="light"&&s.highlight(He.id,1.2)}}),onHold:V=>Ue(V)}),document.getElementById("scene-zoom")?.remove();const y=document.createElement("div");y.id="scene-zoom";const v=document.createElement("button");v.textContent="−",v.setAttribute("aria-label","Zoom out");const P=document.createElement("button");P.textContent="+",P.setAttribute("aria-label","Zoom in");const I=document.createElement("input");I.type="range",I.min=String(100/1.2),I.max=String(100/.3),I.step="any",I.setAttribute("aria-label","Zoom"),I.setAttribute("aria-orientation","vertical");const G=document.createElement("output"),F=document.createElement("button");F.textContent="100%",F.title="Reset zoom";const re=()=>{const V=s.zoomPercent;I.value=String(V),G.textContent=Math.round(V)+"%",I.setAttribute("aria-valuetext",G.textContent),I.style.setProperty("--fill",(V-100/1.2)/(100/.3-100/1.2)*100+"%")},ie=V=>{s.setZoomPercent(V),re()};I.oninput=()=>ie(Number(I.value)),v.onclick=()=>ie(s.zoomPercent-10),P.onclick=()=>ie(s.zoomPercent+10),F.onclick=()=>ie(100),y.append(v,I,P,G,F),document.body.append(y),re();const De=setInterval(()=>{if(!y.isConnected){clearInterval(De);return}re()},100)}catch(y){Or("3D view failed to start",y);return}r.attach(s),xS(),up(n,(y,v)=>s.setPresence(y,v));let o=new Map;F1(n,{sources(y){r.setTimerSources(y);const v=new Map;for(const[P,I]of y)v.set(I.entity,[...v.get(I.entity)||[],P]);o=new Map;for(const P of v.values()){const I=P.filter(G=>!n.lights.find(F=>F.id===G)?.plate);for(const G of I.length?I:P)o.set(G,!0)}},tick(y){r.setTimers(y),s.setTimers(new Map([...y].filter(([v])=>o.has(v))))}});const a=new URLSearchParams(location.search).get("sun");let l=null,u="auto";try{const y=localStorage.getItem("house3d-daylight");["auto","day","night"].includes(y)&&(u=y)}catch{}const c=()=>s.setSun(u==="day"?{azimuth:160,elevation:50}:u==="night"?{azimuth:340,elevation:-30}:l);if(a){const[y,v]=a.split(",").map(Number);l={azimuth:y,elevation:v}}else cp(y=>{l=y,u==="auto"&&c()});document.getElementById("daylight-controls")?.remove();const f=document.createElement("div");f.id="daylight-controls",f.setAttribute("role","group"),f.setAttribute("aria-label","Time of day"),f.style.cssText="position:fixed;right:14px;bottom:62px;z-index:9999;display:flex;gap:3px;padding:4px;border:1px solid #ffffff38;border-radius:10px;background:#172033ee";const d=()=>{for(const y of f.children){const v=y.dataset.mode===u;y.style.background=v?"#497cd1":"transparent",y.setAttribute("aria-pressed",String(v))}c()};for(const[y,v]of[["auto","Follow time"],["day","Daytime"],["night","Nighttime"]]){const P=document.createElement("button");P.dataset.mode=y,P.textContent=v,P.style.cssText="border:0;border-radius:6px;padding:7px 10px;color:white;cursor:pointer;font:13px system-ui",P.onclick=()=>{u=y;try{localStorage.setItem("house3d-daylight",y)}catch{}d()},f.append(P)}document.body.append(f),d();const h=ap(n).map((y,v)=>({...y,color:la[v%la.length]}));h.length&&(s.setGroups(h),r.setGroups(h,{toggle:(y,v)=>lp(y.id,v).catch(P=>r.toast(`${y.name}: ${P.message||P}`)),show:(y,v)=>s.showGroup(y.id,v)}));const _=document.documentElement,[x,p,m,S]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let D=window.__HOUSE_BOOT__?.fold||(S?{x,y:p,width:m,height:S}:null),E=null,T=innerWidth>=600;const C=r.canvas.closest(".card"),O=Zn?zS({root:_,card:C,header:C.querySelector(".top"),stage:C.querySelector(".stage"),panel:C.querySelector(".panel"),sheet:C.querySelector(".sheet")}):null;function M(){if(!Zn)return;const y=FS(innerWidth,innerHeight,D,wf()),v=innerWidth>=600;if(E&&v&&!T&&s.intro(),T=v,OS(E,y))return;const P=E&&E.kind!==y.kind;E=y,O?.setEnabled(y.kind==="stack"),_.classList.toggle("split",y.kind==="split"),_.classList.toggle("table",y.kind==="table");for(const[I,G]of[["--split-start",y.start],["--split-end",y.end]])G==null?_.style.removeProperty(I):_.style.setProperty(I,`${Math.round(G)}px`);P&&(r.relayout(),w())}Qn.setFold=y=>{D=y||null,M()},window.addEventListener("house3d:layout",M),window.addEventListener("resize",M),M();const g=n.levels.length>1?44:0;function w(){Zn?s.setInsets(50+$S(),(E?.kind==="stack"?36:0)+g):s.setInsets(yh[0],yh[1]+g)}w(),new ResizeObserver(()=>Zn?w():s.resize()).observe(r.canvas);const U=()=>{s.setRunning(!0),s.intro()},N=()=>{s.setRunning(!1)};if(Qn.shown=U,Qn.hidden=()=>{N(),r.closeSheet(),r.room!=="all"&&r.selectRoom("all")},Qn.setNotch=y=>r.setNotch(y),Zn){let y=null;window.addEventListener("pointerdown",v=>{const P=E?.kind==="split"?E.end:0;y=v.clientX>=P&&v.clientX-P<28?{x:v.clientX,y:v.clientY}:null},!0),window.addEventListener("pointerup",v=>{const P=y&&v.clientX-y.x>56&&Math.abs(v.clientY-y.y)<80;y=null,P&&r.closeSheet()},!0),window.addEventListener("pointercancel",()=>{y=null},!0)}Qn.applyRemote=y=>t.applyRemote(y),t.onSettled=np,ip(y=>t.applyRemote(y)),Qn.adopt=y=>t.adopt(y),Qn.share=()=>t.share(),Qn.widget=y=>{t.source="Widget";try{for(const v of[].concat(y))HS(t,n,v)}finally{t.source=null}},Qn.openDevice=y=>{t.acCfg.has(y)?r.openSheet({kind:"ac",id:y}):t.lightCfg.has(y)?r.openSheet({kind:"light",id:y}):n.rooms.some(v=>v.id===y)&&(r.closeSheet(),r.selectRoom(y))};const $=DS({store:t,config:n,raw:e,render:y=>ZS(n,t,y),onAction:({client:y,summary:v})=>{v&&r.toast(v,y||"AI")}});Qn.agent=async y=>{t.source=y.client||"AI";try{return JSON.stringify(await $.handle(y))}finally{t.source=null}},Qn.agentLive=y=>r.setAgentLive(!!y),r.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,Qn.openAtLogin=y=>{},t.onDeviceError=(y,v)=>{const P=t.lightCfg.get(y)?.name||t.acCfg.get(y)?.name||y;r.toast(`${P}: ${v}`)};const W=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?N():W());for(const y of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(y,W,{passive:!0});const L=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(L)?r.openSheet({kind:"ac",id:L}):t.lightCfg.has(L)&&r.openSheet({kind:"light",id:L}),U(),t.summary(),window.__house={store:t,world:s,panel:r,config:n}}const Uf=n=>`house.level:${n.name}`;function KS(n){try{return localStorage.getItem(Uf(n))}catch{return null}}async function ZS(n,e,t){const i=B("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=B("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let r;try{return r=Af(i,n,e,{onHover(){},onPick(){}}),r.setInsets(0,0),t&&r.focus({kind:"room",id:t}),r.settle(8),i.toDataURL("image/jpeg",.86)}finally{r?.dispose(),s.remove()}}WS();const zo=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";zo==="editor"?(document.documentElement.classList.add("mode-editor"),jr(()=>import("./editor-CD-Sog1K.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(n=>n.bootEditor(Ys)).catch(n=>Or("Editor failed to start",n))):zo==="scan"?(document.documentElement.classList.add("mode-scan"),jr(()=>import("./scan-Bf2jb78z.js"),__vite__mapDeps([3,1,4]),import.meta.url).then(n=>n.bootScan(Ys)).catch(n=>Or("Scan page failed to start",n))):zo==="agent"?jr(()=>import("./console-0yifekFG.js"),__vite__mapDeps([5,1,6]),import.meta.url).then(n=>n.bootConsole(Ys)).catch(n=>Or("AI Access failed to start",n)):zo==="island"?(document.documentElement.classList.add("mode-island"),jr(()=>import("./island-Bq4A0RU5.js"),__vite__mapDeps([7,1,8]),import.meta.url).then(n=>n.bootIsland(Ys)).catch(n=>console.error(n))):YS();export{Yo as A,Je as C,aa as F,Pl as L,jn as M,ms as Q,Mu as R,QS as S,Sp as a,tb as b,Th as c,Eh as d,Lc as e,Zn as f,Tn as g,B as h,ut as i,bi as j,Af as k,Mp as l,R1 as m,Dc as n,fp as o,Bn as p,Qn as q,pp as r,vp as s,nb as t,ib as u,gM as v,_M as w,Tr as x,eb as y,Tp as z};
