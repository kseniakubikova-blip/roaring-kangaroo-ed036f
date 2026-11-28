const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const get = (k, fallback) => { try { return JSON.parse(localStorage.getItem('rgfp_'+k)) ?? fallback; } catch { return fallback; } };
const set = (k,v) => localStorage.setItem('rgfp_'+k, JSON.stringify(v));
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2300)}
const pages=['home','roman-ai','forum','gallery','wallpaper','quotes','lore','music','complaints','membership','guestbook','discography'];
function navigate(page){if(!pages.includes(page))page='home';$$('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+page));$$('[data-page]').forEach(b=>b.classList.toggle('current',b.dataset.page===page));history.replaceState(null,'','#'+page);window.scrollTo({top:0,behavior:'smooth'});}
document.addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b){e.preventDefault();navigate(b.dataset.page)}});
window.addEventListener('hashchange',()=>navigate(location.hash.slice(1)));
const count=Number(localStorage.getItem('rgfp_visits')||0)+1;localStorage.setItem('rgfp_visits',count);$('#visitor-count').textContent=String(count).padStart(6,'0');$('#visitor-number').textContent=count;
const quotesDefault=[{text:'Я считаю, что любой разговор может стать философским.',author:'Роман'},{text:'По моим наблюдениям, у каждого вопроса есть ещё три вопроса.',author:'Роман'},{text:'Понимаю. Есть такое.',author:'Роман'}];
function renderQuotes(){const q=get('quotes',quotesDefault);$('#quote-list').innerHTML=q.map((x,i)=>`<article class="quote-item"><button data-delete-quote="${i}">DELETE ×</button><blockquote>“${esc(x.text)}”</blockquote><small>— ${esc(x.author)}</small></article>`).join('');$('#daily-quote').textContent='«'+q[(new Date().getDate()-1)%q.length].text+'»';}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
$('#quote-form').addEventListener('submit',e=>{e.preventDefault();const q=get('quotes',quotesDefault);q.unshift({text:$('#quote-text').value.trim(),author:$('#quote-author').value.trim()||'Guest'});set('quotes',q);e.target.reset();$('#quote-author').value='Роман';renderQuotes();toast('Цитата сохранена!')});
$('#quote-list').addEventListener('click',e=>{const b=e.target.closest('[data-delete-quote]');if(!b)return;const q=get('quotes',quotesDefault);q.splice(+b.dataset.deleteQuote,1);set('quotes',q);renderQuotes()});
const initialTopics=[{id:1,title:'Какую музыку включить для философского вечера?',body:'Предлагаю собрать плейлист: рок, классика, опера — всё, что создаёт настроение.',author:'VinylKid',category:'Музыка и кино',likes:3,date:Date.now()-100000,replies:[{author:'Guest',text:'Начать с чего-нибудь эпичного!'}]},{id:2,title:'Главный вопрос: скобочки или смайлики?',body:'По моим наблюдениям, это вопрос культурного наследия интернета.',author:'pixel_angel',category:'Вопросы мироздания',likes:7,date:Date.now()-500000,replies:[]}];
function renderTopics(){let ts=get('topics',initialTopics),cat=$('#forum-category').value,sort=$('#forum-sort').value,query=($('#forum-search')?.value||'').trim().toLowerCase();if(cat!=='all')ts=ts.filter(t=>t.category===cat);if(query)ts=ts.filter(t=>(t.title+' '+t.body+' '+t.author).toLowerCase().includes(query));ts.sort((a,b)=>sort==='popular'?b.likes-a.likes:b.date-a.date);$('#topic-list').innerHTML=ts.length?ts.map(t=>`<article class="topic-card"><div class="topic-meta"><span>✦ ${esc(t.author)}</span><span>${esc(t.category)}</span><span>${new Date(t.date).toLocaleDateString('ru-RU')}</span></div><h3>${esc(t.title)}</h3><p>${esc(t.body)}</p><div class="topic-actions"><button data-like="${t.id}">♥ ${t.likes}</button><span class="topic-meta">${t.replies.length} ответ(ов)</span></div><div class="replies">${t.replies.map(r=>`<div class="reply"><b>${esc(r.author)}:</b> ${esc(r.text)}</div>`).join('')}<form class="reply-form" data-reply="${t.id}"><input name="reply" maxlength="220" placeholder="Написать ответ..." required><input name="author" maxlength="24" placeholder="Ник" value="Guest"><button>REPLY</button></form></div></article>`).join(''):'<p>Пока здесь тихо. Создайте первую тему!</p>';renderLeaderboard();}
$('#topic-form').addEventListener('submit',e=>{e.preventDefault();const ts=get('topics',initialTopics);ts.unshift({id:Date.now(),title:$('#topic-title').value.trim(),body:$('#topic-body').value.trim(),author:$('#topic-author').value.trim()||'Guest',category:$('#topic-new-category').value,likes:0,date:Date.now(),replies:[]});set('topics',ts);e.target.reset();$('#topic-author').value='Guest';renderTopics();toast('Тема опубликована!')});
$('#topic-list').addEventListener('click',e=>{const like=e.target.closest('[data-like]');if(like){const ts=get('topics',initialTopics),t=ts.find(x=>x.id==like.dataset.like);if(t){t.likes++;set('topics',ts);renderTopics()}}});
$('#topic-list').addEventListener('submit',e=>{if(!e.target.matches('[data-reply]'))return;e.preventDefault();const fd=new FormData(e.target),ts=get('topics',initialTopics),t=ts.find(x=>x.id==e.target.dataset.reply);if(t){t.replies.push({author:fd.get('author')||'Guest',text:fd.get('reply')});set('topics',ts);renderTopics();toast('Ответ добавлен!')}});
$('#forum-category').addEventListener('change',renderTopics);$('#forum-sort').addEventListener('change',renderTopics);$('#forum-search').addEventListener('input',renderTopics);

function renderLeaderboard(){const ts=get('topics',initialTopics),scores={};const add=(n,v)=>{const k=(n||'Guest').trim()||'Guest';scores[k]=(scores[k]||0)+v};ts.forEach(t=>{add(t.author,3+t.likes);(t.replies||[]).forEach(r=>add(r.author,2))});const rows=Object.entries(scores).sort((a,b)=>b[1]-a[1]).slice(0,5);const el=$('#leaderboard-list');if(el)el.innerHTML=rows.length?rows.map(([n,s],i)=>`<div class="rank-row"><b>${['🥇','🥈','🥉','★','★'][i]} ${esc(n)}</b><span>${s} XP</span></div>`).join(''):'<small>Пока нет активности. Создай первую тему!</small>';}

// ROMAN AI — short, pseudo-intellectual fan-made character (local demo, no real LLM)
const romanReplyBank = {
  greeting: [
    'Привет. Надеюсь, у тебя есть тема интереснее, чем обсуждение очевидного. Хотя я готов рассмотреть и это. ))',
    'Здравствуй. По моим наблюдениям, хорошие разговоры редко начинаются с хорошего приветствия. Посмотрим, опровергнешь ли ты это.'
  ],
  music: [
    'Я бы включил что-нибудь панковское — например, The Clash или Ramones. Хотя «Электрощиток» тоже обладает определённой… энергетикой. Не будем снобами. ))',
    'Начни с post-punk или альтернативного рока. А потом, исключительно ради культурного эксперимента, включи «Я тебя могну». Контраст многое объясняет.',
    'Панк-рок, разумеется. Попробуй The Clash. Если настроение требует чего-то совсем нелепого — «Электрощиток». Иногда искусство приходит в странной упаковке.'
  ],
  film: [
    'Посмотри «Зловещие мертвецы 2». Там есть определённая эстетика абсурда. Если хочется чего-то ещё глупее — выберем отдельно. ))',
    'Я бы предложил «Шоу ужасов Рокки Хоррора». Это не столько фильм, сколько проверка твоей готовности к странному культурному опыту.',
    'Можно посмотреть какой-нибудь дешёвый фильм ужасов. Иногда низкий бюджет даёт больше выразительности, чем три часа серьёзных намерений.'
  ],
  philosophy: [
    'Я считаю, что ты слишком буквально смотришь на вопрос. Хотя, возможно, именно в этом и заключается его смысл. Есть над чем подумать.',
    'По моим наблюдениям, люди часто ищут сложный ответ, чтобы не замечать простой. Не утверждаю, что это твой случай. Пока.',
    'Вопрос, конечно, не новый. Но человечество вообще редко отличается оригинальностью. ))'
  ],
  teasing: [
    'Интересная формулировка. Не уверен, что удачная, но интересная.',
    'Я бы поспорил, однако не хочу лишний раз демонстрировать очевидное превосходство аргументации. Ладно, поспорю. ))',
    'Понимаю. Хотя слово «понимаю» здесь, возможно, слишком щедрое.'
  ],
  ordinary: [
    'Ясно. Хотя я бы не стал делать из этого окончательный вывод. Слишком много переменных.',
    'Есть такое. Но, по-моему, ты упускаешь один довольно существенный момент.',
    'Возможно. Я бы сформулировал иначе, но сейчас не вижу необходимости читать тебе небольшую лекцию. Пока.',
    'Любопытно. Напомнило мне одну мысль, которую я пока не собираюсь объяснять. ))',
    'Я считаю, что ситуация несколько сложнее, чем тебе кажется. Впрочем, это часто бывает.'
  ]
};
function pickRoman(list){return list[Math.floor(Math.random()*list.length)];}
function addMessage(text,user=false){const box=$('#ai-messages'),div=document.createElement('div');div.className='message '+(user?'user-msg':'roman-msg');const name=user?'Вы':'Роман';div.innerHTML=`<b>${name}</b><p>${esc(text)}</p><time>${new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})}</time>`;box.append(div);box.scrollTop=box.scrollHeight;}
function romanAnswer(text){
  const t=text.toLowerCase();
  if(/музык|послуш|песн|рок|трек|групп|плейлист|тикто|электрощиток|могну/.test(t)) return pickRoman(romanReplyBank.music);
  if(/фильм|кино|сериал|посмотр|ужас/.test(t)) return pickRoman(romanReplyBank.film);
  if(/смысл|жизн|философ|любов|счаст|человек|погод|дожд/.test(t)) return pickRoman(romanReplyBank.philosophy);
  if(/привет|здравств|хай|hello/.test(t)) return pickRoman(romanReplyBank.greeting);
  if(/дурак|глуп|неправ|не ум|смешн|нормальн|серьёзно|серьезно/.test(t)) return pickRoman(romanReplyBank.teasing);
  return pickRoman(romanReplyBank.ordinary);
}
function sendAI(text){if(!text.trim())return;addMessage(text,true);$('#ai-input').value='';const typing=document.createElement('div');typing.className='message roman-msg typing-msg';typing.innerHTML='<b>Роман</b><p>печатает<span class="typing-dots">...</span></p>';$('#ai-messages').append(typing);$('#ai-messages').scrollTop=$('#ai-messages').scrollHeight;setTimeout(()=>{typing.remove();addMessage(romanAnswer(text));},700+Math.random()*650);}
$('#ai-form').addEventListener('submit',e=>{e.preventDefault();sendAI($('#ai-input').value)});$$('.prompt-chip').forEach(b=>b.addEventListener('click',()=>sendAI(b.textContent)));
$('#gallery-upload').addEventListener('change',async e=>{let imgs=get('gallery',[]);for(const file of [...e.target.files]){if(!file.type.startsWith('image/'))continue;if(file.size>1024*1024){toast(file.name+' больше 1 МБ — пропущено');continue}const data=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file)});imgs.push({name:file.name,data})}try{set('gallery',imgs);renderGallery();toast('Изображения добавлены!')}catch{toast('Не хватило места в хранилище браузера.')}e.target.value=''});
function renderGallery(){const imgs=get('gallery',[]);if(!imgs.length)return;$('#gallery-grid').innerHTML=imgs.map((x,i)=>`<div class="gallery-item"><img src="${x.data}" alt="${esc(x.name)}"><button data-delete-image="${i}">×</button></div>`).join('')}
$('#gallery-grid').addEventListener('click',e=>{const b=e.target.closest('[data-delete-image]');if(!b)return;const a=get('gallery',[]);a.splice(+b.dataset.deleteImage,1);set('gallery',a);$('#gallery-grid').innerHTML='';renderGallery();if(!a.length)$('#gallery-grid').innerHTML='<div class="gallery-placeholder"><span>✦</span><b>YOUR IMAGE HERE</b><small>Добавьте первое фото</small></div>';});
$('#rec-form').addEventListener('submit',e=>{e.preventDefault();let a=get('recs',[]);a.unshift({title:$('#rec-title').value,type:$('#rec-type').value,by:$('#rec-by').value||'Guest'});set('recs',a);e.target.reset();$('#rec-by').value='Guest';renderRecs();toast('Рекомендация добавлена!')});
function renderRecs(){const a=get('recs',[]);$('#rec-list').innerHTML=a.map(x=>`<div class="rec-item"><b>${esc(x.title)}</b><span>${esc(x.type)} <small>• ${esc(x.by)}</small></span></div>`).join('')}
$('#complaint-form').addEventListener('submit',e=>{e.preventDefault();let a=get('complaints',[]);a.unshift({title:$('#complaint-title').value,body:$('#complaint-body').value,by:$('#complaint-author').value||'Guest',date:Date.now()});set('complaints',a);e.target.reset();$('#complaint-author').value='Guest';renderComplaints();toast('Обращение принято. Спасибо!')});
function renderComplaints(){const a=get('complaints',[]);$('#complaint-list').innerHTML=a.map(x=>`<div class="complaint-item"><b>${esc(x.title)}</b> — ${esc(x.by)}<p>${esc(x.body)}</p></div>`).join('')}
$('#member-form').addEventListener('submit',e=>{e.preventDefault();let a=get('members',[]),name=$('#member-name').value.trim();if(a.some(x=>x.name.toLowerCase()===name.toLowerCase())){toast('Этот ник уже в списке!');return}a.push({name,title:$('#member-title').value,joined:Date.now()});set('members',a);e.target.reset();renderMembers();toast('Заявка принята. Добро пожаловать!')});
function renderMembers(){const a=get('members',[]);$('#member-list').innerHTML='<h3>✦ CURRENT MEMBERS ('+a.length+')</h3>'+a.map(x=>`<span class="member-pill">★ ${esc(x.name)} <small>(${esc(x.title)})</small></span>`).join('');const cards=$('#member-card-list');if(cards)cards.innerHTML=a.map((x,i)=>`<article class="fan-id-card"><div class="id-top">ROMAN GRANGE FAN CLUB <b>№${String(i+1).padStart(4,'0')}</b></div><div class="id-body"><img src="assets/roman-blue-parking.jpeg" alt=""><div><small>OFFICIAL INTERNET CITIZEN</small><h3>${esc(x.name)}</h3><p>${esc(x.title)}</p><span>EST. ${new Date(x.joined||Date.now()).getFullYear()}</span></div></div><div class="id-bottom">NOT A REAL ID • JUST FOR FUN ★</div></article>`).join('')}
// PHOTO LIGHTBOX: tap any built-in gallery photo to view it larger.
const lightbox=$('#lightbox');
$('#gallery-grid').addEventListener('click',e=>{const img=e.target.closest('img');if(!img)return;$('#lightbox-image').src=img.src;$('#lightbox-caption').textContent=img.alt||'ROMAN PHOTO ARCHIVE';lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');});
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');$('#lightbox-image').src='';}
$('#lightbox-close').addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
// Create a ready-to-save wallpaper from the selected photo.
document.addEventListener('click',e=>{const b=e.target.closest('.download-wallpaper');if(!b)return;const img=new Image();img.onload=()=>{const phone=b.dataset.label.includes('phone'),w=phone?1170:1920,h=phone?2532:1080,canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');canvas.width=w;canvas.height=h;const scale=Math.max(w/img.width,h/img.height),sw=w/scale,sh=h/scale,sx=(img.width-sw)/2,sy=(img.height-sh)/2;ctx.drawImage(img,sx,sy,sw,sh,0,0,w,h);ctx.fillStyle='rgba(15,8,25,.22)';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#ff35b9';ctx.lineWidth=18;ctx.strokeRect(22,22,w-44,h-44);ctx.fillStyle='#c8ff35';ctx.font=`bold ${phone?64:58}px monospace`;ctx.shadowColor='#111';ctx.shadowBlur=12;ctx.fillText('ROMAN GRANGE ★',phone?55:70,h-(phone?170:85));const a=document.createElement('a');a.download=b.dataset.label+'.jpg';a.href=canvas.toDataURL('image/jpeg',.92);a.click();toast('Обои готовы! Проверьте загрузки или Фото.');};img.src=b.dataset.image;});

// RANDOM ROMAN: a playful photo shuffle from the local archive.
const randomShots=[['assets/roman-blue-parking.jpeg','BLUE ERA: new frame unlocked.'],['assets/roman-brickwall.jpeg','BRICK WALL DIARIES: archive selection.'],['assets/roman-red-sunglasses.jpeg','SUMMER GLITCH: sunglasses mode.'],['assets/roman-formal.jpeg','FORMAL.exe: unexpectedly official.'],['assets/roman-blue-sweater.jpeg','BLUE SCREEN 2.0: system aesthetic.'],['assets/roman-knit.jpeg','THE SWEATER CHRONICLES continue.'],['assets/roman-woods.jpeg','FOREST MODE activated.'],['assets/roman-red-hair.jpeg','RED ALERT from the archive.']];
$('#random-roman-btn')?.addEventListener('click',()=>{const shot=randomShots[Math.floor(Math.random()*randomShots.length)];$('#random-roman-image').src=shot[0];$('#random-caption').textContent=shot[1];toast('Новый кадр найден!')});
// GUESTBOOK (local prototype storage).
$('#guestbook-form')?.addEventListener('submit',e=>{e.preventDefault();const entries=get('guestbook',[]);entries.unshift({name:$('#guest-name').value.trim(),message:$('#guest-message').value.trim(),date:Date.now()});try{set('guestbook',entries);e.target.reset();renderGuestbook();toast('Запись добавлена!')}catch{toast('Не удалось сохранить запись в браузере.')}});
function renderGuestbook(){const entries=get('guestbook',[]);const el=$('#guestbook-list');if(el)el.innerHTML=entries.length?entries.map(x=>`<article class="guest-entry"><div><b>✦ ${esc(x.name)}</b><time>${new Date(x.date).toLocaleDateString('ru-RU')}</time></div><p>${esc(x.message)}</p></article>`).join(''):'<p class="local-note">Гостевая книга пока пустая. Оставь первое сообщение!</p>';}

renderQuotes();renderTopics();renderGallery();renderRecs();renderComplaints();renderMembers();renderGuestbook();renderLeaderboard();navigate(location.hash.slice(1)||'home');


// RANDOM PHOTO POPUP: appears once per minute; the tiny X closes only the current popup.
(function setupRomanPopups(){
  const host=$('#roman-popups');
  if(!host)return;
  const popupShots=[
    ['assets/roman-blue-parking.jpeg','BLUE ERA UNLOCKED ★'],
    ['assets/roman-brickwall.jpeg','BRICK WALL DIARIES ✦'],
    ['assets/roman-red-sunglasses.jpeg','SUMMER GLITCH.exe'],
    ['assets/roman-formal.jpeg','FORMAL MODE: ON'],
    ['assets/roman-blue-sweater.jpeg','BLUE SCREEN 2.0'],
    ['assets/roman-knit.jpeg','SWEATER CHRONICLES'],
    ['assets/roman-woods.jpeg','FOREST MODE ACTIVATED'],
    ['assets/roman-red-hair.jpeg','RED ALERT FROM THE ARCHIVE'],
    ['assets/roman-selfie.jpeg','LOW QUALITY / HIGH IMPACT'],
    ['assets/roman-sunlight.jpeg','sun.exe IS RUNNING'],
    ['assets/roman-blue-hair.jpeg','PIXEL DREAMS ★']
  ];
  let lastIndex=-1;
  function showPopup(){
    if(document.hidden)return;
    let index=Math.floor(Math.random()*popupShots.length);
    if(popupShots.length>1&&index===lastIndex)index=(index+1)%popupShots.length;
    lastIndex=index;
    const [src,caption]=popupShots[index];
    const card=document.createElement('aside');
    card.className='roman-photo-popup';
    card.setAttribute('role','dialog');
    card.setAttribute('aria-label','Случайная фотография Романа');
    const close=document.createElement('button');
    close.className='roman-popup-close';close.type='button';close.textContent='×';close.setAttribute('aria-label','Закрыть окно');
    close.addEventListener('click',()=>card.remove());
    const img=document.createElement('img');img.src=src;img.alt='Случайная фотография из архива';
    const label=document.createElement('p');label.textContent=caption;
    card.append(close,img,label);host.replaceChildren(card);
  }
  // First surprise after one minute, then every minute.
  window.setInterval(showPopup,60000);
})();


// ROMAN DISCOGRAPHY: fictional fan-made album cards and a tiny synthesized preview.
const albums=[
 {title:'NEVERMIND THE DRAMA',meta:'2002 • GRUNGE • 8 TRACKS',cover:'assets/roman-nevermind.jpg',tracks:['Drama Loading','Blue Hair Weather','Parking Lot Philosophy','No Signal, No Problem','The Sweater Song (Not That One)','Monday in Mono','Loud Thoughts','End Credits']},
 {title:'THE BLUE ALBUM',meta:'2001 • ALTERNATIVE • 7 TRACKS',cover:'assets/roman-blue-album.jpg',tracks:['Blue Screen','Window Seat','Cold Pixels','Almost a Memory','Static in Stereo','The Long Way Home','After the Rain']},
 {title:'DIGITAL LOVE.exe',meta:'2003 • Y2K POP • 8 TRACKS',cover:'assets/roman-digital-love.jpg',tracks:['Digital Love.exe','Internet Boy','Forever Online','Glitch in My Heart','404: Love Not Found','Dream.exe','Neon Roman','Ctrl + You']},
 {title:'DISASTER CLASS',meta:'2004 • ALT ROCK • 9 TRACKS',cover:'assets/roman-disaster-class.jpg',tracks:['Disaster Class','Feedback Loop','Basement Lights','Nothing Loads','The Last Rehearsal','Static Youth','Out of Context','Louder Than Yesterday','Goodnight, Modem']},
 {title:'GREATEST HITS (UNFORTUNATELY)',meta:'2005 • COMPILATION • 6 TRACKS',cover:'assets/roman-greatest-hits.jpg',tracks:['The Best of the Best (Maybe)','Quote of the Day','A Very Long Explanation','Roman Randomizer','One More Thought','Thank You for Listening']}
];
const albumModal=$('#album-modal');
function openAlbum(i){
 const a=albums[i]; if(!a)return;
 $('#album-modal-cover').src=a.cover;$('#album-modal-name').textContent=a.title;$('#album-modal-meta').textContent=a.meta;
 $('#album-window-title').textContent=a.title+' — jewel case';
 $('#album-tracklist').innerHTML=a.tracks.map((t,n)=>`<li><span>${esc(t)}</span><small>${(2+((n*7+i*3)%3))}:${String((n*11+23)%60).padStart(2,'0')}</small></li>`).join('');
 $('#album-play-status').textContent='READY TO PLAY';$('#album-play').textContent='▶ PLAY PREVIEW';
 albumModal.classList.add('open');albumModal.setAttribute('aria-hidden','false');albumModal.dataset.album=String(i);
}
$$('[data-album]').forEach(b=>b.addEventListener('click',()=>openAlbum(+b.dataset.album)));
function closeAlbum(){albumModal.classList.remove('open');albumModal.setAttribute('aria-hidden','true');}
$('#album-modal-close').addEventListener('click',closeAlbum);
albumModal.addEventListener('click',e=>{if(e.target===albumModal)closeAlbum()});
$('#album-play').addEventListener('click',()=>{
 const status=$('#album-play-status'); if(!window.AudioContext&&!window.webkitAudioContext){status.textContent='PREVIEW NOT SUPPORTED IN THIS BROWSER';return;}
 try{
  const Ctx=window.AudioContext||window.webkitAudioContext,ctx=new Ctx(),notes=[261.63,329.63,392,523.25,392,329.63];
  status.textContent='♪ PLAYING A TINY FAN-MADE SYNTH PREVIEW...';
  notes.forEach((hz,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='square';osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,ctx.currentTime+i*.17);gain.gain.exponentialRampToValueAtTime(.045,ctx.currentTime+i*.17+.02);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+i*.17+.14);osc.connect(gain);gain.connect(ctx.destination);osc.start(ctx.currentTime+i*.17);osc.stop(ctx.currentTime+i*.17+.15);});
  setTimeout(()=>{status.textContent='PREVIEW COMPLETE • NO COPYRIGHTED AUDIO';ctx.close()},1250);
 }catch{status.textContent='PREVIEW COULD NOT START';}
});
// Secret key easter egg: type ROMAN anywhere to reveal a small XP-style message.
let secret='';document.addEventListener('keydown',e=>{
 if(e.key.length!==1)return;secret=(secret+e.key.toUpperCase()).slice(-5);
 if(secret==='ROMAN'){toast('★ SECRET FOUND: ROMAN FOREVER ★');const host=$('#roman-popups');if(host){const card=document.createElement('aside');card.className='roman-photo-popup secret-popup';const close=document.createElement('button');close.className='roman-popup-close';close.textContent='×';close.onclick=()=>card.remove();const img=document.createElement('img');img.src='assets/roman-neon-new.jpeg';const label=document.createElement('p');label.textContent='YOU FOUND THE SECRET ROMAN!!!';card.append(close,img,label);host.replaceChildren(card);}}
});
