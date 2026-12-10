/* AbhayaSetu language switcher: English, Telugu, Hindi, Odia.
   To translate more text: add a line "English text":["Telugu","Hindi","Odia"]. */
const LANGS=['en','te','hi','or'];
const TR={
"Services":["సేవలు","सेवाएँ","ସେବାଗୁଡ଼ିକ"],
"How it works":["ఇది ఎలా పనిచేస్తుంది","यह कैसे काम करता है","ଏହା କିପରି କାମ କରେ"],
"Dashboard":["డాష్‌బోర్డ్","डैशबोर्ड","ଡ୍ୟାସବୋର୍ଡ"],
"Plan":["ప్రణాళిక","योजना","ଯୋଜନା"],
"Theme":["థీమ్","थीम","ଥିମ୍"],
"Godavari Pushkaralu · RGUKT Nuzvid":["గోదావరి పుష్కరాలు · ఆర్జీయూకేటీ నూజివీడు","गोदावरी पुष्करालु · आरजीयूकेटी नूज़िवीड","ଗୋଦାବରୀ ପୁଷ୍କରାଳୁ · ଆର୍‌ଜିୟୁକେଟି ନୁଜିଭିଡ୍"],
"One platform. Five services. Every person matters.":["ఒక వేదిక. ఐదు సేవలు. ప్రతి వ్యక్తి ముఖ్యమే.","एक मंच। पाँच सेवाएँ। हर व्यक्ति महत्वपूर्ण है।","ଗୋଟିଏ ମଞ୍ଚ। ପାଞ୍ଚଟି ସେବା। ପ୍ରତ୍ୟେକ ବ୍ୟକ୍ତି ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ।"],
"A smart, inclusive support solution: one shared case record so every request gets a clear owner, a status and a response. Try it below.":["ఒక స్మార్ట్, అందరినీ కలుపుకునే సహాయ వ్యవస్థ: ఒకే భాగస్వామ్య కేసు రికార్డుతో ప్రతి అభ్యర్థనకు స్పష్టమైన బాధ్యుడు, స్థితి, స్పందన లభిస్తాయి. కింద ప్రయత్నించండి.","एक स्मार्ट, समावेशी सहायता समाधान: एक साझा केस रिकॉर्ड, ताकि हर अनुरोध को स्पष्ट ज़िम्मेदार, स्थिति और जवाब मिले। नीचे आज़माएँ।","ଏକ ସ୍ମାର୍ଟ, ସମାବେଶୀ ସହାୟତା ସମାଧାନ: ଗୋଟିଏ ଯୌଥ ମାମଲା ରେକର୍ଡ, ଯାହାଦ୍ୱାରା ପ୍ରତ୍ୟେକ ଅନୁରୋଧର ସ୍ପଷ୍ଟ ଦାୟିତ୍ୱଧାରୀ, ସ୍ଥିତି ଓ ଉତ୍ତର ରହିବ। ତଳେ ଚେଷ୍ଟା କରନ୍ତୁ।"],
"Try a service":["ఒక సేవను ప్రయత్నించండి","कोई सेवा आज़माएँ","ଏକ ସେବା ଚେଷ୍ଟା କରନ୍ତୁ"],
"Supervisor view":["సూపర్‌వైజర్ వీక్షణ","पर्यवेक्षक दृश्य","ସୁପରଭାଇଜର ଦୃଶ୍ୟ"],
"Website / QR":["వెబ్‌సైట్ / QR","वेबसाइट / QR","ୱେବସାଇଟ୍ / QR"],
"Phone helpline":["ఫోన్ హెల్ప్‌లైన్","फ़ोन हेल्पलाइन","ଫୋନ୍ ହେଲ୍ପଲାଇନ୍"],
"Staff assistance":["సిబ్బంది సహాయం","स्टाफ सहायता","କର୍ମଚାରୀ ସହାୟତା"],
"Cases recorded":["నమోదైన కేసులు","दर्ज मामले","ଦର୍ଜ ମାମଲା"],
"Open now":["ప్రస్తుతం తెరిచినవి","अभी खुले","ବର୍ତ୍ତମାନ ଖୋଲା"],
"Languages in demo":["డెమోలో భాషలు","डेमो में भाषाएँ","ଡେମୋରେ ଭାଷା"],
"Public child data":["పబ్లిక్ పిల్లల డేటా","सार्वजनिक बाल डेटा","ସାର୍ବଜନୀନ ଶିଶୁ ତଥ୍ୟ"],
"The solution":["పరిష్కారం","समाधान","ସମାଧାନ"],
"Five essential services, one shared system":["ఐదు ముఖ్య సేవలు, ఒకే భాగస్వామ్య వ్యవస్థ","पाँच आवश्यक सेवाएँ, एक साझा प्रणाली","ପାଞ୍ଚଟି ଜରୁରୀ ସେବା, ଗୋଟିଏ ଯୌଥ ପ୍ରଣାଳୀ"],
"Tap a card to run a live, simulated request. Sample information only.":["ఒక కార్డ్‌ను తాకి లైవ్ నమూనా అభ్యర్థనను నడపండి. ఇవి నమూనా సమాచారం మాత్రమే.","लाइव, नकली अनुरोध चलाने के लिए कार्ड दबाएँ। केवल नमूना जानकारी।","ଏକ ଲାଇଭ୍, ଅନୁକରଣ ଅନୁରୋଧ ଚଲାଇବାକୁ କାର୍ଡ ଟାପ୍ କରନ୍ତୁ। କେବଳ ନମୁନା ତଥ୍ୟ।"],
"Missing Person Help":["తప్పిపోయిన వ్యక్తి సహాయం","लापता व्यक्ति सहायता","ନିଖୋଜ ବ୍ୟକ୍ତି ସହାୟତା"],
"Emergency Help":["అత్యవసర సహాయం","आपातकालीन सहायता","ଜରୁରୀକାଳୀନ ସହାୟତା"],
"Elderly & Special Help":["వృద్ధులు & ప్రత్యేక సహాయం","बुज़ुर्ग एवं विशेष सहायता","ବୟସ୍କ ଓ ବିଶେଷ ସହାୟତା"],
"Maps & Directions":["మ్యాప్‌లు & దిశలు","मानचित्र एवं दिशा-निर्देश","ମାନଚିତ୍ର ଓ ଦିଗନିର୍ଦ୍ଦେଶ"],
"Voice & Language Help":["వాయిస్ & భాషా సహాయం","आवाज़ एवं भाषा सहायता","ସ୍ୱର ଓ ଭାଷା ସହାୟତା"],
"Try it →":["ప్రయత్నించండి →","आज़माएँ →","ଚେଷ୍ଟା କରନ୍ତୁ →"],
"Three ways to ask for help, one response process":["సహాయం కోరడానికి మూడు మార్గాలు, ఒకే స్పందన ప్రక్రియ","मदद माँगने के तीन तरीके, एक ही प्रतिक्रिया प्रक्रिया","ସାହାଯ୍ୟ ମାଗିବାର ତିନିଟି ଉପାୟ, ଗୋଟିଏ ପ୍ରତିକ୍ରିୟା ପ୍ରକ୍ରିୟା"],
"Important:":["ముఖ్యమైనది:","महत्वपूर्ण:","ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ:"],
"urgent emergencies must also use official emergency services (112 / 108). This platform supports coordination; it does not replace them.":["అత్యవసర పరిస్థితుల్లో అధికారిక అత్యవసర సేవలు (112 / 108) కూడా తప్పనిసరిగా ఉపయోగించాలి. ఈ వేదిక సమన్వయానికి తోడ్పడుతుంది; వాటికి ప్రత్యామ్నాయం కాదు.","आपात स्थिति में आधिकारिक आपातकालीन सेवाओं (112 / 108) का भी उपयोग अवश्य करें। यह मंच समन्वय में सहायता करता है; यह उनका विकल्प नहीं है।","ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତିରେ ସରକାରୀ ଜରୁରୀ ସେବା (112 / 108) ମଧ୍ୟ ନିଶ୍ଚିତ ବ୍ୟବହାର କରନ୍ତୁ। ଏହି ମଞ୍ଚ ସମନ୍ୱୟରେ ସହାୟକ; ଏହା ସେମାନଙ୍କର ବିକଳ୍ପ ନୁହେଁ।"],
"Behind the platform":["వేదిక వెనుక","मंच के पीछे","ପ୍ଲାଟଫର୍ମ ପଛରେ"],
"Supervisor dashboard":["సూపర్‌వైజర్ డాష్‌బోర్డ్","पर्यवेक्षक डैशबोर्ड","ସୁପରଭାଇଜର ଡ୍ୟାସବୋର୍ଡ"],
"Every request from every channel lands in one record. Create a case above and watch it appear here.":["ప్రతి మార్గం నుంచి వచ్చే ప్రతి అభ్యర్థన ఒకే రికార్డులో చేరుతుంది. పైన ఒక కేసు సృష్టించి ఇక్కడ చూడండి.","हर माध्यम से आया हर अनुरोध एक ही रिकॉर्ड में आता है। ऊपर केस बनाएँ और उसे यहाँ देखें।","ପ୍ରତ୍ୟେକ ମାଧ୍ୟମରୁ ଆସିଥିବା ପ୍ରତ୍ୟେକ ଅନୁରୋଧ ଗୋଟିଏ ରେକର୍ଡରେ ରହେ। ଉପରେ ଏକ ମାମଲା ସୃଷ୍ଟି କରନ୍ତୁ ଓ ଏଠାରେ ଦେଖନ୍ତୁ।"],
"Total":["మొత్తం","कुल","ମୋଟ"],
"Open":["తెరిచినవి","खुले","ଖୋଲା"],
"Resolved":["పరిష్కరించినవి","समाधान हुए","ସମାଧାନ ହୋଇଛି"],
"All":["అన్నీ","सभी","ସମସ୍ତ"],
"Authorised staff view: OFF":["అధికారిక సిబ్బంది వీక్షణ: ఆఫ్","अधिकृत स्टाफ दृश्य: बंद","ଅଧିକୃତ କର୍ମଚାରୀ ଦୃଶ୍ୟ: ବନ୍ଦ"],
"Authorised staff view: ON":["అధికారిక సిబ్బంది వీక్షణ: ఆన్","अधिकृत स्टाफ दृश्य: चालू","ଅଧିକୃତ କର୍ମଚାରୀ ଦୃଶ୍ୟ: ଚାଲୁ"],
"Simulate incoming requests":["ఇన్‌కమింగ్ అభ్యర్థనలను అనుకరించండి","आने वाले अनुरोधों का अनुकरण करें","ଆସୁଥିବା ଅନୁରୋଧର ଅନୁକରଣ କରନ୍ତୁ"],
"Stop simulation":["అనుకరణ ఆపండి","अनुकरण रोकें","ଅନୁକରଣ ବନ୍ଦ କରନ୍ତୁ"],
"Case":["కేసు","मामला","ମାମଲା"],
"Service":["సేవ","सेवा","ସେବା"],
"Zone":["జోన్","क्षेत्र","ଜୋନ୍"],
"Channel":["మార్గం","माध्यम","ମାଧ୍ୟମ"],
"Details":["వివరాలు","विवरण","ବିବରଣୀ"],
"Progress":["పురోగతి","प्रगति","ପ୍ରଗତି"],
"Status":["స్థితి","स्थिति","ସ୍ଥିତି"],
"Advance":["ముందుకు","आगे बढ़ाएँ","ଆଗକୁ ବଢ଼ାନ୍ତୁ"],
"Delivery plan":["అమలు ప్రణాళిక","क्रियान्वयन योजना","କାର୍ଯ୍ୟକାରିତା ଯୋଜନା"],
"From a working demo to an event-ready service":["పనిచేసే డెమో నుంచి ఈవెంట్‌కు సిద్ధమైన సేవ వరకు","काम करते डेमो से आयोजन-तैयार सेवा तक","କାର୍ଯ୍ୟକ୍ଷମ ଡେମୋରୁ ଇଭେଣ୍ଟ-ପ୍ରସ୍ତୁତ ସେବା ପର୍ଯ୍ୟନ୍ତ"],
"Share":["షేర్","साझा करें","ସେୟାର୍"],
"Scan to open this portfolio":["ఈ పోర్ట్‌ఫోలియోను తెరవడానికి స్కాన్ చేయండి","इस पोर्टफोलियो को खोलने के लिए स्कैन करें","ଏହି ପୋର୍ଟଫୋଲିଓ ଖୋଲିବାକୁ ସ୍କାନ୍ କରନ୍ତୁ"],
"Supervisor login":["సూపర్‌వైజర్ లాగిన్","पर्यवेक्षक लॉगिन","ସୁପରଭାଇଜର ଲଗଇନ୍"],
"Username":["వినియోగదారు పేరు","उपयोगकर्ता नाम","ଉପଯୋଗକର୍ତ୍ତା ନାମ"],
"Password":["పాస్‌వర్డ్","पासवर्ड","ପାସୱାର୍ଡ"],
"Log in":["లాగిన్","लॉग इन","ଲଗ୍ ଇନ୍"],
"Log out":["లాగ్ అవుట్","लॉग आउट","ଲଗ୍ ଆଉଟ୍"]
};

const orig=new WeakMap();
let L='en';
try{L=localStorage.getItem('lang')||'en'}catch(e){}

function tr(text,l){
  if(l==='en')return text;
  const m=text.match(/^([^\p{L}\p{N}]*)([\s\S]*?)(\s*)$/u),i=LANGS.indexOf(l)-1;
  const e=TR[m[2]];
  if(e)return m[1]+e[i]+m[3];
  const n=m[2].match(/^(\d+\s·?\s?)(.+)$/);      // "01 Missing Person Help"
  if(n&&TR[n[2]])return m[1]+n[1]+TR[n[2]][i]+m[3];
  return text;
}
function one(n){
  if(!n.nodeValue.trim()||n.parentNode.closest('script,style,#qrb'))return;
  if(!orig.has(n))orig.set(n,n.nodeValue);
  const t=tr(orig.get(n),L);
  if(n.nodeValue!==t)n.nodeValue=t;
}
function walk(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode())one(n);
}
function setLang(l){
  L=l;lg=l;                                       // lg = voice-help language in index.html
  try{localStorage.setItem('lang',l)}catch(e){}
  document.documentElement.lang=l;document.getElementById('lsel').value=l;
  walk(document.body);
}
/* translate anything the app draws later (cards, table rows, popups) */
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{
  if(n.nodeType===3)one(n);else if(n.nodeType===1)walk(n);
}))).observe(document.body,{childList:true,subtree:true});

document.getElementById('lsel').onchange=e=>setLang(e.target.value);
setLang(L);