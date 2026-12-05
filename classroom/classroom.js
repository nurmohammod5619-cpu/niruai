try{
if(!document.getElementById('cls'))document.body.insertAdjacentHTML('beforeend',"<div id=\"cls\" hidden>\n<div id=\"clstage\"></div>\n  <div id=\"clteacher\"></div>\n  <div id=\"clcap\"></div>\n  <div id=\"clbar\"><div id=\"clprog\"></div>\n    <div id=\"clctl\"><button id=\"clhome\" class=\"sm\">\u2630</button><button id=\"clprev\">\u23ee</button><button id=\"clplay\" class=\"main\">\u23f8</button><button id=\"clnext\">\u23ed</button><button id=\"clmore\" class=\"sm\">?</button></div></div>\n</div>");
(function(){
var $=function(i){return document.getElementById('cl'+i)};
// ---------- drawing helpers (viewBox 400x400) ----------
function P(pts,cls,col,delay,w,dur){return '<path class="cd" pathLength="1" d="M'+pts.map(function(p){return p.join(' ')}).join('L')+(cls==='z'?'Z':'')+'" stroke="'+col+'" stroke-width="'+(w||3)+'" style="animation-delay:'+delay+'s;animation-duration:'+(dur||1.2)+'s"/>'}
function F(pts,col,op,delay){return '<path class="cf" d="M'+pts.map(function(p){return p.join(' ')}).join('L')+'Z" fill="'+col+'" fill-opacity="'+op+'" style="animation-delay:'+delay+'s"/>'}
function T(x,y,s,col,size,delay,anchor){return '<text class="cx" x="'+x+'" y="'+y+'" fill="'+col+'" font-size="'+size+'" text-anchor="'+(anchor||'middle')+'" style="animation-delay:'+delay+'s">'+s+'</text>'}
function svg(inner){return '<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">'+inner+'</svg>'}
function tri(x,y,sx,sy,delay){ // right angle at (x,y), horizontal leg sx, vertical leg sy
  var A=[x,y],B=[x+sx,y],C=[x,y-sy];
  return P([A,B,C],'z','#f3eeff',delay,3.5)+P([[x+14,y],[x+14,y-14],[x,y-14]],'o','#f3eeff',delay+1,2,.5)}
function grid(x0,y0,w,h,u,col,delay){var s='';for(var i=0;i<=w;i++)s+=P([[x0+i*u,y0],[x0+i*u,y0+h*u]],'o',col,delay,1,.8);for(var j=0;j<=h;j++)s+=P([[x0,y0+j*u],[x0+w*u,y0+j*u]],'o',col,delay,1,.8);return s}

// ---------- scenes ----------
var DEMO=[
{ex:'happy',
 en:"Hi! Today we learn the most famous rule in geometry: the Pythagorean theorem. It is about a right triangle, a triangle with one square corner. The two short sides are a and b. The long side across from the corner is c.",
 bn:"আজ আমরা জ্যামিতির সবচেয়ে বিখ্যাত সূত্র শিখব: পিথাগোরাসের উপপাদ্য। এটি সমকোণী ত্রিভুজের জন্য, যার একটি কোণ ৯০ ডিগ্রি। ছোট দুই বাহু a আর b। সমকোণের বিপরীত লম্বা বাহুটি c, একে অতিভুজ বলে।",
 g:function(){return svg(tri(90,300,220,170,.2)+T(200,335,'b','#22d3ee',26,2.2)+T(68,215,'a','#fb7185',26,2.6)+T(215,195,'c','#fbbf24',28,3)+T(200,60,'Right triangle','#a78bfa',20,.3)+T(200,88,'The long side c is the hypotenuse','#ab9dd0',14,.6))}},
{ex:'explaining',
 en:"About two and a half thousand years ago, builders noticed a pattern while laying square tiles. Pythagoras, a Greek thinker, studied it and showed that it always works. That is why it carries his name.",
 bn:"প্রায় আড়াই হাজার বছর আগে নির্মাণকর্মীরা বর্গাকার টাইলস বসাতে গিয়ে একটি নিয়ম লক্ষ্য করেন। গ্রিক চিন্তাবিদ পিথাগোরাস তা নিয়ে কাজ করেন এবং দেখান যে নিয়মটি সবসময় সত্য। তাই এর নাম তাঁর নামে।",
 g:function(){return svg(grid(80,100,6,6,40,'#6d4fc2',.2)+P([[80,100],[320,340]],'o','#fbbf24',1.5,4,1.5)+T(200,60,'≈ 550 BC','#fbbf24',24,.3)+T(200,375,'Tiles · Pythagoras of Samos','#ab9dd0',15,2))}},
{ex:'thinking',
 en:"Here is the pattern. Take a triangle with sides three and four. Build a square on each side. The small squares hold nine and sixteen tiles. The big square holds exactly twenty five. And nine plus sixteen is twenty five!",
 bn:"নিয়মটি দেখো। যে ত্রিভুজের বাহু ৩ আর ৪, তার প্রতিটি বাহুতে একটি করে বর্গ আঁকো। ছোট বর্গ দুটিতে ৯টি আর ১৬টি ঘর। বড় বর্গে ঠিক ২৫টি ঘর। আর ৯ যোগ ১৬ সমান ২৫!",
 g:function(){var P0=[110,260],P1=[222,260],P2=[110,176];
  return svg(P([P0,P1,P2],'z','#f3eeff',.2,3)+
   F([P0,P1,[222,372],[110,372]],'#22d3ee',.18,1.2)+grid(110,260,4,4,28,'#22d3ee',1.2)+P([P0,P1,[222,372],[110,372]],'z','#22d3ee',1.2,3)+T(166,325,'16','#22d3ee',26,2.6)+
   F([P2,P0,[26,260],[26,176]],'#fb7185',.18,3)+grid(26,176,3,3,28,'#fb7185',3)+P([P2,P0,[26,260],[26,176]],'z','#fb7185',3,3)+T(68,226,'9','#fb7185',24,4.2)+
   F([P1,P2,[194,64],[306,148]],'#fbbf24',.2,5)+P([P1,P2,[194,64],[306,148]],'z','#fbbf24',5,3)+T(208,170,'25','#fbbf24',32,6.4)+
   T(200,30,'9 + 16 = 25','#f3eeff',22,8))}},
{ex:'happy',
 en:"So in every right triangle, a squared plus b squared equals c squared. The squares on the two short sides together always match the square on the long side.",
 bn:"তাই প্রতিটি সমকোণী ত্রিভুজে a বর্গ যোগ b বর্গ সমান c বর্গ। দুই ছোট বাহুর বর্গের যোগফল সবসময় অতিভুজের বর্গের সমান।",
 g:function(){return svg(T(200,170,'<tspan fill="#fb7185">a²</tspan> + <tspan fill="#22d3ee">b²</tspan> = <tspan fill="#fbbf24">c²</tspan>','#f3eeff',64,.4)+P([[60,205],[340,205]],'o','#a78bfa',1.4,4,1.5)+T(200,255,'The Pythagorean theorem','#ab9dd0',18,2)+T(200,290,'(short side)² + (short side)² = (long side)²','#6d4fc2',14,3))}},
{ex:'thinking',
 en:"Why is it always true? Place four copies of the triangle inside a big square. A tilted square is left in the middle, with side c. Now slide the triangles into the corners. The leftover space becomes one square of a and one square of b. Same triangles, same leftover area. So c squared equals a squared plus b squared.",
 bn:"এটা কেন সবসময় সত্য? একটি বড় বর্গের ভেতরে ত্রিভুজের চারটি কপি বসাও। মাঝখানে c বাহুর একটি হেলানো বর্গ বাকি থাকে। এবার ত্রিভুজগুলো সরিয়ে নাও। বাকি জায়গা হয়ে যায় a-এর বর্গ আর b-এর বর্গ। ত্রিভুজ একই, তাই বাকি ক্ষেত্রফলও সমান। অর্থাৎ c বর্গ সমান a বর্গ যোগ b বর্গ।",
 g:function(){var u=28,ox=102,oy=50;function p(x,y){return [ox+x*u,oy+y*u]}
  var tc='#a78bfa',a1='';
  [[[0,0],[3,0],[0,4]],[[3,0],[7,0],[7,3]],[[7,3],[7,7],[4,7]],[[4,7],[0,7],[0,4]]].forEach(function(t,i){a1+=F(t.map(function(q){return p(q[0],q[1])}),tc,.35,.6+i*.5)+P(t.map(function(q){return p(q[0],q[1])}),'z',tc,.6+i*.5,2)});
  var g1='<g class="cfo" style="animation-delay:8s">'+P([p(0,0),p(7,0),p(7,7),p(0,7)],'z','#f3eeff',.1,3)+a1+F([p(3,0),p(7,3),p(4,7),p(0,4)],'#fbbf24',.3,3)+T(ox+3.5*u,oy+3.7*u,'c²','#fbbf24',34,3.2)+'</g>';
  var g2='<g class="cf" style="animation-delay:8.6s">'+P([p(0,0),p(7,0),p(7,7),p(0,7)],'z','#f3eeff',99,3)+'<path d="M'+[p(0,0),p(7,0),p(7,7),p(0,7)].join('L')+'Z" fill="none" stroke="#f3eeff" stroke-width="3"/>'+
   F([p(0,0),p(4,0),p(4,4),p(0,4)],'#22d3ee',.3,0)+F([p(4,4),p(7,4),p(7,7),p(4,7)],'#fb7185',.3,0)+F([p(4,0),p(7,0),p(7,4)],tc,.35,0)+F([p(4,0),p(4,4),p(7,4)],tc,.35,0)+F([p(0,4),p(4,4),p(4,7)],tc,.35,0)+F([p(0,4),p(0,7),p(4,7)],tc,.35,0)+
   '<path d="M'+p(4,0)+'L'+p(7,4)+'M'+p(0,4)+'L'+p(4,7)+'" stroke="'+tc+'" stroke-width="2" fill="none"/><path d="M'+p(4,0)+'L'+p(4,7)+'M'+p(0,4)+'L'+p(7,4)+'" stroke="#f3eeff55" stroke-width="1.5" fill="none"/>'+
   '<text x="'+(ox+2*u)+'" y="'+(oy+2.4*u)+'" fill="#22d3ee" font-size="28" text-anchor="middle">b²</text><text x="'+(ox+5.5*u)+'" y="'+(oy+5.9*u)+'" fill="#fb7185" font-size="24" text-anchor="middle">a²</text></g>';
  return svg(g1+g2+T(200,300,'4 triangles + c²  =  4 triangles + a² + b²','#f3eeff',15,10)+T(200,335,'c² = a² + b²','#fbbf24',30,11))}},
{ex:'explaining',
 en:"Let's solve one. A right triangle has short sides six and eight. Find c. Write the formula, then put in the numbers. Six squared is thirty six. Eight squared is sixty four. Together that is one hundred. So c squared is one hundred, and c is ten.",
 bn:"চলো একটি অঙ্ক করি। সমকোণী ত্রিভুজের ছোট দুই বাহু ৬ আর ৮। c বের করো। আগে সূত্রটি লেখো, তারপর সংখ্যা বসাও। ৬ এর বর্গ ৩৬। ৮ এর বর্গ ৬৪। যোগ করলে ১০০। তাই c বর্গ ১০০, আর c সমান ১০।",
 g:function(){return svg(tri(80,170,130,98,.2)+T(145,195,'8','#22d3ee',20,1.6)+T(60,125,'6','#fb7185',20,1.9)+T(168,110,'c = ?','#fbbf24',20,2.2,'start')+
  T(200,240,'c² = a² + b²','#f3eeff',22,3.2)+T(200,272,'c² = 6² + 8²','#f3eeff',22,5.2)+T(200,304,'c² = 36 + 64 = 100','#f3eeff',22,7.2)+T(200,350,'c = 10','#fbbf24',34,9.4))}},
{ex:'happy',
 en:"Remember: in any right triangle, a squared plus b squared equals c squared. Builders, map apps and game designers use it every day. Great work today!",
 bn:"মনে রেখো: যেকোনো সমকোণী ত্রিভুজে a বর্গ যোগ b বর্গ সমান c বর্গ। নির্মাণকর্মী, ম্যাপ অ্যাপ আর গেম ডিজাইনাররা প্রতিদিন এটি ব্যবহার করেন। আজ খুব ভালো করেছ!",
 g:function(){return svg(T(200,150,'<tspan fill="#fb7185">a²</tspan> + <tspan fill="#22d3ee">b²</tspan> = <tspan fill="#fbbf24">c²</tspan>','#f3eeff',54,.3)+P([[140,250],[185,295],[270,205]],'o','#4ade80',.8,10,1)+T(200,350,'Lesson complete','#ab9dd0',18,1.8))}}
];


// ---------- AI board renderer ----------
var C={white:'#f3eeff',gold:'#fbbf24',cyan:'#22d3ee',rose:'#fb7185',violet:'#a78bfa',green:'#4ade80'};
function n(v){return Math.max(0,Math.min(400,+v||0))}
function esc(s){return String(s==null?'':s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function opsSvg(list,d){var o='';(list||[]).slice(0,14).forEach(function(p){if(!p)return;var c=C[p.c]||C.white,pts=(p.p||[]).slice(0,40).map(function(q){return [n(q[0]),n(q[1])]});d+=.7;
 if(p.k==='text'){o+=T(n(p.x),n(p.y),esc(String(p.s).slice(0,34)),c,Math.max(13,Math.min(40,+p.z||24)),d)}
 else if(p.k==='line'&&pts.length>1){if(p.fill&&pts.length>2)o+=F(pts,c,.22,d);o+=P(pts,p.close?'z':'o',c,d,+p.w||3,.8)}
 else if(p.k==='circle'){var x=n(p.x),y=n(p.y),r=Math.max(3,Math.min(180,+p.r||30));if(p.fill)o+='<circle class="cf" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" fill-opacity=".22" style="animation-delay:'+d+'s"/>';o+='<path class="cd" pathLength="1" d="M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0" stroke="'+c+'" stroke-width="3" style="animation-delay:'+d+'s"/>'}
 else if(p.k==='arrow'&&pts.length>1){var a=pts[0],b=pts[1],ang=Math.atan2(b[1]-a[1],b[0]-a[0]),h1=[b[0]-12*Math.cos(ang-.5),b[1]-12*Math.sin(ang-.5)],h2=[b[0]-12*Math.cos(ang+.5),b[1]-12*Math.sin(ang+.5)];o+=P([a,b],'o',c,d,3,.8)+P([h1,b,h2],'o',c,d+.6,3,.3)}});
 return o}
function aiSvg(steps,i){var j=i;while(j>0&&steps[j].keep)j--;var o='';for(var k=j;k<=i;k++)o+=k<i?'<g class="cst">'+opsSvg(steps[k].ops,0)+'</g>':opsSvg(steps[k].ops,.1);return svg(o)}

// ---------- state ----------
var UI={
 bn:{t:'টিচার বেছে নাও',l:'ভাষা বেছে নাও',q:'তোমার প্রশ্ন লেখো',ph:'যেমন: 2x + 3 = 7 কীভাবে সমাধান করব?',go:'ক্লাস শুরু করো',demo:'নমুনা পাঠ (পিথাগোরাস)',load:'টিচার বোর্ড সাজাচ্ছেন…',err:'পাঠ বানানো যায়নি, আবার চেষ্টা করো।',ld:'আরও সহজে বোঝাচ্ছি…'},
 hi:{t:'टीचर चुनो',l:'भाषा चुनो',q:'अपना सवाल लिखो',ph:'जैसे: 2x + 3 = 7 कैसे हल करें?',go:'क्लास शुरू करो',demo:'नमूना पाठ (पाइथागोरस)',load:'टीचर बोर्ड तैयार कर रहे हैं…',err:'पाठ नहीं बन सका, फिर कोशिश करो।',ld:'और आसान तरीके से समझा रहे हैं…'},
 en:{t:'Choose your teacher',l:'Choose a language',q:'Type your question',ph:'e.g. How do I solve 2x + 3 = 7?',go:'Start class',demo:'Sample lesson (Pythagoras)',load:'Your teacher is preparing the board…',err:'Could not build the lesson. Try again.',ld:'Explaining it more simply…'}};
var LN={bn:'বাংলা',hi:'हिन्दी',en:'English'};
var lang='bn',who='nira',S=DEMO,ai=false,q='',idx=0,playing=false,tok=0,timer=0,paused=false,netOK=true,audio=null;
var real=null;
function ensureT(){var el=$('teacher');if(!el)return null;if(real)return real;
 if(typeof NiruCharacter!=='undefined'){try{real=NiruCharacter.create(el,{character:who,assets:'classroom/teachers/'});return real}catch(e){}}
 if(!el.firstChild){var im=document.createElement('img');im.src=img(who);im.style.cssText='width:100%;height:100%;object-fit:cover;object-position:top';el.appendChild(im)}return null}
var teacher={setTalking:function(v){var r=ensureT();if(r)try{r.setTalking(v)}catch(e){}},setExpression:function(v){var r=ensureT();if(r)try{r.setExpression(v)}catch(e){}},setCharacter:function(v){var r=ensureT();if(r)try{r.setCharacter(v)}catch(e){}else{var el=$('teacher');if(el){el.innerHTML='';ensureT()}}},attachAudio:function(a){var r=ensureT();if(r)r.attachAudio(a);else throw 0}};
var prog=$('prog');
function img(k){return (window.NIRU_IMG&&NIRU_IMG[k+'-base.png'])||'classroom/teachers/'+k+'-base.png'}
function txt(s){return s.say||s[lang]||s.en}
function sceneSvg(i){return ai?aiSvg(S,i):S[i].g()}
function ex(s){return s.ex||s.mood||'explaining'}
function buildProg(){prog.innerHTML='';S.forEach(function(){prog.appendChild(document.createElement('i'))})}
function setup(p){var u=UI[lang],el=$('setup');if(!el)return;
 if(p===1)el.innerHTML='<h2>'+UI.bn.t+' · Teacher</h2><div class="crow"><button class="ccard" data-w="nira"><img src="'+img('nira')+'">Nira</button><button class="ccard" data-w="niro"><img src="'+img('niro')+'">Niro</button></div>';
 if(p===2)el.innerHTML='<h2>'+UI.bn.l+' · Language</h2><div class="crow">'+['bn','hi','en'].map(function(l){return '<button class="ccard big" data-l="'+l+'">'+LN[l]+'</button>'}).join('')+'</div>';
 if(p===3)el.innerHTML='<h2>'+u.q+'</h2><textarea id="clqq" placeholder="'+u.ph+'">'+esc(q)+'</textarea><div id="clmsg"></div><button class="pri" id="clgo">'+u.go+'</button><button class="sm" id="cldemo">'+u.demo+'</button>';
 Array.prototype.forEach.call(el.querySelectorAll('[data-w]'),function(b){b.onclick=function(){who=b.dataset.w;teacher.setCharacter(who);setup(2)}});
 Array.prototype.forEach.call(el.querySelectorAll('[data-l]'),function(b){b.onclick=function(){lang=b.dataset.l;document.documentElement.lang=lang;setup(3)}});
 if(p===3){$('go').onclick=function(){q=$('qq').value.trim();if(!q)return;$('go').disabled=true;$('msg').style.color='#ab9dd0';$('msg').textContent=u.load;
   api({q:q,lang:lang}).then(function(d){S=d.steps;ai=true;begin()}).catch(function(){$('go').disabled=false;$('msg').style.color='';$('msg').textContent=u.err})};
  $('demo').onclick=function(){S=DEMO;ai=false;begin()}}}
function api(b){return fetch('/api/lesson',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json().then(function(d){if(!r.ok||!d.steps||!d.steps.length)throw 0;return d})})}
function begin(){$('s').hidden=false;buildProg();playing=true;paused=false;$('play').textContent='⏸';if(window.speechSynthesis)speechSynthesis.getVoices();go(0)}
function voice(){var v=speechSynthesis.getVoices();return v.filter(function(x){return x.lang.toLowerCase().indexOf(lang)===0})[0]||null}
function stopSpeech(){clearTimeout(timer);if(audio){audio.onended=audio.onerror=null;audio.pause();audio=null}try{speechSynthesis.cancel()}catch(e){}teacher.setTalking(false)}
function render(){var s=S[idx];$('stage').innerHTML=sceneSvg(idx);$('stage').classList.toggle('cpaused',paused);$('cap').textContent=txt(s);teacher.setExpression(ex(s));
 Array.prototype.forEach.call(prog.children,function(e,i){e.className=i<idx?'on':i===idx?'cur':''})}
function go(i){tok++;stopSpeech();idx=Math.max(0,Math.min(S.length-1,i));render();if(playing)speak()}
function done(my){if(my!==tok)return;teacher.setTalking(false);timer=setTimeout(function(){if(my!==tok||!playing)return;if(idx<S.length-1)go(idx+1);else{playing=false;$('play').textContent='↻'}},900)}
function speakDevice(my,text){var v=window.speechSynthesis&&voice(),fb=Math.max(5000,text.length*75);teacher.setTalking(true);
 if(!v){timer=setTimeout(function(){done(my)},fb);return}
 var u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=.95;u.onend=function(){done(my)};u.onerror=function(){timer=setTimeout(function(){done(my)},1200)};speechSynthesis.speak(u)}
function speak(){var my=tok,text=txt(S[idx]);
 if(!netOK||location.protocol==='file:')return speakDevice(my,text);
 fetch('/api/speak',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:text,voice_id:(typeof NIRU_VOICE_ID!=='undefined'?NIRU_VOICE_ID:undefined)})}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){if(my!==tok)return;var a=new Audio(URL.createObjectURL(b));audio=a;try{teacher.attachAudio(a)}catch(e){teacher.setTalking(true)}a.onended=function(){done(my)};a.onerror=function(){speakDevice(my,text)};return a.play().catch(function(){speakDevice(my,text)})}).catch(function(){netOK=false;if(my===tok)speakDevice(my,text)})}
$('play').onclick=function(){
 if(!playing&&$('play').textContent==='↻'){playing=true;$('play').textContent='⏸';go(0);return}
 if(playing){playing=false;paused=true;clearTimeout(timer);try{speechSynthesis.pause()}catch(e){}if(audio)audio.pause();teacher.setTalking(false);$('stage').classList.add('cpaused');$('play').textContent='▶'}
 else{playing=true;paused=false;$('stage').classList.remove('cpaused');$('play').textContent='⏸';if(audio&&audio.paused){audio.play();teacher.setTalking(true)}else if(window.speechSynthesis&&speechSynthesis.paused){speechSynthesis.resume();teacher.setTalking(true)}else go(idx)}};
function nav(i){paused=false;$('stage').classList.remove('cpaused');$('play').textContent=playing?'⏸':'▶';go(i)}
$('prev').onclick=function(){nav(idx-1)};$('next').onclick=function(){nav(idx+1)};
$('home').onclick=function(){tok++;playing=false;stopSpeech();$('s').hidden=true;setup(1)};
$('more').onclick=function(){if(!ai){return}var my=tok;playing=false;stopSpeech();$('cap').textContent=UI[lang].ld;teacher.setExpression('thinking');
 api({q:q,lang:lang,more:txt(S[idx])}).then(function(d){var a=d.steps.map(function(s,i){s.keep=i>0&&!!s.keep;return s});S.splice.apply(S,[idx+1,0].concat(a));buildProg();playing=true;paused=false;$('play').textContent='⏸';go(idx+1)}).catch(function(){$('cap').textContent=UI[lang].err})};
document.addEventListener('visibilitychange',function(){if(document.hidden&&playing)$('play').click()});
window.NiruClass={setup:function(p){setup(p||1)}};
})();
}catch(e){window.__clsErr=String(e&&e.stack||e)}
