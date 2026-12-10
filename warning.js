/* AbhayaSetu: "Strict Responsible Usage Warning" banner.
   Shown as the very first block of the page, text is typed out line by line.
   Works in English, Telugu, Hindi and Odia (follows the language selector). */
(function(){

var TXT={
 en:{t:'STRICT RESPONSIBLE USAGE WARNING',
  l1:'This platform is strictly intended for genuine emergencies and valid assistance requests only.',
  l2:'Do NOT submit fake, false, misleading or prank requests.',
  l3:'Your misuse can delay critical assistance to people facing real emergencies and may put lives at risk.',
  l4:'Strict action may be taken against individuals who deliberately misuse this platform, in accordance with applicable rules and laws.',
  b:'BE RESPONSIBLE. BE CAREFUL.',q:'Every Genuine Request Matters.'},
 te:{t:'కఠినమైన బాధ్యతాయుత వినియోగ హెచ్చరిక',
  l1:'ఈ వేదిక నిజమైన అత్యవసర పరిస్థితులు మరియు సరైన సహాయ అభ్యర్థనల కోసం మాత్రమే ఉద్దేశించబడింది.',
  l2:'నకిలీ, తప్పుడు, తప్పుదారి పట్టించే లేదా సరదా (ప్రాంక్) అభ్యర్థనలను పంపవద్దు.',
  l3:'మీ దుర్వినియోగం నిజమైన అత్యవసర పరిస్థితుల్లో ఉన్నవారికి కీలక సహాయాన్ని ఆలస్యం చేసి, ప్రాణాలను ప్రమాదంలో పడేయవచ్చు.',
  l4:'వర్తించే నిబంధనలు మరియు చట్టాల ప్రకారం, ఈ వేదికను ఉద్దేశపూర్వకంగా దుర్వినియోగం చేసే వ్యక్తులపై కఠిన చర్యలు తీసుకోవచ్చు.',
  b:'బాధ్యతగా ఉండండి. జాగ్రత్తగా ఉండండి.',q:'ప్రతి నిజమైన అభ్యర్థన ముఖ్యమే.'},
 hi:{t:'कड़ी ज़िम्मेदार उपयोग चेतावनी',
  l1:'यह मंच केवल वास्तविक आपात स्थितियों और वैध सहायता अनुरोधों के लिए है।',
  l2:'नकली, झूठे, भ्रामक या मज़ाक वाले अनुरोध न भेजें।',
  l3:'आपका दुरुपयोग असली आपात स्थिति का सामना कर रहे लोगों तक ज़रूरी मदद पहुँचने में देरी कर सकता है और जान जोखिम में डाल सकता है।',
  l4:'जो लोग जानबूझकर इस मंच का दुरुपयोग करेंगे, उनके विरुद्ध लागू नियमों और कानूनों के अनुसार कड़ी कार्रवाई की जा सकती है।',
  b:'ज़िम्मेदार बनें। सावधान रहें।',q:'हर वास्तविक अनुरोध महत्वपूर्ण है।'},
 or:{t:'କଠୋର ଦାୟିତ୍ୱପୂର୍ଣ୍ଣ ବ୍ୟବହାର ଚେତାବନୀ',
  l1:'ଏହି ମଞ୍ଚ କେବଳ ପ୍ରକୃତ ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତି ଓ ବୈଧ ସହାୟତା ଅନୁରୋଧ ପାଇଁ ଉଦ୍ଦିଷ୍ଟ।',
  l2:'ନକଲି, ମିଥ୍ୟା, ଭ୍ରାମକ କିମ୍ବା ମଜାକିଆ ଅନୁରୋଧ ଦାଖଲ କରନ୍ତୁ ନାହିଁ।',
  l3:'ଆପଣଙ୍କ ଦୁରୁପଯୋଗ ପ୍ରକୃତ ବିପଦରେ ଥିବା ଲୋକଙ୍କ ନିକଟରେ ଜରୁରୀ ସହାୟତା ପହଞ୍ଚିବାରେ ବିଳମ୍ବ ଘଟାଇପାରେ ଏବଂ ଜୀବନକୁ ବିପଦରେ ପକାଇପାରେ।',
  l4:'ଯେଉଁମାନେ ଜାଣିଶୁଣି ଏହି ମଞ୍ଚର ଦୁରୁପଯୋଗ କରିବେ, ପ୍ରଯୁଜ୍ୟ ନିୟମ ଓ ଆଇନ ଅନୁସାରେ ସେମାନଙ୍କ ବିରୁଦ୍ଧରେ କଠୋର କାର୍ଯ୍ୟାନୁଷ୍ଠାନ ନିଆଯାଇପାରେ।',
  b:'ଦାୟିତ୍ୱବାନ ହୁଅନ୍ତୁ। ସାବଧାନ ରୁହନ୍ତୁ।',q:'ପ୍ରତ୍ୟେକ ପ୍ରକୃତ ଅନୁରୋଧ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ।'}
};
var KEYS=['t','l1','l2','l3','l4','b','q'];
var SPEED_TITLE=30, SPEED_TEXT=20;   /* milliseconds per character: smaller = faster */

/* ---------- styles ---------- */
var st=document.createElement('style');
st.textContent=
'#warnbar{position:relative;display:flex;align-items:center;gap:18px;margin:10px 14px 0;padding:14px 48px 14px 16px;background:linear-gradient(#fdeeee,#fbe0e0);border:2px solid #e57373;border-radius:14px;color:#3b1d1d;box-shadow:0 6px 20px rgba(198,40,40,.18);animation:wpulse 2.2s ease-in-out 3;cursor:pointer}'+
'@keyframes wpulse{50%{box-shadow:0 0 0 6px rgba(198,40,40,.25)}}'+
'#warnbar .wi{flex:none;width:76px}#warnbar .wi svg{width:100%;height:auto;display:block}'+
'#warnbar .wm{flex:1;min-width:0}'+
'#warnbar .wt{margin:0 0 6px;color:#c62828;font-size:clamp(17px,2.6vw,24px);font-weight:800;letter-spacing:.3px;line-height:1.2}'+
'#warnbar ul{list-style:none;margin:0;padding:0}'+
'#warnbar li{display:flex;gap:8px;align-items:flex-start;font-size:clamp(12.5px,1.5vw,14.5px);line-height:1.45;padding:2px 0}'+
'#warnbar li i{font-style:normal;flex:none}'+
'#warnbar li.r{color:#c62828;font-weight:700}'+
'#warnbar .wr{flex:none;text-align:center;max-width:220px;border-left:1px solid #e5a5a5;padding-left:18px}'+
'#warnbar .wb{background:#c62828;color:#fff;font-weight:800;padding:10px 14px;border-radius:12px;line-height:1.25;font-size:15px}'+
'#warnbar .wq{display:inline-block;margin-top:8px;font-style:italic;font-weight:600;font-size:13.5px;border-bottom:2px solid #c62828}'+
'#warnbar .wx{position:absolute;top:8px;right:10px;width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:#3b1d1d;font-size:18px;cursor:pointer}'+
'#warnbar .wx:hover{background:rgba(198,40,40,.15)}'+
'#warnbar .cur{display:inline-block;width:2px;height:1em;background:currentColor;vertical-align:text-bottom;margin-left:1px;animation:wblink .7s steps(1) infinite}'+
'@keyframes wblink{50%{opacity:0}}'+
'#warnbar .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}'+
'@media(max-width:760px){#warnbar{flex-wrap:wrap}#warnbar .wi{width:52px}#warnbar .wr{border-left:0;padding-left:0;max-width:none;width:100%;border-top:1px solid #e5a5a5;padding-top:10px}}';
document.head.appendChild(st);

/* ---------- banner (placed as the very first element of the page) ---------- */
var b=document.createElement('div');
b.id='warnbar';b.setAttribute('role','region');
b.innerHTML=
'<button class="wx" type="button" aria-label="Close">\u2715</button>'+
'<div class="wi" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M32 4 L61 56 H3 Z" fill="#c62828" stroke="#c62828" stroke-width="4" stroke-linejoin="round"/><rect x="29" y="22" width="6" height="19" rx="3" fill="#fff"/><circle cx="32" cy="48" r="3.6" fill="#fff"/></svg></div>'+
'<div class="wm" aria-hidden="true"><h2 class="wt" data-k="t"></h2><ul>'+
'<li><i>\uD83D\uDEAB</i><span data-k="l1"></span></li>'+
'<li class="r"><i>\uD83D\uDEAB</i><span data-k="l2"></span></li>'+
'<li><i>\u26A0\uFE0F</i><span data-k="l3"></span></li>'+
'<li><i>\u2696\uFE0F</i><span data-k="l4"></span></li></ul></div>'+
'<div class="wr" aria-hidden="true"><div class="wb" data-k="b"></div><div class="wq" data-k="q"></div></div>'+
'<p class="sr" id="wsr"></p>';
document.body.prepend(b);

/* ---------- typing effect ---------- */
var tok=0,parts=[];
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function build(el,full){
 el.textContent='';
 var t=document.createTextNode(''),c=document.createElement('span'),g=document.createElement('span'),gt=document.createTextNode(full);
 c.className='cur';c.style.display='none';
 g.style.visibility='hidden';g.appendChild(gt);          /* hidden copy keeps the layout from jumping */
 el.appendChild(t);el.appendChild(c);el.appendChild(g);
 return {t:t,c:c,g:g,gt:gt,chars:Array.from(full),n:0};
}
function showAll(p){p.t.nodeValue=p.chars.join('');p.gt.nodeValue='';p.c.style.display='none'}

function render(lang){
 var D=TXT[lang]||TXT.en,my=++tok;
 document.getElementById('wsr').textContent=D.t+'. '+D.l1+' '+D.l2+' '+D.l3+' '+D.l4+' '+D.b+' '+D.q;
 parts=KEYS.map(function(k){return build(b.querySelector('[data-k="'+k+'"]'),D[k])});
 if(reduce){parts.forEach(showAll);return}
 var i=0;
 (function step(){
  if(my!==tok)return;
  var p=parts[i];if(!p)return;
  p.c.style.display='inline-block';
  if(p.n<p.chars.length){
   p.n++;
   p.t.nodeValue=p.chars.slice(0,p.n).join('');
   p.gt.nodeValue=p.chars.slice(p.n).join('');
   setTimeout(step,i===0?SPEED_TITLE:SPEED_TEXT);
  }else{
   p.c.style.display='none';i++;
   setTimeout(step,i<parts.length?180:0);
  }
 })();
}
function finish(){tok++;parts.forEach(showAll)}      /* click on the banner = show everything now */

b.addEventListener('click',function(e){
 if(e.target.closest('.wx')){tok++;b.style.display='none';return}
 finish();
});

var lang='en';
try{lang=localStorage.getItem('lang')||'en'}catch(e){}
render(lang);

var sel=document.getElementById('lsel');
if(sel)sel.addEventListener('change',function(e){render(e.target.value)});
})();