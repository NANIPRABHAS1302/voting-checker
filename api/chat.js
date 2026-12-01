const SUPPORTED_LANGS = new Set(["en", "te", "kn", "ta", "ml", "hi"]);
const LANG_NAMES = {
  en: "English",
  te: "Telugu",
  kn: "Kannada",
  ta: "Tamil",
  ml: "Malayalam",
  hi: "Hindi"
};

const MAX_MESSAGE_LENGTH = 500;
const OPENAI_TIMEOUT_MS = 8000;

const FALLBACK_RESPONSES = {
  age: {
    en: "To vote in India, you must be an Indian citizen aged 18 or older on one of the ECI qualifying dates (Jan 1, Apr 1, Jul 1, or Oct 1) and have your name on the electoral roll.",
    te: "భారతదేశంలో ఓటు వేయడానికి మీరు భారతీయ పౌరులై, 18 సంవత్సరాలు లేదా అంతకంటే ఎక్కువ వయస్సు కలిగి ఉండాలి మరియు ఓటర్ల జాబితాలో మీ పేరు నమోదై ఉండాలి.",
    kn: "ಭಾರತದಲ್ಲಿ ಮತ ಚಲಾಯಿಸಲು ನೀವು ಭಾರತೀಯ ಪ್ರಜೆಯಾಗಿರಬೇಕು, 18 ವರ್ಷ ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ವಯಸ್ಸಾಗಿರಬೇಕು ಮತ್ತು ಮತದಾರರ ಪಟ್ಟಿಯಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರು ನೋಂದಾಯಿತವಾಗಿರಬೇಕು.",
    ta: "இந்தியாவில் வாக்களிக்க நீங்கள் இந்திய குடிமகனாகவும், 18 வயது அல்லது அதற்கு மேற்பட்டவராகவும், வாக்காளர் பட்டியலில் பெயர் பதிவு செய்தவராகவும் இருக்க வேண்டும்.",
    ml: "ഇന്ത്യയിൽ വോട്ട് ചെയ്യാൻ നിങ്ങൾ ഇന്ത്യൻ പൗരനും 18 വയസ്സോ അതിൽ കൂടുതലോ പ്രായമുള്ളവരും വോട്ടർ പട്ടികയിൽ പേര് രജിസ്റ്റർ ചെയ്തവരുമായിരിക്കണം.",
    hi: "भारत में मतदान करने के लिए आपका भारतीय नागरिक होना, आयु 18 वर्ष या उससे अधिक होना और मतदाता सूची (Electoral Roll) में नाम दर्ज होना आवश्यक है।"
  },
  documents: {
    en: "Your name must be on the Electoral Roll to vote. Carry your Voter ID (EPIC) or any ECI-approved photo ID such as Passport, Driving Licence, PAN Card, Aadhaar (optional, not mandatory), or Service ID.",
    te: "ఓటు వేయడానికి ఓటర్ల జాబితాలో పేరు ఉండటం తప్పనిసరి. ఓటర్ ఐడి (EPIC) లేదా పాస్‌పోర్ట్, డ్రైవింగ్ లైసెన్స్, పాన్ కార్డ్, ఆధార్ (ఐచ్ఛికం, తప్పనిసరి కాదు) వంటి ECI ఆమోదిత ఫోటో ఐడి తీసుకెళ్లండి.",
    kn: "ಮತ ಚಲಾಯಿಸಲು ಮತದಾರರ ಪಟ್ಟಿಯಲ್ಲಿ ಹೆಸರು ಇರುವುದು ಕಡ್ಡಾಯ. ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ (EPIC) ಅಥವಾ ಪಾಸ್‌ಪೋರ್ಟ್, ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್, ಪ್ಯಾನ್, ಆಧಾರ್ (ಐಚ್ಛಿಕ, ಕಡ್ಡಾಯವಲ್ಲ) ಮುಂತಾದ ECI ಮಾನ್ಯ ಫೋಟೋ ಐಡಿ ತೆಗೆದುಕೊಂಡು ಹೋಗಿ.",
    ta: "வாக்களிக்க வாக்காளர் பட்டியலில் பெயர் இருப்பது அவசியம். வாக்காளர் அட்டை (EPIC) அல்லது பாஸ்போர்ட், ஓட்டுநர் உரிமம், பான் கார்டு, ஆதார் (விருப்பமானது, கட்டாயமல்ல) போன்ற ECI அங்கீகரித்த அடையாள அட்டையை எடுத்துச் செல்லவும்.",
    ml: "വോട്ട് ചെയ്യാൻ വോട്ടർ പട്ടികയിൽ പേര് ഉണ്ടായിരിക്കണം. വോട്ടർ ഐഡി (EPIC) അല്ലെങ്കിൽ പാസ്‌പോർട്ട്, ഡ്രൈവിംഗ് ലൈസൻസ്, പാൻ കാർഡ്, ആധാർ (നിർബന്ധമല്ല, ഐച്ഛികം) തുടങ്ങിയ ECI അംഗീകൃത ഫോട്ടോ ഐഡി കരുതുക.",
    hi: "मतदान के लिए मतदाता सूची में नाम होना अनिवार्य है। मतदान केंद्र पर वोटर आईडी (EPIC) या ECI द्वारा मान्य फोटो पहचान पत्र जैसे पासपोर्ट, ड्राइविंग लाइसेंस, पैन कार्ड या आधार (वैकल्पिक, अनिवार्य नहीं) ले जाएं।"
  },
  register: {
    en: "Apply online via Form 6 at https://voters.eci.gov.in or the ECI Voter Helpline App. For address transfer or corrections, submit Form 8. You can track status with your reference ID.",
    te: "కొత్త ఓటర్ నమోదు కోసం https://voters.eci.gov.in లేదా Voter Helpline App లో Form 6 సమర్పించండి. చిరునామా మార్పు లేదా సవరణల కోసం Form 8 ఉపయోగించండి.",
    kn: "ಹೊಸ ಮತದಾರರ ನೋಂದಣಿಗೆ https://voters.eci.gov.in ಅಥವಾ Voter Helpline App ನಲ್ಲಿ Form 6 ಸಲ್ಲಿಸಿ. ವಿಳಾಸ ಬದಲಾವಣೆ ಅಥವಾ ತಿದ್ದುಪಡಿಗೆ Form 8 ಬಳಸಿ.",
    ta: "புதிய வாக்காளர் பதிவுக்கு https://voters.eci.gov.in அல்லது Voter Helpline செயலியில் Form 6 சமர்ப்பிக்கவும். முகவரி மாற்றம் அல்லது திருத்தத்திற்கு Form 8 பயன்படுத்தவும்.",
    ml: "പുതിയ വോട്ടർ രജിസ്ട്രേഷനായി https://voters.eci.gov.in അല്ലെങ്കിൽ Voter Helpline ആപ്പിൽ Form 6 സമർപ്പിക്കുക. തിരുത്തലുകൾക്കും വിലാസ മാറ്റത്തിനും Form 8 ഉപയോഗിക്കുക.",
    hi: "नए मतदाता पंजीकरण के लिए https://voters.eci.gov.in या Voter Helpline App पर Form 6 भरें। सुधार या पता बदलने के लिए Form 8 का उपयोग करें।"
  },
  polling: {
    en: "Find your polling station and verify your electoral roll entry at https://electoralsearch.eci.gov.in using your EPIC number, mobile, or details—or call the ECI toll-free helpline 1950.",
    te: "మీ పోలింగ్ స్టేషన్ మరియు ఓటర్ జాబితా వివరాలను https://electoralsearch.eci.gov.in లో EPIC నంబర్ ద్వారా తనిఖీ చేయండి లేదా 1950 హెల్ప్‌లైన్‌కు కాల్ చేయండి.",
    kn: "ನಿಮ್ಮ ಮತಗಟ್ಟೆ ಮತ್ತು ಮತದಾರರ ಪಟ್ಟಿ ವಿವರಗಳನ್ನು https://electoralsearch.eci.gov.in ನಲ್ಲಿ EPIC ಸಂಖ್ಯೆಯ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ ಅಥವಾ 1950 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ.",
    ta: "உங்கள் வாக்குச்சாவடி மற்றும் வாக்காளர் பட்டியல் விவரங்களை https://electoralsearch.eci.gov.in இல் EPIC எண்ணால் சரிபார்க்கலாம் அல்லது 1950 உதவி எண்ணை அழைக்கலாம்.",
    ml: "നിങ്ങളുടെ പോളിംഗ് സ്റ്റേഷനും വോട്ടർ പട്ടിക വിവരങ്ങളും https://electoralsearch.eci.gov.in ൽ EPIC നമ്പർ ഉപയോഗിച്ച് പരിശോധിക്കാം അല്ലെങ്കിൽ 1950 ഹെൽപ്പ്‌ലൈനിൽ വിളിക്കാം.",
    hi: "अपना मतदान केंद्र और मतदाता सूची में नाम https://electoralsearch.eci.gov.in पर EPIC नंबर से खोजें या ECI हेल्पलाइन 1950 पर कॉल करें।"
  },
  process: {
    en: "At the booth: 1) Officer verifies your name on the roll and ID. 2) Indelible ink is applied on your left index finger. 3) Press the candidate button (or NOTA) on the EVM and verify the slip on VVPAT for 7 seconds.",
    te: "పోలింగ్ బూత్‌లో: 1) అధికారి మీ పేరు మరియు ఐడి తనిఖీ చేస్తారు. 2) ఎడమ చూపుడు వేలిపై సిరా వేస్తారు. 3) EVM పై బటన్ (లేదా NOTA) నొక్కి, VVPAT స్లిప్‌ను 7 సెకన్ల పాటు తనిఖీ చేయండి.",
    kn: "ಮತಗಟ್ಟೆಯಲ್ಲಿ: 1) ಅಧಿಕಾರಿ ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಗುರುತಿನ ಚೀಟಿ ಪರಿಶೀಲಿಸುತ್ತಾರೆ. 2) ಎಡ ತೋರುಬೆರಳಿಗೆ ಶಾಯಿ ಹಚ್ಚಲಾಗುತ್ತದೆ. 3) EVM ನಲ್ಲಿ ಬಟನ್ (ಅಥವಾ NOTA) ಒತ್ತಿ, VVPAT ಸ್ಲಿಪ್ ಅನ್ನು 7 ಸೆಕೆಂಡುಗಳ ಕಾಲ ಪರಿಶೀಲಿಸಿ.",
    ta: "வாக்குச்சாவடியில்: 1) அதிகாரி உங்கள் பெயர் மற்றும் அடையாள அட்டையை சரிபார்ப்பார். 2) இடது ஆள்காட்டி விரலில் மை வைக்கப்படும். 3) EVM-இல் பொத்தானை (அல்லது NOTA) அழுத்தி, VVPAT சீட்டை 7 வினாடிகள் சரிபார்க்கவும்.",
    ml: "പോളിംഗ് ബൂത്തിൽ: 1) ഉദ്യോഗസ്ഥൻ നിങ്ങളുടെ പേരും ഐഡിയും പരിശോധിക്കും. 2) ഇടത് ചൂണ്ടുവിരലിൽ മഷി പുരട്ടും. 3) EVM-ൽ ബട്ടൺ (അല്ലെങ്കിൽ NOTA) അമർത്തി VVPAT സ്ലിപ്പ് 7 സെക്കൻഡ് പരിശോധിക്കുക.",
    hi: "मतदान केंद्र पर: 1) अधिकारी सूची में नाम व पहचान पत्र जांचते हैं। 2) बाईं तर्जनी पर अमिट स्याही लगाई जाती है। 3) EVM पर बटन (या NOTA) दबाएं और VVPAT पर्ची 7 सेकंड तक देखें।"
  },
  nri: {
    en: "Indian citizens living abroad (NRIs) can register as overseas electors using Form 6A at https://voters.eci.gov.in. Currently, NRIs must vote in person at their constituency polling station with their original passport.",
    te: "విదేశాల్లో నివసిస్తున్న భారతీయ పౌరులు (NRI) https://voters.eci.gov.in లో Form 6A ద్వారా నమోదు చేసుకోవచ్చు. ఓటు వేయడానికి అసలు పాస్‌పోర్ట్‌తో తమ నియోజకవర్గ పోలింగ్ స్టేషన్‌లో స్వయంగా హాజరు కావాలి.",
    kn: "ವಿದೇಶದಲ್ಲಿ ವಾಸಿಸುವ ಭಾರತೀಯ ಪ್ರಜೆಗಳು (NRI) https://voters.eci.gov.in ನಲ್ಲಿ Form 6A ಮೂಲಕ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಬಹುದು. ಮತ ಚಲಾಯಿಸಲು ಮೂಲ ಪಾಸ್‌ಪೋರ್ಟ್‌ನೊಂದಿಗೆ ಸ್ವತಃ ಮತಗಟ್ಟೆಗೆ ಹಾಜರಾಗಬೇಕು.",
    ta: "வெளிநாட்டில் வசிக்கும் இந்திய குடிமக்கள் (NRI) https://voters.eci.gov.in இல் Form 6A மூலம் பதிவு செய்யலாம். வாக்களிக்க அசல் பாஸ்போர்ட்டுடன் நேரில் வாக்குச்சாவடிக்கு செல்ல வேண்டும்.",
    ml: "വിദേശത്ത് താമസിക്കുന്ന ഇന്ത്യൻ പൗരന്മാർക്ക് (NRI) https://voters.eci.gov.in ൽ Form 6A വഴി രജിസ്റ്റർ ചെയ്യാം. ഒറിജിനൽ പാസ്‌പോർട്ടുമായി നേരിട്ട് പോളിംഗ് സ്റ്റേഷനിൽ എത്തി വോട്ട് ചെയ്യണം.",
    hi: "विदेश में रहने वाले भारतीय नागरिक (NRI) https://voters.eci.gov.in पर Form 6A से पंजीकरण कर सकते हैं। मतदान के लिए मूल पासपोर्ट के साथ अपने मतदान केंद्र पर स्वयं उपस्थित होना आवश्यक है।"
  },
  default: {
    en: "I can help with Indian voting rules! Ask me about: minimum age, required documents (Voter ID / Aadhaar rules), Form 6 registration, finding your polling booth (1950), EVM/VVPAT process, or NRI voting.",
    te: "నేను భారతీయ ఓటింగ్ నియమాలపై సహాయం చేయగలను! వయస్సు అర్హత, అవసరమైన పత్రాలు (ఓటర్ ఐడి/ఆధార్), Form 6 నమోదు, పోలింగ్ బూత్ శోధన (1950), లేదా EVM/VVPAT ప్రక్రియ గురించి అడగండి.",
    kn: "ಭಾರತೀಯ ಮತದಾನದ ನಿಯಮಗಳ ಬಗ್ಗೆ ನಾನು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ! ವಯಸ್ಸಿನ ಅರ್ಹತೆ, ಅಗತ್ಯ ದಾಖಲೆಗಳು (ಮತದಾರ ಐಡಿ/ಆಧಾರ್), Form 6 ನೋಂದಣಿ, ಮತಗಟ್ಟೆ ಹುಡುಕಾಟ (1950), ಅಥವಾ EVM/VVPAT ಪ್ರಕ್ರಿಯೆಯ ಬಗ್ಗೆ ಕೇಳಿ.",
    ta: "இந்திய வாக்களிப்பு விதிகள் குறித்து நான் உதவ முடியும்! வயது தகுதி, தேவையான ஆவணங்கள் (வாக்காளர் அட்டை/ஆதார்), Form 6 பதிவு, வாக்குச்சாவடி தேடல் (1950), அல்லது EVM/VVPAT செயல்முறை பற்றி கேளுங்கள்.",
    ml: "ഇന്ത്യൻ വോട്ടിംഗ് നിയമങ്ങളെക്കുറിച്ച് എനിക്ക് സഹായിക്കാനാകും! പ്രായപരിധി, ആവശ്യമായ രേഖകൾ (വോട്ടർ ഐഡി/ആധാർ), Form 6 രജിസ്ട്രേഷൻ, പോളിംഗ് ബൂത്ത് (1950), അല്ലെങ്കിൽ EVM/VVPAT പ്രക്രിയ എന്നിവയെക്കുറിച്ച് ചോദിക്കൂ.",
    hi: "मैं भारतीय मतदान नियमों में आपकी मदद कर सकता हूँ! मुझसे न्यूनतम आयु, आवश्यक दस्तावेज़ (वोटर आईडी/आधार), Form 6 पंजीकरण, मतदान केंद्र खोज (1950), या EVM/VVPAT प्रक्रिया के बारे में पूछें।"
  }
};

function getFallbackReply(message, lang = "en") {
  const safeLang = SUPPORTED_LANGS.has(lang) ? lang : "en";
  const text = message.toLowerCase();

  if (/\b(nri|overseas|abroad|passport|6a)\b/.test(text)) {
    return FALLBACK_RESPONSES.nri[safeLang];
  }
  if (/(age|18|old|year|qualify|eligible|eligibility|వయస్సు|ವಯಸ್ಸು|வயது|വയസ്സ്|उम्र|आयु)/.test(text)) {
    return FALLBACK_RESPONSES.age[safeLang];
  }
  if (/(doc|document|id|aadhaar|aadhar|epic|voter id|pan|card|proof|ఆధార్|పత్రా|ಆಧಾರ್|ದಾಖಲೆ|ஆதார்|ஆவண|ആധാർ|രേഖ|आधार|दस्तावेज़|वोटर आईडी)/.test(text)) {
    return FALLBACK_RESPONSES.documents[safeLang];
  }
  if (/(register|registration|enroll|enrol|form 6|form 8|apply|correction|shift|నమోదు|ನೋಂದಣಿ|பதிவு|രജിസ്റ്റർ|पंजीकरण)/.test(text)) {
    return FALLBACK_RESPONSES.register[safeLang];
  }
  if (/(booth|station|polling|where|locate|location|search|roll|list|1950|helpline|పోలింగ్|స్థానం|ಮತಗಟ್ಟೆ|வாக்குச்சாவடி|പോളിംഗ്|मतदान केंद्र)/.test(text)) {
    return FALLBACK_RESPONSES.polling[safeLang];
  }
  if (/(evm|vvpat|nota|ink|how to vote|process|step|procedure|postal|ballot|ప్రక్రియ|ಪ್ರಕ್ರಿಯೆ|செயல்முறை|പ്രക്രിയ|प्रक्रिया)/.test(text)) {
    return FALLBACK_RESPONSES.process[safeLang];
  }

  return FALLBACK_RESPONSES.default[safeLang];
}

function parseRequestInput(req) {
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  const safeBody = body && typeof body === "object" ? body : {};
  const query = req.query && typeof req.query === "object" ? req.query : {};

  const rawMessage = req.method === "POST"
    ? (safeBody.message ?? query.message ?? "")
    : (query.message ?? "");

  const rawLang = req.method === "POST"
    ? (safeBody.lang ?? query.lang ?? "en")
    : (query.lang ?? "en");

  const message = typeof rawMessage === "string" ? rawMessage.trim() : "";
  const lang = typeof rawLang === "string" && SUPPORTED_LANGS.has(rawLang.trim())
    ? rawLang.trim()
    : "en";

  return { message, lang };
}

async function queryOpenAI(message, lang) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return null;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), OPENAI_TIMEOUT_MS);

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.3,
        max_tokens: 240,
        messages: [
          {
            role: "system",
            content: [
              "You are a concise, accurate Election Commission of India (ECI) voting assistant.",
              `Respond in ${LANG_NAMES[lang] || "English"} using simple, helpful language.`,
              "Key facts: Minimum voting age is 18 for Indian citizens; enrollment on the Electoral Roll is mandatory; Voter ID (EPIC) or any of the 12 ECI-approved photo IDs is accepted (Aadhaar is optional, not mandatory); registration uses Form 6 at voters.eci.gov.in; polling station search is at electoralsearch.eci.gov.in; helpline is 1950."
            ].join(" ")
          },
          {
            role: "user",
            content: message
          }
        ]
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    return reply || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "GET, POST, OPTIONS");
    return res.status(204).end();
  }

  if (req.method !== "POST" && req.method !== "GET") {
    res.setHeader("Allow", "GET, POST, OPTIONS");
    return res.status(405).json({ error: "Method not allowed. Use POST or GET." });
  }

  const { message, lang } = parseRequestInput(req);

  if (!message) {
    return res.status(400).json({
      error: "Message is required.",
      reply: getFallbackReply("", lang),
      source: "fallback",
      lang
    });
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({
      error: `Message exceeds maximum length of ${MAX_MESSAGE_LENGTH} characters.`
    });
  }

  const aiReply = await queryOpenAI(message, lang);
  if (aiReply) {
    return res.status(200).json({
      reply: aiReply,
      source: "openai",
      lang
    });
  }

  return res.status(200).json({
    reply: getFallbackReply(message, lang),
    source: "fallback",
    lang
  });
}

module.exports = handler;
module.exports.getFallbackReply = getFallbackReply;
