(() => {
  "use strict";

  const SPEECH_LOCALES = {
    en: "en-IN",
    te: "te-IN",
    kn: "kn-IN",
    ta: "ta-IN",
    ml: "ml-IN",
    hi: "hi-IN"
  };

  const TRANSLATIONS = {
    en: {
      title: "Smart Voting Assistant",
      subtitle: "Multilingual Indian voter eligibility & guidance portal",
      eligibilityHeading: "1. Check ECI Voting Eligibility",
      mapHeading: "2. Area Map & Official Polling Station",
      chatHeading: "3. Voting Rules Assistant",
      ageLabel: "Your Age (years)",
      agePlaceholder: "Enter age (1–120)",
      reg: "Registered on the Electoral Roll",
      voter: "Valid ECI Photo ID (Voter ID / Passport / DL / PAN, etc.)",
      aadhaar: "Aadhaar Card (Optional — not mandatory per ECI rules)",
      requiredTag: "Required",
      optionalTag: "Optional",
      check: "Check Eligibility",
      loc: "Locate My Area",
      dark: "Dark Mode",
      light: "Light Mode",
      voice: "Speak Age",
      listening: "Listening... please say your age.",
      voiceUnsupported: "Voice input is not supported in this browser. Please type your age instead.",
      voiceError: "Could not capture voice input. Please try again or type your age.",
      voiceCaptured: "Captured age:",
      voiceNoNumber: "No age number detected. Please speak a number like 21.",
      send: "Send",
      sending: "Sending...",
      askPlaceholder: "Ask about Indian voting rules...",
      readiness: "Readiness",
      invalidAge: "Please enter a valid age between 1 and 120.",
      eligible: "Eligible to vote in India! Bring your Voter ID (EPIC) or any ECI-approved photo ID to your polling booth.",
      notEligiblePrefix: "Not eligible yet. Missing:",
      missingAge: "Age must be 18 or above",
      missingReg: "Electoral Roll registration (apply via Form 6)",
      missingId: "Valid ECI-approved photo ID",
      aadhaarNote: "Note: Aadhaar is optional and never mandatory to cast a vote.",
      mapInitHint: "Click 'Locate My Area' to pin your current location, or use the official ECI portal below.",
      mapLocating: "Finding your location...",
      mapLocated: "Location pinned. Use the official ECI link below to find your exact polling booth.",
      mapPopup: "You are here",
      mapUnsupported: "Geolocation is not supported by your browser.",
      mapDenied: "Location permission was denied. You can still search your polling booth on the ECI portal below.",
      mapUnavailable: "Location information is currently unavailable. Please try again.",
      mapTimeout: "Location request timed out. Please try again.",
      eciSearch: "Official ECI Electoral Search & Polling Station ↗",
      eciRegister: "Register / Update Voter Details (Form 6 / 8) ↗",
      chipAge: "Minimum age?",
      chipDocs: "Accepted IDs?",
      chipReg: "How to register?",
      chipBooth: "Find polling booth",
      chipAgeQuery: "What is the minimum age to vote in India?",
      chipDocsQuery: "What documents are accepted for voting? Is Aadhaar mandatory?",
      chipRegQuery: "How do I register as a new voter using Form 6?",
      chipBoothQuery: "How do I find my polling booth?",
      welcomeBot: "Hello! Ask me anything about Indian voting eligibility, accepted IDs, Form 6 registration, or finding your polling station.",
      youLabel: "You",
      botLabel: "Assistant",
      footerNote: "Based on Election Commission of India (ECI) guidelines · National Voter Helpline: 1950"
    },
    te: {
      title: "ఓటింగ్ సహాయకుడు",
      subtitle: "భారతీయ ఓటర్ అర్హత మరియు మార్గదర్శక పోర్టల్",
      eligibilityHeading: "1. ECI ఓటింగ్ అర్హత తనిఖీ",
      mapHeading: "2. ప్రాంతం మ్యాప్ & అధికారిక పోలింగ్ స్టేషన్",
      chatHeading: "3. ఓటింగ్ నియమాల సహాయకుడు",
      ageLabel: "మీ వయస్సు (సంవత్సరాలు)",
      agePlaceholder: "వయస్సు నమోదు చేయండి (1–120)",
      reg: "ఓటర్ల జాబితాలో (Electoral Roll) నమోదైంది",
      voter: "చెల్లుబాటు అయ్యే ECI ఫోటో ఐడి (ఓటర్ ఐడి / పాస్‌పోర్ట్ / DL / PAN)",
      aadhaar: "ఆధార్ కార్డ్ (ఐచ్ఛికం — ECI నియమాల ప్రకారం తప్పనిసరి కాదు)",
      requiredTag: "తప్పనిసరి",
      optionalTag: "ఐచ్ఛికం",
      check: "అర్హత తనిఖీ చేయండి",
      loc: "నా ప్రాంతాన్ని గుర్తించండి",
      dark: "డార్క్ మోడ్",
      light: "లైట్ మోడ్",
      voice: "వయస్సు చెప్పండి",
      listening: "వింటోంది... దయచేసి మీ వయస్సు చెప్పండి.",
      voiceUnsupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ మద్దతు లేదు. దయచేసి వయస్సు టైప్ చేయండి.",
      voiceError: "వాయిస్ గుర్తించలేకపోయాము. దయచేసి మళ్ళీ ప్రయత్నించండి.",
      voiceCaptured: "గుర్తించిన వయస్సు:",
      voiceNoNumber: "వయస్సు సంఖ్య గుర్తించబడలేదు. దయచేసి సంఖ్య చెప్పండి.",
      send: "పంపండి",
      sending: "పంపుతోంది...",
      askPlaceholder: "భారతీయ ఓటింగ్ నియమాల గురించి అడగండి...",
      readiness: "సిద్ధత",
      invalidAge: "దయచేసి 1 నుండి 120 మధ్య సరైన వయస్సు నమోదు చేయండి.",
      eligible: "మీరు ఓటు వేయడానికి అర్హులు! మీ ఓటర్ ఐడి (EPIC) లేదా ECI ఆమోదిత ఫోటో ఐడి తీసుకెళ్లండి.",
      notEligiblePrefix: "ఇంకా అర్హత లేదు. లోపించినవి:",
      missingAge: "వయస్సు 18 లేదా అంతకంటే ఎక్కువ ఉండాలి",
      missingReg: "ఓటర్ల జాబితాలో నమోదు (Form 6 ద్వారా దరఖాస్తు చేయండి)",
      missingId: "చెల్లుబాటు అయ్యే ECI ఫోటో ఐడి",
      aadhaarNote: "గమనిక: ఆధార్ ఐచ్ఛికం మాత్రమే, తప్పనిసరి కాదు.",
      mapInitHint: "మీ స్థానాన్ని చూడటానికి 'నా ప్రాంతాన్ని గుర్తించండి' నొక్కండి లేదా క్రింది ECI పోర్టల్ ఉపయోగించండి.",
      mapLocating: "మీ స్థానాన్ని కనుగొంటోంది...",
      mapLocated: "స్థానం గుర్తించబడింది. మీ ఖచ్చితమైన పోలింగ్ బూత్ కోసం క్రింది ECI లింక్ ఉపయోగించండి.",
      mapPopup: "మీరు ఇక్కడ ఉన్నారు",
      mapUnsupported: "మీ బ్రౌజర్ జియోలొకేషన్‌కు మద్దతు ఇవ్వదు.",
      mapDenied: "స్థాన అనుమతి నిరాకరించబడింది. మీరు క్రింది ECI పోర్టల్‌లో మీ బూత్‌ను శోధించవచ్చు.",
      mapUnavailable: "స్థాన వివరాలు ప్రస్తుతం అందుబాటులో లేవు.",
      mapTimeout: "స్థాన అభ్యర్థన సమయం ముగిసింది. మళ్ళీ ప్రయత్నించండి.",
      eciSearch: "అధికారిక ECI ఓటర్ & పోలింగ్ స్టేషన్ శోధన ↗",
      eciRegister: "కొత్త ఓటర్ నమోదు / సవరణ (Form 6 / 8) ↗",
      chipAge: "కనీస వయస్సు?",
      chipDocs: "అవసరమైన ఐడి?",
      chipReg: "నమోదు ఎలా?",
      chipBooth: "పోలింగ్ బూత్ శోధన",
      chipAgeQuery: "ఓటు వేయడానికి కనీస వయస్సు ఎంత?",
      chipDocsQuery: "ఓటు వేయడానికి ఏ పత్రాలు అవసరం? ఆధార్ తప్పనిసరా?",
      chipRegQuery: "Form 6 ద్వారా ఓటర్‌గా ఎలా నమోదు చేసుకోవాలి?",
      chipBoothQuery: "నా పోలింగ్ బూత్ ఎలా కనుగొనాలి?",
      welcomeBot: "నమస్కారం! భారతీయ ఓటింగ్ అర్హత, పత్రాలు, Form 6 నమోదు లేదా పోలింగ్ బూత్ గురించి ఏదైనా అడగండి.",
      youLabel: "మీరు",
      botLabel: "సహాయకుడు",
      footerNote: "భారత ఎన్నికల సంఘం (ECI) మార్గదర్శకాల ఆధారంగా · హెల్ప్‌లైన్: 1950"
    },
    kn: {
      title: "ಮತದಾನ ಸಹಾಯಕ",
      subtitle: "ಭಾರತೀಯ ಮತದಾರರ ಅರ್ಹತೆ ಮತ್ತು ಮಾರ್ಗದರ್ಶಿ ಪೋರ್ಟಲ್",
      eligibilityHeading: "1. ECI ಮತದಾನ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ",
      mapHeading: "2. ಪ್ರದೇಶದ ನಕ್ಷೆ ಮತ್ತು ಅಧಿಕೃತ ಮತಗಟ್ಟೆ",
      chatHeading: "3. ಮತದಾನ ನಿಯಮಗಳ ಸಹಾಯಕ",
      ageLabel: "ನಿಮ್ಮ ವಯಸ್ಸು (ವರ್ಷಗಳು)",
      agePlaceholder: "ವಯಸ್ಸು ನಮೂದಿಸಿ (1–120)",
      reg: "ಮತದಾರರ ಪಟ್ಟಿಯಲ್ಲಿ (Electoral Roll) ನೋಂದಾಯಿತವಾಗಿದೆ",
      voter: "ಮಾನ್ಯ ECI ಫೋಟೋ ಐಡಿ (ಮತದಾರ ಐಡಿ / ಪಾಸ್‌ಪೋರ್ಟ್ / DL / PAN)",
      aadhaar: "ಆಧಾರ್ ಕಾರ್ಡ್ (ಐಚ್ಛಿಕ — ECI ನಿಯಮಗಳ ಪ್ರಕಾರ ಕಡ್ಡಾಯವಲ್ಲ)",
      requiredTag: "ಕಡ್ಡಾಯ",
      optionalTag: "ಐಚ್ಛಿಕ",
      check: "ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ",
      loc: "ನನ್ನ ಸ್ಥಳ ಗುರುತಿಸಿ",
      dark: "ಡಾರ್ಕ್ ಮೋಡ್",
      light: "ಲೈಟ್ ಮೋಡ್",
      voice: "ವಯಸ್ಸು ಹೇಳಿ",
      listening: "ಆಲಿಸುತ್ತಿದೆ... ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಯಸ್ಸು ಹೇಳಿ.",
      voiceUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ವಯಸ್ಸು ಟೈಪ್ ಮಾಡಿ.",
      voiceError: "ಧ್ವನಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      voiceCaptured: "ಗುರುತಿಸಿದ ವಯಸ್ಸು:",
      voiceNoNumber: "ಸಂಖ್ಯೆ ಪತ್ತೆಯಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ವಯಸ್ಸಿನ ಸಂಖ್ಯೆ ಹೇಳಿ.",
      send: "ಕಳುಹಿಸಿ",
      sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
      askPlaceholder: "ಭಾರತೀಯ ಮತದಾನ ನಿಯಮಗಳ ಬಗ್ಗೆ ಕೇಳಿ...",
      readiness: "ಸಿದ್ಧತೆ",
      invalidAge: "ದಯವಿಟ್ಟು 1 ರಿಂದ 120 ರ ನಡುವಿನ ಮಾನ್ಯ ವಯಸ್ಸು ನಮೂದಿಸಿ.",
      eligible: "ನೀವು ಮತ ಚಲಾಯಿಸಲು ಅರ್ಹರು! ಮತದಾರರ ಐಡಿ (EPIC) ಅಥವಾ ECI ಮಾನ್ಯ ಫೋಟೋ ಐಡಿ ತೆಗೆದುಕೊಂಡು ಹೋಗಿ.",
      notEligiblePrefix: "ಇನ್ನೂ ಅರ್ಹತೆ ಇಲ್ಲ. ಕೊರತೆ:",
      missingAge: "ವಯಸ್ಸು 18 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಇರಬೇಕು",
      missingReg: "ಮತದಾರರ ಪಟ್ಟಿ ನೋಂದಣಿ (Form 6 ಸಲ್ಲಿಸಿ)",
      missingId: "ಮಾನ್ಯ ECI ಫೋಟೋ ಐಡಿ",
      aadhaarNote: "ಸೂಚನೆ: ಆಧಾರ್ ಐಚ್ಛಿಕವಾಗಿದೆ, ಕಡ್ಡಾಯವಲ್ಲ.",
      mapInitHint: "ನಿಮ್ಮ ಸ್ಥಳ ನೋಡಲು 'ನನ್ನ ಸ್ಥಳ ಗುರುತಿಸಿ' ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಕೆಳಗಿನ ECI ಪೋರ್ಟಲ್ ಬಳಸಿ.",
      mapLocating: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
      mapLocated: "ಸ್ಥಳ ಗುರುತಿಸಲಾಗಿದೆ. ನಿಖರ ಮತಗಟ್ಟೆಗಾಗಿ ಕೆಳಗಿನ ECI ಲಿಂಕ್ ಬಳಸಿ.",
      mapPopup: "ನೀವು ಇಲ್ಲಿದ್ದೀರಿ",
      mapUnsupported: "ನಿಮ್ಮ ಬ್ರೌಸರ್ ಜಿಯೋಲೊಕೇಶನ್ ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.",
      mapDenied: "ಸ್ಥಳ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಕೆಳಗಿನ ECI ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮತಗಟ್ಟೆ ಹುಡುಕಬಹುದು.",
      mapUnavailable: "ಸ್ಥಳ ಮಾಹಿತಿ ಸದ್ಯಕ್ಕೆ ಲಭ್ಯವಿಲ್ಲ.",
      mapTimeout: "ಸ್ಥಳ ವಿನಂತಿ ಸಮಯ ಮೀರಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      eciSearch: "ಅಧಿಕೃತ ECI ಮತದಾರರ ಪಟ್ಟಿ & ಮತಗಟ್ಟೆ ಹುಡುಕಾಟ ↗",
      eciRegister: "ಹೊಸ ಮತದಾರರ ನೋಂದಣಿ / ತಿದ್ದುಪಡಿ (Form 6 / 8) ↗",
      chipAge: "ಕನಿಷ್ಠ ವಯಸ್ಸು?",
      chipDocs: "ಮಾನ್ಯ ದಾಖಲೆಗಳು?",
      chipReg: "ನೋಂದಣಿ ಹೇಗೆ?",
      chipBooth: "ಮತಗಟ್ಟೆ ಹುಡುಕಿ",
      chipAgeQuery: "ಭಾರತದಲ್ಲಿ ಮತ ಹಾಕಲು ಕನಿಷ್ಠ ವಯಸ್ಸು ಎಷ್ಟು?",
      chipDocsQuery: "ಮತದಾನಕ್ಕೆ ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು? ಆಧಾರ್ ಕಡ್ಡಾಯವೇ?",
      chipRegQuery: "Form 6 ಮೂಲಕ ನೋಂದಣಿ ಮಾಡುವುದು ಹೇಗೆ?",
      chipBoothQuery: "ನನ್ನ ಮತಗಟ್ಟೆ ಹುಡುಕುವುದು ಹೇಗೆ?",
      welcomeBot: "ನಮಸ್ಕಾರ! ಭಾರತೀಯ ಮತದಾನ ಅರ್ಹತೆ, ದಾಖಲೆಗಳು, Form 6 ನೋಂದಣಿ ಅಥವಾ ಮತಗಟ್ಟೆ ಬಗ್ಗೆ ಏನಾದರೂ ಕೇಳಿ.",
      youLabel: "ನೀವು",
      botLabel: "ಸಹಾಯಕ",
      footerNote: "ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗದ (ECI) ಮಾರ್ಗಸೂಚಿಗಳ ಆಧಾರದ ಮೇಲೆ · ಸಹಾಯವಾಣಿ: 1950"
    },
    ta: {
      title: "வாக்களிப்பு உதவியாளர்",
      subtitle: "இந்திய வாக்காளர் தகுதி மற்றும் வழிகாட்டி தளம்",
      eligibilityHeading: "1. ECI வாக்களிப்பு தகுதி சரிபார்ப்பு",
      mapHeading: "2. பகுதி வரைபடம் & அதிகாரப்பூர்வ வாக்குச்சாவடி",
      chatHeading: "3. வாக்களிப்பு விதிகள் உதவியாளர்",
      ageLabel: "உங்கள் வயது (ஆண்டுகள்)",
      agePlaceholder: "வயதை உள்ளிடவும் (1–120)",
      reg: "வாக்காளர் பட்டியலில் (Electoral Roll) பதிவு செய்யப்பட்டுள்ளது",
      voter: "செல்லுபடியாகும் ECI புகைப்பட அடையாள அட்டை (EPIC / பாஸ்போர்ட் / DL / PAN)",
      aadhaar: "ஆதார் அட்டை (விருப்பமானது — ECI விதிகளின்படி கட்டாயமல்ல)",
      requiredTag: "அவசியம்",
      optionalTag: "விருப்பம்",
      check: "தகுதியை சரிபார்க்கவும்",
      loc: "என் இடத்தைக் கண்டறி",
      dark: "இருள் நிலை",
      light: "ஒளி நிலை",
      voice: "வயதைச் சொல்லவும்",
      listening: "கேட்கிறது... உங்கள் வயதைச் சொல்லவும்.",
      voiceUnsupported: "இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை. வயதை தட்டச்சு செய்யவும்.",
      voiceError: "குரலைப் புரிந்துகொள்ள முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      voiceCaptured: "பதிவான வயது:",
      voiceNoNumber: "வயது எண் கண்டறியப்படவில்லை. எண்ணைச் சொல்லவும்.",
      send: "அனுப்பு",
      sending: "அனுப்புகிறது...",
      askPlaceholder: "இந்திய வாக்களிப்பு விதிகள் பற்றி கேளுங்கள்...",
      readiness: "தயார்நிலை",
      invalidAge: "1 முதல் 120 வரை செல்லுபடியாகும் வயதை உள்ளிடவும்.",
      eligible: "நீங்கள் வாக்களிக்க தகுதியுடையவர்! உங்கள் வாக்காளர் அட்டை (EPIC) அல்லது ECI அங்கீகரித்த அடையாள அட்டையை எடுத்துச் செல்லவும்.",
      notEligiblePrefix: "இன்னும் தகுதி இல்லை. குறைபாடு:",
      missingAge: "வயது 18 அல்லது அதற்கு மேல் இருக்க வேண்டும்",
      missingReg: "வாக்காளர் பட்டியல் பதிவு (Form 6 மூலம் விண்ணப்பிக்கவும்)",
      missingId: "செல்லுபடியாகும் ECI புகைப்பட அடையாள அட்டை",
      aadhaarNote: "குறிப்பு: ஆதார் விருப்பமானது, கட்டாயமல்ல.",
      mapInitHint: "உங்கள் இடத்தைக் காண 'என் இடத்தைக் கண்டறி' என்பதை கிளிக் செய்யவும் அல்லது கீழே உள்ள ECI தளத்தைப் பயன்படுத்தவும்.",
      mapLocating: "உங்கள் இடத்தைக் கண்டறிகிறது...",
      mapLocated: "இடம் குறிக்கப்பட்டது. சரியான வாக்குச்சாவடிக்கு கீழே உள்ள ECI இணைப்பைப் பயன்படுத்தவும்.",
      mapPopup: "நீங்கள் இங்கே உள்ளீர்கள்",
      mapUnsupported: "உங்கள் உலாவி இருப்பிட சேவையை ஆதரிக்கவில்லை.",
      mapDenied: "இருப்பிட அனுமதி மறுக்கப்பட்டது. கீழே உள்ள ECI தளத்தில் வாக்குச்சாவடியைத் தேடலாம்.",
      mapUnavailable: "இருப்பிடத் தகவல் தற்போது கிடைக்கவில்லை.",
      mapTimeout: "இருப்பிட கோரிக்கை நேரம் முடிந்தது. மீண்டும் முயற்சிக்கவும்.",
      eciSearch: "அதிகாரப்பூர்வ ECI வாக்காளர் & வாக்குச்சாவடி தேடல் ↗",
      eciRegister: "புதிய வாக்காளர் பதிவு / திருத்தம் (Form 6 / 8) ↗",
      chipAge: "குறைந்தபட்ச வயது?",
      chipDocs: "ஏற்கப்படும் ஆவணங்கள்?",
      chipReg: "பதிவு செய்வது எப்படி?",
      chipBooth: "வாக்குச்சாவடி தேடல்",
      chipAgeQuery: "இந்தியாவில் வாக்களிக்க குறைந்தபட்ச வயது என்ன?",
      chipDocsQuery: "வாக்களிக்க எந்த ஆவணங்கள் தேவை? ஆதார் கட்டாயமா?",
      chipRegQuery: "Form 6 மூலம் வாக்காளராக பதிவு செய்வது எப்படி?",
      chipBoothQuery: "எனது வாக்குச்சாவடியை எவ்வாறு கண்டறிவது?",
      welcomeBot: "வணக்கம்! இந்திய வாக்களிப்பு தகுதி, அடையாள அட்டைகள், Form 6 பதிவு அல்லது வாக்குச்சாவடி பற்றி கேளுங்கள்.",
      youLabel: "நீங்கள்",
      botLabel: "உதவியாளர்",
      footerNote: "இந்திய தேர்தல் ஆணைய (ECI) வழிகாட்டுதல்களின் அடிப்படையில் · உதவி எண்: 1950"
    },
    ml: {
      title: "വോട്ടിംഗ് സഹായി",
      subtitle: "ഇന്ത്യൻ വോട്ടർ യോഗ്യതയും മാർഗ്ഗനിർദ്ദേശ പോർട്ടലും",
      eligibilityHeading: "1. ECI വോട്ടിംഗ് യോഗ്യത പരിശോധിക്കുക",
      mapHeading: "2. പ്രദേശ മാപ്പ് & ഔദ്യോഗിക പോളിംഗ് സ്റ്റേഷൻ",
      chatHeading: "3. വോട്ടിംഗ് നിയമ സഹായി",
      ageLabel: "നിങ്ങളുടെ പ്രായം (വർഷം)",
      agePlaceholder: "പ്രായം നൽകുക (1–120)",
      reg: "വോട്ടർ പട്ടികയിൽ (Electoral Roll) രജിസ്റ്റർ ചെയ്തിട്ടുണ്ട്",
      voter: "സാധുവായ ECI ഫോട്ടോ ഐഡി (വോട്ടർ ഐഡി / പാസ്‌പോർട്ട് / DL / PAN)",
      aadhaar: "ആധാർ കാർഡ് (ഐച്ഛികം — ECI നിയമപ്രകാരം നിർബന്ധമല്ല)",
      requiredTag: "നിർബന്ധം",
      optionalTag: "ഐച്ഛികം",
      check: "യോഗ്യത പരിശോധിക്കുക",
      loc: "എന്റെ സ്ഥലം കണ്ടെത്തുക",
      dark: "ഡാർക്ക് മോഡ്",
      light: "ലൈറ്റ് മോഡ്",
      voice: "പ്രായം പറയുക",
      listening: "ശ്രദ്ധിക്കുന്നു... ദയവായി നിങ്ങളുടെ പ്രായം പറയുക.",
      voiceUnsupported: "ഈ ബ്രൗസറിൽ വോയ്‌സ് ഇൻപുട്ട് പിന്തുണയില്ല. പ്രായം ടൈപ്പ് ചെയ്യുക.",
      voiceError: "ശബ്ദം തിരിച്ചറിയാനായില്ല. വീണ്ടും ശ്രമിക്കുക.",
      voiceCaptured: "തിരിച്ചറിഞ്ഞ പ്രായം:",
      voiceNoNumber: "സംഖ്യ കണ്ടെത്താനായില്ല. പ്രായം സംഖ്യയായി പറയുക.",
      send: "അയയ്ക്കുക",
      sending: "അയയ്ക്കുന്നു...",
      askPlaceholder: "ഇന്ത്യൻ വോട്ടിംഗ് നിയമങ്ങളെക്കുറിച്ച് ചോദിക്കൂ...",
      readiness: "തയ്യാറെടുപ്പ്",
      invalidAge: "ദയവായി 1 നും 120 നും ഇടയിൽ സാധുവായ പ്രായം നൽകുക.",
      eligible: "നിങ്ങൾക്ക് വോട്ട് ചെയ്യാൻ യോഗ്യതയുണ്ട്! വോട്ടർ ഐഡി (EPIC) അല്ലെങ്കിൽ ECI അംഗീകൃത ഫോട്ടോ ഐഡി കരുതുക.",
      notEligiblePrefix: "ഇതുവരെ യോഗ്യതയില്ല. കുറവുള്ളവ:",
      missingAge: "പ്രായം 18 വയസ്സോ അതിൽ കൂടുതലോ ആയിരിക്കണം",
      missingReg: "വോട്ടർ പട്ടിക രജിസ്ട്രേഷൻ (Form 6 സമർപ്പിക്കുക)",
      missingId: "സാധുവായ ECI ഫോട്ടോ ഐഡി",
      aadhaarNote: "കുറിപ്പ്: ആധാർ ഐച്ഛികമാണ്, നിർബന്ധമല്ല.",
      mapInitHint: "സ്ഥലം കാണാൻ 'എന്റെ സ്ഥലം കണ്ടെത്തുക' ക്ലിക്ക് ചെയ്യുക അല്ലെങ്കിൽ താഴെയുള്ള ECI പോർട്ടൽ ഉപയോഗിക്കുക.",
      mapLocating: "നിങ്ങളുടെ സ്ഥലം കണ്ടെത്തുന്നു...",
      mapLocated: "സ്ഥലം അടയാളപ്പെടുത്തി. കൃത്യമായ പോളിംഗ് ബൂത്തിന് താഴെയുള്ള ECI ലിങ്ക് ഉപയോഗിക്കുക.",
      mapPopup: "നിങ്ങൾ ഇവിടെയാണ്",
      mapUnsupported: "നിങ്ങളുടെ ബ്രൗസർ ജിയോലൊക്കേഷൻ പിന്തുണയ്ക്കുന്നില്ല.",
      mapDenied: "ലൊക്കേഷൻ അനുമതി നിരസിച്ചു. താഴെയുള്ള ECI പോർട്ടലിൽ പോളിംഗ് ബൂത്ത് തിരയാം.",
      mapUnavailable: "ലൊക്കേഷൻ വിവരം ഇപ്പോൾ ലഭ്യമല്ല.",
      mapTimeout: "ലൊക്കേഷൻ അഭ്യർത്ഥന സമയം കഴിഞ്ഞു. വീണ്ടും ശ്രമിക്കുക.",
      eciSearch: "ഔദ്യോഗിക ECI വോട്ടർ & പോളിംഗ് സ്റ്റേഷൻ തിരയൽ ↗",
      eciRegister: "പുതിയ വോട്ടർ രജിസ്ട്രേഷൻ / തിരുത്തൽ (Form 6 / 8) ↗",
      chipAge: "കുറഞ്ഞ പ്രായം?",
      chipDocs: "ആവശ്യമായ രേഖകൾ?",
      chipReg: "രജിസ്റ്റർ ചെയ്യുന്നത് എങ്ങനെ?",
      chipBooth: "പോളിംഗ് ബൂത്ത് കണ്ടെത്തുക",
      chipAgeQuery: "ഇന്ത്യയിൽ വോട്ട് ചെയ്യാനുള്ള കുറഞ്ഞ പ്രായം എത്ര?",
      chipDocsQuery: "വോട്ട് ചെയ്യാൻ ഏത് രേഖകൾ വേണം? ആധാർ നിർബന്ധമാണോ?",
      chipRegQuery: "Form 6 വഴി എങ്ങനെ രജിസ്റ്റർ ചെയ്യാം?",
      chipBoothQuery: "എന്റെ പോളിംഗ് ബൂത്ത് എങ്ങനെ കണ്ടെത്താം?",
      welcomeBot: "നമസ്കാരം! ഇന്ത്യൻ വോട്ടിംഗ് യോഗ്യത, രേഖകൾ, Form 6 രജിസ്ട്രേഷൻ, അല്ലെങ്കിൽ പോളിംഗ് ബൂത്ത് എന്നിവയെക്കുറിച്ച് ചോദിക്കൂ.",
      youLabel: "നിങ്ങൾ",
      botLabel: "സഹായി",
      footerNote: "ഇന്ത്യൻ തിരഞ്ഞെടുപ്പ് കമ്മീഷൻ (ECI) മാർഗ്ഗനിർദ്ദേശങ്ങൾ പ്രകാരം · ഹെൽപ്പ്‌ലൈൻ: 1950"
    },
    hi: {
      title: "मतदान सहायक",
      subtitle: "बहुभाषी भारतीय मतदाता पात्रता एवं मार्गदर्शन पोर्टल",
      eligibilityHeading: "1. ECI मतदान पात्रता जांचें",
      mapHeading: "2. क्षेत्र मानचित्र और आधिकारिक मतदान केंद्र",
      chatHeading: "3. मतदान नियम सहायक",
      ageLabel: "आपकी आयु (वर्ष)",
      agePlaceholder: "आयु दर्ज करें (1–120)",
      reg: "मतदाता सूची (Electoral Roll) में नाम पंजीकृत है",
      voter: "मान्य ECI फोटो पहचान पत्र (वोटर आईडी / पासपोर्ट / DL / PAN आदि)",
      aadhaar: "आधार कार्ड (वैकल्पिक — ECI नियमों के अनुसार अनिवार्य नहीं)",
      requiredTag: "अनिवार्य",
      optionalTag: "वैकल्पिक",
      check: "पात्रता जांचें",
      loc: "मेरा क्षेत्र खोजें",
      dark: "डार्क मोड",
      light: "लाइट मोड",
      voice: "उम्र बोलें",
      listening: "सुन रहा हूँ... कृपया अपनी उम्र बोलें।",
      voiceUnsupported: "इस ब्राउज़र में वॉयस इनपुट समर्थित नहीं है। कृपया अपनी उम्र टाइप करें।",
      voiceError: "आवाज़ समझ नहीं आई। कृपया फिर से प्रयास करें या उम्र टाइप करें।",
      voiceCaptured: "पहचानी गई उम्र:",
      voiceNoNumber: "कोई संख्या नहीं मिली। कृपया 21 जैसी संख्या बोलें।",
      send: "भेजें",
      sending: "भेजा जा रहा है...",
      askPlaceholder: "भारतीय मतदान नियमों के बारे में पूछें...",
      readiness: "तैयारी",
      invalidAge: "कृपया 1 से 120 के बीच एक मान्य आयु दर्ज करें।",
      eligible: "आप भारत में मतदान के लिए पात्र हैं! अपना वोटर आईडी (EPIC) या कोई मान्य ECI फोटो पहचान पत्र साथ ले जाएं।",
      notEligiblePrefix: "अभी पात्र नहीं हैं। आवश्यक शर्तें अधूरी हैं:",
      missingAge: "आयु 18 वर्ष या उससे अधिक होनी चाहिए",
      missingReg: "मतदाता सूची में पंजीकरण (Form 6 से आवेदन करें)",
      missingId: "मान्य ECI फोटो पहचान पत्र",
      aadhaarNote: "नोट: आधार वैकल्पिक है और मतदान के लिए अनिवार्य नहीं है।",
      mapInitHint: "अपना स्थान देखने के लिए 'मेरा क्षेत्र खोजें' दबाएं या नीचे दिए गए आधिकारिक ECI पोर्टल का उपयोग करें।",
      mapLocating: "आपका स्थान खोजा जा रहा है...",
      mapLocated: "स्थान चिह्नित हो गया। अपने सटीक मतदान केंद्र के लिए नीचे दिए गए ECI लिंक का उपयोग करें।",
      mapPopup: "आप यहाँ हैं",
      mapUnsupported: "आपका ब्राउज़र जियोलोकेशन समर्थित नहीं करता।",
      mapDenied: "स्थान की अनुमति अस्वीकार की गई। आप नीचे दिए गए ECI पोर्टल पर अपना मतदान केंद्र खोज सकते हैं।",
      mapUnavailable: "स्थान की जानकारी अभी उपलब्ध नहीं है।",
      mapTimeout: "स्थान अनुरोध का समय समाप्त हो गया। कृपया फिर से प्रयास करें।",
      eciSearch: "आधिकारिक ECI मतदाता सूची एवं मतदान केंद्र खोज ↗",
      eciRegister: "नया मतदाता पंजीकरण / सुधार (Form 6 / 8) ↗",
      chipAge: "न्यूनतम आयु?",
      chipDocs: "मान्य दस्तावेज़?",
      chipReg: "पंजीकरण कैसे करें?",
      chipBooth: "मतदान केंद्र खोजें",
      chipAgeQuery: "भारत में मतदान के लिए न्यूनतम आयु क्या है?",
      chipDocsQuery: "मतदान के लिए कौन से दस्तावेज़ मान्य हैं? क्या आधार अनिवार्य है?",
      chipRegQuery: "Form 6 से नए मतदाता के रूप में पंजीकरण कैसे करें?",
      chipBoothQuery: "अपना मतदान केंद्र कैसे खोजें?",
      welcomeBot: "नमस्ते! भारतीय मतदान पात्रता, मान्य पहचान पत्र, Form 6 पंजीकरण या मतदान केंद्र के बारे में कुछ भी पूछें।",
      youLabel: "आप",
      botLabel: "सहायक",
      footerNote: "भारत निर्वाचन आयोग (ECI) के दिशानिर्देशों पर आधारित · राष्ट्रीय मतदाता हेल्पलाइन: 1950"
    }
  };

  const LOCAL_CHAT_FALLBACK = {
    age: {
      en: "Minimum voting age in India is 18 years (for Indian citizens registered on the Electoral Roll).",
      te: "భారతదేశంలో ఓటు వేయడానికి కనీస వయస్సు 18 సంవత్సరాలు (ఓటర్ల జాబితాలో నమోదై ఉండాలి).",
      kn: "ಭಾರತದಲ್ಲಿ ಮತ ಚಲಾಯಿಸಲು ಕನಿಷ್ಠ ವಯಸ್ಸು 18 ವರ್ಷಗಳು (ಮತದಾರರ ಪಟ್ಟಿಯಲ್ಲಿ ನೋಂದಾಯಿತವಾಗಿರಬೇಕು).",
      ta: "இந்தியாவில் வாக்களிக்க குறைந்தபட்ச வயது 18 ஆண்டுகள் (வாக்காளர் பட்டியலில் பதிவு அவசியம்).",
      ml: "ഇന്ത്യയിൽ വോട്ട് ചെയ്യാനുള്ള കുറഞ്ഞ പ്രായം 18 വയസ്സാണ് (വോട്ടർ പട്ടികയിൽ പേര് വേണം).",
      hi: "भारत में मतदान की न्यूनतम आयु 18 वर्ष है (मतदाता सूची में पंजीकरण अनिवार्य है)।"
    },
    documents: {
      en: "Carry your Voter ID (EPIC) or any ECI-approved photo ID (Passport, DL, PAN, etc.). Aadhaar is optional, not mandatory. Your name must be on the Electoral Roll.",
      te: "ఓటర్ ఐడి (EPIC) లేదా ECI ఆమోదిత ఫోటో ఐడి తీసుకెళ్లండి. ఆధార్ ఐచ్ఛికం, తప్పనిసరి కాదు. ఓటర్ల జాబితాలో పేరు ఉండాలి.",
      kn: "ಮತದಾರರ ಐಡಿ (EPIC) ಅಥವಾ ECI ಮಾನ್ಯ ಫೋಟೋ ಐಡಿ ತೆಗೆದುಕೊಂಡು ಹೋಗಿ. ಆಧಾರ್ ಐಚ್ಛಿಕ, ಕಡ್ಡಾಯವಲ್ಲ.",
      ta: "வாக்காளர் அட்டை (EPIC) அல்லது ECI அங்கீகரித்த அடையாள அட்டையை எடுத்துச் செல்லவும். ஆதார் கட்டாயமல்ல.",
      ml: "വോട്ടർ ഐഡി (EPIC) അല്ലെങ്കിൽ ECI അംഗീകൃത ഫോട്ടോ ഐഡി കരുതുക. ആധാർ നിർബന്ധമല്ല.",
      hi: "वोटर आईडी (EPIC) या कोई मान्य ECI फोटो पहचान पत्र ले जाएं। आधार वैकल्पिक है, अनिवार्य नहीं।"
    },
    register: {
      en: "Register online using Form 6 at https://voters.eci.gov.in or via the ECI Voter Helpline App.",
      te: "https://voters.eci.gov.in లేదా Voter Helpline App లో Form 6 ద్వారా నమోదు చేసుకోండి.",
      kn: "https://voters.eci.gov.in ಅಥವಾ Voter Helpline App ನಲ್ಲಿ Form 6 ಮೂಲಕ ನೋಂದಾಯಿಸಿ.",
      ta: "https://voters.eci.gov.in அல்லது Voter Helpline செயலியில் Form 6 மூலம் பதிவு செய்யவும்.",
      ml: "https://voters.eci.gov.in അല്ലെങ്കിൽ Voter Helpline ആപ്പിൽ Form 6 വഴി രജിസ്റ്റർ ചെയ്യുക.",
      hi: "https://voters.eci.gov.in या Voter Helpline App पर Form 6 भरकर पंजीकरण करें।"
    },
    polling: {
      en: "Check your polling station at https://electoralsearch.eci.gov.in or call toll-free helpline 1950.",
      te: "https://electoralsearch.eci.gov.in లో మీ పోలింగ్ బూత్ చూడండి లేదా 1950 కి కాల్ చేయండి.",
      kn: "https://electoralsearch.eci.gov.in ನಲ್ಲಿ ಮತಗಟ್ಟೆ ಹುಡುಕಿ ಅಥವಾ 1950 ಗೆ ಕರೆ ಮಾಡಿ.",
      ta: "https://electoralsearch.eci.gov.in இல் வாக்குச்சாவடியைத் தேடுங்கள் அல்லது 1950 ஐ அழைக்கவும்.",
      ml: "https://electoralsearch.eci.gov.in ൽ പോളിംഗ് ബൂത്ത് പരിശോധിക്കുക അല്ലെങ്കിൽ 1950 വിളിക്കുക.",
      hi: "https://electoralsearch.eci.gov.in पर अपना मतदान केंद्र खोजें या 1950 पर कॉल करें।"
    },
    default: {
      en: "Ask about minimum age (18+), Voter ID / accepted documents, Form 6 registration, or finding your polling station (1950).",
      te: "కనీస వయస్సు (18+), ఓటర్ ఐడి/పత్రాలు, Form 6 నమోదు లేదా పోలింగ్ బూత్ (1950) గురించి అడగండి.",
      kn: "ಕನಿಷ್ಠ ವಯಸ್ಸು (18+), ದಾಖಲೆಗಳು, Form 6 ನೋಂದಣಿ ಅಥವಾ ಮತಗಟ್ಟೆ (1950) ಬಗ್ಗೆ ಕೇಳಿ.",
      ta: "குறைந்தபட்ச வயது (18+), ஆவணங்கள், Form 6 பதிவு அல்லது வாக்குச்சாவடி (1950) பற்றி கேளுங்கள்.",
      ml: "കുറഞ്ഞ പ്രായം (18+), രേഖകൾ, Form 6 രജിസ്ട്രേഷൻ, അല്ലെങ്കിൽ പോളിംഗ് ബൂത്ത് (1950) ചോദിക്കൂ.",
      hi: "न्यूनतम आयु (18+), मान्य दस्तावेज़, Form 6 पंजीकरण या मतदान केंद्र (1950) के बारे में पूछें।"
    }
  };

  let currentLang = "en";
  let map = null;
  let userMarker = null;
  let isSending = false;

  const els = {
    title: document.getElementById("title"),
    subtitle: document.getElementById("subtitle"),
    langSelect: document.getElementById("langSelect"),
    darkBtn: document.getElementById("darkBtn"),
    eligibilityHeading: document.getElementById("eligibilityHeading"),
    mapHeading: document.getElementById("mapHeading"),
    chatHeading: document.getElementById("chatHeading"),
    ageLabel: document.getElementById("ageLabel"),
    age: document.getElementById("age"),
    voiceBtn: document.getElementById("voiceBtn"),
    voiceStatus: document.getElementById("voiceStatus"),
    regCheck: document.getElementById("regCheck"),
    voterCheck: document.getElementById("voterCheck"),
    aadhaarCheck: document.getElementById("aadhaarCheck"),
    regText: document.getElementById("regText"),
    voterText: document.getElementById("voterText"),
    aadhaarText: document.getElementById("aadhaarText"),
    reqBadge1: document.getElementById("reqBadge1"),
    reqBadge2: document.getElementById("reqBadge2"),
    optBadge: document.getElementById("optBadge"),
    checkBtn: document.getElementById("checkBtn"),
    score: document.getElementById("score"),
    scorePercent: document.getElementById("scorePercent"),
    progressBar: document.getElementById("progressBar"),
    fill: document.getElementById("fill"),
    result: document.getElementById("result"),
    locBtn: document.getElementById("locBtn"),
    mapStatus: document.getElementById("mapStatus"),
    mapBox: document.getElementById("map"),
    eciSearchLink: document.getElementById("eciSearchLink"),
    eciRegisterLink: document.getElementById("eciRegisterLink"),
    quickPrompts: document.getElementById("quickPrompts"),
    chipAge: document.getElementById("chipAge"),
    chipDocs: document.getElementById("chipDocs"),
    chipReg: document.getElementById("chipReg"),
    chipBooth: document.getElementById("chipBooth"),
    chat: document.getElementById("chat"),
    chatForm: document.getElementById("chatForm"),
    msg: document.getElementById("msg"),
    sendBtn: document.getElementById("sendBtn"),
    footerNote: document.getElementById("footerNote")
  };

  function tr() {
    return TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  }

  function updateDarkButtonLabel() {
    const isDark = document.body.classList.contains("dark");
    const strings = tr();
    els.darkBtn.textContent = isDark ? `☀️ ${strings.light}` : `🌙 ${strings.dark}`;
    els.darkBtn.setAttribute("aria-pressed", String(isDark));
  }

  function applyLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : "en";
    document.documentElement.lang = currentLang;
    const strings = tr();

    els.title.textContent = strings.title;
    els.subtitle.textContent = strings.subtitle;
    els.eligibilityHeading.textContent = strings.eligibilityHeading;
    els.mapHeading.textContent = strings.mapHeading;
    els.chatHeading.textContent = strings.chatHeading;
    els.ageLabel.textContent = strings.ageLabel;
    els.age.placeholder = strings.agePlaceholder;
    els.voiceBtn.textContent = `🎙 ${strings.voice}`;
    els.regText.textContent = strings.reg;
    els.voterText.textContent = strings.voter;
    els.aadhaarText.textContent = strings.aadhaar;
    els.reqBadge1.textContent = strings.requiredTag;
    els.reqBadge2.textContent = strings.requiredTag;
    els.optBadge.textContent = strings.optionalTag;
    els.checkBtn.textContent = strings.check;
    els.locBtn.textContent = `📍 ${strings.loc}`;
    els.eciSearchLink.textContent = `🔎 ${strings.eciSearch}`;
    els.eciRegisterLink.textContent = `📝 ${strings.eciRegister}`;
    els.chipAge.textContent = strings.chipAge;
    els.chipDocs.textContent = strings.chipDocs;
    els.chipReg.textContent = strings.chipReg;
    els.chipBooth.textContent = strings.chipBooth;
    els.msg.placeholder = strings.askPlaceholder;
    els.sendBtn.textContent = isSending ? strings.sending : strings.send;
    els.footerNote.textContent = strings.footerNote;

    if (!userMarker) {
      els.mapStatus.textContent = strings.mapInitHint;
    } else {
      userMarker.setPopupContent(strings.mapPopup);
    }

    updateDarkButtonLabel();
    updateReadinessPreview();
  }

  function toggleDarkMode() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    try {
      localStorage.setItem("voting-checker-theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
    updateDarkButtonLabel();
  }

  function parseAgeInput() {
    const raw = els.age.value.trim();
    if (!raw) {
      return { valid: false, value: null };
    }
    const parsed = Number(raw);
    if (!Number.isFinite(parsed) || !Number.isInteger(parsed) || parsed < 1 || parsed > 120) {
      return { valid: false, value: null };
    }
    return { valid: true, value: parsed };
  }

  function updateReadinessPreview() {
    const strings = tr();
    const { valid, value } = parseAgeInput();
    let score = 0;
    if (valid && value >= 18) score += 1;
    if (els.regCheck.checked) score += 1;
    if (els.voterCheck.checked) score += 1;

    const percent = Math.round((score / 3) * 100);
    els.score.textContent = `${strings.readiness}: ${score}/3`;
    els.scorePercent.textContent = `${percent}%`;
    els.fill.style.width = `${percent}%`;
    els.progressBar.setAttribute("aria-valuenow", String(percent));
    return { valid, value, score };
  }

  function checkEligibility() {
    const strings = tr();
    const { valid, value } = updateReadinessPreview();
    els.result.hidden = false;
    els.result.className = "result-banner";

    if (!valid) {
      els.result.classList.add("warning");
      els.result.textContent = `⚠️ ${strings.invalidAge}`;
      els.age.focus();
      return;
    }

    const missing = [];
    if (value < 18) missing.push(strings.missingAge);
    if (!els.regCheck.checked) missing.push(strings.missingReg);
    if (!els.voterCheck.checked) missing.push(strings.missingId);

    if (missing.length === 0) {
      els.result.classList.add("eligible");
      els.result.textContent = `✅ ${strings.eligible}`;
    } else {
      els.result.classList.add("not-eligible");
      els.result.textContent = `❌ ${strings.notEligiblePrefix} ${missing.join("; ")}. ${strings.aadhaarNote}`;
    }
  }

  function startVoiceInput() {
    const strings = tr();
    const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      els.voiceStatus.textContent = strings.voiceUnsupported;
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = SPEECH_LOCALES[currentLang] || "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    els.voiceBtn.disabled = true;
    els.voiceStatus.textContent = strings.listening;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      const match = transcript.match(/\d{1,3}/);
      if (match) {
        const spokenAge = Number(match[0]);
        if (spokenAge >= 1 && spokenAge <= 120) {
          els.age.value = String(spokenAge);
          els.voiceStatus.textContent = `${strings.voiceCaptured} ${spokenAge}`;
          updateReadinessPreview();
          return;
        }
      }
      els.voiceStatus.textContent = strings.voiceNoNumber;
    };

    recognition.onerror = () => {
      els.voiceStatus.textContent = strings.voiceError;
    };

    recognition.onend = () => {
      els.voiceBtn.disabled = false;
    };

    try {
      recognition.start();
    } catch {
      els.voiceBtn.disabled = false;
      els.voiceStatus.textContent = strings.voiceError;
    }
  }

  function ensureMap(lat, lon, zoom) {
    if (typeof window.L === "undefined") {
      return false;
    }
    if (!map) {
      map = window.L.map(els.mapBox).setView([lat, lon], zoom);
      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap contributors"
      }).addTo(map);
    }
    return true;
  }

  function locateUser() {
    const strings = tr();
    if (!("geolocation" in navigator)) {
      els.mapStatus.textContent = strings.mapUnsupported;
      return;
    }

    els.locBtn.disabled = true;
    els.mapStatus.textContent = strings.mapLocating;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        els.locBtn.disabled = false;

        if (!ensureMap(lat, lon, 15)) {
          els.mapStatus.textContent = strings.mapUnavailable;
          return;
        }

        map.setView([lat, lon], 15);
        if (!userMarker) {
          userMarker = window.L.marker([lat, lon]).addTo(map).bindPopup(strings.mapPopup);
        } else {
          userMarker.setLatLng([lat, lon]).setPopupContent(strings.mapPopup);
        }
        userMarker.openPopup();
        els.mapStatus.textContent = strings.mapLocated;
      },
      (err) => {
        els.locBtn.disabled = false;
        if (err && err.code === err.PERMISSION_DENIED) {
          els.mapStatus.textContent = strings.mapDenied;
        } else if (err && err.code === err.TIMEOUT) {
          els.mapStatus.textContent = strings.mapTimeout;
        } else {
          els.mapStatus.textContent = strings.mapUnavailable;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  }

  function getLocalFallback(message) {
    const lower = message.toLowerCase();
    const lang = TRANSLATIONS[currentLang] ? currentLang : "en";
    if (/(age|18|old|వయస్సు|ವಯಸ್ಸು|வயது|വയസ്സ്|उम्र|आयु)/.test(lower)) {
      return LOCAL_CHAT_FALLBACK.age[lang];
    }
    if (/(doc|id|aadhaar|aadhar|epic|card|ఆధార్|ಆಧಾರ್|ஆதார்|ആധാർ|आधार|दस्तावेज़)/.test(lower)) {
      return LOCAL_CHAT_FALLBACK.documents[lang];
    }
    if (/(register|form 6|enroll|నమోదు|ನೋಂದಣಿ|பதிவு|രജിസ്റ്റർ|पंजीकरण)/.test(lower)) {
      return LOCAL_CHAT_FALLBACK.register[lang];
    }
    if (/(booth|polling|station|1950|పోలింగ్|ಮತಗಟ್ಟೆ|வாக்குச்சாவடி|പോളിംഗ്|मतदान केंद्र)/.test(lower)) {
      return LOCAL_CHAT_FALLBACK.polling[lang];
    }
    return LOCAL_CHAT_FALLBACK.default[lang];
  }

  function appendChatMessage(role, text, sourceTag) {
    const strings = tr();
    const bubble = document.createElement("div");
    bubble.className = `chat-message ${role}`;

    const meta = document.createElement("span");
    meta.className = "chat-meta";
    const baseLabel = role === "user" ? strings.youLabel : strings.botLabel;
    meta.textContent = sourceTag ? `${baseLabel} · ${sourceTag}` : baseLabel;

    const body = document.createElement("span");
    body.textContent = text;

    bubble.appendChild(meta);
    bubble.appendChild(body);
    els.chat.appendChild(bubble);
    els.chat.scrollTop = els.chat.scrollHeight;
  }

  async function sendChatMessage(rawText) {
    const text = rawText.trim();
    if (!text || isSending) {
      return;
    }

    const strings = tr();
    isSending = true;
    els.sendBtn.disabled = true;
    els.sendBtn.textContent = strings.sending;
    els.msg.value = "";

    appendChatMessage("user", text);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, lang: currentLang })
      });

      const data = await response.json();
      if (data && typeof data.reply === "string" && data.reply.trim()) {
        const tag = data.source === "openai" ? "AI" : "ECI Guide";
        appendChatMessage("bot", data.reply.trim(), tag);
      } else {
        appendChatMessage("bot", getLocalFallback(text), "Offline Guide");
      }
    } catch {
      appendChatMessage("bot", getLocalFallback(text), "Offline Guide");
    } finally {
      isSending = false;
      els.sendBtn.disabled = false;
      els.sendBtn.textContent = tr().send;
      els.msg.focus();
    }
  }

  function init() {
    try {
      if (localStorage.getItem("voting-checker-theme") === "dark") {
        document.body.classList.add("dark");
      }
    } catch {
      // Ignore storage access errors
    }

    // Initialize default India center on the Leaflet map
    ensureMap(20.5937, 78.9629, 4);

    applyLanguage("en");
    appendChatMessage("bot", tr().welcomeBot, "ECI Guide");

    els.langSelect.addEventListener("change", (event) => {
      applyLanguage(event.target.value);
    });

    els.darkBtn.addEventListener("click", toggleDarkMode);
    els.voiceBtn.addEventListener("click", startVoiceInput);
    els.checkBtn.addEventListener("click", checkEligibility);
    els.locBtn.addEventListener("click", locateUser);

    els.age.addEventListener("input", updateReadinessPreview);
    els.regCheck.addEventListener("change", updateReadinessPreview);
    els.voterCheck.addEventListener("change", updateReadinessPreview);

    els.chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      sendChatMessage(els.msg.value);
    });

    els.quickPrompts.addEventListener("click", (event) => {
      const button = event.target.closest(".chip");
      if (!button) return;
      const strings = tr();
      const topicMap = {
        age: strings.chipAgeQuery,
        documents: strings.chipDocsQuery,
        register: strings.chipRegQuery,
        polling: strings.chipBoothQuery
      };
      const query = topicMap[button.dataset.topic];
      if (query) {
        sendChatMessage(query);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
