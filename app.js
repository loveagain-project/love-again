const pages = ["auth","mode-select","single","home","rematch","chat","missions","secret","love-language","companion","peace","memories","connections","settings","admin"];
const titles = {
  home:"Sedikit lebih dekat, hari ini.", rematch:"Kenali pasanganmu lagi.", chat:"Ruang obrolan kalian berdua.",
  missions:"Misi kecil untuk berdua.", secret:"Satu pertanyaan untuk kita.", "love-language":"Kenali bahasa cinta kalian.",
  companion:"Teman cerita yang hangat.", peace:"Beri ruang untuk saling memahami.", memories:"Cerita kita, kepingan demi kepingan.", connections:"Kelola ruang hubungan dan undangan.", admin:"Verifikasi akses pengguna.", settings:"Atur pengalaman LOVE AGAIN."
};
const $ = (id) => document.getElementById(id);
function toast(message){const el=$("toast");if(!el)return;el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function go(page){currentPage=page;pages.forEach(p=>$(`page-${p}`)?.classList.toggle("active",p===page));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));if($("page-title"))$("page-title").textContent=(languageCopy[currentLanguage]?.titles[page])||titles[page]||"LOVE AGAIN";window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
if($("date-label"))$("date-label").textContent=new Intl.DateTimeFormat("id-ID",{weekday:"long",day:"numeric",month:"long"}).format(new Date()).toUpperCase();

// Pengaturan bahasa: default Bahasa Indonesia, pilihan disimpan di browser.
const languageCopy = {
  id: {
    settings:"Pengaturan", settingsEyebrow:"ATUR APLIKASIMU", settingsDescription:"Sesuaikan pengalaman LOVE AGAIN agar terasa nyaman untuk kalian.",
    languageEyebrow:"PREFERENSI BAHASA", languageHeading:"Pilih bahasa aplikasi", languageDescription:"Bahasa Indonesia digunakan secara otomatis. Kamu bisa menggantinya kapan saja.", languageLabel:"Bahasa", languageNote:"Pilihan bahasa disimpan di perangkat ini.",
    privacyEyebrow:"AKUN & PRIVASI", privacyHeading:"Ruang kalian tetap milik kalian.", privacyDescription:"Pengaturan akun, pasangan, dan privasi akan tersedia setelah sistem akun terhubung sepenuhnya.",
    nav:{home:"Beranda",rematch:"Kenalan Lagi",chat:"Obrolan Berdua",missions:"Misi Cinta",secret:"Pertanyaan Rahasia","love-language":"Tes Bahasa Cinta",companion:"Teman Cerita AI",peace:"Ruang Damai",memories:"Kenangan Kita",connections:"Pasangan & Undangan",admin:"Admin & Verifikasi",settings:"Pengaturan"},
    titles:{home:"Sedikit lebih dekat, hari ini.",rematch:"Kenali pasanganmu lagi.",chat:"Ruang obrolan kalian berdua.",missions:"Misi kecil untuk berdua.",secret:"Satu pertanyaan untuk kita.","love-language":"Kenali bahasa cinta kalian.",companion:"Teman cerita yang hangat.",peace:"Beri ruang untuk saling memahami.",memories:"Cerita kita, kepingan demi kepingan.",settings:"Atur pengalaman LOVE AGAIN."},
  },
  en: {
    settings:"Settings", settingsEyebrow:"MAKE IT YOURS", settingsDescription:"Adjust your LOVE AGAIN experience to make it comfortable for both of you.",
    languageEyebrow:"LANGUAGE PREFERENCES", languageHeading:"Choose app language", languageDescription:"Indonesian is the default language. You can change it anytime.", languageLabel:"Language", languageNote:"Your language choice is saved on this device.",
    privacyEyebrow:"ACCOUNT & PRIVACY", privacyHeading:"Your space belongs to both of you.", privacyDescription:"Account, couple, and privacy settings will be available once the account system is fully connected.",
    nav:{home:"Home",rematch:"Meet Again",chat:"Couple Chat",missions:"Love Missions",secret:"Secret Questions","love-language":"Love Language Test",companion:"AI Companion",peace:"Peace Room",memories:"Our Memories",connections:"Partners & Invitations",admin:"Admin & Verification",settings:"Settings"},
    titles:{home:"A little closer, today.",rematch:"Meet your person again.",chat:"A space for the two of you.",missions:"Little missions for two.",secret:"One question, just for us.","love-language":"Discover your love languages.",companion:"A warm space to talk.",peace:"Make room for understanding.",memories:"Our story, piece by piece.",connections:"Manage relationship spaces and invitations.",settings:"Customize your LOVE AGAIN experience."},
  }
};
let currentLanguage = localStorage.getItem("la_language") || "id";
function applyLanguage(lang){
  currentLanguage = languageCopy[lang] ? lang : "id";
  localStorage.setItem("la_language", currentLanguage);
  const c = languageCopy[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll(".nav-item[data-page]").forEach(btn=>{
    const page=btn.dataset.page; const label=c.nav[page];
    if(label){const icon=btn.querySelector("span");btn.textContent="";if(icon)btn.append(icon);btn.append(document.createTextNode(" "+label));}
  });
  if($("page-title"))$("page-title").textContent=c.titles[currentPage] || c.titles.home;
  const ids={"settings-eyebrow":"settingsEyebrow","settings-title":"settings","settings-description":"settingsDescription","language-eyebrow":"languageEyebrow","language-heading":"languageHeading","language-description":"languageDescription","language-label":"languageLabel","language-save-note":"languageNote","privacy-eyebrow":"privacyEyebrow","privacy-heading":"privacyHeading","privacy-description":"privacyDescription"};
  Object.entries(ids).forEach(([id,key])=>{if($(id))$(id).textContent=c[key]});
  if($("language-select"))$("language-select").value=currentLanguage;
}
let currentPage="home";
const languageSelect=$("language-select");
if(languageSelect)languageSelect.addEventListener("change",()=>{applyLanguage(languageSelect.value);toast(languageSelect.value==="en"?"Language changed to English.":"Bahasa diubah ke Bahasa Indonesia.")});
applyLanguage(currentLanguage);


const partnerPhotoKey="la_partner_photo_demo", partnerNameKey="la_partner_name_demo";
function partnerPhoto(){return localStorage.getItem(partnerPhotoKey)||""}
function renderProfile(){
  if($("profile-name"))$("profile-name").textContent="Menunggu akun pasangan";
  if($("profile-desc"))$("profile-desc").textContent="Profil hanya akan ditampilkan setelah pasangan terhubung.";
  if($("profile-caption"))$("profile-caption").textContent="Ruang privat";
  if($("swipe-count"))$("swipe-count").textContent="Tidak ada profil orang asing di LOVE AGAIN.";
  if($("swipe-yes"))$("swipe-yes").disabled=true;
  if($("swipe-no"))$("swipe-no").disabled=true;
}

// Profil diri: diminta saat pertama kali membuka aplikasi di perangkat ini.
(function setupPartnerPhoto(){
 const modal=$("partner-setup"), input=$("partner-photo-input"), preview=$("partner-photo-preview"), save=$("save-partner-profile"), name=$("partner-display-name");
 if(!modal||!input||!save)return;
 let selected=partnerPhoto();
 function showPreview(src){preview.innerHTML="";if(src){const img=document.createElement("img");img.src=src;preview.append(img);save.disabled=false;}else{preview.innerHTML="<span>♡</span>";save.disabled=true;}}
 showPreview(selected);name.value=localStorage.getItem(partnerNameKey)||"";const bio=$("la-self-bio");if(bio)bio.value=localStorage.getItem("la_self_bio_demo")||"";
 // Profil akun akan dikelola setelah autentikasi Supabase tersedia; jangan paksa profil demo lokal.
 input.addEventListener("change",()=>{const file=input.files?.[0];if(!file)return;if(!file.type.startsWith("image/")){toast("Pilih file gambar, ya.");return}if(file.size>3*1024*1024){toast("Ukuran foto maksimal 3 MB.");input.value="";return}const reader=new FileReader();reader.onload=()=>{selected=reader.result;showPreview(selected)};reader.readAsDataURL(file)});
 save.addEventListener("click",()=>{if(!selected){toast("Unggah foto dirimu dulu.");return}try{localStorage.setItem(partnerPhotoKey,selected);localStorage.setItem(partnerNameKey,name.value.trim()||"Profilku");localStorage.setItem("la_self_bio_demo",bio?.value.trim()||"");modal.classList.remove("show");renderProfile();toast("Profil dirimu berhasil disimpan ♡")}catch(e){toast("Penyimpanan penuh. Coba foto yang ukurannya lebih kecil.")}});
 $("change-partner-photo")?.addEventListener("click",()=>toast("Pengelolaan profil akan tersedia setelah akun terhubung."));
 renderProfile();
})();

$("chat-form")?.addEventListener("submit",e=>{e.preventDefault();toast("Chat akan aktif setelah akun pasangan terhubung.")});
$("use-prompt")?.addEventListener("click",()=>{$("chat-input").value="Apa hal kecil dariku yang diam-diam selalu kamu perhatikan?";$("chat-input").focus()});
$("prompt-button")?.addEventListener("click",()=>{$("chat-input").value="Ceritakan satu hal yang membuatmu tersenyum hari ini.";$("chat-input").focus()});
document.querySelectorAll(".mission-complete").forEach(btn=>btn.addEventListener("click",()=>{if(btn.dataset.done){toast("Misi ini sudah kamu selesaikan ♡");return}btn.dataset.done="1";btn.textContent="Selesai ✓";btn.disabled=true;xp+=20;toast("+20 Poin Cinta! Misi selesai ♡")}));
$("secret-submit")?.addEventListener("click",()=>{if(!$("secret-answer").value.trim()){toast("Tulis jawabanmu dulu, ya.");return}localStorage.setItem("la_secret_demo",$("secret-answer").value);toast("Jawaban tersimpan di browser ini. Belum dikirim ke pasangan ♡")});
function companionReply(text){const t=text.toLowerCase();if(/marah|kesal|bertengkar|kecewa/.test(t))return "Kedengarannya ada sesuatu yang cukup berat buat kamu. Sebelum mencari solusi, boleh kita pelan-pelan mengenali apa yang paling membuatmu terluka? Kamu bisa mulai dengan: 'Aku merasa ... ketika ... karena ...'";if(/dekat|rindu|sayang|cinta/.test(t))return "Keinginan untuk merasa dekat itu berarti. Coba ceritakan satu momen kecil ketika kamu merasa paling terhubung dengan pasangan. Apa yang membuat momen itu terasa spesial?";return "Terima kasih sudah cerita. Aku ingin memahami lebih jauh, bukan buru-buru memberi penilaian. Apa bagian dari situasi itu yang paling penting untuk kamu pahami atau sampaikan kepada pasangan?"}
$("ai-form")?.addEventListener("submit",e=>{e.preventDefault();const v=$("ai-input").value.trim();if(!v)return;$("ai-response").textContent="Kamu: "+v+"\n\nTeman Cerita (simulasi): "+companionReply(v);$("ai-input").value=""});
document.querySelectorAll(".suggestion").forEach(b=>b.addEventListener("click",()=>{$("ai-input").value=b.textContent;$("ai-input").focus()}));
document.querySelectorAll(".feeling").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".feeling").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")}));
$("peace-submit")?.addEventListener("click",()=>{const story=$("peace-story").value.trim(),feeling=document.querySelector(".feeling.selected")?.textContent;if(!feeling){toast("Pilih perasaanmu terlebih dahulu.");return}if(!story){toast("Ceritakan sedikit apa yang terjadi.");return}$("peace-result").textContent="Saran awal: coba mulai dengan kalimat, ‘Aku merasa "+feeling.replace(/[^\p{L}\s]/gu,"").trim().toLowerCase()+" ketika ... Aku berharap kita bisa ...’ Ini hanya bantuan menyusun kata, bukan penilaian siapa yang benar."});
$("add-memory")?.addEventListener("click",()=>{const title=prompt("Kenangan apa yang ingin disimpan?");if(!title)return;const card=document.createElement("article");card.className="memory-card";const image=document.createElement("div");image.className="memory-image";image.textContent="💗";const content=document.createElement("div");const eyebrow=document.createElement("span");eyebrow.className="eyebrow";eyebrow.textContent="KENANGAN BARU";const h=document.createElement("h3");h.textContent=title;const p=document.createElement("p");p.textContent="Kenangan baru untuk cerita kalian.";content.append(eyebrow,h,p);card.append(image,content);$("memory-grid").prepend(card);toast("Kenangan simulasi ditambahkan!")});
$("upgrade-button")?.addEventListener("click",()=>toast(languageCopy[currentLanguage].paymentToast));
renderProfile();

// TES BAHASA CINTA — refleksi pribadi, belum disinkronkan dengan akun pasangan.
const loveCategories={
 words:{name:"Kata-kata afirmasi",desc:"Kamu cenderung merasa dicintai ketika pasangan mengungkapkan apresiasi, dukungan, dan kasih sayang melalui kata-kata."},
 time:{name:"Waktu berkualitas",desc:"Kamu cenderung merasa dicintai ketika pasangan hadir sepenuhnya, meluangkan waktu, dan memberi perhatian tanpa terdistraksi."},
 gifts:{name:"Menerima hadiah",desc:"Kamu cenderung merasa dicintai melalui pemberian yang dipilih dengan perhatian. Nilainya bukan soal harga, tetapi makna bahwa pasangan mengingatmu."},
 service:{name:"Tindakan pelayanan",desc:"Kamu cenderung merasa dicintai ketika pasangan menunjukkan perhatian lewat bantuan dan tindakan nyata."},
 touch:{name:"Sentuhan fisik",desc:"Kamu cenderung merasa dekat melalui sentuhan yang nyaman dan disepakati, seperti bergandengan tangan atau berpelukan."}
};
const loveQuestions=[
 "Saat menjalani hari yang melelahkan, hal apa yang paling membuatmu merasa diperhatikan?",
 "Ketika kalian lama tidak bertemu, apa yang paling kamu rindukan?",
 "Pada hari istimewa, kejutan seperti apa yang paling menyentuh hatimu?",
 "Saat kamu sedang kewalahan, dukungan pasangan seperti apa yang paling berarti?",
 "Ketika sedang bersama, momen apa yang membuatmu merasa paling dekat?",
 "Apa bentuk perhatian kecil yang paling mudah membuatmu tersenyum?",
 "Setelah melewati minggu yang berat, apa yang ingin kamu terima dari pasangan?",
 "Bagaimana kamu paling suka merayakan pencapaian kecil?",
 "Ketika sedang sedih, hal apa yang membuatmu merasa tidak sendirian?",
 "Apa yang membuat sebuah kencan terasa istimewa bagimu?",
 "Apa bentuk apresiasi yang paling membekas di ingatanmu?",
 "Saat pasangan ingin menunjukkan bahwa ia memikirkanmu, apa yang paling kamu hargai?",
 "Ketika kalian punya waktu luang, hal apa yang paling ingin kamu lakukan bersama?",
 "Apa yang paling membuatmu merasa diperhatikan dalam rutinitas sehari-hari?",
 "Jika pasangan ingin membuatmu merasa disayang hari ini, apa yang paling kamu pilih?"
];
const loveOptions=[
 {key:"words",label:"Mendengar ucapan yang tulus, pujian, atau kata penyemangat."},
 {key:"time",label:"Mendapat waktu khusus dengan perhatian penuh tanpa gangguan."},
 {key:"gifts",label:"Menerima sesuatu yang dipilih khusus karena pasangan teringat padaku."},
 {key:"service",label:"Dibantu melalui tindakan nyata tanpa harus selalu memintanya."},
 {key:"touch",label:"Mendapat sentuhan hangat yang nyaman, seperti pelukan atau genggaman tangan."}
];
let loveIndex=0;const loveAnswers=[];
function renderLoveQuestion(){const q=$("love-question-text");if(!q)return;q.textContent=loveQuestions[loveIndex];$("love-question-number").textContent=`PERTANYAAN ${loveIndex+1} DARI ${loveQuestions.length}`;const pct=Math.round((loveIndex/loveQuestions.length)*100);$("love-question-progress").textContent=`${pct}% selesai`;$ ("love-progress-bar").style.width=pct+"%";const wrap=$("love-options");wrap.innerHTML="";loveOptions.forEach(opt=>{const label=document.createElement("label");label.style.cssText="display:flex;align-items:flex-start;gap:12px;padding:14px;border:1px solid #eadce2;border-radius:12px;cursor:pointer;background:"+(loveAnswers[loveIndex]===opt.key?"#fff0f4":"#fff");const radio=document.createElement("input");radio.type="radio";radio.name="love-answer";radio.value=opt.key;radio.checked=loveAnswers[loveIndex]===opt.key;radio.style.cssText="width:auto;margin-top:3px;accent-color:#bd718c";radio.addEventListener("change",()=>{loveAnswers[loveIndex]=opt.key;renderLoveQuestion()});const text=document.createElement("span");text.textContent=opt.label;label.append(radio,text);wrap.append(label)});$("love-prev").disabled=loveIndex===0;$("love-next").disabled=!loveAnswers[loveIndex];$("love-next").textContent=loveIndex===loveQuestions.length-1?"Lihat hasil ♡":"Berikutnya →"}
function showLoveResult(){const scores={words:0,time:0,gifts:0,service:0,touch:0};loveAnswers.forEach(k=>{if(k)scores[k]++});const sorted=Object.entries(scores).sort((a,b)=>b[1]-a[1]);const top=sorted[0][0];$("love-test-quiz").hidden=true;$("love-test-result").hidden=false;$("love-result-title").textContent="Bahasa cintamu: "+loveCategories[top].name;$("love-result-description").textContent=loveCategories[top].desc;const list=$("love-score-list");list.innerHTML="";sorted.forEach(([key,value])=>{const row=document.createElement("div");const head=document.createElement("div");head.style.cssText="display:flex;justify-content:space-between;gap:10px;margin-bottom:6px;font-size:14px";const name=document.createElement("b");name.textContent=loveCategories[key].name;const score=document.createElement("span");score.textContent=`${value} dari ${loveQuestions.length}`;head.append(name,score);const track=document.createElement("div");track.style.cssText="height:9px;background:#f1e5e9;border-radius:99px;overflow:hidden";const bar=document.createElement("div");bar.style.cssText=`height:100%;width:${value/loveQuestions.length*100}%;background:#bd718c;border-radius:99px`;track.append(bar);row.append(head,track);list.append(row)});localStorage.setItem("la_love_language_demo",JSON.stringify({scores,top,completedAt:new Date().toISOString()}));}
$("start-love-test")?.addEventListener("click",()=>{$("love-test-intro").hidden=true;$("love-test-quiz").hidden=false;loveIndex=0;renderLoveQuestion()});
$("love-prev")?.addEventListener("click",()=>{if(loveIndex>0){loveIndex--;renderLoveQuestion()}});
$("love-next")?.addEventListener("click",()=>{if(!loveAnswers[loveIndex])return;if(loveIndex<loveQuestions.length-1){loveIndex++;renderLoveQuestion()}else showLoveResult()});
$("love-retake")?.addEventListener("click",()=>{loveAnswers.length=0;loveIndex=0;$("love-test-result").hidden=true;$("love-test-intro").hidden=false});
$("love-back-home")?.addEventListener("click",()=>go("home"));


// Pengelolaan undangan pasangan: demo lokal, batas maksimal dua slot.
(function setupPartnerInvitations(){
  const form=$("la-invite-form"); if(!form) return;
  const key="la_partner_invites_demo";
  const read=()=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []}};
  const save=(items)=>localStorage.setItem(key,JSON.stringify(items));
  function render(){
    const items=read(); const count=Math.min(items.filter(x=>x.status!=="dibatalkan" && x.status!=="kedaluwarsa").length,2);
    $("la-partner-count").textContent=count;
    const list=$("la-partner-list"); list.innerHTML="";
    if(!items.length){list.innerHTML='<div class="partner-empty">Belum ada undangan di perangkat ini.</div>';}
    items.forEach((item,index)=>{
      const card=document.createElement("div");card.className="partner-row";
      const info=document.createElement("div");const email=document.createElement("b");email.textContent=item.email;const status=document.createElement("small");status.textContent=item.status==="menunggu"?"Menunggu · belum dikirim ke email":item.status;info.append(email,status);
      const cancel=document.createElement("button");cancel.type="button";cancel.className="outline-button partner-cancel";cancel.textContent="Batalkan";cancel.addEventListener("click",()=>{const next=read();next[index].status="dibatalkan";save(next);render()});
      card.append(info,cancel);list.append(card);
    });
    const full=count>=2; $("la-partner-email").disabled=full; form.querySelector("button[type=submit]").disabled=full;
    $("la-partner-email").placeholder=full?"Maksimal 2 slot sudah digunakan":"nama@email.com";
  }
  form.addEventListener("submit",e=>{e.preventDefault();const email=$("la-partner-email").value.trim().toLowerCase();if(!email)return;const items=read();const active=items.filter(x=>x.status!=="dibatalkan"&&x.status!=="kedaluwarsa");if(active.length>=2){toast("Maksimal dua pasangan atau undangan aktif.");return}if(active.some(x=>x.email===email)){toast("Email ini sudah ada dalam daftar undangan.");return}items.push({email,status:"menunggu",createdAt:new Date().toISOString()});save(items);form.reset();render();toast("Undangan dicatat di prototype. Email belum dikirim.")});
  render();
})();




// Pemilihan mode awal: pilihan disimpan lokal sampai sistem akun Supabase diaktifkan.
(function setupExperienceMode(){
  const modeKey="la_experience_mode_v1";
  const mode=localStorage.getItem(modeKey);
  const coupleOnly=new Set(["home","rematch","chat","missions","secret","love-language","companion","peace","memories","connections"]);
  function applyMode(value){
    localStorage.setItem(modeKey,value);
    document.body.dataset.experienceMode=value;
    document.querySelectorAll(".nav-list .nav-item[data-page]").forEach(btn=>{
      const page=btn.dataset.page;
      btn.hidden=(value==="single" && coupleOnly.has(page)) || (value==="couple" && page==="single");
    });
    const status=document.getElementById("couple-status-text");
    if(status)status.textContent=value==="couple"?"Mode Couple · akun belum terhubung":"Mode Single · ruang pengembangan diri";
    go(value==="single"?"single":"home");
    if(value==="couple") toast("Mode Couple terbuka. Hubungkan akun pasangan sebelum memakai fitur berdua.");
  }
  document.querySelectorAll("[data-mode-choice]").forEach(button=>button.addEventListener("click",()=>applyMode(button.dataset.modeChoice)));
  document.querySelectorAll('[data-page="mode-select"]').forEach(button=>button.addEventListener("click",()=>go("mode-select")));
  if(mode==="single"||mode==="couple")applyMode(mode);
  else go("mode-select");
})();


// Supabase Auth: akun personal. Mode pengalaman baru dibuka setelah sesi terverifikasi.
(function setupSupabaseAuthentication(){
  const client=(typeof supabaseClient!=="undefined")?supabaseClient:window.supabaseClient;
  const form=$("la-auth-form");
  if(!client||!form){console.error("Supabase client atau form autentikasi tidak ditemukan.");return;}
  let authMode="signin";
  const nameInput=$("la-auth-name"),nameLabel=$("la-auth-name-label"),socialFields=$("la-social-fields"),submit=$("la-auth-submit"),feedback=$("la-auth-feedback");
  function setFeedback(message,isError=false){feedback.textContent=message;feedback.style.color=isError?"#b34f65":"#8b6876";}
  function cleanHandle(value){return (value||"").trim().replace(/^@+/,"").replace(/\s/g,"");}
  function setAuthMode(mode){authMode=mode;document.querySelectorAll("[data-auth-tab]").forEach(b=>b.classList.toggle("active",b.dataset.authTab===mode));const signup=mode==="signup";nameInput.hidden=!signup;nameLabel.hidden=!signup;nameInput.required=signup;if(socialFields)socialFields.hidden=!signup;["la-auth-instagram","la-auth-tiktok"].forEach(id=>{if($(id))$(id).required=signup;});$("la-auth-password").autocomplete=signup?"new-password":"current-password";submit.textContent=signup?"Buat akun LOVE AGAIN ♡":"Masuk ke LOVE AGAIN ♡";setFeedback("");}
  document.querySelectorAll("[data-auth-tab]").forEach(b=>b.addEventListener("click",()=>setAuthMode(b.dataset.authTab)));

  const followGate = $("la-follow-gate");
  const followConfirm = $("la-follow-confirm");
  const followContinue = $("la-follow-continue");
  const followBack = $("la-follow-back");
  let followAccepted = false;

  function showFollowGate() {
    if (!followGate) return;
    followGate.hidden = false;
    followGate.style.display = "block";
    form.hidden = true;
    form.style.display = "none";
  }

  function hideFollowGate() {
    if (!followGate) return;
    followGate.hidden = true;
    followGate.style.display = "none";
    form.hidden = false;
    form.style.display = "grid";
  }

  document.querySelectorAll("[data-auth-tab]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.authTab === "signup") {
        showFollowGate();
      } else {
        hideFollowGate();
      }
    }, true);
  });

  document.querySelectorAll("[data-auth-tab]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.authTab === "signup") {
        showFollowGate();
      } else {
        hideFollowGate();
      }
    });
  });

  if (followConfirm && followContinue) {
    followConfirm.addEventListener("change", () => {
      followContinue.disabled = !followConfirm.checked;
    });
    followContinue.addEventListener("click", () => {
      if (!followConfirm.checked) return;
      followAccepted = true;
      hideFollowGate();
      setAuthMode("signup");
    });
  }

  if (followBack) {
    followBack.addEventListener("click", () => {
      hideFollowGate();
      setAuthMode("signin");
    });
  }

  form.addEventListener("submit",async e=>{e.preventDefault();submit.disabled=true;setFeedback("Memproses akun...");const email=$("la-auth-email").value.trim().toLowerCase();const password=$("la-auth-password").value;try{if(authMode==="signup"){if(!followAccepted)throw new Error("Ikuti dan konfirmasi akun Instagram serta TikTok LOVE AGAIN terlebih dahulu.");const display_name=nameInput.value.trim();const instagram_username=cleanHandle($("la-auth-instagram")?.value);const tiktok_username=cleanHandle($("la-auth-tiktok")?.value);if(!display_name)throw new Error("Isi nama panggilan terlebih dahulu.");if(!instagram_username||!tiktok_username)throw new Error("Isi username Instagram dan TikTok untuk pemeriksaan manual.");if(!/^[A-Za-z0-9._]{2,30}$/.test(instagram_username)||!/^[A-Za-z0-9._]{2,30}$/.test(tiktok_username))throw new Error("Periksa format username Instagram dan TikTok.");const {data,error}=await client.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin,data:{display_name,instagram_username,tiktok_username}}});if(error)throw error;if(data.session){setFeedback("Akun berhasil dibuat. Membuka pilihan mode...");await enterApp(data.session.user);}else{setFeedback("Pendaftaran diterima. Periksa email untuk konfirmasi. Username media sosial akan dicatat untuk pemeriksaan manual.");}}else{const {data,error}=await client.auth.signInWithPassword({email,password});if(error)throw error;setFeedback("Berhasil masuk.");await enterApp(data.user);}}catch(err){setFeedback(err.message||"Autentikasi gagal. Coba lagi.",true);}finally{submit.disabled=false;}});
  async function enterApp(user) {
    window.laCurrentUser = user;

    const ownerId = "210bd7fd-50c4-4460-9b1c-558890e414b2";
    const isOwner = user.id === ownerId;

    const { data: profile, error } = await client
      .from("profiles")
      .select("display_name,avatar_url,access_status")
      .eq("id", user.id)
      .maybeSingle();

    if (error) {
      console.error("Gagal membaca profil:", error.message);
    }

    if (!isOwner && (error || !profile)) {
      await client.auth.signOut();
      window.laCurrentUser = null;
      window.laAccessStatus = null;
      go("auth");
      setFeedback(
        "Profil belum dapat diverifikasi. Silakan hubungi pengelola.",
        true
      );
      return;
    }

    if (!isOwner && profile.access_status !== "active") {
      await client.auth.signOut();
      window.laCurrentUser = null;
      window.laAccessStatus = null;
      go("auth");
      setFeedback(
        profile.access_status === "banned"
          ? "Akses akun ini telah dinonaktifkan oleh pengelola LOVE AGAIN."
          : "Akses akun ini sedang dinonaktifkan oleh pengelola LOVE AGAIN.",
        true
      );
      return;
    }

    window.laAccessStatus = profile?.access_status || "active";

    if (isOwner) {
      const adminNav = $("la-admin-nav");
      if (adminNav) adminNav.hidden = false;
    }

    const label =
      profile?.display_name ||
      user.user_metadata?.display_name ||
      user.email;

    const profileButton = document.querySelector(".profile-button");

    if (profileButton) {
      profileButton.innerHTML = "";
      const avatar = document.createElement("span");
      avatar.className = "tiny-avatar";
      avatar.textContent = (label || "L").trim().charAt(0).toUpperCase();

      const text = document.createElement("span");
      text.textContent = label;
      profileButton.append(avatar, text);
    }

    go("mode-select");
  }

  client.auth.getSession().then(({data,error})=>{if(error){setFeedback("Tidak dapat memeriksa sesi. Silakan masuk kembali.",true);go("auth");return;}if(data.session)enterApp(data.session.user);else go("auth");});
  client.auth.onAuthStateChange((event,session)=>{if(event==="SIGNED_OUT"){window.laCurrentUser=null;go("auth");}else if(event==="SIGNED_IN"&&session?.user){window.laCurrentUser=session.user;}});
  window.laSignOut=async()=>{const {error}=await client.auth.signOut();if(error)toast("Gagal keluar: "+error.message);else toast("Kamu sudah keluar dari akun.");};
  // Panel admin: daftar pengguna dan perubahan status dilakukan melalui RLS Supabase.
  const OWNER_ID="210bd7fd-50c4-4460-9b1c-558890e414b2";
  const adminNav=$("la-admin-nav"), adminBody=$("la-admin-users"), adminFeedback=$("la-admin-feedback"), adminSearch=$("la-admin-search");
  let adminRows=[];
  function adminMessage(message,isError=false){if(adminFeedback){adminFeedback.textContent=message;adminFeedback.style.color=isError?"#b34f65":"#8b6876";}}
  function statusLabel(status){return ({active:"Aktif",revoked:"Akses dinonaktifkan",banned:"Diblokir di aplikasi (Auth belum)"}[status]||status||"Aktif");}
  function renderAdminRows() {
    if (!adminBody) return;

    const q = (adminSearch?.value || "").toLowerCase();
    const rows = adminRows.filter(r =>
      [r.display_name, r.instagram_username, r.tiktok_username, r.id]
        .some(v => (v || "").toLowerCase().includes(q))
    );

    adminBody.innerHTML = "";

    if (!rows.length) {
      adminBody.innerHTML = '<tr><td colspan="5">Tidak ada pengguna yang cocok.</td></tr>';
      return;
    }

    rows.forEach(r => {
      const tr = document.createElement("tr");

      const user = document.createElement("td");
      const name = document.createElement("b");
      name.textContent = r.display_name || "Tanpa nama";

      const id = document.createElement("small");
      id.textContent = r.id;
      user.append(name, id);

      const ig = document.createElement("td");
      ig.textContent = r.instagram_username ? "@" + r.instagram_username : "—";

      const tt = document.createElement("td");
      tt.textContent = r.tiktok_username ? "@" + r.tiktok_username : "—";

      const status = document.createElement("td");
      status.textContent = statusLabel(r.access_status);

      const actions = document.createElement("td");

      const select = document.createElement("select");
      select.className = "admin-status-select";

      [
        ["active", "Aktif"],
        ["revoked", "Nonaktifkan akses"],
        ["banned", "Blokir akun dan login"]
      ].forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.append(option);
      });

      select.value = r.access_status || "active";

      const reason = document.createElement("input");
      reason.className = "admin-reason-input";
      reason.placeholder = "Alasan (opsional)";
      reason.value = r.access_revoked_reason || "";

      const save = document.createElement("button");
      save.className = "primary-button admin-save-button";
      save.type = "button";
      save.textContent = "Simpan";

      save.addEventListener("click", async () => {
        if (
          !window.laCurrentUser ||
          window.laCurrentUser.id !== OWNER_ID
        ) {
          adminMessage("Akses admin ditolak.", true);
          return;
        }

        const next = select.value;

        if (next === "banned") {
          const confirmed = window.confirm(
            "Blokir akun ini? Pengguna tidak dapat login sampai akses dipulihkan."
          );
          if (!confirmed) return;
        }

        if (next === "revoked") {
          const confirmed = window.confirm(
            "Nonaktifkan akses akun ini?"
          );
          if (!confirmed) return;
        }

        save.disabled = true;
        save.textContent = "Menyimpan...";

        try {
          const { data, error } = await client.functions.invoke(
            "admin-user-access",
            {
              body: {
                targetUserId: r.id,
                action: next,
                reason: reason.value.trim()
              }
            }
          );

          if (error) {
            let detail = error.message || "Permintaan gagal.";
            try {
              const response = await error.context?.json();
              if (response?.error) detail = response.error;
            } catch (_) {}
            throw new Error(detail);
          }

          if (data?.error || !data?.success) {
            throw new Error(data?.error || "Server tidak mengonfirmasi perubahan.");
          }

          adminMessage(
            next === "banned"
              ? "Akun berhasil diblokir di Supabase Auth dan aplikasi."
              : next === "revoked"
                ? "Akses aplikasi berhasil dinonaktifkan."
                : "Akses aplikasi berhasil diaktifkan dan blokir login dipulihkan."
          );

          await loadAdminUsers();

        } catch (err) {
          adminMessage(
            "Gagal menyimpan: " + (err.message || "Periksa koneksi dan Edge Function."),
            true
          );
        } finally {
          save.disabled = false;
          save.textContent = "Simpan";
        }
      });

      actions.append(select, reason, save);
      tr.append(user, ig, tt, status, actions);
      adminBody.append(tr);
    });
  }

  async function loadAdminUsers(){if(!adminBody)return;if(!window.laCurrentUser||window.laCurrentUser.id!==OWNER_ID){adminMessage("Halaman ini khusus akun pemilik LOVE AGAIN.",true);return;}adminMessage("Memuat daftar pengguna...");try{const {data,error}=await client.from("profiles").select("id,display_name,instagram_username,tiktok_username,access_status,access_revoked_reason,access_checked_at").order("created_at",{ascending:false});if(error)throw error;adminRows=data||[];renderAdminRows();adminMessage(`${adminRows.length} profil berhasil dimuat.`);}catch(err){adminMessage("Tidak dapat memuat daftar. Pastikan migrasi SQL dan policy admin sudah diterapkan. Detail: "+err.message,true);}}
  adminNav?.addEventListener("click",()=>loadAdminUsers());$("la-admin-refresh")?.addEventListener("click",loadAdminUsers);adminSearch?.addEventListener("input",renderAdminRows);
  client.auth.onAuthStateChange((event,session)=>{if(event==="SIGNED_IN"&&session?.user?.id===OWNER_ID&&adminNav)adminNav.hidden=false;});
  setAuthMode("signin");
})();


/* Interaksi refleksi Single: penyimpanan lokal per akun pada perangkat ini. */
(function setupSingleReflections(){
  const definitions={
    identity:{title:"Kenali Diriku",intro:"Luangkan waktu untuk memahami siapa dirimu, apa yang penting bagimu, dan kebutuhan yang sering kamu abaikan.",question:"Apa tiga nilai yang paling ingin kamu pegang dalam hidup, dan kapan kamu merasa paling menjadi dirimu sendiri?",placeholder:"Contoh: Aku merasa menjadi diriku sendiri ketika..."},
    boundaries:{title:"My Boundaries",intro:"Batas pribadi membantu kamu menjaga rasa aman dan menghormati kebutuhan diri sendiri. Kamu berhak mengubah batas sesuai keadaan.",question:"Batas apa yang ingin kamu tegaskan dalam hubungan, keluarga, pertemanan, pekerjaan, atau ruang digital?",placeholder:"Contoh: Aku tidak nyaman jika... Aku ingin menyampaikan batas ini dengan cara..."},
    worth:{title:"Know Your Worth",intro:"Nilai dirimu tidak ditentukan oleh perhatian, persetujuan, status hubungan, atau penilaian orang lain.",question:"Hal apa dari dirimu yang patut kamu hargai? Apa yang perlu berhenti kamu toleransi hanya agar diterima?",placeholder:"Aku menghargai diriku karena... Mulai sekarang aku tidak akan..."},
    readiness:{title:"Relationship Readiness",intro:"Refleksi ini bukan tes lulus atau gagal. Tujuannya membantu kamu mengenali kesiapan, kebutuhan, dan hal yang masih ingin kamu bangun.",question:"Apakah kamu sudah mengenali kebutuhan, batas, cara berkomunikasi, dan hal yang ingin kamu capai sebelum membangun hubungan?",placeholder:"Aku merasa siap ketika... Hal yang masih ingin aku pelajari adalah..."}
  };
  const panel=$("single-reflection-panel"),input=$("single-reflection-input"),title=$("single-tool-title"),intro=$("single-tool-intro"),question=$("single-tool-question"),saved=$("single-saved-entry"),status=$("single-save-status");
  if(!panel||!input)return;
  let activeTool="";
  const storageKey=()=>`la_single_reflection_${window.laCurrentUser?.id||"local"}`;
  function readAll(){try{return JSON.parse(localStorage.getItem(storageKey())||"{}")}catch{return {}}}
  function renderSaved(){const entry=readAll()[activeTool];saved.textContent=entry?`Refleksi terakhir disimpan ${new Date(entry.updatedAt).toLocaleString("id-ID")}\n\n${entry.text}`:"Belum ada refleksi tersimpan untuk bagian ini.";}
  document.querySelectorAll("[data-single-tool]").forEach(card=>card.addEventListener("click",()=>{
    activeTool=card.dataset.singleTool;const item=definitions[activeTool];if(!item)return;
    title.textContent=item.title;intro.textContent=item.intro;question.textContent=item.question;input.placeholder=item.placeholder;
    input.value=readAll()[activeTool]?.text||"";status.textContent="";renderSaved();panel.hidden=false;panel.scrollIntoView({behavior:"smooth",block:"start"});input.focus({preventScroll:true});
  }));
  $("single-close")?.addEventListener("click",()=>{panel.hidden=true;});
  $("single-reflection-save")?.addEventListener("click",()=>{
    if(!activeTool)return;const value=input.value.trim();if(!value){status.textContent="Tuliskan refleksimu terlebih dahulu.";return;}
    const all=readAll();all[activeTool]={text:value,updatedAt:new Date().toISOString()};
    try{localStorage.setItem(storageKey(),JSON.stringify(all));status.textContent="Refleksi berhasil disimpan ♡";renderSaved();}
    catch(e){status.textContent="Penyimpanan perangkat penuh. Coba ringkas tulisanmu.";}
  });
})();

/* Menu akun: tombol keluar benar-benar memanggil Supabase Auth signOut. */
(function setupAccountMenu(){
  const trigger=$("la-profile-menu-button"),menu=$("la-account-menu"),logout=$("la-logout-button");
  if(!trigger||!menu)return;
  trigger.addEventListener("click",e=>{e.stopPropagation();const open=menu.hidden;menu.hidden=!open;trigger.setAttribute("aria-expanded",String(open));});
  document.addEventListener("click",e=>{if(!menu.contains(e.target)&&!trigger.contains(e.target)){menu.hidden=true;trigger.setAttribute("aria-expanded","false");}});
  menu.addEventListener("click",e=>{if(e.target.closest('[data-page="mode-select"]')){menu.hidden=true;trigger.setAttribute("aria-expanded","false");}});
  logout?.addEventListener("click",async()=>{
    logout.disabled=true;logout.textContent="Sedang keluar...";
    try{if(typeof window.laSignOut!=="function")throw new Error("Fungsi keluar akun belum siap. Muat ulang halaman lalu coba lagi.");await window.laSignOut();menu.hidden=true;trigger.setAttribute("aria-expanded","false");}
    catch(err){toast("Gagal keluar: "+(err.message||"Coba lagi."));}
    finally{logout.disabled=false;logout.textContent="Keluar dari akun";}
  });
})();
