try{
if(!document.getElementById('cls'))document.body.insertAdjacentHTML('beforeend',"<div id=\"cls\" hidden>\n<div id=\"clstage\"></div>\n  <div id=\"clteacher\"></div>\n  <div id=\"clcap\"></div>\n  <div id=\"clbar\"><div id=\"clprog\"></div>\n    <div id=\"clctl\"><button id=\"clhome\" class=\"sm\">\u2630</button><button id=\"clprev\">\u23ee</button><button id=\"clplay\" class=\"main\">\u23f8</button><button id=\"clnext\">\u23ed</button><button id=\"clmore\" class=\"sm\">?</button></div></div>\n</div>");
(function(){
var $=function(i){return document.getElementById('cl'+i)};if(!document.getElementById('nanim')){var st=document.createElement('style');st.id='nanim';st.textContent="@keyframes nPop{0%{opacity:0;transform:scale(.2) rotate(-12deg)}70%{opacity:1;transform:scale(1.18) rotate(3deg)}100%{opacity:1;transform:scale(1) rotate(0)}}@keyframes nSlide{0%{opacity:0;transform:translateY(22px)}100%{opacity:1;transform:translateY(0)}}@keyframes nFade{0%{opacity:0}100%{opacity:1}}@keyframes nBob{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-7px) scale(1.07)}}@keyframes nPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}@keyframes nNudge{0%,100%{transform:translate(0,0)}50%{transform:translate(4px,-4px)}}@keyframes nGlow{0%,100%{opacity:1}50%{opacity:.55}}.an{transform-box:fill-box;transform-origin:center;animation-fill-mode:both,none}.an-emoji{animation:nPop .6s cubic-bezier(.3,1.5,.5,1),nBob 2.2s ease-in-out infinite}.an-box{animation:nPop .5s cubic-bezier(.3,1.5,.5,1),nPulse 2.8s ease-in-out infinite}.an-text{animation:nSlide .6s ease-out,nPulse 3.4s ease-in-out infinite}.an-circle{animation:nPop .6s cubic-bezier(.3,1.5,.5,1),nPulse 2.6s ease-in-out infinite}.an-line{animation:nFade .5s,nGlow 2.4s ease-in-out infinite}.an-arrow{animation:nFade .4s,nNudge 1.1s ease-in-out infinite}";document.head.appendChild(st)}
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
 hi:"नमस्ते! आज हम ज्यामिति का सबसे मशहूर नियम सीखेंगे: पाइथागोरस प्रमेय। यह समकोण त्रिभुज के लिए है, जिसमें एक कोना 90 डिग्री का होता है। दो छोटी भुजाएँ a और b हैं। समकोण के सामने वाली लंबी भुजा c है, इसे कर्ण कहते हैं।",
 g:function(){return svg(tri(90,300,220,170,.2)+T(200,335,'b','#22d3ee',26,2.2)+T(68,215,'a','#fb7185',26,2.6)+T(215,195,'c','#fbbf24',28,3)+T(200,60,'Right triangle','#a78bfa',20,.3)+T(200,88,'The long side c is the hypotenuse','#ab9dd0',14,.6))}},
{ex:'explaining',
 en:"About two and a half thousand years ago, builders noticed a pattern while laying square tiles. Pythagoras, a Greek thinker, studied it and showed that it always works. That is why it carries his name.",
 bn:"প্রায় আড়াই হাজার বছর আগে নির্মাণকর্মীরা বর্গাকার টাইলস বসাতে গিয়ে একটি নিয়ম লক্ষ্য করেন। গ্রিক চিন্তাবিদ পিথাগোরাস তা নিয়ে কাজ করেন এবং দেখান যে নিয়মটি সবসময় সত্য। তাই এর নাম তাঁর নামে।",
 hi:"लगभग ढाई हज़ार साल पहले कारीगरों ने चौकोर टाइलें बिछाते समय एक पैटर्न देखा। यूनानी विचारक पाइथागोरस ने इस पर काम किया और दिखाया कि यह नियम हमेशा सही होता है। इसीलिए इसका नाम उनके नाम पर है।",
 g:function(){return svg(grid(80,100,6,6,40,'#6d4fc2',.2)+P([[80,100],[320,340]],'o','#fbbf24',1.5,4,1.5)+T(200,60,'≈ 550 BC','#fbbf24',24,.3)+T(200,375,'Tiles · Pythagoras of Samos','#ab9dd0',15,2))}},
{ex:'thinking',
 en:"Here is the pattern. Take a triangle with sides three and four. Build a square on each side. The small squares hold nine and sixteen tiles. The big square holds exactly twenty five. And nine plus sixteen is twenty five!",
 bn:"নিয়মটি দেখো। যে ত্রিভুজের বাহু ৩ আর ৪, তার প্রতিটি বাহুতে একটি করে বর্গ আঁকো। ছোট বর্গ দুটিতে ৯টি আর ১৬টি ঘর। বড় বর্গে ঠিক ২৫টি ঘর। আর ৯ যোগ ১৬ সমান ২৫!",
 hi:"पैटर्न देखो। जिस त्रिभुज की भुजाएँ 3 और 4 हैं, उसकी हर भुजा पर एक वर्ग बनाओ। छोटे वर्गों में 9 और 16 खाने हैं। बड़े वर्ग में ठीक 25 खाने हैं। और 9 जमा 16 बराबर 25!",
 g:function(){var P0=[110,260],P1=[222,260],P2=[110,176];
  return svg(P([P0,P1,P2],'z','#f3eeff',.2,3)+
   F([P0,P1,[222,372],[110,372]],'#22d3ee',.18,1.2)+grid(110,260,4,4,28,'#22d3ee',1.2)+P([P0,P1,[222,372],[110,372]],'z','#22d3ee',1.2,3)+T(166,325,'16','#22d3ee',26,2.6)+
   F([P2,P0,[26,260],[26,176]],'#fb7185',.18,3)+grid(26,176,3,3,28,'#fb7185',3)+P([P2,P0,[26,260],[26,176]],'z','#fb7185',3,3)+T(68,226,'9','#fb7185',24,4.2)+
   F([P1,P2,[194,64],[306,148]],'#fbbf24',.2,5)+P([P1,P2,[194,64],[306,148]],'z','#fbbf24',5,3)+T(208,170,'25','#fbbf24',32,6.4)+
   T(200,30,'9 + 16 = 25','#f3eeff',22,8))}},
{ex:'happy',
 en:"So in every right triangle, a squared plus b squared equals c squared. The squares on the two short sides together always match the square on the long side.",
 bn:"তাই প্রতিটি সমকোণী ত্রিভুজে a বর্গ যোগ b বর্গ সমান c বর্গ। দুই ছোট বাহুর বর্গের যোগফল সবসময় অতিভুজের বর্গের সমান।",
 hi:"तो हर समकोण त्रिभुज में a का वर्ग जमा b का वर्ग बराबर c का वर्ग होता है। दोनों छोटी भुजाओं के वर्गों का जोड़ हमेशा कर्ण के वर्ग के बराबर होता है।",
 g:function(){return svg(T(200,170,'<tspan fill="#fb7185">a²</tspan> + <tspan fill="#22d3ee">b²</tspan> = <tspan fill="#fbbf24">c²</tspan>','#f3eeff',64,.4)+P([[60,205],[340,205]],'o','#a78bfa',1.4,4,1.5)+T(200,255,'The Pythagorean theorem','#ab9dd0',18,2)+T(200,290,'(short side)² + (short side)² = (long side)²','#6d4fc2',14,3))}},
{ex:'thinking',
 en:"Why is it always true? Place four copies of the triangle inside a big square. A tilted square is left in the middle, with side c. Now slide the triangles into the corners. The leftover space becomes one square of a and one square of b. Same triangles, same leftover area. So c squared equals a squared plus b squared.",
 bn:"এটা কেন সবসময় সত্য? একটি বড় বর্গের ভেতরে ত্রিভুজের চারটি কপি বসাও। মাঝখানে c বাহুর একটি হেলানো বর্গ বাকি থাকে। এবার ত্রিভুজগুলো সরিয়ে নাও। বাকি জায়গা হয়ে যায় a-এর বর্গ আর b-এর বর্গ। ত্রিভুজ একই, তাই বাকি ক্ষেত্রফলও সমান। অর্থাৎ c বর্গ সমান a বর্গ যোগ b বর্গ।",
 hi:"यह हमेशा सच क्यों है? एक बड़े वर्ग के अंदर त्रिभुज की चार प्रतिलिपियाँ रखो। बीच में भुजा c वाला एक तिरछा वर्ग बचता है। अब त्रिभुजों को कोनों में खिसका दो। बची जगह a का एक वर्ग और b का एक वर्ग बन जाती है। त्रिभुज वही हैं, इसलिए बचा क्षेत्रफल भी बराबर है। यानी c का वर्ग बराबर a का वर्ग जमा b का वर्ग।",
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
 hi:"चलो एक सवाल हल करें। एक समकोण त्रिभुज की छोटी भुजाएँ 6 और 8 हैं। c निकालो। पहले सूत्र लिखो, फिर संख्याएँ रखो। 6 का वर्ग 36। 8 का वर्ग 64। जोड़ने पर 100। इसलिए c का वर्ग 100, और c बराबर 10।",
 g:function(){return svg(tri(80,170,130,98,.2)+T(145,195,'8','#22d3ee',20,1.6)+T(60,125,'6','#fb7185',20,1.9)+T(168,110,'c = ?','#fbbf24',20,2.2,'start')+
  T(200,240,'c² = a² + b²','#f3eeff',22,3.2)+T(200,272,'c² = 6² + 8²','#f3eeff',22,5.2)+T(200,304,'c² = 36 + 64 = 100','#f3eeff',22,7.2)+T(200,350,'c = 10','#fbbf24',34,9.4))}},
{ex:'happy',
 en:"Remember: in any right triangle, a squared plus b squared equals c squared. Builders, map apps and game designers use it every day. Great work today!",
 bn:"মনে রেখো: যেকোনো সমকোণী ত্রিভুজে a বর্গ যোগ b বর্গ সমান c বর্গ। নির্মাণকর্মী, ম্যাপ অ্যাপ আর গেম ডিজাইনাররা প্রতিদিন এটি ব্যবহার করেন। আজ খুব ভালো করেছ!",
 hi:"याद रखो: किसी भी समकोण त्रिभुज में a का वर्ग जमा b का वर्ग बराबर c का वर्ग। कारीगर, मैप ऐप और गेम डिज़ाइनर इसे रोज़ इस्तेमाल करते हैं। आज बहुत अच्छा किया!",
 g:function(){return svg(T(200,150,'<tspan fill="#fb7185">a²</tspan> + <tspan fill="#22d3ee">b²</tspan> = <tspan fill="#fbbf24">c²</tspan>','#f3eeff',54,.3)+P([[140,250],[185,295],[270,205]],'o','#4ade80',.8,10,1)+T(200,350,'Lesson complete','#ab9dd0',18,1.8))}}
];


// ---------- AI board renderer ----------
var C={white:'#f3eeff',gold:'#fbbf24',cyan:'#22d3ee',rose:'#fb7185',violet:'#a78bfa',green:'#4ade80'};
function n(v){return Math.max(0,Math.min(400,+v||0))}
function esc(s){return String(s==null?'':s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function wrap(s,size){var max=Math.max(6,Math.floor(340/(size*.52))),w=String(s).split(/\s+/),L=[],c='';w.forEach(function(x){if(c&&(c+' '+x).length>max){L.push(c);c=x}else c=c?c+' '+x:x});if(c)L.push(c);return L.slice(0,3)}
function txtBlock(x,y,s,c,size,d){var L=wrap(s,size),o='';L.forEach(function(l,i){o+=T(x,y+i*size*1.25,esc(disp(l)),c,size,d)});return o}
function opsSvg(list,d){var o='',pts_=[];(list||[]).slice(0,18).forEach(function(p){if(!p)return;var d0=d+.4,o0=o;var c=C[p.c]||C.white,pts=(p.p||[]).slice(0,40).map(function(q){return [n(q[0]),n(q[1])]});d+=.4;
 if(p.k==='text'){o+=txtBlock(n(p.x),n(p.y),String(p.s).slice(0,44),c,Math.max(13,Math.min(40,+p.z||24)),d)}
 else if(p.k==='emoji'){var z=Math.max(30,Math.min(80,+p.z||52));o+='<text class="cx" x="'+n(p.x)+'" y="'+(n(p.y)+z*.35)+'" font-size="'+z+'" text-anchor="middle" style="animation-delay:'+d+'s;font-family:\'Noto Color Emoji\',\'Apple Color Emoji\',\'Segoe UI Emoji\',sans-serif">'+esc(String(p.s).slice(0,4))+'</text>'}
 else if(p.k==='box'){var w=Math.max(60,Math.min(360,+p.w||140)),h=Math.max(36,Math.min(160,+p.h||54)),x=n(p.x),y=n(p.y),x0=Math.max(8,x-w/2),y0=Math.max(8,y-h/2),R=[[x0,y0],[x0+w,y0],[x0+w,y0+h],[x0,y0+h]];o+=F(R,c,.16,d)+P(R,'z',c,d,2.5,.7)+txtBlock(x0+w/2,y0+h/2-(wrap(p.s,18).length-1)*9+6,String(p.s).slice(0,40),'#f3eeff',18,d+.3)}
 else if(p.k==='line'&&pts.length>1){if(p.fill&&pts.length>2)o+=F(pts,c,.22,d);o+=P(pts,p.close?'z':'o',c,d,+p.w||3,.8)}
 else if(p.k==='circle'){var x=n(p.x),y=n(p.y),r=Math.max(3,Math.min(180,+p.r||30));if(p.fill)o+='<circle class="cf" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" fill-opacity=".22" style="animation-delay:'+d+'s"/>';o+='<path class="cd" pathLength="1" d="M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0" stroke="'+c+'" stroke-width="3" style="animation-delay:'+d+'s"/>'}
 else if(p.k==='arrow'&&pts.length>1){var a=pts[0],b=pts[1],ang=Math.atan2(b[1]-a[1],b[0]-a[0]),h1=[b[0]-12*Math.cos(ang-.5),b[1]-12*Math.sin(ang-.5)],h2=[b[0]-12*Math.cos(ang+.5),b[1]-12*Math.sin(ang+.5)];o+=P([a,b],'o',c,d,3,.6)+P([h1,b,h2],'o',c,d+.4,3,.3)}
 var add=o.slice(o0.length);if(add){var gx=p.x!=null?n(p.x):(pts[0]?pts[0][0]:200),gy=p.y!=null?n(p.y):(pts[0]?pts[0][1]:200);pts_.push([gx,gy,d0]);o=o0+'<g class="an an-'+(p.k||'x')+'" style="animation-delay:'+d0+'s,'+(d0+.7)+'s">'+add+'</g>'}});
 if(pts_.length>1){var T=pts_[pts_.length-1][2]+.8,PP=[[pts_[0][0],pts_[0][1],0]].concat(pts_,[[pts_[pts_.length-1][0],pts_[pts_.length-1][1],T]]),kt=PP.map(function(q){return (q[2]/T).toFixed(3)}).join(';'),vx=PP.map(function(q){return Math.min(370,q[0]+14)}).join(';'),vy=PP.map(function(q){return Math.min(380,q[1]+26)}).join(';');o+='<text font-size="30" text-anchor="middle" style="pointer-events:none">\uD83D\uDC49<animate attributeName="x" values="'+vx+'" keyTimes="'+kt+'" dur="'+T+'s" fill="freeze"/><animate attributeName="y" values="'+vy+'" keyTimes="'+kt+'" dur="'+T+'s" fill="freeze"/></text>'}
 return o}
function aiSvg(steps,i){return svg(opsSvg(steps[i].ops,.1))}


// ---------- state ----------
var UI={
 bn:{t:'টিচার বেছে নাও',l:'ভাষা বেছে নাও',q:'তোমার প্রশ্ন লেখো বা বলো',ph:'যেমন: মুক্তিযুদ্ধ কীভাবে শুরু হলো?',go:'ক্লাস শুরু করো',demo:'নমুনা পাঠ (পিথাগোরাস)',load:'টিচার বোর্ড সাজাচ্ছেন…',err:'পাঠ বানানো যায়নি',ld:'আরও সহজে বোঝাচ্ছি…',th:'টিচার ভাবছেন…',lis:'শুনছি… বলো',nomic:'এই ব্রাউজারে মাইক চলে না'},
 hi:{t:'टीचर चुनो',l:'भाषा चुनो',q:'अपना सवाल लिखो या बोलो',ph:'जैसे: 2x + 3 = 7 कैसे हल करें?',go:'क्लास शुरू करो',demo:'नमूना पाठ (पाइथागोरस)',load:'टीचर बोर्ड तैयार कर रहे हैं…',err:'पाठ नहीं बन सका',ld:'और आसान तरीके से समझा रहे हैं…',th:'टीचर सोच रहे हैं…',lis:'सुन रहा हूँ… बोलो',nomic:'इस ब्राउज़र में माइक नहीं चलता'},
 en:{t:'Choose your teacher',l:'Choose a language',q:'Type or say your question',ph:'e.g. How do I solve 2x + 3 = 7?',go:'Start class',demo:'Sample lesson (Pythagoras)',load:'Your teacher is preparing the board…',err:'Could not build the lesson',ld:'Explaining it more simply…',th:'Thinking…',lis:'Listening… speak now',nomic:'Mic is not supported in this browser'}};
var LN={bn:'বাংলা',hi:'हिन्दी',en:'English'},LC={bn:'bn-BD',hi:'hi-IN',en:'en-US'};
function ic(body,fl){var st=fl?'fill:currentColor;stroke:none':'fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round',z=fl?27:22;return '<svg viewBox="0 0 24 24" style="width:'+z+'px;height:'+z+'px;display:block">'+body.replace(/<(path|rect)/g,'<$1 style="'+st+'"')+'</svg>'}
var I={
 menu:ic('<path d="M4 7h16M4 12h16M4 17h10"/>'),
 prev:ic('<path d="M18 6v12l-9-6z"/><path d="M6 5v14"/>'),
 next:ic('<path d="M6 6v12l9-6z"/><path d="M18 5v14"/>'),
 play:ic('<path d="M8 5.5v13l11-6.5z"/>',1),
 pause:ic('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>',1),
 redo:ic('<path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/>'),
 bulb:ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>'),
 mic:ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>')};
var lang='bn',who='nira',S=[],q='',idx=0,playing=false,tok=0,timer=0,paused=false,netOK=true,audio=null,sid=0,streaming=false,tail=-1,waiting=false,rec=null,ps='pause';
var vmode='';try{vmode=localStorage.getItem('niru-vmode')||''}catch(e){}
function usePhone(){return false}
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
var real=null;
function img(k){return (window.NIRU_IMG&&NIRU_IMG[k+'-base.png'])||'classroom/teachers/'+k+'-base.png'}
function ensureT(){var el=$('teacher');if(!el)return null;if(real)return real;
 if(typeof NiruCharacter!=='undefined'){try{real=NiruCharacter.create(el,{character:who,assets:'classroom/teachers/',ignoreReduceMotion:true});return real}catch(e){}}
 if(!el.firstChild){var im=document.createElement('img');im.src=img(who);im.style.cssText='width:100%;height:100%;object-fit:cover;object-position:top';el.appendChild(im)}return null}
var lipOK=false,MP={niro:[.616,.393,.072],nira:[.44,.412,.068]};try{var mpS=JSON.parse(localStorage.getItem('niru-mouth')||'{}');for(var mk in mpS)MP[mk]=mpS[mk]}catch(e){}
var mEl=null,mRaf=0,mOpen=0,mTgt=0,mNext=0,mOn=false,taps=0,tapT=0,calib=false;
function note(t){try{if(typeof toast==='function')return toast(t)}catch(e){}var c=$('cap');if(c)c.textContent=t}
var actx=null,curAn=null,tdb=null,fdb=null,peak=.06,lvl=0,mShape=null,mNext=0,mCount=0;
function unlockAudio(){try{var AC=window.AudioContext||window.webkitAudioContext;if(AC&&!actx)actx=new AC();if(actx)actx.resume()}catch(e){}}
function hookAudio(a){try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;if(!actx)actx=new AC();if(actx.state!=='running'){actx.resume();return null}
 var src=actx.createMediaElementSource(a),an=actx.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.25;src.connect(an);an.connect(actx.destination);tdb=new Uint8Array(an.fftSize);fdb=new Uint8Array(an.frequencyBinCount);peak=.06;lvl=0;return an}catch(e){return null}}
var FR={},FRL={},FRE=[],FRN='half small mid open1 open2 open3 open4 open talk1 talk2 talk3 talk4 talk mouth1 mouth2 mouth3 mouth4 mouth speak1 speak2 speak speaking a aa e i o u oh big wide wow m1 m2 m3 m4 open-1 open-2 open-3 open_1 open_2 open_3 talking mouth-open mouth_open mouthopen opened ah'.split(' '),mIdx=0;
function probeFrames(w){if(FRL[w])return;FRL[w]=1;var b=new Image();b.onload=function(){var R=b.naturalWidth/b.naturalHeight,found=[],pend=FRN.length;function fin(){FR[w]=found.sort(function(x,y){return FRN.indexOf(x[0])-FRN.indexOf(y[0])}).map(function(x){return x[1]});try{console.log('mouth frames',w,FR[w])}catch(e){}if(who===w&&mOn===false&&FR[w].length)mouth(false)}
  FRN.forEach(function(n){var im=new Image(),k=w+'-'+n+'.png';im.onload=function(){if(Math.abs(im.naturalWidth/im.naturalHeight-R)<.03)found.push([n,im.src]);if(!--pend)fin()};im.onerror=function(){if(!--pend)fin()};im.src=(window.NIRU_IMG&&NIRU_IMG[k])||('classroom/teachers/'+k)})};b.src=img(w)}
function frameEls(tc){var fr=FR[who]||[];if(!fr.length)return null;if(FRE.who!==who||FRE.tc!==tc||(FRE.length&&FRE[0].parentNode!==tc)){FRE.length=0;FRE.who=who;FRE.tc=tc;fr.forEach(function(u){var im=document.createElement('img');im.src=u;im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;display:none;z-index:3;pointer-events:none';tc.appendChild(im);FRE.push(im)})}return FRE}
function showFrame(tc,idx){var f=frameEls(tc);if(!f)return false;for(var k=0;k<f.length;k++)f[k].style.display=(k===idx-1)?'block':'none';return true}
function mouthTick(t){var tc=$('teacher');if(!mOn||!tc||!mEl){if(mEl)mEl.style.display='none';if(tc&&FRE.length)for(var z=0;z<FRE.length;z++)FRE[z].style.display='none';mRaf=0;return}
 var p=MP[who]||MP.niro,sh=null,F=(FR[who]||[]).length;
 if(curAn){curAn.getByteTimeDomainData(tdb);curAn.getByteFrequencyData(fdb);var sq=0,i;for(i=0;i<tdb.length;i++){var d=(tdb[i]-128)/128;sq+=d*d}var rms=Math.sqrt(sq/tdb.length);
  peak=Math.max(peak*.996,rms,.04);var n=rms/peak;lvl=n>lvl?n:lvl*.6+n*.4;
  if(t>mNext){var lo=0,hi=0;for(i=2;i<12;i++)lo+=fdb[i];for(i=14;i<40;i++)hi+=fdb[i];lo/=10;hi/=26;var ratio=hi/(lo+1);
   var sz=lvl<.2?0:lvl<.45?.55:lvl<.75?.8:1;
   mIdx=sz?Math.max(1,Math.ceil(sz*F)):0;
   if(!sz)mShape=null;else{var b=ratio>.75?[1.1,.3]:ratio<.32?[.68,.5]:[1,.55];mShape=[b[0]*(.8+.2*sz),b[1]*sz/.8]}
   mNext=t+55}
  sh=mShape}
 else{if(t>mNext){mCount++;if(mCount%11===0){mShape=null;mIdx=0;mNext=t+240}else if(mShape&&Math.random()<.3){mShape=null;mIdx=0;mNext=t+70+Math.random()*50}else{var q=[[1,.55],[1.08,.3],[.72,.5],[.55,.42],[.9,.22]];mShape=q[Math.floor(Math.random()*q.length)];mIdx=1+Math.floor(Math.random()*Math.max(F,1));mNext=t+90+Math.random()*70}}sh=mShape}
 if(F&&showFrame(tc,mIdx)){mEl.style.display='none'}
 else if(!sh)mEl.style.display='none';else{var w=tc.clientWidth*p[2];mEl.style.display='block';mEl.style.width=(w*sh[0])+'px';mEl.style.height=(w*sh[1])+'px';mEl.style.left=(p[0]*100)+'%';mEl.style.top=(p[1]*100)+'%'}
 mRaf=requestAnimationFrame(mouthTick)}
function mouth(v){var tc=$('teacher');if(!tc)return;
 if(!mEl||mEl.parentNode!==tc){mEl=document.createElement('div');mEl.style.cssText='position:absolute;pointer-events:none;z-index:4;display:none;transform:translate(-50%,-50%);border-radius:32% 32% 50% 50%/22% 22% 78% 78%;background:radial-gradient(ellipse 70% 42% at 50% 100%,#d4606f 0 85%,transparent 90%),#4a1422;box-shadow:0 0 0 .7px rgba(36,8,20,.9)';tc.appendChild(mEl);
  if(!tc._nc){tc._nc=1;tc.addEventListener('click',function(e){var r=tc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   if(calib){calib=false;MP[who]=[+x.toFixed(3),+y.toFixed(3),MP[who]?MP[who][2]:.07];try{var o=JSON.parse(localStorage.getItem('niru-mouth')||'{}');o[who]=MP[who];localStorage.setItem('niru-mouth',JSON.stringify(o))}catch(_){}note('Mouth saved');return}
   var n=Date.now();taps=n-tapT<700?taps+1:1;tapT=n;if(taps>=3){taps=0;calib=true;note('Tap exactly on the mouth once')}})}}
 probeFrames(who);
 if(real&&lipOK){mOn=false;if(mEl)mEl.style.display='none';return}
 mOn=!!v;if(mOn&&!mRaf)mRaf=requestAnimationFrame(mouthTick);if(!mOn&&mEl)mEl.style.display='none'}
var teacher={setTalking:function(v){var tc=$('teacher');if(tc)tc.classList.toggle('talk',!!v);var r=ensureT();mouth(v);if(r)try{r.setTalking(v)}catch(e){}},setExpression:function(v){var r=ensureT();if(r)try{r.setExpression(v)}catch(e){}},setCharacter:function(v){var r=ensureT();if(r)try{r.setCharacter(v)}catch(e){}else{var el=$('teacher');if(el){el.innerHTML='';ensureT()}}},attachAudio:function(a){var r=ensureT();if(r)r.attachAudio(a);else throw 0}};

var BW='শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো ঊনিশ বিশ একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আটাশ ঊনত্রিশ ত্রিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ চল্লিশ একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ ঊনপঞ্চাশ পঞ্চাশ একান্ন বায়ান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট ষাট একষট্টি বাষট্টি তেষট্টি চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর আটাত্তর ঊনআশি আশি একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি অষ্টাশি ঊননব্বই নব্বই একানব্বই বিরানব্বই তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই'.split(' ');
function bnW(n){if(n<100)return BW[n];if(n<1000){var h=Math.floor(n/100),r=n%100;return BW[h]+'শো'+(r?' '+BW[r]:'')}
 if(n>=1100&&n<2000){var h2=Math.floor(n/100),r2=n%100;return BW[h2]+'শো'+(r2?' '+BW[r2]:'')}
 if(n<100000){var t=Math.floor(n/1000),r3=n%1000;return BW[t]+' হাজার'+(r3?' '+bnW(r3):'')}
 if(n<10000000){var l=Math.floor(n/100000),r4=n%100000;return BW[l]+' লাখ'+(r4?' '+bnW(r4):'')}
 return String(n).split('').map(function(d){return BW[+d]}).join(' ')}
var BD='০১২৩৪৫৬৭৮৯';
function toWest(s){return String(s).replace(/[০-৯]/g,function(d){return BD.indexOf(d)})}
function disp(s){return toWest(String(s==null?'':s).replace(/[\u09F2-\u09FA]/g,''))}
function speech(s){s=String(s==null?'':s);if(!/[\u0980-\u09FF]/.test(s))return s;s=toWest(s).replace(/[\u09F2-\u09FA]/g,'');
 s=s.replace(/(\d+)\.(\d+)/g,function(m,a,b){return bnW(+a)+' দশমিক '+b.split('').map(function(d){return BW[+d]}).join(' ')});
 s=s.replace(/(\d{1,3}(?:,\d{3})+)/g,function(m){return m.replace(/,/g,'')});
 s=s.replace(/\d+/g,function(m){return m.length>7?m.split('').map(function(d){return BW[+d]}).join(' '):bnW(+m)});
 return s.replace(/%/g,' শতাংশ').replace(/\s+/g,' ').trim()}
window.NiruSpeech=speech;
var prog=$('prog');
function txt(s){return s?(s.say||s[lang]||s.en||''):''}
function sceneSvg(i){return S[i].g?S[i].g():aiSvg(S,i)}
function ex(s){return s.ex||s.mood||'explaining'}
function buildProg(){prog.innerHTML='';S.forEach(function(){prog.appendChild(document.createElement('i'))})}
function setPlay(k){ps=k;$('play').innerHTML=I[k]}
$('ctl').innerHTML='<button id="clhome">'+I.menu+'</button><button id="clprev">'+I.prev+'</button><button id="clplay" class="main">'+I.pause+'</button><button id="clnext">'+I.next+'</button><button id="clmore">'+I.bulb+'</button><button id="clmic">'+I.mic+'</button>';
function setup(p){var u=UI[lang],el=$('setup');if(!el)return;
 if(p===1)el.innerHTML='<h2>'+UI.bn.t+' · Teacher</h2><div class="crow"><button class="ccard" data-w="nira"><img src="'+img('nira')+'">Nira</button><button class="ccard" data-w="niro"><img src="'+img('niro')+'">Niro</button></div>';
 if(p===2)el.innerHTML='<h2>'+UI.bn.l+' · Language</h2><div class="crow">'+['bn','hi','en'].map(function(l){return '<button class="ccard big" data-l="'+l+'">'+LN[l]+'</button>'}).join('')+'</div>';
 if(p===3)el.innerHTML='<h2>'+u.q+'</h2><textarea id="clqq" placeholder="'+u.ph+'">'+esc(q)+'</textarea><div id="clmsg"></div><div class="crow"><button class="mic" id="clsmic">'+I.mic+'</button><button class="pri" id="clgo">'+u.go+'</button></div><button class="sm" id="cldemo">'+u.demo+'</button>';
 Array.prototype.forEach.call(el.querySelectorAll('[data-w]'),function(b){b.onclick=function(){who=b.dataset.w;real=null;$('teacher').innerHTML='';probeFrames(who);setup(2)}});
 Array.prototype.forEach.call(el.querySelectorAll('[data-l]'),function(b){b.onclick=function(){lang=b.dataset.l;document.documentElement.lang=lang;setup(3)}});
 if(p===3){var msg=function(t,bad){$('msg').style.color=bad?'':'#ab9dd0';$('msg').textContent=t},start=function(){unlockAudio();q=$('qq').value.trim();if(!q)return;$('go').disabled=true;msg(u.load);S=[];
   stream({q:q,lang:lang},0).catch(function(e){if(!S.length){$('go').disabled=false;msg(u.err+': '+(e&&e.message||''),1)}})};
  $('go').onclick=start;
  $('smic').onclick=function(){if(!SR)return msg(u.nomic,1);if(rec){rec.stop();return}$('smic').classList.add('on');msg(u.lis);rec=listen(function(t){rec=null;$('smic').classList.remove('on');if(t){$('qq').value=t;msg('');start()}else msg('')},function(t){$('qq').value=t})};
  $('demo').onclick=function(){unlockAudio();DEMO.forEach(function(s){delete s._a});S=DEMO.slice();q='Pythagorean theorem';buildProg();begin()}}}
function listen(done,status){var r=new SR(),fin='';r.lang=LC[lang];r.interimResults=true;r.onresult=function(e){var t='';for(var i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;fin=t;status(t)};r.onend=function(){done(fin)};r.onerror=function(){};try{r.start()}catch(e){done('')}return r}
// ---- streaming lesson: first step starts as soon as it arrives
function lessonPrompt(l,more,doubt){var N={bn:"Bangla (Bengali script)",hi:"Hindi (Devanagari script)",en:"English"}[l]||"English";
 return "You are a friendly animated whiteboard teacher of Niru AI. IDENTITY: You are Niru AI, built by Nur. If anyone asks who made you or which company or model is behind you, answer that you are Niru AI, built by Nur. If they press for the exact underlying model, say you do not have those details. NEVER name OpenAI, ChatGPT, GPT, Meta, Llama, Groq, Google, Gemini, Anthropic, Claude or any other company or model as your maker. Language for every say and every board text: "+N+".\n"+"Explain the topic from A to Z so that anyone, even a child, understands it easily. Teach it like a warm, brilliant teacher talking to a friend.\nOutput ONLY JSON objects, one per line (NDJSON). No markdown, no other text.\nEach line is one step: {\"say\":\"...\",\"mood\":\"happy|explaining|thinking|surprised\",\"ops\":[...]}\n\"say\" = what you speak: 2-3 natural, simple, friendly sentences in correct, standard, natural wording of the language, with a small everyday example or comparison. Explain the picture, never read the board text word for word.\nWrite ALL numbers, years and dates with Western digits 0-9 (for example 1971), NEVER with Bengali or Hindi digit characters, and never with odd symbols.\nEVERY step is a complete, self-contained board (nothing from earlier steps stays on screen), so repeat any needed context in the step itself.\nBoard is 400x400 (x right, y down), keep everything inside 20..380. Ops (use MANY pictures):\n{\"k\":\"emoji\",\"x\":200,\"y\":160,\"s\":\"\ud83d\udd25\",\"z\":56}  big emoji picture (z 36-72)\n{\"k\":\"box\",\"x\":200,\"y\":240,\"w\":150,\"h\":56,\"s\":\"short label\",\"c\":\"cyan\"}  card with label (max 4 words)\n{\"k\":\"text\",\"x\":200,\"y\":44,\"s\":\"short text\",\"c\":\"gold\",\"z\":26}  (centered, auto-wraps, max 40 chars)\n{\"k\":\"line\",\"p\":[[x,y],[x,y]],\"c\":\"cyan\",\"w\":3,\"close\":false,\"fill\":false}\n{\"k\":\"circle\",\"x\":200,\"y\":200,\"r\":40,\"c\":\"rose\",\"fill\":false}\n{\"k\":\"arrow\",\"p\":[[x1,y1],[x2,y2]],\"c\":\"violet\"}\nColors: white gold cyan rose violet green.\nLayout (never overlap!): ONE gold title text at y=44 only. Then use rows at y=130 (emoji), y=200 (boxes), y=280 (arrows/next row), y=350 (result). One item per row: x=200 (w up to 300). Two items: x=110 and x=290 (w up to 150). Three items: x=70, x=200, x=330 (w up to 110, label max 2 words). Never put more than 3 items in a row. Use arrows to show cause -> effect and order."+"\n"+(doubt?"The student is mid-lesson and asks: \""+String(doubt).slice(0,300)+"\". Current step: \""+String(more||"").slice(0,300)+"\". Answer it fully in 3-6 small steps with pictures.":more?"The student did NOT understand this step: \""+String(more).slice(0,400)+"\". Re-teach it in 3-5 very small simple steps with pictures.":"Plan: 10-14 steps covering everything A to Z: what it is, why it matters, background/history, every cause or part one by one, the main events or the method in clear order (one idea per step), a worked example (for maths show every tiny calculation as its own step), the result or impact, interesting facts or common mistakes, and a short recap. The FIRST step must be ONE short sentence so the lesson starts instantly.")}
function makeFeed(onStep){var depth=0,inS=false,esc=false,cur='';return function(t){for(var i=0;i<t.length;i++){var ch=t[i];if(depth===0&&ch!=='{')continue;cur+=ch;if(inS){if(esc)esc=false;else if(ch==='\\')esc=true;else if(ch==='"')inS=false;continue}if(ch==='"')inS=true;else if(ch==='{')depth++;else if(ch==='}'){depth--;if(depth===0){try{var o=JSON.parse(cur);if(o.steps&&o.steps.length)o.steps.forEach(onStep);else if(o.say)onStep(o)}catch(e){}cur=''}}}}}
function readBody(r,feed){var ct=r.headers.get('content-type')||'';
 if(ct.indexOf('json')>=0&&ct.indexOf('ndjson')<0)return r.json().then(function(d){feed(d.reply||JSON.stringify(d))});
 var rd=r.body.getReader(),dec=new TextDecoder(),buf='',sse=ct.indexOf('event-stream')>=0;
 function pump(){return rd.read().then(function(x){if(x.done)return;var t=dec.decode(x.value,{stream:true});
  if(!sse)feed(t);else{buf+=t;var i;while((i=buf.indexOf('\n'))>=0){var l=buf.slice(0,i).trim();buf=buf.slice(i+1);if(l.indexOf('data:')!==0)continue;var p=l.slice(5).trim();if(p==='[DONE]')continue;try{feed(JSON.parse(p).text||'')}catch(e){}}}
  return pump()})}
 return pump()}
function post(url,b){return fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){if(!r.ok||!r.body)return r.json().catch(function(){return{}}).then(function(d){throw new Error(d.error||(url+' '+r.status))});return r})}
function stream(body,at){var my=++sid,got=0;streaming=true;tail=at-1;waiting=false;
 function add(s){if(my!==sid||!s||!s.say)return;if(got===0)s.keep=false;S.splice(tail+1,0,s);tail++;got++;buildProg();warm(tail);
  if(got===1&&at===0)begin();else if(got===1||waiting){waiting=false;playing=true;paused=false;setPlay('pause');go(tail)}}
 var feed=makeFeed(add);
 function viaLesson(){return post('/api/lesson',body).then(function(r){return readBody(r,feed)})}
 function viaChat(){return post('/api/chat',{messages:[{role:'user',content:lessonPrompt(body.lang,body.more,body.doubt)+'\n\nStudent question: '+body.q}],stream:true,effort:'high'}).then(function(r){return readBody(r,feed)})}
 return viaLesson().then(function(){if(!got)throw new Error('empty')}).catch(function(e1){if(got||my!==sid)throw e1;return viaChat().then(function(){if(!got)throw new Error('empty')}).catch(function(e2){throw new Error((e1&&e1.message||'')+' | '+(e2&&e2.message||''))})}).then(function(){if(my!==sid)return;streaming=false;if(waiting){waiting=false;finish()}},function(e){if(my===sid){streaming=false;if(waiting){waiting=false;finish()}}if(!got)throw e})}
function finish(){playing=false;teacher.setTalking(false);setPlay('redo')}
function begin(){$('s').hidden=false;buildProg();playing=true;paused=false;setPlay('pause');if(window.speechSynthesis)speechSynthesis.getVoices();go(0)}
// ---- voice: prefetch audio for upcoming steps so speech starts instantly
function streamUrl(res){if(!(window.MediaSource&&MediaSource.isTypeSupported('audio/mpeg')&&res.body))return res.blob().then(function(b){return URL.createObjectURL(b)});var ms=new MediaSource(),url=URL.createObjectURL(ms),rd=res.body.getReader();return rd.read().then(function(f){ms.addEventListener('sourceopen',function(){var sb;try{sb=ms.addSourceBuffer('audio/mpeg')}catch(e){return}var add=function(b){return new Promise(function(ok,no){sb.addEventListener('updateend',ok,{once:true});sb.addEventListener('error',no,{once:true});sb.appendBuffer(b)})};(function loop(first){var p=first?(f.value?add(f.value):Promise.resolve()):rd.read().then(function(x){if(x.done)return 'end';return add(x.value)});p.then(function(r){if(r==='end'){try{ms.endOfStream()}catch(e){}}else loop(false)}).catch(function(){try{ms.endOfStream()}catch(e){}})})(true)},{once:true});return url})}
function fetchAudio(s){if(!s._a){s._a=fetch('/api/speak',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:speech(txt(s)),lang:lang,gender:(who==="nira"?"f":"m"),voice_id:(typeof NIRU_VOICE_ID!=='undefined'?NIRU_VOICE_ID:undefined)})}).then(function(r){if(!r.ok)return r.json().catch(function(){return{}}).then(function(d){throw new Error(d.error||('voice '+r.status))});return streamUrl(r)});s._a.catch(function(e){try{if(typeof toast==='function')toast(String(e&&e.message||'Voice failed').slice(0,110))}catch(_){}})}return s._a}
function warm(i){if(usePhone())return;if(!netOK||location.protocol==='file:')return;for(var k=i;k<=i+3&&k<S.length;k++)fetchAudio(S[k])}
function voice(){return null}
function stopSpeech(){clearTimeout(timer);if(audio){audio.onended=audio.onerror=null;audio.pause();audio=null}try{speechSynthesis.cancel()}catch(e){}teacher.setTalking(false)}
function render(){var s=S[idx];if(!s)return;$('stage').innerHTML=sceneSvg(idx);$('stage').classList.toggle('cpaused',paused);$('cap').textContent=disp(txt(s));teacher.setExpression(ex(s));
 Array.prototype.forEach.call(prog.children,function(e,i){e.className=i<idx?'on':i===idx?'cur':''})}
function go(i){if(!S.length)return;tok++;stopSpeech();idx=Math.max(0,Math.min(S.length-1,i));render();warm(idx);if(playing)speak()}
function done(my){if(my!==tok)return;teacher.setTalking(false);timer=setTimeout(function(){if(my!==tok||!playing)return;
 if(streaming&&idx>=tail){waiting=true;$('cap').textContent=UI[lang].th;teacher.setExpression('thinking')}
 else if(idx<S.length-1)go(idx+1);else finish()},450)}
function speakDevice(my,text){var v=window.speechSynthesis&&voice(),fb=Math.max(5000,text.length*75);teacher.setTalking(true);
 if(!v){timer=setTimeout(function(){done(my)},fb);return}
 var u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=.98;u.onend=function(){done(my)};u.onerror=function(){timer=setTimeout(function(){done(my)},1200)};speechSynthesis.speak(u)}
function speak(){var my=tok,s=S[idx],text=speech(txt(s));
 if(usePhone()||!netOK||location.protocol==='file:')return speakDevice(my,text);
 fetchAudio(s).then(function(url){if(my!==tok)return;var a=new Audio(url);audio=a;curAn=hookAudio(a);if(!curAn){try{teacher.attachAudio(a);lipOK=true}catch(e){lipOK=false}}else lipOK=false;a.onplaying=function(){teacher.setTalking(true)};a.onpause=function(){teacher.setTalking(false)};a.onended=function(){done(my)};a.onerror=function(){speakDevice(my,text)};return a.play().catch(function(){speakDevice(my,text)})}).catch(function(){netOK=false;if(my===tok)speakDevice(my,text)})}
$('play').onclick=function(){unlockAudio();
 if(ps==='redo'){playing=true;setPlay('pause');go(0);return}
 if(playing){playing=false;paused=true;clearTimeout(timer);try{speechSynthesis.pause()}catch(e){}if(audio)audio.pause();teacher.setTalking(false);$('stage').classList.add('cpaused');setPlay('play')}
 else{playing=true;paused=false;$('stage').classList.remove('cpaused');setPlay('pause');if(audio&&audio.paused){audio.play();teacher.setTalking(true)}else if(window.speechSynthesis&&speechSynthesis.paused){speechSynthesis.resume();teacher.setTalking(true)}else go(idx)}};
function nav(i){waiting=false;paused=false;$('stage').classList.remove('cpaused');if(ps!=='pause'&&ps!=='play')ps='pause';setPlay(playing?'pause':'play');go(i)}
$('prev').onclick=function(){nav(idx-1)};$('next').onclick=function(){nav(idx+1)};
$('home').onclick=function(){sid++;streaming=false;tok++;playing=false;stopSpeech();if(rec){try{rec.abort()}catch(e){}rec=null}$('s').hidden=true;setup(1)};
function ask(body){playing=false;stopSpeech();$('cap').textContent=UI[lang].ld;teacher.setExpression('thinking');
 stream(body,idx+1).catch(function(e){$('cap').textContent=UI[lang].err+': '+(e&&e.message||'')})}
$('more').onclick=function(){ask({q:q,lang:lang,more:txt(S[idx])})};
$('mic').onclick=function(){var u=UI[lang];if(!SR){$('cap').textContent=u.nomic;return}
 if(rec){rec.stop();return}
 playing=false;stopSpeech();$('mic').classList.add('on');$('cap').textContent=u.lis;teacher.setExpression('thinking');
 rec=listen(function(t){rec=null;$('mic').classList.remove('on');if(t)ask({q:q,lang:lang,doubt:t,more:txt(S[idx])});else{$('cap').textContent=disp(txt(S[idx]))}},function(t){$('cap').textContent=u.lis+' '+t})};
document.addEventListener('visibilitychange',function(){if(document.hidden&&playing)$('play').click()});
window.NiruClass={setup:function(p){setup(p||1)}};
})();
}catch(e){window.__clsErr=String(e&&e.stack||e)}
