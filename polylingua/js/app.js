const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BS=20,KEY='polylingua_v4';
const LG={de:{f:'🇩🇪',n:'Nemis tili',v:'de-DE',ch:['ä','ö','ü','ß']},ru:{f:'🇷🇺',n:'Rus tili',v:'ru-RU',ch:['ё']},en:{f:'🇬🇧',n:'Ingliz tili',v:'en-US',ch:[]},tr:{f:'🇹🇷',n:'Turk tili',v:'tr-TR',ch:['ç','ğ','ı','İ','ö','ş','ü']},ar:{f:'🇸🇦',n:'Arab tili',v:'ar-SA',ch:['ء','ة','ى','أ','إ','آ','ؤ','ئ']}};
const SEED={
de:[['der Apfel','der apfel','olma'],['das Buch','das bux','kitob'],['die Schule','di shule','maktab'],['der Freund','der froynt',"do'st"],['das Wasser','das vasser','suv'],['die Stadt','di shtat','shahar'],['die Zeit','di tsayt','vaqt'],['das Haus','das haus','uy']],
ru:[['книга','kniga','kitob'],['вода','voda','suv'],['солнце','solntse','quyosh'],['город','gorod','shahar'],['друг','drug',"do'st"],['время','vremya','vaqt'],['дом','dom','uy'],['ёж','yozh','tipratikan']],
en:[["knowledge", "nolij", "bilim", 1], ["journey", "jyorni", "sayohat", 1], ["improve", "impruv", "yaxshilamoq", 1], ["decision", "disijn", "qaror", 1], ["neighbor", "neybor", "qo'shni", 1], ["challenge", "chelenj", "sinov", 1], ["house", "haus", "uy", 1], ["friend", "frend", "do'st", 1], ["routine", "Having a daily study routine helps you learn faster.", "kun tartibi", 1], ["weekly", "We have a weekly test every Friday.", "haftalik", 1], ["daily", "Reading is part of my daily life.", "kunlik", 1], ["at least", "You should study for at least 30 minutes a day.", "kamida", 1], ["revise", "I always revise new words before going to sleep.", "takrorlamoq", 1], ["active", "Try to be an active learner in class.", "faol", 1], ["say it aloud", "Don't just read the word; say it aloud to practise pronunciation.", "ovoz chiqarib aytmoq", 1], ["silently", "She sat in the library and read silently.", "ovoz chiqarmay, ichida", 1], ["highlight", "I highlight the most important sentences in the text.", "belgilab qo'ymoq", 1], ["highlighter pen", "Use a yellow highlighter pen to mark key vocabulary.", "belgilovchi marker", 1], ["rub out", "If you make a mistake in pencil, you can rub it out.", "o'chirib tashlamoq (qalam yozuvini)", 1], ["rubber", "Can I borrow your rubber for a second?", "o'chirg'ich", 1], ["cover", "Cover the right side of the page and test yourself.", "qoplamoq", 1], ["lecture", "Our professor gave an interesting lecture on history.", "ma'ruza", 1], ["pronunciation", "Listening to podcasts will improve your pronunciation.", "talaffuz", 1], ["expand", "Reading books is the best way to expand your vocabulary.", "kengaytirmoq, oshirmoq", 1], ["synonym", "\"Happy\" is a synonym for \"glad\"", "sinonim", 1], ["opposite", "\"Hot\" is the opposite of \"cold\".", "teskarisi, zid ma'noli so'z", 1], ["dirty", "Wash your hands; they are dirty.", "kir, iflos", 1], ["filthy", "After playing football in the rain, his shoes were filthy.", "o'ta iflos, jirkanch", 1], ["permanent", "She is looking for a permanent job in Tashkent.", "doimiy", 1], ["temporary", "This is only a temporary solution to the problem.", "vaqtinchalik", 1], ["kind", "It was very kind of you to help me.", "mehribon", 1], ["rude", "It is rude to interrupt people when they are speaking.", "qo'pol", 1], ["smooth", "The surface of the table is completely smooth.", "silliq, mayin, yumshoq", 1], ["rough", "His hands were rough from hard work.", "g'adir-budur, qo'pol, qattiq", 1], ["entrance", "I'll meet you at the main entrance of the building.", "kirish (joyi)", 1], ["exit", "In case of fire, use the emergency exit.", "chiqish", 1], ["dead", "The plants are dead because nobody watered them.", "o'lik", 1], ["alive", "Luckily, everyone in the accident is still alive.", "tirik", 1], ["accept", "He decided to accept their job offer.", "qabul qilmoq", 1], ["reject", "The bank rejected my loan application.", "rad etmoq", 1], ["argue", "They always argue about money.", "bahslashmoq, janjallashmoq", 1], ["argument", "She had a big argument with her brother yesterday.", "bahs, munozara, janjal", 1], ["advice", "My teacher gave me some good advice before the exam.", "maslahat(1)", 1], ["communicate", "People communicate easily using social media today.", "muloqot qilmoq", 1], ["translation", "The translation of this article from English into Uzbek took two hours.", "tarjima", 1], ["phonemics", "Learning phonemics helps you read pronunciation symbols in a dictionary", "tovush tizimi", 1], ["mess", "My desk is a complete mess after studying for the exam", "tartibsizlik, chalkashlik", 1], ["untidy", "His handwriting is very untidy, so it's hard to read.", "betartib", 1], ["draw", "Sometimes I draw a quick picture to remember a new word.", "chizmoq", 1], ["make a note of", "Make a note of any new words you hear in the listening test.", "yozib olmoq", 1], ["forget", "If you don't review new vocabulary, you will easily forget it", "unutmoq", 1], ["topic", "Climate change is a common topic in IELTS Writing Task 2.", "mavzu", 1], ["note down", "Please note down the deadline for the assignment.", "yozib olmoq(1)", 1], ["translate into", "Can you translate this sentence into English?", "-ga tarjima qilmoq", 1], ["explanation", "The teacher gave a clear explanation of the grammar rule.", "tushuntirish", 1], ["description", "Writing Task 1 often asks for a description of a graph or chart.", "ta'rif", 1], ["tip", "Here is a useful tip for remembering phrasal verbs.", "maslahat(2)", 1], ["mix up", "Don't mix up \"affect\" and \"effect\" when you write.", "aralashtirmoq", 1], ["in particular", "I enjoy reading English articles, in particular ones about technology.", "ayniqsa", 1], ["date", "Always write the date at the top of each new page in your notebook.", "sana", 1], ["necessary", "It isn't necessary to learn every single word in the dictionary.", "kerakli", 1], ["unnecessary", "Using too many complicated words can make your essay sound unnecessary long.", "keraksiz", 1], ["awful", "The weather was awful yesterday, so we stayed home.", "juda yomon", 1], ["terrible", "I have a terrible headache today.", "dahshatli", 1], ["dreadful", "The traffic in the city center was dreadful this morning.", "rasvo, qo'rqinchili", 1], ["enjoy", "I really enjoy learning new idioms.", "zavqlanmoq", 1], ["pleasure", "It was a pleasure talking to you today.", "xursandchilik", 1], ["get pleasure", "Many people get pleasure from helping others.", "zavqlanmoq", 1], ["enjoyment", "Music brings a lot of enjoyment to my daily routine.", "rohatlanish", 1], ["enjoyable", "Group study can be very enjoyable if everyone participates.", "maroqli", 1], ["collocation", "\"Make a mistake\" is a common English collocation.", "so'z birikmasi", 1], ["spend time", "Try to spend time reviewing flashcards every evening.", "vaqt sarflamoq", 1], ["tip(other mean)", "They left a generous tip for the waiter at the restaurant.", "choy-chaqa", 1], ["diet", "A healthy diet includes fruit, vegetables, and whole grains.", "parhez", 1], ["lay the table", "Could you please lay the table while I finish cooking?", "dasturxon yozmoq", 1], ["count", "Remember to count the words in your IELTS essay.", "hisoblamoq, sanamoq", 1], ["dig", "Farmers dig the soil before planting seeds.", "qazimoq", 1], ["add up", "Let's add up all the expenses for this month.", "yig'indini hisoblamoq", 1], ["raw", "Sushi is usually made with raw fish and rice.", "xom, pishmagan", 1], ["frozen", "We bought some frozen vegetables from the supermarket.", "muzlagan", 1], ["dictionary", "You should buy a good English-English dictionary.", "lug'at", 1], ["bilingual", "A bilingual dictionary helps you translate words into your own language.", "ikki tilli", 1], ["practice", "Using a dictionary regularly gives you good practice in reading.", "amaliyot", 1], ["available", "Many free dictionaries are available online.", "mavjud", 1], ["look up", "If you don't know a word, look it up in your dictionary.", "qidirib topmoq", 1], ["phonemic symbol", "Phonemic symbols show you how a word sounds.", "transkripsiya belgisi", 1], ["definition", "Read the definition carefully to understand the exact meaning.", "ta'rif", 1], ["bold", "New words are usually printed in bold.", "qalin", 1], ["italic", "The word noun is often written in italic letters.", "kursiv, qiya", 1], ["part of speech", "Check the part of speech to see if it's a noun or a verb.", "so'z turkumi", 1], ["fixed", "It is a fixed expression, so you can't change the words.", "qat'iy, o'zgarmas", 1], ["pronounce", "How do you pronounce this word?", "talaffuz qilmoq", 1], ["define", "Dictionaries define words clearly and simply.", "ta'riflamoq", 1], ["emphasise", "The note emphasises the difference between the two meanings.", "urg'u bermoq", 1], ["relating to", "This word is used in contexts relating to business.", "-ga oid", 1], ["connected to/with", "The term is connected with modern technology.", "-ga bog'liq / aloqador", 1], ["amount", "You can spend a large amount of time checking words.", "miqdor", 1], ["official", "You need an official document to prove your identity.", "rasmiy", 1], ["behave", "The children behaved very well during the lesson.", "o'zini tutmoq", 1], ["industrial", "Manchester was an important industrial city.", "sanoatlashgan", 1], ["sum", "He paid a large sum of money for the rare book.", "summa, pul miqdori", 1], ["pretend", "She pretended to understand, but she didn't.", "o'zini ... qilib ko'rsatmoq", 1], ["certificate", "You get a certificate at the end of the course.", "sertifikat", 1], ["not at all", "\"Is it difficult?\" — \"Not at all.\"", "hech ham emas, mutlaqo yo'q", 1], ["legal", "Is it legal to download that dictionary for free?", "qonuniy", 1], ["tick", "Tick the words you already know.", "“✓” belgisi qo'ymoq / belgilamoq", 1], ["guess", "Try to guess the meaning before looking it up.", "taxmin qilmoq", 1]],
tr:[['kitap','kitap','kitob'],['okul','okul','maktab'],['arkadaş','arkadash',"do'st"],['şehir','shehir','shahar'],['zaman','zaman','vaqt'],['güzel','gyuzel','chiroyli'],['ev','ev','uy'],['su','su','suv']],
ar:[['كتاب','kitāb','kitob'],['ماء','mā\'','suv'],['شمس','shams','quyosh'],['مدينة','madīna','shahar'],['صديق','sadīq',"do'st"],['وقت','waqt','vaqt'],['بيت','bayt','uy'],['مدرسة','madrasa','maktab']]};
const ds=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>ds(new Date()),yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return ds(d)};
function def(){const v={};for(const l in SEED)v[l]=SEED[l].map((a,i)=>({id:l+'_s'+i,word:a[0],pron:a[1],meaning:a[2],mem:!!a[3],b:Math.floor(i/BS)}));
  return{lang:'de',tab:'home',goal:20,done:{d:today(),ids:[]},streak:{last:'',n:0},updatedAt:0,vocab:v,sel:{de:0,ru:0,en:0,tr:0,ar:0},dir:'t2u',speed:.9}}
function fix(s){const b=def();const v=Object.assign({},b.vocab,s.vocab||{});s=Object.assign(b,s);s.vocab=v;if(![0.6,0.8,0.9,1].includes(+s.speed))s.speed=0.9;s.sel=Object.assign({de:0,ru:0,en:0,tr:0,ar:0},s.sel);
  for(const l in s.vocab){if(!Array.isArray(s.vocab[l]))s.vocab[l]=[];s.vocab[l].forEach((w,i)=>{if(w.b==null)w.b=Math.floor(i/BS);if(w.mem==null)w.mem=!!w.memorized})}
  if(!LG[s.lang])s.lang='de';if(!['home','learn','quiz','words'].includes(s.tab))s.tab='home';
  if(!s.done||!Array.isArray(s.done.ids)||s.done.d!==today())s.done={d:today(),ids:[]};if(!s.streak)s.streak={last:'',n:0};
  if(s.seedV!==2){for(const l in SEED){const ws=s.vocab[l]||(s.vocab[l]=[]),have=new Map(ws.map(w=>[String(w.word).trim().toLowerCase(),w]));
    SEED[l].forEach((a,i)=>{const k=a[0].trim().toLowerCase(),ex=have.get(k);
      if(ex){if(a[3])ex.mem=true;return}
      const mb=Math.max(0,...ws.map(w=>w.b)),b=ws.length?(ws.filter(w=>w.b===mb).length<BS?mb:mb+1):0;
      ws.push({id:l+'_s'+i,word:a[0],pron:a[1],meaning:a[2],mem:!!a[3],b});have.set(k,ws[ws.length-1])})}
    s.seedV=2}
  return s}
function load(){try{const r=localStorage.getItem(KEY)||localStorage.getItem('polylingua_v3_state');if(r)return fix(JSON.parse(r))}catch(e){}return def()}
let S=load();
const save=()=>{S.updatedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}window.dispatchEvent(new Event('pl:saved'))};
const W=(l=S.lang)=>S.vocab[l]||(S.vocab[l]=[]);
const NB=(l=S.lang)=>Math.max(1,...W(l).map(w=>w.b+1));
const BW=(l,b)=>W(l).filter(w=>w.b===b);
const selB=()=>{const n=Math.min(S.sel[S.lang]||0,NB()-1);S.sel[S.lang]=n;return n};

function mark(id){if(S.done.d!==today())S.done={d:today(),ids:[]};
  if(!S.done.ids.includes(id)){S.done.ids.push(id);
    if(S.streak.last!==today()){S.streak.n=S.streak.last===yday()?S.streak.n+1:1;S.streak.last=today()}}
  save();rHome()}
let tt;function toast(m,lbl,fn){const t=$('#toast');t.innerHTML='<span>'+E(m)+'</span>'+(lbl?'<button>'+E(lbl)+'</button>':'');t.classList.remove('h');
  if(lbl)t.querySelector('button').onclick=()=>{fn();t.classList.add('h')};clearTimeout(tt);tt=setTimeout(()=>t.classList.add('h'),lbl?5000:2600)}
function boom(){const c=$('#cf'),x=c.getContext('2d');c.style.display='block';c.width=innerWidth;c.height=innerHeight;
  const P=Array.from({length:150},()=>({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*18,vy:Math.random()*-17-4,s:5+Math.random()*7,c:'hsl('+Math.random()*360+',90%,62%)',r:Math.random()*6}));let n=0;
  (function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.36;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});
  if(++n<120)requestAnimationFrame(f);else{x.clearRect(0,0,c.width,c.height);c.style.display='none'}})()}

/* speech */
function pickVoice(l){const m=LG[l],vs=speechSynthesis.getVoices()||[],lc=m.v.toLowerCase(),p=lc.slice(0,2),off=!navigator.onLine;let best=null,bs=-1e9;
  vs.forEach(x=>{const vl=(x.lang||'').replace('_','-').toLowerCase();if(!vl.startsWith(p))return;
    const n=(x.name||'').toLowerCase();let sc=0;
    if(vl===lc)sc+=20;
    if(/neural|natural|enhanced|premium|wavenet|studio/.test(n))sc+=30;
    if(/google/.test(n))sc+=10;
    if(/espeak|compact|robot/.test(n))sc-=40;
    if(x.localService)sc+=off?100:3;else if(off)sc-=100;
    if(sc>bs){bs=sc;best=x}});
  return best}
function say(text,l=S.lang){if(!text)return;const m=LG[l];
  if(window.AndroidBridge&&typeof AndroidBridge.speak==='function'){AndroidBridge.speak(text,m.v,S.speed);return}
  if(!('speechSynthesis' in window))return;
  const vs=speechSynthesis.getVoices()||[],v=pickVoice(l);
  if(vs.length&&!v){toast(m.n+" ovozi qurilmada yo'q. Telefon sozlamalaridan ovoz paketini yuklang.");return}
  speechSynthesis.cancel();setTimeout(()=>{const u=new SpeechSynthesisUtterance(text);u.lang=m.v;u.rate=S.speed;u.pitch=1;u.volume=1;if(v)u.voice=v;speechSynthesis.speak(u)},80)}
if('speechSynthesis' in window)speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices();

/* answer checking */
const nz=s=>String(s||'').trim().replace(/\s+/g,' ').replace(/[ʻʼ‘’`´ʹ]/g,"'");
const AR=s=>s.replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى|ی/g,'ي').replace(/ة/g,'ه').replace(/ک/g,'ك').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
const fold=(s,l)=>l==='de'?s.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/Ä/g,'Ae').replace(/Ö/g,'Oe').replace(/Ü/g,'Ue')
  :l==='tr'?s.replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı|İ/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u')
  :l==='ru'?s.replace(/ё/g,'е'):l==='ar'?AR(s):s;
const up=s=>/^\p{Lu}/u.test(s);
function check(u,e,l){u=nz(u);e=nz(e);const SP="Imlo mos kelmadi",CP="Nemis otlari bosh harf bilan yoziladi";
  if(l==='de'){const m=/^(der|die|das)\s+(.+)$/i,a=u.match(m),b=e.match(m);
    if(b){if(!a||a[1].toLowerCase()!==b[1].toLowerCase())return"Artikl (der/die/das) noto'g'ri yoki yo'q";
      if(up(b[2])&&!up(a[2]))return CP;return fold(a[2],l)===fold(b[2],l)?'':SP}
    if(up(e)&&!up(u))return CP;return fold(u,l)===fold(e,l)?'':SP}
  const lo=x=>l==='tr'?x.replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase():x.toLowerCase();return fold(lo(u),l)===fold(lo(e),l)?'':SP}
function checkMean(u,e){u=nz(u).toLowerCase();if(!u)return false;const x=nz(e).toLowerCase();return u===x||x.split(/[\/,;]+/).map(s=>s.trim()).includes(u)}

/* nav */
function go(t){S.tab=t;save();$$('.tab').forEach(s=>s.classList.toggle('on',s.id==='t-'+t));$$('.nt').forEach(b=>b.classList.toggle('on',b.dataset.v===t));
  if(t==='home')rHome();if(t==='learn')rLearn();if(t==='quiz'&&!Q)rQSetup();if(t==='words')rWords();scrollTo({top:0,behavior:'smooth'})}
function rPills(){$('#pills').innerHTML=Object.keys(LG).map(l=>'<button class="pill'+(l===S.lang?' on':'')+'" data-a="lang" data-v="'+l+'">'+LG[l].f+' '+l.toUpperCase()+'</button>').join('')}
function rHome(){const n=S.done.ids.length,g=Math.max(1,+S.goal||20),p=Math.min(1,n/g);
  $('#rn').textContent=n;$('#rg').textContent=g;$('#rf').style.strokeDashoffset=327*(1-p);$('#goal').value=g;
  const all=Object.values(S.vocab).flat(),mem=all.filter(w=>w.mem).length;
  $('#stats').innerHTML=[['<span class="fire">🔥</span> '+S.streak.n,'kun ketma-ket'],['✅ '+mem,'yodlangan so\'z'],['📖 '+all.length,'jami so\'z']].map((a,i)=>'<div class="g stat" style="animation:pop .5s both;animation-delay:'+i*90+'ms;margin:0"><b>'+a[0]+'</b><span class="mu">'+a[1]+'</span></div>').join('');
  $('#lcards').innerHTML=Object.keys(LG).map(l=>'<button class="lc'+(l===S.lang?' on':'')+'" data-a="lang" data-v="'+l+'"><b>'+LG[l].f+'</b>'+LG[l].n+'<div class="mu">'+W(l).length+" so'z</div></button>").join('');
  $('#hb').innerHTML=Array.from({length:NB()},(_,i)=>{const ws=BW(S.lang,i),m=ws.filter(w=>w.mem).length;
    return'<button class="bc" style="--i:'+i+'" data-a="openb" data-v="'+i+'">'+(i+1)+'-bo\'lim<div class="mu">'+m+'/'+ws.length+' yodlandi</div><div class="bar" style="margin-top:8px"><i style="width:'+(ws.length?m/ws.length*100:0)+'%"></i></div></button>'}).join('')}

/* learn */
let L={k:'',o:[],i:0,f:false};
function curW(){return W().find(w=>w.id===L.o[L.i])}
function rLearn(){const l=S.lang,sel=selB(),ws=BW(l,sel),k=l+sel+ws.map(w=>w.id).join();
  if(L.k!==k){L={k,o:ws.map(w=>w.id),i:0,f:false}}
  $('#lsel').innerHTML=Array.from({length:NB()},(_,i)=>'<option value="'+i+'"'+(i===sel?' selected':'')+'>'+(i+1)+"-bo'lim ("+BW(l,i).length+'/20)</option>').join('');
  $('#spd').value=String(S.speed);$('#dirb').textContent=S.dir==='t2u'?l.toUpperCase()+' → UZ':'UZ → '+l.toUpperCase();
  const m=ws.filter(w=>w.mem).length;$('#lmem').textContent=m+' / '+ws.length+' yodlandi';
  const w=curW();
  if(!w){$('#lctl').classList.add('h');$('#lcnt').textContent='0 / 0';$('#lbar').style.width='0';
    $('#stage').innerHTML='<div class="g" style="text-align:center"><div style="font-size:44px">📭</div><h2>Bu bo\'limda so\'z yo\'q</h2><p style="margin:6px 0 12px">Birinchi so\'zingizni qo\'shing!</p><button class="btn" data-a="add">＋ So\'z qo\'shish</button></div>';return}
  $('#lctl').classList.remove('h');$('#lcnt').textContent=(L.i+1)+' / '+L.o.length;$('#lbar').style.width=((L.i+1)/L.o.length*100)+'%';
  const mb=$('#memb');mb.textContent=w.mem?'✓ Yodlangan':'✓ Yodladim';mb.className='btn '+(w.mem?'s':'ok');
  const t=S.dir==='t2u',sp='<button class="btn s sm" data-a="speak" data-v="'+w.id+'">🔊 Eshitish</button>';
  const wd='<div class="big" dir="auto">'+E(w.word)+'</div>'+(w.pron?'<div class="pr">['+E(w.pron)+']</div>':'')+sp,md='<div class="big" dir="auto">'+E(w.meaning)+'</div>';
  $('#stage').innerHTML='<div class="c3d"><div class="fc'+(L.f?' f':'')+'" data-a="flip" tabindex="0"><div class="face front">'+(t?wd:md)+'<span class="mu">Aylantirish uchun bosing</span></div><div class="face back">'+(t?md:wd)+'<span class="mu">Qaytarish uchun bosing</span></div></div></div>'}
function step(d){if(!L.o.length)return;L.i=(L.i+d+L.o.length)%L.o.length;L.f=false;rLearn()}

/* words */
let WB=0;
function rWords(){const l=S.lang,q=nz($('#srch').value).toLowerCase(),n=NB();if(WB>=n)WB=0;
  $('#wpills').innerHTML=q?'':Array.from({length:n},(_,i)=>'<button class="btn sm'+(i===WB?'':' s')+'" data-a="wb" data-v="'+i+'">'+(i+1)+'-bo\'lim · '+BW(l,i).length+'</button>').join('');
  const ws=q?W(l).filter(w=>(w.word+w.meaning).toLowerCase().includes(q)):BW(l,WB);
  $('#wlist').innerHTML=ws.length?ws.map((w,i)=>'<div class="wi" style="--i:'+i+'"><div style="min-width:0"><b dir="auto">'+E(w.word)+'</b> '+(w.pron?'<span class="pr">['+E(w.pron)+']</span> ':'')+(w.mem?'<span class="tag">✓</span>':'')+'<div class="mu">'+E(w.meaning)+'</div></div><div class="row" style="flex-shrink:0"><button class="btn s sm" data-a="speak" data-v="'+w.id+'">🔊</button><button class="btn s sm" data-a="edit" data-v="'+w.id+'">✏️</button><button class="btn s sm" data-a="del" data-v="'+w.id+'">🗑️</button></div></div>').join(''):'<p style="text-align:center;padding:14px">So\'z topilmadi. Yangi so\'z qo\'shing!</p>'}

/* modal */
let editId=null;
function chars(box,inp){const l=S.lang;box.innerHTML=LG[l].ch.map(c=>'<button type="button">'+c+'</button>').join('');
  box.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=$(inp),s=i.selectionStart??i.value.length,t=i.selectionEnd??s;i.value=i.value.slice(0,s)+b.textContent+i.value.slice(t);i.focus();i.setSelectionRange(s+1,s+1)}}
function openM(id){editId=id||null;const w=id&&W().find(x=>x.id===id);
  $('#mt').textContent=w?"So'zni tahrirlash":'Yangi so\'z · '+LG[S.lang].f;$('#mmodes').classList.toggle('h',!!w);$('#lw').textContent=LG[S.lang].n+' so\'zi *';
  $('#iw').value=w?w.word:'';$('#ip').value=w?w.pron:'';$('#im').value=w?w.meaning:'';$('#ib').value='';mode('one');chars($('#mch'),'#iw');
  $('#md').classList.remove('h');setTimeout(()=>$('#iw').focus(),60)}
function mode(m){$('#f1').classList.toggle('h',m!=='one');$('#f2').classList.toggle('h',m!=='bulk')}
const closeM=()=>$('#md').classList.add('h');
function addW(word,pron,meaning){const l=S.lang,ws=W(l),mb=Math.max(0,...ws.map(w=>w.b));
  const b=ws.length?(BW(l,mb).length<BS?mb:mb+1):0;ws.push({id:l+'_'+Date.now()+'_'+Math.random().toString(36).slice(2,6),word,pron,meaning,mem:false,b})}
const dup=(word,ex)=>W().some(w=>w.id!==ex&&nz(w.word).toLowerCase()===nz(word).toLowerCase());
$('#f1').onsubmit=e=>{e.preventDefault();const word=nz($('#iw').value),pron=nz($('#ip').value),meaning=nz($('#im').value);if(!word||!meaning)return;
  if(dup(word,editId)){toast("Bu so'z allaqachon bor");return}
  if(editId){Object.assign(W().find(w=>w.id===editId),{word,pron,meaning})}else addW(word,pron,meaning);
  save();closeM();rAll();toast(editId?'Saqlandi ✓':"So'z qo'shildi ✓")};
$('#f2').onsubmit=e=>{e.preventDefault();let ok=0,bad=0,dp=0;
  $('#ib').value.split('\n').forEach(line=>{line=line.replace(/^\s*\d+[.)]\s*/,'').trim();if(!line)return;
    const p=line.split(/\s+[-–—:]\s+|\t+/);if(p.length<2){bad++;return}
    const w=nz(p[0]),m=nz(p.slice(1).join(' - '));if(!w||!m){bad++;return}if(dup(w)){dp++;return}addW(w,'',m);ok++});
  if(!ok){toast("Hech narsa qo'shilmadi. Format: so'z - tarjima (tire atrofida bo'sh joy bilan)");return}
  save();closeM();rAll();toast(ok+" ta so'z qo'shildi"+(bad?', '+bad+' qator o\'qilmadi':'')+(dp?', '+dp+' takror':''))};

/* quiz */
let Q=null;
function rQSetup(){const n=NB(),v=$('#qb').value;$('#qb').innerHTML='<option value="all">Hamma bo\'limlar ('+W().length+')</option>'+Array.from({length:n},(_,i)=>'<option value="'+i+'">'+(i+1)+"-bo'lim ("+BW(S.lang,i).length+')</option>').join('');if(v&&$('#qb option[value="'+v+'"]'))$('#qb').value=v;
  ['qsetup'].forEach(i=>$('#'+i).classList.remove('h'));$('#qact').classList.add('h');$('#qres').classList.add('h')}
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function startQ(pool,type,cnt){const all=W();
  if(type==='choice'&&new Set(all.map(w=>w.meaning)).size<4){toast("4 variantli test uchun kamida 4 ta turli so'z kerak");return}
  if(!pool.length){toast("Bu bo'limda so'z yo'q");return}
  const qs=shuf(pool).slice(0,cnt).map((w,i)=>({w,ask:type==='t2u'?'t':type==='u2t'?'u':(i%2?'t':'u'),mode:type==='choice'?'c':'w',done:false}));
  Q={lang:S.lang,type,cnt,qs,i:0,sc:0,miss:[]};$('#qsetup').classList.add('h');$('#qres').classList.add('h');$('#qact').classList.remove('h');rQ()}
function rQ(){const q=Q.qs[Q.i],n=Q.qs.length,m=LG[Q.lang];
  $('#qprog').textContent='Savol '+(Q.i+1)+' / '+n;$('#qscore').textContent='Ball: '+Q.sc;$('#qbar').style.width=(Q.i/n*100)+'%';
  $('#qdir').textContent=q.ask==='t'?Q.lang.toUpperCase()+' → UZ':'UZ → '+Q.lang.toUpperCase();
  $('#qq').textContent=q.ask==='t'?q.w.word:q.w.meaning;$('#qpr').textContent=q.ask==='t'&&q.w.pron?'['+q.w.pron+']':'';$('#qaud').classList.toggle('h',q.ask!=='t');
  $('#qfb').innerHTML='';$('#qnext').classList.add('h');const qa=$('#qq').parentElement;qa.style.animation='none';qa.offsetHeight;qa.style.animation='pop .4s';
  if(q.mode==='w'){$('#qtype').classList.remove('h');$('#qopts').classList.add('h');const i=$('#qin');i.value='';i.disabled=false;i.placeholder=q.ask==='t'?'Tarjimasi':LG[Q.lang].n+' so\'zi';
    q.ask==='u'?chars($('#qch'),'#qin'):($('#qch').innerHTML='');setTimeout(()=>i.focus(),60)}
  else{$('#qtype').classList.add('h');const o=$('#qopts');o.classList.remove('h');const key=q.ask==='t'?'meaning':'word',cor=q.w[key];
    const ds=shuf([...new Set(W(Q.lang).filter(w=>w.id!==q.w.id).map(w=>w[key]).filter(x=>x!==cor))]).slice(0,3);q.opts=shuf([cor,...ds]);
    o.innerHTML=q.opts.map((t,i)=>'<button class="opt" dir="auto" data-a="qopt" data-v="'+i+'">'+E(t)+'</button>').join('')}}
function fin(ok,user,exp,why){const q=Q.qs[Q.i];q.done=true;
  if(ok){Q.sc++;mark(q.w.id)}else Q.miss.push({w:q.w,user,exp,why});
  $('#qscore').textContent='Ball: '+Q.sc;
  $('#qfb').innerHTML=ok?'<div class="fb ok">✅ To\'g\'ri! <b dir="auto">'+E(exp)+'</b></div>':'<div class="fb bad">❌ Xato'+(why?' ('+E(why)+')':'')+'<br>Sizniki: <b dir="auto">'+E(user)+'</b><br>To\'g\'ri javob: <b dir="auto">'+E(exp)+'</b></div>';
  const last=Q.i+1>=Q.qs.length;$('#qnext').textContent=last?'Natijani ko\'rish 🏁':'Keyingi (Enter) →';$('#qnext').classList.remove('h');$('#qin').disabled=true}
function qCheck(){const q=Q.qs[Q.i];if(q.done)return;const v=$('#qin').value;if(!nz(v))return;
  if(q.ask==='t'){const ok=checkMean(v,q.w.meaning);fin(ok,v,q.w.meaning,ok?'':'Imlo mos kelmadi')}
  else{const r=check(v,q.w.word,Q.lang);fin(!r,v,q.w.word,r)}}
function qOpt(i,btn){const q=Q.qs[Q.i];if(q.done)return;const key=q.ask==='t'?'meaning':'word',cor=q.w[key],ch=q.opts[i];
  $$('.opt').forEach(b=>{b.disabled=true;if(q.opts[b.dataset.v]===cor)b.classList.add('ok')});if(ch!==cor)btn.classList.add('bad');fin(ch===cor,ch,cor,'')}
function qNext(){if(Q.i+1<Q.qs.length){Q.i++;rQ();return}
  const n=Q.qs.length,p=Math.round(Q.sc/n*100);$('#qact').classList.add('h');$('#qres').classList.remove('h');
  $('#qem').textContent=p>=90?'🏆':p>=70?'🎉':p>=40?'💪':'🌱';$('#qrt').textContent=p>=70?'Ajoyib natija!':p>=40?'Yomon emas!':'Davom eting!';$('#qrs').textContent=Q.sc+' / '+n+' ('+p+'%)';
  $('#qml').innerHTML=Q.miss.length?Q.miss.map(m=>'<div class="wi"><div><b dir="auto">'+E(m.w.word)+'</b><div class="mu">'+E(m.w.meaning)+'</div></div><span class="mu">siz: '+E(m.user)+'</span></div>').join(''):'<p style="text-align:center">Hammasi to\'g\'ri! 🎯</p>';
  $('#qretry').classList.toggle('h',!Q.miss.length);if(p>=70)boom()}

/* pdf */
const NONET="Internetga ulanmagansiz. PDF yaratish uchun internet kerak";
const LIBS=[['jspdf','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'],['html2canvas','https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js']];
const ldScript=src=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=()=>{e.remove();no()};document.head.appendChild(e)});
async function pdfLibs(){const need=LIBS.filter(a=>!window[a[0]]);if(!need.length)return true;if(!navigator.onLine)return false;
  try{await Promise.all(need.map(a=>ldScript(a[1])));return !!(window.jspdf&&window.html2canvas)}catch(e){return false}}
async function exportPDF(){
  const l=S.lang,ws=W(l);let box;
  if(!ws.length){toast("Lug'at bo'sh. Avval so'z qo'shing");return}
  if(!await pdfLibs()){toast(NONET);return}
  toast('PDF tayyorlanmoqda...');
  try{
    await (document.fonts&&document.fonts.ready);
    const pages=[],CAP=820,est=w=>{const a=Math.ceil((w.word.length+(w.pron?w.pron.length+3:0))/24)||1,m=Math.ceil(w.meaning.length/26)||1;return 14+24*Math.max(a,m)+3};
    for(let b=0;b<NB(l);b++){const bw=BW(l,b);if(!bw.length)continue;let cur=[],h=0,o=0,first=true;
      bw.forEach(w=>{const e=est(w);if(h+e>CAP&&cur.length){pages.push({b,bw:cur,o,c:!first});o+=cur.length;cur=[];h=0;first=false}cur.push(w);h+=e});
      if(cur.length)pages.push({b,bw:cur,o,c:!first})}
    const mem=ws.filter(w=>w.mem).length,tot=pages.length,date=today();
    box=document.createElement('div');box.style.cssText='position:fixed;left:-10000px;top:0;width:794px';
    box.innerHTML=pages.map((p,pi)=>'<div class="pg" style="width:794px;height:1123px;position:relative;overflow:hidden;background:#fff;color:#1a1033;font-family:Sora,Noto Naskh Arabic,sans-serif;box-sizing:border-box">'
     +'<div style="height:130px;padding:34px 44px;color:#fff;background:linear-gradient(135deg,#7c5cff,#ff4fa3);position:relative;overflow:hidden;box-sizing:border-box">'
     +'<div style="position:absolute;right:-40px;top:-60px;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.15)"></div>'
     +'<div style="position:absolute;right:120px;top:70px;width:90px;height:90px;border-radius:50%;background:rgba(34,211,238,.35)"></div>'
     +'<div style="font-size:30px;font-weight:800;position:relative">PolyLingua</div>'
     +'<div style="font-size:14px;margin-top:6px;position:relative">'+E(LG[l].n)+" lug'ati · "+ws.length+" so'z · "+mem+' yodlangan · '+date+'</div></div>'
     +'<div style="padding:22px 44px 0;box-sizing:border-box"><div style="display:inline-block;background:#efeaff;color:#5b3fd9;font-weight:800;font-size:15px;padding:7px 16px;border-radius:99px;margin-bottom:14px">'+(p.b+1)+"-bo'lim"+(p.c?" (davomi)":"")+'</div>'
     +p.bw.map((w,i)=>'<div style="display:flex;align-items:center;gap:12px;padding:7px 14px;margin-bottom:3px;border-radius:12px;background:'+(i%2?'#fff':'#f7f4ff')+'">'
        +'<span style="width:26px;color:#a79fcf;font-size:12px;font-weight:700">'+(p.o+i+1)+'</span>'
        +'<span dir="auto" style="flex:1.2;font-size:16px;font-weight:800;line-height:24px">'+E(w.word)+(w.pron?' <span style="font-size:12px;font-weight:600;color:#7c5cff">['+E(w.pron)+']</span>':'')+'</span>'
        +'<span style="flex:1;font-size:15px;color:#3b2f63;line-height:24px">'+E(w.meaning)+'</span>'
        +'<span style="width:20px;color:#10b981;font-weight:800">'+(w.mem?'✓':'')+'</span></div>').join('')
     +'</div><div style="position:absolute;left:44px;right:44px;bottom:26px;display:flex;justify-content:space-between;font-size:12px;color:#a79fcf;border-top:1px solid #e9e4ff;padding-top:10px"><span>Made with ♥ by <b style="color:#7c5cff">Bunyodbek</b></span><span>'+(pi+1)+' / '+tot+'</span></div></div>').join('');
    document.body.appendChild(box);await (document.fonts&&document.fonts.ready);await new Promise(r=>setTimeout(r,250));
    const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4'}),els=box.querySelectorAll('.pg');
    for(let i=0;i<els.length;i++){const c=await html2canvas(els[i],{scale:2,backgroundColor:'#ffffff'});if(i)pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,210,297)}
    const fn='polylingua-'+l+'-'+date+'.pdf';
    if(window.AndroidBridge&&typeof AndroidBridge.savePdf==='function'){AndroidBridge.savePdf(pdf.output('datauristring').split(',')[1],fn)}else{pdf.save(fn)}
    toast('PDF yuklab olindi ✓');
  }catch(e){toast("PDF yaratib bo'lmadi. Qayta urinib ko'ring")}
  finally{if(box)box.remove()}
}

/* actions */
const A={
tab:v=>go(v),lang:v=>{S.lang=v;L.k='';Q=null;WB=0;save();rPills();go(S.tab==='home'?'home':S.tab)},
goal:v=>{S.goal=Math.max(1,Math.min(500,parseInt(v)||20));save();rHome()},
openb:v=>{S.sel[S.lang]=+v;go('learn')},
flip:()=>{L.f=!L.f;$('.fc').classList.toggle('f',L.f)},prev:()=>step(-1),next:()=>step(1),
dir:()=>{S.dir=S.dir==='t2u'?'u2t':'t2u';L.f=false;save();rLearn()},
shuf:()=>{L.o=shuf(L.o);L.i=0;L.f=false;rLearn()},
mem:()=>{const w=curW();if(!w)return;w.mem=!w.mem;if(w.mem){mark(w.id);boom()}save();rLearn();rHome()},
speak:v=>{const w=W().find(x=>x.id===v);if(w)say(w.word)},
qstart:()=>{const b=$('#qb').value,type=$('#qt').value,c=+$('#qc').value;startQ(b==='all'?W():BW(S.lang,+b),type,c)},
qcheck:qCheck,qopt:(v,b)=>qOpt(+v,b),qnext:qNext,qspeak:()=>{const q=Q.qs[Q.i];say(q.w.word,Q.lang)},
qretry:()=>startQ(Q.miss.map(m=>m.w),Q.type,999),qreset:()=>{Q=null;rQSetup()},
add:()=>openM(),edit:v=>openM(v),close:closeM,mode:v=>mode(v),wb:v=>{WB=+v;rWords()},
del:v=>{const ws=W(),i=ws.findIndex(w=>w.id===v);if(i<0)return;const w=ws[i];ws.splice(i,1);save();rAll();toast('"'+w.word+'" o\'chirildi','Qaytarish',()=>{W().splice(i,0,w);save();rAll()})},
exp:exportPDF,login:()=>window.FB?window.FB.toggle():toast('Firebase yuklanmadi'),sync:()=>window.FB&&window.FB.pullNow()};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(t&&A[t.dataset.a])A[t.dataset.a](t.dataset.v,t)});
$('#md').addEventListener('click',e=>{if(e.target.id==='md')closeM()});
$('#lsel').onchange=e=>{S.sel[S.lang]=+e.target.value;save();rLearn()};
$('#spd').onchange=e=>{S.speed=+e.target.value;save()};
$('#goal').onchange=e=>A.goal(e.target.value);
$('#srch').oninput=rWords;
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeM();
  const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if(S.tab==='quiz'&&Q&&!$('#qact').classList.contains('h')&&e.key==='Enter'){e.preventDefault();Q.qs[Q.i].done?qNext():(Q.qs[Q.i].mode==='w'&&qCheck())}
  if(S.tab==='learn'&&!typing&&$('#md').classList.contains('h')){const a=document.activeElement,free=a===document.body||(a.classList&&a.classList.contains('fc'));if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);if(free&&(e.key===' '||e.key==='Enter')){e.preventDefault();A.flip()}}});
function rAll(){rPills();rHome();if(S.tab==='learn')rLearn();if(S.tab==='words')rWords();if(S.tab==='quiz'&&!Q)rQSetup()}
window.PL={get:()=>S,toast,set:s=>{S=fix(s);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}L.k='';rAll();go(S.tab)}};
rPills();go(S.tab||'home');
console.log('PolyLingua — made by Bunyodbek');
