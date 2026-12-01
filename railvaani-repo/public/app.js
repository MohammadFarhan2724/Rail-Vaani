// =========================================================================
    // 1. OFFLINE CACHED STATION DIRECTORY (Indian Railways Codes & Aliases)
    // =========================================================================
    const STATIONS = [
      { code: 'BBK', name: 'Barabanki Jn', kmFromBBK: 0, local: { hi: 'बाराबंकी', en: 'Barabanki', mr: 'बाराबंकी', te: 'బారాబంకి', ta: 'பாரபங்கி', kn: 'ಬಾರಾಬಂಕಿ' }, aliases: ['barabanki', 'barabanki jn', 'barabnki', 'barbanki', 'barabanki junction', 'bbk', 'बाराबंकी', 'बारबंकी'] },
      { code: 'LKO', name: 'Lucknow', kmFromBBK: 28, local: { hi: 'लखनऊ', en: 'Lucknow', mr: 'लखनऊ', te: 'లక్నో', ta: 'லக்னோ', kn: 'ಲಕ್ನೋ' }, aliases: ['lucknow', 'laknau', 'luknow', 'lakhnau', 'charbagh', 'lko', 'लखनऊ', 'लखनउ', 'లక్నో', 'லக்னோ', 'ಲಕ್ನೋ'] },
      { code: 'AY', name: 'Ayodhya Dham', kmFromBBK: 99, local: { hi: 'अयोध्या धाम', en: 'Ayodhya Dham', mr: 'अयोध्या', te: 'అయోధ్య', ta: 'அயோத்தி', kn: 'ಅಯೋಧ್ಯೆ' }, aliases: ['ayodhya', 'ayodhya dham', 'faizabad', 'ayodya', 'ay', 'अयोध्या', 'अयोध्या धाम', 'फैजाबाद'] },
      { code: 'CNB', name: 'Kanpur Central', kmFromBBK: 98, local: { hi: 'कानपुर सेंट्रल', en: 'Kanpur Central', mr: 'कानपूर', te: 'కాన్పూర్', ta: 'கான்பூர்', kn: 'ಕಾನ್ಪುರ' }, aliases: ['kanpur', 'kanpur central', 'kanpor', 'kaanpur', 'cnb', 'कानपुर', 'कानपूर'] },
      { code: 'GD', name: 'Gonda Jn', kmFromBBK: 108, local: { hi: 'गोंडा', en: 'Gonda', mr: 'गोंडा', te: 'గోండా', ta: 'கோண்டா', kn: 'ಗೊಂಡಾ' }, aliases: ['gonda', 'gonda jn', 'goda', 'gd', 'गोंडा'] },
      { code: 'PRYJ', name: 'Prayagraj Jn', kmFromBBK: 178, local: { hi: 'प्रयागराज', en: 'Prayagraj', mr: 'प्रयागराज', te: 'ప్రయాగ్‌రాజ్', ta: 'பிரயாக்ராஜ்', kn: 'ಪ್ರಯಾಗ್‌ರಾಜ್' }, aliases: ['prayagraj', 'allahabad', 'ilahabad', 'prayag', 'pryj', 'ald', 'प्रयागराज', 'इलाहाबाद'] },
      { code: 'GKP', name: 'Gorakhpur Jn', kmFromBBK: 242, local: { hi: 'गोरखपुर', en: 'Gorakhpur', mr: 'गोरखपूर', te: 'గోరఖ్‌పూర్', ta: 'கோரக்பூர்', kn: 'ಗೋರಖ್‌ಪುರ' }, aliases: ['gorakhpur', 'gorakpur', 'gorkhpur', 'gkp', 'गोरखपुर'] },
      { code: 'BSB', name: 'Varanasi Jn', kmFromBBK: 254, local: { hi: 'वाराणसी', en: 'Varanasi', mr: 'वाराणसी', te: 'వారణాసి', ta: 'வாரணாசி', kn: 'ವಾರಣಾಸಿ' }, aliases: ['varanasi', 'banaras', 'benaras', 'varanashi', 'kashi', 'bsb', 'वाराणसी', 'बनारस', 'काशी'] },
      { code: 'DDU', name: 'Pt. DDU Jn', kmFromBBK: 267, local: { hi: 'दीनदयाल उपाध्याय नगर', en: 'Pt. DDU Jn', mr: 'मुघलसराय', te: 'ముఘల్‌సరాయ్', ta: 'முகல்சராய்', kn: 'ಮುಘಲ್‌ಸರಾಯ್' }, aliases: ['ddu', 'mughalsarai', 'mugalsarai', 'deen dayal upadhyaya', 'मुगलसराय', 'दीनदयाल'] },
      { code: 'NDLS', name: 'New Delhi', kmFromBBK: 418, local: { hi: 'नई दिल्ली', en: 'New Delhi', mr: 'नवी दिल्ली', te: 'న్యూఢిల్లీ', ta: 'புது தில்லி', kn: 'ನವದೆಹಲಿ' }, aliases: ['new delhi', 'delhi', 'dilli', 'ndls', 'नई दिल्ली', 'दिल्ली', 'नवी दिल्ली', 'న్యూఢిల్లీ', 'தில்லி', 'ದೆಹಲಿ'] },
      { code: 'PNBE', name: 'Patna Jn', kmFromBBK: 440, local: { hi: 'पटना', en: 'Patna', mr: 'पाटणा', te: 'పాట్నా', ta: 'பாட்னா', kn: 'ಪಾಟ್ನಾ' }, aliases: ['patna', 'patna jn', 'patana', 'pnbe', 'पटना', 'पाटणा'] },
      { code: 'HWH', name: 'Howrah Jn', kmFromBBK: 890, local: { hi: 'हावड़ा', en: 'Howrah', mr: 'हावडा', te: 'హౌరా', ta: 'ஹவுரா', kn: 'ಹೌರಾ' }, aliases: ['howrah', 'kolkata', 'calcutta', 'hawrah', 'hwh', 'हावड़ा', 'कोलकाता'] },
      { code: 'CSMT', name: 'Mumbai CSMT', kmFromBBK: 1380, local: { hi: 'मुंबई', en: 'Mumbai CSMT', mr: 'मुंबई', te: 'ముంబై', ta: 'மும்பை', kn: 'ಮುಂಬೈ' }, aliases: ['mumbai', 'mumbai csmt', 'bombay', 'csmt', 'cst', 'मुंबई', 'मुंबईला', 'बंबई', 'ముంబై', 'மும்பை', 'ಮುಂಬೈ'] },
      { code: 'PUNE', name: 'Pune Jn', kmFromBBK: 1290, local: { hi: 'पुणे', en: 'Pune', mr: 'पुणे', te: 'పూణే', ta: 'புனே', kn: 'ಪುಣೆ' }, aliases: ['pune', 'poona', 'puna', 'पुणे', 'पुण्यावरून', 'पुण्याहून', 'पुण्याला', 'पूनम'] },
      { code: 'NGP', name: 'Nagpur Jn', kmFromBBK: 820, local: { hi: 'नागपुर', en: 'Nagpur', mr: 'नागपूर', te: 'నాగ్‌పూర్', ta: 'நாக்பூர்', kn: 'ನಾಗ್ಪುರ' }, aliases: ['nagpur', 'nagpoor', 'ngp', 'नागपुर', 'नागपूर', 'नागपूरला'] },
      { code: 'HYB', name: 'Hyderabad Deccan', kmFromBBK: 1260, local: { hi: 'हैदराबाद', en: 'Hyderabad', mr: 'हैदराबाद', te: 'హైదరాబాద్', ta: 'ஹைதராபாத்', kn: 'ಹೈದರಾಬಾದ್' }, aliases: ['hyderabad', 'haidrabad', 'secunderabad', 'hyb', 'sc', 'हैदराबाद', 'హైదరాబాద్', 'హైదరాబాదు'] },
      { code: 'BZA', name: 'Vijayawada Jn', kmFromBBK: 1410, local: { hi: 'विजयवाड़ा', en: 'Vijayawada', mr: 'विजयवाडा', te: 'విజయవాడ', ta: 'விஜயவாடா', kn: 'ವಿಜಯವಾಡ' }, aliases: ['vijayawada', 'vijaywada', 'bezawada', 'bza', 'विजयवाड़ा', 'విజయవాడ'] },
      { code: 'MAS', name: 'Chennai Central', kmFromBBK: 1890, local: { hi: 'चेन्नई', en: 'Chennai Central', mr: 'चेन्नई', te: 'చెన్నై', ta: 'சென்னை', kn: 'ಚೆನ್ನೈ' }, aliases: ['chennai', 'chenai', 'madras', 'mas', 'चेन्नई', 'சென்னை', 'சென்னையில்', 'சென்னைக்கு'] },
      { code: 'MDU', name: 'Madurai Jn', kmFromBBK: 2210, local: { hi: 'मदुरै', en: 'Madurai', mr: 'मदुराई', te: 'మదురై', ta: 'மதுரை', kn: 'ಮದುರೈ' }, aliases: ['madurai', 'madurai jn', 'madrai', 'mdu', 'मदुरै', 'மதுரை', 'மதுரைக்கு'] },
      { code: 'SBC', name: 'KSR Bengaluru', kmFromBBK: 1920, local: { hi: 'बेंगलुरु', en: 'Bengaluru', mr: 'बेंगळुरू', te: 'బెంగళూరు', ta: 'பெங்களூரு', kn: 'ಬೆಂಗಳೂರು' }, aliases: ['bengaluru', 'bangalore', 'banglore', 'bengalooru', 'sbc', 'बेंगलुरु', 'बंगलोर', 'ಬೆಂಗಳೂರು', 'ಬೆಂಗಳೂರಿನಿಂದ', 'ಬೆಂಗಳೂರಿಗೆ'] },
      { code: 'MYS', name: 'Mysuru Jn', kmFromBBK: 2050, local: { hi: 'मैसूरु', en: 'Mysuru', mr: 'म्हैसूर', te: 'మైసూర్', ta: 'மைசூரு', kn: 'ಮೈಸೂರು' }, aliases: ['mysuru', 'mysore', 'maisur', 'mys', 'मैसूर', 'ಮೈಸೂರು', 'ಮೈಸೂರಿಗೆ'] }
    ];

    // Pairwise realistic rail distances (fallback uses kmFromBBK delta)
    const ROUTE_DISTANCES = {
      'BBK-LKO': 28, 'BBK-AY': 99, 'BBK-CNB': 98, 'BBK-GD': 108, 'BBK-PRYJ': 178,
      'BBK-GKP': 242, 'BBK-BSB': 254, 'BBK-DDU': 267, 'BBK-NDLS': 418, 'BBK-PNBE': 440,
      'PUNE-CSMT': 192, 'PUNE-NGP': 790, 'HYB-BZA': 351, 'MAS-MDU': 497, 'SBC-MYS': 139,
      'LKO-CNB': 72, 'LKO-BSB': 283, 'LKO-NDLS': 506, 'LKO-AY': 128, 'CNB-NDLS': 440
    };

    function getRouteDistanceKm(codeA, codeB) {
      const k1 = `${codeA}-${codeB}`;
      const k2 = `${codeB}-${codeA}`;
      if (ROUTE_DISTANCES[k1]) return ROUTE_DISTANCES[k1];
      if (ROUTE_DISTANCES[k2]) return ROUTE_DISTANCES[k2];
      const stA = STATIONS.find(s => s.code === codeA);
      const stB = STATIONS.find(s => s.code === codeB);
      if (!stA || !stB) return 60;
      return Math.max(25, Math.abs(stA.kmFromBBK - stB.kmFromBBK));
    }

    // Grounded Indian Railways Second Class Ordinary Unreserved Fare Table (2025/2026)
    // No hike up to 215 km; +₹5 for 216–750 km; +₹10 for 751–1250 km; +₹15 for 1251–1750 km
    function calculateOrdinaryFare(distanceKm, passengers) {
      let perPerson = 10;
      if (distanceKm <= 45) perPerson = 10;
      else if (distanceKm <= 75) perPerson = 20;
      else if (distanceKm <= 115) perPerson = 25;
      else if (distanceKm <= 160) perPerson = 35;
      else if (distanceKm <= 215) perPerson = 45;
      else if (distanceKm <= 300) perPerson = 55; // includes ₹5 slab adjustment
      else if (distanceKm <= 450) perPerson = 95;
      else if (distanceKm <= 750) perPerson = 135;
      else if (distanceKm <= 1250) perPerson = 210;
      else perPerson = 290;
      return { perPerson, total: perPerson * passengers };
    }

    // =========================================================================
    // 2. MULTILINGUAL VOICE & UI PHRASEBOOK (6 Indian Languages)
    // =========================================================================
    const I18N = {
      hi: {
        langName: 'हिन्दी',
        speechCode: 'hi-IN',
        steps: ['1. लॉगिन', '2. यात्रा', '3. पुष्टि', '4. टिकट'],
        tapToSpeak: 'बोलने के लिए माइक दबाएं',
        listening: 'सुन रहा हूँ... अब बोलिए',
        processing: 'समझ रहा हूँ...',
        welcomeTitle: 'नमस्ते! रेलवाणी में आपका स्वागत है।',
        welcomeSub: 'नए खाते के लिए अपना नाम बोलें, या पुराने खाते के लिए नाम और पिन बोलें।',
        askName: 'कृपया अपना नाम बोलिए।',
        askPinNew: (name) => `धन्यवाद ${name} जी। अब अपना 4 अंकों का पिन बोलिए।`,
        confirmPin: (pinSpoken) => `क्या आपने ${pinSpoken} बोला है? पक्का करने के लिए हाँ बोलिए।`,
        pinReminder: 'आप अपना पिन याद करके रखिएगा, जब आप टिकट बुक करेंगे तो ये काम आएगा.',
        duplicatePin: (name) => `${name} नाम और इस पिन से एक खाता पहले से है। कृपया अपने गाँव का नाम बोलिए।`,
        askReturningPin: (name) => `नमस्ते ${name} जी। कृपया अपना 4 अंकों का पिन बोलिए।`,
        loginSuccess: (name) => `स्वागत है ${name} जी। आप कहाँ से कहाँ जाना चाहते हैं?`,
        loginFailed: 'यह नाम और पिन नहीं मिला। कृपया फिर से बोलिए या नया खाता बनाएं।',
        askJourney: 'आप कहाँ से कहाँ जाना चाहते हैं? जैसे: बाराबंकी से लखनऊ।',
        askDest: (from) => `${from} से कहाँ जाना चाहते हैं?`,
        askSource: (to) => `${to} जाने के लिए आप किस स्टेशन से बैठेंगे?`,
        didYouMean: (station) => `क्या आपका मतलब ${station} है? हाँ या नहीं बोलिए।`,
        confirmBooking: (from, to, pax, total) => `${from} से ${to}, ${pax} यात्री, कुल किराया ${total} रुपये। क्या यह सही है? भुगतान से पहले हाँ बोलिए।`,
        readyToPay: (total) => `धन्यवाद। अब ${total} रुपये का भुगतान करने के लिए "पैसे दें" बोलें या बटन दबाएं।`,
        ticketConfirmed: (from, to, pax, total) => `बधाई हो! आपका टिकट बुक हो गया है। ${from} से ${to}, ${pax} यात्री, ${total} रुपये। शुभ यात्रा!`,
        weakNetwork: 'नेटवर्क कमज़ोर है, कृपया थोड़ा इंतज़ार करें.',
        weakNetworkSub: 'आपकी बुकिंग सुरक्षित है। नेटवर्क आते ही आगे बढ़ेंगे।',
        networkRestored: 'नेटवर्क वापस आ गया है। आपकी बुकिंग आगे बढ़ रही है।',
        didntUnderstand: 'माफ़ कीजिए, मैं ठीक से सुन नहीं पाया। कृपया धीरे से दोबारा बोलिए।',
        duplicatePayBlocked: 'आपका भुगतान पहले से सुरक्षित है। दोबारा पैसे नहीं काटे जाएंगे।',
        yesLabel: 'हाँ, सही है',
        noLabel: 'नहीं, बदलें',
        newUserBtn: 'नया खाता बनाएं',
        returningUserBtn: 'पहले से खाता है',
        payBtn: (total) => `₹${total} सुरक्षित भुगतान करें`,
        bookAnother: 'नया टिकट बुक करें',
        youSaid: 'आपने बोला'
      },
      en: {
        langName: 'English',
        speechCode: 'en-IN',
        steps: ['1. Login', '2. Journey', '3. Confirm', '4. Ticket'],
        tapToSpeak: 'Tap the Mic & Speak',
        listening: 'Listening... Please speak now',
        processing: 'Understanding...',
        welcomeTitle: 'Welcome to RailVaani!',
        welcomeSub: 'Say your name to create a new account, or say your name and 4-digit PIN to log in.',
        askName: 'Please say your name aloud.',
        askPinNew: (name) => `Thank you ${name}. Now say a 4-digit PIN aloud.`,
        confirmPin: (pinSpoken) => `Did you say ${pinSpoken}? Say yes to confirm.`,
        pinReminder: 'Please remember your PIN, you will need it whenever you book a ticket.',
        duplicatePin: (name) => `An account for ${name} with this PIN already exists. Please say your village name to keep your account unique.`,
        askReturningPin: (name) => `Hello ${name}. Please say your 4-digit PIN.`,
        loginSuccess: (name) => `Welcome back ${name}. Where would you like to travel today?`,
        loginFailed: 'I could not find that name and PIN. Please try speaking again or create a new account.',
        askJourney: 'Where do you want to travel? For example: Barabanki to Lucknow.',
        askDest: (from) => `From ${from}, which station do you want to go to?`,
        askSource: (to) => `Which station are you starting from to reach ${to}?`,
        didYouMean: (station) => `Did you mean ${station}? Please say yes or no.`,
        confirmBooking: (from, to, pax, total) => `${from} to ${to}, ${pax} passenger${pax > 1 ? 's' : ''}, total fare ${total} rupees. Say yes to confirm before payment.`,
        readyToPay: (total) => `Confirmed. Say Pay or tap the button to pay ${total} rupees safely.`,
        ticketConfirmed: (from, to, pax, total) => `Your ticket is booked! ${from} to ${to}, ${pax} passenger${pax > 1 ? 's' : ''}, ${total} rupees paid. Have a safe journey!`,
        weakNetwork: 'Network is weak, please wait a moment.',
        weakNetworkSub: 'Your booking progress is saved and will resume automatically.',
        networkRestored: 'Connection is back. Resuming your booking now.',
        didntUnderstand: 'Sorry, I did not catch that clearly. Please speak slowly and try again.',
        duplicatePayBlocked: 'Your payment is already protected. You will not be charged twice.',
        yesLabel: 'Yes, Correct',
        noLabel: 'No, Change',
        newUserBtn: 'New User',
        returningUserBtn: 'Returning User',
        payBtn: (total) => `Pay ₹${total} Safely`,
        bookAnother: 'Book Another Ticket',
        youSaid: 'You said'
      },
      mr: {
        langName: 'मराठी',
        speechCode: 'mr-IN',
        steps: ['1. लॉगिन', '2. प्रवास', '3. खात्री', '4. तिकीट'],
        tapToSpeak: 'बोलण्यासाठी माइक दाबा',
        listening: 'ऐकत आहे... आता बोला',
        processing: 'समजून घेत आहे...',
        welcomeTitle: 'नमस्कार! रेलवाणी मध्ये स्वागत आहे.',
        welcomeSub: 'नवीन खात्यासाठी तुमचे नाव बोला, किंवा जुन्या खात्यासाठी नाव आणि पिन बोला.',
        askName: 'कृपया तुमचे नाव सांगा.',
        askPinNew: (name) => `धन्यवाद ${name}. आता तुमचा ४ अंकी पिन बोला.`,
        confirmPin: (pinSpoken) => `तुम्ही ${pinSpoken} बोललात का? खात्रीसाठी हो बोला.`,
        pinReminder: 'कृपया तुमचा पिन लक्षात ठेवा, तिकीट बुक करताना तो उपयोगी पडेल.',
        duplicatePin: (name) => `${name} आणि हा पिन आधीच आहे. कृपया तुमच्या गावाचे नाव सांगा.`,
        askReturningPin: (name) => `नमस्कार ${name}. कृपया तुमचा ४ अंकी पिन बोला.`,
        loginSuccess: (name) => `स्वागत आहे ${name}. तुम्हाला कुठून कुठे जायचे आहे?`,
        loginFailed: 'हे नाव आणि पिन सापडले नाही. कृपया पुन्हा बोला.',
        askJourney: 'तुम्हाला कुठून कुठे जायचे आहे? उदाहरण: पुण्यावरून मुंबईला.',
        askDest: (from) => `${from} वरून तुम्हाला कोणत्या स्टेशनला जायचे आहे?`,
        askSource: (to) => `${to} ला जाण्यासाठी तुम्ही कोणत्या स्टेशनवरून बसणार?`,
        didYouMean: (station) => `तुम्हाला ${station} म्हणायचे आहे का? हो किंवा नाही बोला.`,
        confirmBooking: (from, to, pax, total) => `${from} ते ${to}, ${pax} प्रवासी, एकूण भाडे ${total} रुपये. हे बरोबर आहे का? पेमेंट आधी हो बोला.`,
        readyToPay: (total) => `धन्यवाद. ${total} रुपये भरण्यासाठी पेमेंट बटण दाबा.`,
        ticketConfirmed: (from, to, pax, total) => `तुमचे तिकीट बुक झाले आहे! ${from} ते ${to}, ${pax} प्रवासी, ${total} रुपये. शुभ प्रवास!`,
        weakNetwork: 'नेटवर्क कमकुवत आहे, कृपया थोडा वेळ थांबा.',
        weakNetworkSub: 'तुमची बुकिंग सुरक्षित आहे. नेटवर्क आल्यावर पुढे सुरू होईल.',
        networkRestored: 'नेटवर्क परत आले आहे. बुकिंग पुढे सुरू होत आहे.',
        didntUnderstand: 'माफ करा, नीट ऐकू आले नाही. कृपया पुन्हा हळू बोला.',
        duplicatePayBlocked: 'तुमचे पेमेंट सुरक्षित आहे. दोनदा पैसे कापले जाणार नाहीत.',
        yesLabel: 'हो, बरोबर आहे',
        noLabel: 'नाही, बदला',
        newUserBtn: 'नवीन खाते',
        returningUserBtn: 'जुने खाते',
        payBtn: (total) => `₹${total} सुरक्षित पेमेंट करा`,
        bookAnother: 'नवीन तिकीट बुक करा',
        youSaid: 'तुम्ही बोललात'
      },
      te: {
        langName: 'తెలుగు',
        speechCode: 'te-IN',
        steps: ['1. లాగిన్', '2. ప్రయాణం', '3. నిర్ధారణ', '4. టికెట్'],
        tapToSpeak: 'మాట్లాడటానికి మైక్ నొక్కండి',
        listening: 'వింటున్నాను... ఇప్పుడు మాట్లాడండి',
        processing: 'అర్థం చేసుకుంటున్నాను...',
        welcomeTitle: 'నమస్కారం! రైల్‌వాణికి స్వాగతం.',
        welcomeSub: 'కొత్త ఖాతా కోసం మీ పేరు చెప్పండి, లేదా పాత ఖాతా కోసం పేరు మరియు పిన్ చెప్పండి.',
        askName: 'దయచేసి మీ పేరు చెప్పండి.',
        askPinNew: (name) => `ధన్యవాదాలు ${name}. ఇప్పుడు 4 అంకెల పిన్ చెప్పండి.`,
        confirmPin: (pinSpoken) => `మీరు ${pinSpoken} చెప్పారా? నిర్ధారించడానికి అవును చెప్పండి.`,
        pinReminder: 'దయచేసి మీ పిన్ గుర్తుంచుకోండి, టికెట్ బుక్ చేసేటప్పుడు ఇది ఉపయోగపడుతుంది.',
        duplicatePin: (name) => `${name} పేరు మరియు ఈ పిన్ ఇప్పటికే ఉంది. దయచేసి మీ గ్రామం పేరు చెప్పండి.`,
        askReturningPin: (name) => `నమస్కారం ${name}. దయచేసి మీ 4 అంకెల పిన్ చెప్పండి.`,
        loginSuccess: (name) => `స్వాగతం ${name}. మీరు ఎక్కడి నుండి ఎక్కడికి వెళ్ళాలి?`,
        loginFailed: 'ఈ పేరు మరియు పిన్ కనబడలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.',
        askJourney: 'మీరు ఎక్కడి నుండి ఎక్కడికి వెళ్ళాలి? ఉదా: హైదరాబాద్ నుండి విజయవాడ.',
        askDest: (from) => `${from} నుండి మీరు ఏ స్టేషన్‌కు వెళ్ళాలి?`,
        askSource: (to) => `${to} వెళ్ళడానికి మీరు ఏ స్టేషన్ నుండి బయలుదేరుతారు?`,
        didYouMean: (station) => `మీరు ${station} అని చెప్పారా? అవును లేదా కాదు చెప్పండి.`,
        confirmBooking: (from, to, pax, total) => `${from} నుండి ${to}, ${pax} ప్రయాణికులు, మొత్తం ఛార్జీ ${total} రూపాయలు. ఇది సరైనదేనా? చెల్లింపు ముందు అవును చెప్పండి.`,
        readyToPay: (total) => `ధన్యవాదాలు. ${total} రూపాయలు చెల్లించడానికి బటన్ నొక్కండి.`,
        ticketConfirmed: (from, to, pax, total) => `మీ టికెట్ బుక్ అయింది! ${from} నుండి ${to}, ${pax} ప్రయాణికులు, ${total} రూపాయలు. శుభ ప్రయాణం!`,
        weakNetwork: 'నెట్‌వర్క్ బలహీనంగా ఉంది, దయచేసి కొంచెం వేచి ఉండండి.',
        weakNetworkSub: 'మీ బుకింగ్ సేవ్ చేయబడింది. నెట్‌వర్క్ రాగానే కొనసాగుతుంది.',
        networkRestored: 'నెట్‌వర్క్ వచ్చింది. మీ బుకింగ్ కొనసాగుతోంది.',
        didntUnderstand: 'క్షమించండి, స్పష్టంగా వినిపించలేదు. దయచేసి మళ్ళీ నెమ్మదిగా చెప్పండి.',
        duplicatePayBlocked: 'మీ చెల్లింపు సురక్షితంగా ఉంది. రెండుసార్లు డబ్బులు కట్ కావు.',
        yesLabel: 'అవును, సరైనదే',
        noLabel: 'కాదు, మార్చండి',
        newUserBtn: 'కొత్త ఖాతా',
        returningUserBtn: 'పాత ఖాతా',
        payBtn: (total) => `₹${total} సురక్షితంగా చెల్లించండి`,
        bookAnother: 'కొత్త టికెట్ బుక్ చేయండి',
        youSaid: 'మీరు చెప్పారు'
      },
      ta: {
        langName: 'தமிழ்',
        speechCode: 'ta-IN',
        steps: ['1. உள்நுழை', '2. பயணம்', '3. உறுதி', '4. டிக்கெட்'],
        tapToSpeak: 'பேச மைக்கை அழுத்தவும்',
        listening: 'கேட்கிறேன்... இப்போது பேசுங்கள்',
        processing: 'புரிந்துகொள்கிறேன்...',
        welcomeTitle: 'வணக்கம்! ரயில்வாணிக்கு நல்வரவு.',
        welcomeSub: 'புதிய கணக்கிற்கு உங்கள் பெயரைச் சொல்லுங்கள், அல்லது பெயர் மற்றும் பின் சொல்லுங்கள்.',
        askName: 'தயவுசெய்து உங்கள் பெயரைச் சொல்லுங்கள்.',
        askPinNew: (name) => `நன்றி ${name}. இப்போது 4 இலக்க பின் எண்ணைச் சொல்லுங்கள்.`,
        confirmPin: (pinSpoken) => `நீங்கள் ${pinSpoken} சொன்னீர்களா? உறுதி செய்ய ஆம் சொல்லுங்கள்.`,
        pinReminder: 'உங்கள் பின் எண்ணை நினைவில் வைத்துக் கொள்ளுங்கள், டிக்கெட் முன்பதிவு செய்ய இது தேவைப்படும்.',
        duplicatePin: (name) => `${name} மற்றும் இந்த பின் ஏற்கனவே உள்ளது. தயவுசெய்து உங்கள் கிராமத்தின் பெயரைச் சொல்லுங்கள்.`,
        askReturningPin: (name) => `வணக்கம் ${name}. உங்கள் 4 இலக்க பின் எண்ணைச் சொல்லுங்கள்.`,
        loginSuccess: (name) => `நல்வரவு ${name}. நீங்கள் எங்கிருந்து எங்கே செல்ல வேண்டும்?`,
        loginFailed: 'இந்த பெயர் மற்றும் பின் கிடைக்கவில்லை. மீண்டும் முயற்சிக்கவும்.',
        askJourney: 'நீங்கள் எங்கிருந்து எங்கே செல்ல வேண்டும்? எ.கா: சென்னையில் இருந்து மதுரை.',
        askDest: (from) => `${from} இலிருந்து எந்த ரயில் நிலையத்திற்கு செல்ல வேண்டும்?`,
        askSource: (to) => `${to} செல்ல எந்த நிலையத்திலிருந்து புறப்படுகிறீர்கள்?`,
        didYouMean: (station) => `நீங்கள் ${station} என்று சொன்னீர்களா? ஆம் அல்லது இல்லை சொல்லுங்கள்.`,
        confirmBooking: (from, to, pax, total) => `${from} முதல் ${to}, ${pax} பயணி, மொத்த கட்டணம் ${total} ரூபாய். இது சரியா? பணம் செலுத்தும் முன் ஆம் சொல்லுங்கள்.`,
        readyToPay: (total) => `நன்றி. ${total} ரூபாய் செலுத்த பொத்தானை அழுத்தவும்.`,
        ticketConfirmed: (from, to, pax, total) => `உங்கள் டிக்கெட் முன்பதிவு செய்யப்பட்டது! ${from} முதல் ${to}, ${pax} பயணி, ${total} ரூபாய். இனிய பயணம்!`,
        weakNetwork: 'நெட்வொர்க் பலவீனமாக உள்ளது, தயவுசெய்து சிறிது காத்திருக்கவும்.',
        weakNetworkSub: 'உங்கள் விவரங்கள் சேமிக்கப்பட்டுள்ளன. நெட்வொர்க் வந்ததும் தொடரும்.',
        networkRestored: 'நெட்வொர்க் திரும்பிவிட்டது. உங்கள் முன்பதிவு தொடர்கிறது.',
        didntUnderstand: 'மன்னிக்கவும், தெளிவாகக் கேட்கவில்லை. தயவுசெய்து மீண்டும் மெதுவாகச் சொல்லுங்கள்.',
        duplicatePayBlocked: 'உங்கள் கட்டணம் பாதுகாப்பாக உள்ளது. இருமுறை பணம் பிடிக்கப்படாது.',
        yesLabel: 'ஆம், சரி',
        noLabel: 'இல்லை, மாற்று',
        newUserBtn: 'புதிய கணக்கு',
        returningUserBtn: 'பழைய கணக்கு',
        payBtn: (total) => `₹${total} பாதுகாப்பாக செலுத்து`,
        bookAnother: 'புதிய டிக்கெட் பதிவு',
        youSaid: 'நீங்கள் சொன்னது'
      },
      kn: {
        langName: 'ಕನ್ನಡ',
        speechCode: 'kn-IN',
        steps: ['1. ಲಾಗಿನ್', '2. ಪ್ರಯಾಣ', '3. ಖಚಿತ', '4. ಟಿಕೆಟ್'],
        tapToSpeak: 'ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿರಿ',
        listening: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ... ಈಗ ಮಾತನಾಡಿ',
        processing: 'ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ...',
        welcomeTitle: 'ನಮಸ್ಕಾರ! ರೈಲ್‌ವಾಣಿಗೆ ಸ್ವಾಗತ.',
        welcomeSub: 'ಹೊಸ ಖಾತೆಗಾಗಿ ನಿಮ್ಮ ಹೆಸರನ್ನು ಹೇಳಿ, ಅಥವಾ ಹಳೆಯ ಖಾತೆಗಾಗಿ ಹೆಸರು ಮತ್ತು ಪಿನ್ ಹೇಳಿ.',
        askName: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ಹೇಳಿ.',
        askPinNew: (name) => `ಧನ್ಯವಾದಗಳು ${name}. ಈಗ 4 ಅಂಕಿಯ ಪಿನ್ ಹೇಳಿ.`,
        confirmPin: (pinSpoken) => `ನೀವು ${pinSpoken} ಹೇಳಿದಿರಾ? ಖಚಿತಪಡಿಸಲು ಹೌದು ಹೇಳಿ.`,
        pinReminder: 'ನಿಮ್ಮ ಪಿನ್ ನೆನಪಿಟ್ಟುಕೊಳ್ಳಿ, ಟಿಕೆಟ್ ಬುಕ್ ಮಾಡುವಾಗ ಇದು ಉಪಯೋಗಕ್ಕೆ ಬರುತ್ತದೆ.',
        duplicatePin: (name) => `${name} ಮತ್ತು ಈ ಪಿನ್ ಈಗಾಗಲೇ ಇದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಗ್ರಾಮದ ಹೆಸರನ್ನು ಹೇಳಿ.`,
        askReturningPin: (name) => `ನಮಸ್ಕಾರ ${name}. ದಯವಿಟ್ಟು ನಿಮ್ಮ 4 ಅಂಕಿಯ ಪಿನ್ ಹೇಳಿ.`,
        loginSuccess: (name) => `ಸ್ವಾಗತ ${name}. ನೀವು ಎಲ್ಲಿಂದ ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?`,
        loginFailed: 'ಈ ಹೆಸರು ಮತ್ತು ಪಿನ್ ಸಿಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಹೇಳಿ.',
        askJourney: 'ನೀವು ಎಲ್ಲಿಂದ ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು? ಉದಾ: ಬೆಂಗಳೂರಿನಿಂದ ಮೈಸೂರಿಗೆ.',
        askDest: (from) => `${from} ಇಂದ ನೀವು ಯಾವ ನಿಲ್ದಾಣಕ್ಕೆ ಹೋಗಬೇಕು?`,
        askSource: (to) => `${to} ಗೆ ಹೋಗಲು ನೀವು ಯಾವ ನಿಲ್ದಾಣದಿಂದ ಹೊರಡುತ್ತೀರಿ?`,
        didYouMean: (station) => `ನೀವು ${station} ಎಂದು ಹೇಳಿದಿರಾ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಹೇಳಿ.`,
        confirmBooking: (from, to, pax, total) => `${from} ಇಂದ ${to}, ${pax} ಪ್ರಯಾಣಿಕರು, ಒಟ್ಟು ದರ ${total} ರೂಪಾಯಿ. ಇದು ಸರಿಯೇ? ಪಾವತಿಗೂ ಮುನ್ನ ಹೌದು ಹೇಳಿ.`,
        readyToPay: (total) => `ಧನ್ಯವಾದಗಳು. ${total} ರೂಪಾಯಿ ಪಾವತಿಸಲು ಬಟನ್ ಒತ್ತಿರಿ.`,
        ticketConfirmed: (from, to, pax, total) => `ನಿಮ್ಮ ಟಿಕೆಟ್ ಬುಕ್ ಆಗಿದೆ! ${from} ಇಂದ ${to}, ${pax} ಪ್ರಯಾಣಿಕರು, ${total} ರೂಪಾಯಿ. ಶುಭ ಪ್ರಯಾಣ!`,
        weakNetwork: 'ನೆಟ್‌ವರ್ಕ್ ದುರ್ಬಲವಾಗಿದೆ, ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಕಾಯಿರಿ.',
        weakNetworkSub: 'ನಿಮ್ಮ ಬುಕಿಂಗ್ ಸುರಕ್ಷಿತವಾಗಿದೆ. ನೆಟ್‌ವರ್ಕ್ ಬಂದ ತಕ್ಷಣ ಮುಂದುವರಿಯುತ್ತದೆ.',
        networkRestored: 'ನೆಟ್‌ವರ್ಕ್ ಮರಳಿದೆ. ನಿಮ್ಮ ಬುಕಿಂಗ್ ಮುಂದುವರಿಯುತ್ತಿದೆ.',
        didntUnderstand: 'ಕ್ಷಮಿಸಿ, ಸರಿಯಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಮತ್ತೆ ಹೇಳಿ.',
        duplicatePayBlocked: 'ನಿಮ್ಮ ಪಾವತಿ ಸುರಕ್ಷಿತವಾಗಿದೆ. ಎರಡು ಬಾರಿ ಹಣ ಕಡಿತವಾಗುವುದಿಲ್ಲ.',
        yesLabel: 'ಹೌದು, ಸರಿ',
        noLabel: 'ಇಲ್ಲ, ಬದಲಿಸಿ',
        newUserBtn: 'ಹೊಸ ಖಾತೆ',
        returningUserBtn: 'ಹಳೆಯ ಖಾತೆ',
        payBtn: (total) => `₹${total} ಸುರಕ್ಷಿತವಾಗಿ ಪಾವತಿಸಿ`,
        bookAnother: 'ಹೊಸ ಟಿಕೆಟ್ ಬುಕ್ ಮಾಡಿ',
        youSaid: 'ನೀವು ಹೇಳಿದ್ದು'
      }
    };

    // =========================================================================
    // 3. SAFETY HELPERS: SALTED PIN HASHING & TOKENIZED PAYMENT REF
    // =========================================================================
    function hashPinSync(name, pin) {
      // Deterministic salted FNV-1a + mixing hash (never stores plain PIN)
      const str = `RV_SALT_2026::${name.trim().toLowerCase()}::${pin}`;
      let h1 = 0x811c9dc5;
      let h2 = 0x1a2b3c4d;
      for (let i = 0; i < str.length; i++) {
        h1 ^= str.charCodeAt(i);
        h1 = Math.imul(h1, 0x01000193);
        h2 ^= str.charCodeAt(i) + i;
        h2 = Math.imul(h2, 0x85ebca6b);
      }
      return 'HASH_' + (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0');
    }

    // =========================================================================
    // 4. LANGUAGE AUTO-DETECTION & FUZZY STATION MATCHER (OFFLINE)
    // =========================================================================
    function detectLanguageFromText(text, currentLang) {
      if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
      if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
      if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
      if (/[\u0900-\u097F]/.test(text)) {
        // Distinguish Marathi vs Hindi in Devanagari
        if (/(मला|आहे|जायचे|पुण्यावरून|मुंबईला|हो|नाही|गाव|प्रवासी|ते)/.test(text)) return 'mr';
        return 'hi';
      }
      const lower = text.toLowerCase();
      if (/\b(mujhe|jaana|jana|se|tak|haan|nahi|namaste|mera|naam|ticket chahiye|do ticket|teen ticket)\b/.test(lower)) return 'hi';
      if (/\b(mala|jayche|pune te|ho|nahi)\b/.test(lower)) return 'mr';
      if (/\b(want to go|from|to|tickets?|yes|no|my name|pay|book|hello)\b/.test(lower)) return 'en';
      return currentLang;
    }

    function levenshtein(a, b) {
      const m = a.length, n = b.length;
      if (m === 0) return n;
      if (n === 0) return m;
      const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
      for (let i = 0; i <= m; i++) dp[i][0] = i;
      for (let j = 0; j <= n; j++) dp[0][j] = j;
      for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
          const cost = a[i - 1] === b[j - 1] ? 0 : 1;
          dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        }
      }
      return dp[m][n];
    }

    function normalizePhonetic(s) {
      return s.toLowerCase()
        .replace(/[^a-z0-9\u0900-\u0CFF\s]/g, ' ')
        .replace(/aa/g, 'a').replace(/ee/g, 'i').replace(/oo/g, 'u')
        .replace(/ph/g, 'f').replace(/sh/g, 's').replace(/ck/g, 'k')
        .replace(/\s+/g, ' ').trim();
    }

    function fuzzyMatchStation(rawPhrase) {
      const clean = rawPhrase.trim().toLowerCase();
      if (!clean || clean.length < 2) return null;
      const cleanNorm = normalizePhonetic(clean);
      let best = null;

      for (const st of STATIONS) {
        for (const alias of st.aliases) {
          const al = alias.toLowerCase();
          if (clean === al || clean === st.code.toLowerCase() || clean === st.name.toLowerCase()) {
            return { station: st, confidence: 1.0, exact: true };
          }
          const alNorm = normalizePhonetic(al);
          if (cleanNorm === alNorm && cleanNorm.length >= 3) {
            // Phonetic match like "Laknau" -> Lucknow (needs gentle confirmation if raw spelling differed noticeably)
            const rawDist = levenshtein(clean, al);
            const conf = rawDist <= 1 ? 0.96 : 0.78;
            if (!best || conf > best.confidence) {
              best = { station: st, confidence: conf, exact: rawDist <= 1 };
            }
          }
          const maxLen = Math.max(clean.length, al.length);
          if (maxLen >= 4) {
            const dist = levenshtein(clean, al);
            const score = 1 - dist / maxLen;
            if (score >= 0.58 && (!best || score > best.confidence)) {
              best = { station: st, confidence: score, exact: score >= 0.88 };
            }
          }
        }
      }
      return best;
    }

    function extractPassengers(text) {
      const digitMatch = text.match(/\b([1-6])\b/);
      if (digitMatch) return parseInt(digitMatch[1], 10);
      const wordMap = [
        { rx: /\b(six|6|छह|सहा|ఆరు|ஆறு|ಆರು)\b/i, val: 6 },
        { rx: /\b(five|5|पांच|पाँच|पाच|ఐదు|ஐந்து|ಐದು)\b/i, val: 5 },
        { rx: /\b(four|4|चार|నాలుగు|நான்கு|ನಾಲ್ಕು)\b/i, val: 4 },
        { rx: /\b(three|3|तीन|మూడు|மூன்று|ಮೂರು)\b/i, val: 3 },
        { rx: /\b(two|2|दो|दोन|రెండు|இரண்டு|ಎರಡು)\b/i, val: 2 },
        { rx: /\b(one|1|एक|ఒకటి|ஒன்று|ಒಂದು)\b/i, val: 1 }
      ];
      for (const item of wordMap) {
        if (item.rx.test(text)) return item.val;
      }
      return null;
    }

    function parseJourneyUtterance(text) {
      const passengers = extractPassengers(text) || 1;
      // Split by multilingual "from ... to ..." connectors
      const connectors = [
        /\s+to\s+/i, /\s+से\s+/, /\s+ते\s+/, /\s+वरून\s+/, /\s+हून\s+/,
        /\s+నుండి\s+/, /\s+இருந்து\s+/, /\s+முதல்\s+/, /ನಿಂದ\s+/, /ದಿಂದ\s+/
      ];

      let leftPart = '', rightPart = '';
      for (const rx of connectors) {
        const parts = text.split(rx);
        if (parts.length >= 2) {
          leftPart = parts[0];
          rightPart = parts.slice(1).join(' ');
          break;
        }
      }

      function findBestStationInChunk(chunk) {
        if (!chunk) return null;
        // Strip common filler words
        const cleaned = chunk
          .replace(/\b(i want to go|from|book|ticket|tickets|for|people|persons|passengers?|please|me|want|go|travel)\b/gi, ' ')
          .replace(/(मुझे|मैं|जाना|है|के लिए|टिकट|यात्री|मला|जायचे|आहे|నేను|వెళ్ళాలి|நான்|செல்ல|வேண்டும்|ನಾನು|ಹೋಗಬೇಕು|को|ला|ಗೆ)/g, ' ')
          .replace(/\b[1-6]\b/g, ' ')
          .replace(/\s+/g, ' ').trim();
        if (!cleaned) return null;

        // Try whole cleaned chunk first, then individual tokens and bigrams
        let best = fuzzyMatchStation(cleaned);
        const tokens = cleaned.split(' ').filter(t => t.length >= 2);
        for (let i = 0; i < tokens.length; i++) {
          const single = fuzzyMatchStation(tokens[i]);
          if (single && (!best || single.confidence > best.confidence)) best = single;
          if (i + 1 < tokens.length) {
            const bigram = fuzzyMatchStation(`${tokens[i]} ${tokens[i + 1]}`);
            if (bigram && (!best || bigram.confidence > best.confidence)) best = bigram;
          }
        }
        return best;
      }

      if (leftPart && rightPart) {
        const src = findBestStationInChunk(leftPart);
        const dst = findBestStationInChunk(rightPart);
        return { src, dst, passengers };
      }

      // If no connector, scan tokens for up to 2 distinct stations
      const tokens = text.replace(/[,.;?!]/g, ' ').split(/\s+/).filter(t => t.length >= 2);
      const found = [];
      for (const tok of tokens) {
        const m = fuzzyMatchStation(tok);
        if (m && !found.some(f => f.station.code === m.station.code)) {
          found.push(m);
        }
      }
      return {
        src: found[0] || null,
        dst: found[1] || null,
        passengers
      };
    }

    function isAffirmative(text) {
      return /\b(yes|yeah|yep|ok|okay|correct|right|confirm|sure|haan|ha|han|ji|sahi|ho|barobar|avunu|aam|houdu)\b/i.test(text) ||
             /(हाँ|हां|जी|सही|ठीक|हो|बरोबर|అవును|ஆம்|சரி|ಹೌದು|ಸರಿ)/.test(text);
    }

    function isNegative(text) {
      return /\b(no|nope|wrong|change|cancel|nahi|na|galat|kaadu|illai|illa)\b/i.test(text) ||
             /(नहीं|ना|गलत|बदल|नाही|కాదు|இல்லை|ಇಲ್ಲ)/.test(text);
    }

    function isPayCommand(text) {
      return /\b(pay|payment|book|proceed|upi|paise|bhugtan)\b/i.test(text) ||
             /(पैसे|भुगतान|पेमेंट|చెల్లించండి|செலுத்து|ಪಾವತಿಸಿ)/.test(text);
    }

    function extractFourDigitPin(text) {
      // Convert Hindi/regional or spoken digit words to 0-9
      let s = text.toLowerCase();
      const digitWords = {
        'zero': '0', 'one': '1', 'two': '2', 'three': '3', 'four': '4',
        'five': '5', 'six': '6', 'seven': '7', 'eight': '8', 'nine': '9',
        'शून्य': '0', 'एक': '1', 'दो': '2', 'तीन': '3', 'चार': '4',
        'पांच': '5', 'पाँच': '5', 'छह': '6', 'सात': '7', 'आठ': '8', 'नौ': '9',
        '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9'
      };
      for (const [w, d] of Object.entries(digitWords)) {
        s = s.replace(new RegExp(w, 'g'), d);
      }
      const digits = s.replace(/\D/g, '');
      return digits.length >= 4 ? digits.slice(0, 4) : null;
    }

    function extractName(text) {
      const cleaned = text
        .replace(/\b(my name is|i am|this is|name|pin|login|new user|returning|mera naam|main|hoon|hai|ji)\b/gi, ' ')
        .replace(/(मेरा नाम|मैं|हूँ|है|जी|माझे नाव|నా పేరు|என் பெயர்|ನನ್ನ ಹೆಸರು)/g, ' ')
        .replace(/\d+/g, ' ')
        .replace(/[^a-zA-Z\u0900-\u0CFF\s]/g, ' ')
        .replace(/\s+/g, ' ').trim();
      if (!cleaned) return null;
      const parts = cleaned.split(' ').slice(0, 2).join(' ');
      return parts.charAt(0).toUpperCase() + parts.slice(1);
    }

    // =========================================================================
    // 5. APPLICATION STATE & PERSISTENCE (Wrapped Safely in try/catch)
    // =========================================================================
    const STORAGE_KEY_ACCOUNTS = 'railvaani_accounts_v1';
    const STORAGE_KEY_DRAFT = 'railvaani_draft_v1';

    function loadAccounts() {
      const seed = [
        {
          id: 'USR-SEED-1',
          name: 'Ramesh',
          pinHash: hashPinSync('Ramesh', '1234'),
          village: 'Deva',
          paymentToken: 'UPI-TOK-****7291'
        }
      ];
      try {
        const raw = localStorage.getItem(STORAGE_KEY_ACCOUNTS);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch (e) {}
      return seed;
    }

    function saveAccounts(list) {
      try {
        localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(list));
      } catch (e) {}
    }

    function saveDraft(draftObj) {
      try {
        localStorage.setItem(STORAGE_KEY_DRAFT, JSON.stringify(draftObj));
      } catch (e) {}
    }

    function clearDraft() {
      try {
        localStorage.removeItem(STORAGE_KEY_DRAFT);
      } catch (e) {}
    }

    const state = {
      lang: 'hi',
      soundOn: true,
      network: '4g', // '4g' | '2g' | 'offline'
      listening: false,
      stage: 'WELCOME', // WELCOME, SIGNUP_NAME, SIGNUP_PIN, SIGNUP_PIN_CONFIRM, SIGNUP_VILLAGE, LOGIN_LISTEN, LOGIN_PIN, BOOKING_LISTEN, FUZZY_CONFIRM, BOOKING_CONFIRM, PAYMENT, TICKET_SHOWN
      accounts: loadAccounts(),
      currentUser: null,
      tempSignup: { name: '', pin: '', village: '' },
      tempLoginName: '',
      booking: {
        from: null,
        to: null,
        passengers: 1,
        distanceKm: 0,
        farePerPerson: 0,
        totalFare: 0,
        voiceConfirmed: false,
        idempotencyKey: null,
        paymentStatus: 'IDLE', // IDLE | PROCESSING | QUEUED_OFFLINE | CONFIRMED
        ticketNo: null,
        bookedAt: null
      },
      fuzzyQueue: [], // [{ field: 'from'|'to', candidate: station }]
      lastAssistantText: '',
      lastAssistantSub: '',
      lastHeard: '',
      pendingResumePayment: false
    };

    // =========================================================================
    // 6. TEXT-TO-SPEECH & WEB SPEECH RECOGNITION
    // =========================================================================
    let recognition = null;
    let activeTimers = [];

    function scheduleTimer(fn, ms) {
      const id = setTimeout(() => {
        activeTimers = activeTimers.filter(t => t !== id);
        fn();
      }, ms);
      activeTimers.push(id);
      return id;
    }

    function clearAllTimers() {
      activeTimers.forEach(clearTimeout);
      activeTimers = [];
    }

    function speakText(text, langCodeOverride) {
      const lang = langCodeOverride || state.lang;
      const wave = document.getElementById('speakingWave');
      if (!state.soundOn || !('speechSynthesis' in window)) {
        wave.classList.add('hidden');
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = I18N[lang].speechCode;
        utter.rate = 0.94;
        utter.pitch = 1.0;

        const voices = window.speechSynthesis.getVoices();
        const match = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang));
        if (match) utter.voice = match;

        utter.onstart = () => wave.classList.remove('hidden');
        utter.onend = () => wave.classList.add('hidden');
        utter.onerror = () => wave.classList.add('hidden');
        window.speechSynthesis.speak(utter);
      } catch (e) {
        wave.classList.add('hidden');
      }
    }

    function setAssistantMessage(mainText, subText = '', shouldSpeak = true) {
      state.lastAssistantText = mainText;
      state.lastAssistantSub = subText;
      document.getElementById('assistantText').textContent = mainText;
      document.getElementById('assistantSubtext').textContent = subText;
      if (shouldSpeak) speakText(mainText);
    }

    function startLiveMic() {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        // Gentle non-technical fallback: prompt user to use 1-tap demo chips
        setAssistantMessage(
          state.lang === 'hi'
            ? 'इस ब्राउज़र में माइक उपलब्ध नहीं है। कृपया दाईं ओर दिए गए "Quick Voice Simulator" बटन दबाकर बोलें।'
            : 'Microphone is unavailable in this browser preview. Tap any Quick Voice Simulator button or type a phrase to test.',
          '',
          true
        );
        return;
      }

      if (state.listening && recognition) {
        try { recognition.stop(); } catch (e) {}
        return;
      }

      try {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        recognition = new SpeechRec();
        recognition.lang = I18N[state.lang].speechCode;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          state.listening = true;
          updateMicUI();
        };

        recognition.onresult = (event) => {
          state.listening = false;
          updateMicUI();
          const transcript = event.results[0][0].transcript;
          handleVoiceInput(transcript);
        };

        recognition.onerror = () => {
          state.listening = false;
          updateMicUI();
          // Never show technical error messages — ask gently
          setAssistantMessage(I18N[state.lang].didntUnderstand);
        };

        recognition.onend = () => {
          state.listening = false;
          updateMicUI();
        };

        recognition.start();
      } catch (e) {
        state.listening = false;
        updateMicUI();
        setAssistantMessage(I18N[state.lang].didntUnderstand);
      }
    }

    function updateMicUI() {
      const t = I18N[state.lang];
      const p1 = document.getElementById('pulse1');
      const p2 = document.getElementById('pulse2');
      const cap = document.getElementById('micCaption');
      const hint = document.getElementById('micHint');
      const micBtn = document.getElementById('micBtn');

      if (state.listening) {
        p1.classList.remove('hidden');
        p2.classList.remove('hidden');
        micBtn.classList.add('scale-105');
        cap.textContent = t.listening;
        hint.textContent = '';
      } else {
        p1.classList.add('hidden');
        p2.classList.add('hidden');
        micBtn.classList.remove('scale-105');
        cap.textContent = t.tapToSpeak;
        hint.textContent = state.network === '2g' ? '2G Mode • Compressed Audio' : '';
      }
    }

    // =========================================================================
    // 7. CORE CONVERSATIONAL STATE MACHINE
    // =========================================================================
    function handleVoiceInput(rawTranscript) {
      const text = (rawTranscript || '').trim();
      if (!text) {
        setAssistantMessage(I18N[state.lang].didntUnderstand);
        return;
      }

      // Auto-detect language from speech and reply in same language
      const detected = detectLanguageFromText(text, state.lang);
      if (detected !== state.lang) {
        state.lang = detected;
        document.getElementById('langSelect').value = detected;
      }

      // Update simulated compressed voice packet telemetry (Opus 8kbps)
      const kb = (1.1 + Math.min(text.length * 0.025, 1.8)).toFixed(1);
      document.getElementById('statPacket').textContent = `Opus 8kbps • ${kb} KB`;

      // Show heard bubble
      state.lastHeard = text;
      const heardBox = document.getElementById('heardBox');
      heardBox.classList.remove('hidden');
      document.getElementById('heardPrefix').textContent = I18N[state.lang].youSaid;
      document.getElementById('heardText').textContent = `"${text}"`;
      document.getElementById('detectedLangBadge').textContent = I18N[state.lang].langName;

      // Simulate light network delay on 2G
      const delay = state.network === '2g' ? 550 : 120;
      scheduleTimer(() => processStageInput(text), delay);
    }

    function processStageInput(text) {
      const t = I18N[state.lang];

      // 1. WELCOME: User can say "Ramesh 1234" (returning) or just "Sunita" (new)
      if (state.stage === 'WELCOME') {
        const pin = extractFourDigitPin(text);
        const name = extractName(text);
        if (name && pin) {
          attemptReturningLogin(name, pin);
          return;
        }
        if (name) {
          // Check if returning user exists with this name
          const existing = state.accounts.filter(a => a.name.toLowerCase() === name.toLowerCase());
          if (existing.length > 0 && /login|old|returning|पुराना|लॉगिन/i.test(text)) {
            state.tempLoginName = name;
            state.stage = 'LOGIN_PIN';
            setAssistantMessage(t.askReturningPin(name));
            renderApp();
            return;
          }
          state.tempSignup = { name, pin: '', village: '' };
          state.stage = 'SIGNUP_PIN';
          setAssistantMessage(t.askPinNew(name));
          renderApp();
          return;
        }
        setAssistantMessage(t.didntUnderstand);
        renderApp();
        return;
      }

      // 2. SIGNUP_NAME
      if (state.stage === 'SIGNUP_NAME') {
        const name = extractName(text);
        if (!name) {
          setAssistantMessage(t.askName);
          return;
        }
        state.tempSignup = { name, pin: '', village: '' };
        state.stage = 'SIGNUP_PIN';
        setAssistantMessage(t.askPinNew(name));
        renderApp();
        return;
      }

      // 3. SIGNUP_PIN
      if (state.stage === 'SIGNUP_PIN') {
        const pin = extractFourDigitPin(text);
        if (!pin) {
          setAssistantMessage(t.askPinNew(state.tempSignup.name));
          return;
        }
        state.tempSignup.pin = pin;
        state.stage = 'SIGNUP_PIN_CONFIRM';
        const pinSpoken = pin.split('').join(' - ');
        setAssistantMessage(t.confirmPin(pinSpoken));
        renderApp();
        return;
      }

      // 4. SIGNUP_PIN_CONFIRM
      if (state.stage === 'SIGNUP_PIN_CONFIRM') {
        if (isAffirmative(text)) {
          finalizeSignupCheck();
          return;
        }
        if (isNegative(text)) {
          state.tempSignup.pin = '';
          state.stage = 'SIGNUP_PIN';
          setAssistantMessage(t.askPinNew(state.tempSignup.name));
          renderApp();
          return;
        }
        setAssistantMessage(t.didntUnderstand);
        return;
      }

      // 5. SIGNUP_VILLAGE (Tiebreaker for duplicate Name + PIN)
      if (state.stage === 'SIGNUP_VILLAGE') {
        const village = extractName(text);
        if (!village) {
          setAssistantMessage(t.duplicatePin(state.tempSignup.name));
          return;
        }
        state.tempSignup.village = village;
        completeAccountCreation();
        return;
      }

      // 6. LOGIN_LISTEN (Returning user: Name + PIN)
      if (state.stage === 'LOGIN_LISTEN') {
        const pin = extractFourDigitPin(text);
        const name = extractName(text);
        if (name && pin) {
          attemptReturningLogin(name, pin);
          return;
        }
        if (name) {
          state.tempLoginName = name;
          state.stage = 'LOGIN_PIN';
          setAssistantMessage(t.askReturningPin(name));
          renderApp();
          return;
        }
        setAssistantMessage(t.didntUnderstand);
        return;
      }

      // 7. LOGIN_PIN
      if (state.stage === 'LOGIN_PIN') {
        const pin = extractFourDigitPin(text);
        if (!pin) {
          setAssistantMessage(t.askReturningPin(state.tempLoginName));
          return;
        }
        attemptReturningLogin(state.tempLoginName, pin);
        return;
      }

      // 8. BOOKING_LISTEN (Works offline via local station cache!)
      if (state.stage === 'BOOKING_LISTEN') {
        const parsed = parseJourneyUtterance(text);

        // If user already has one station and just spoke the missing one
        if (state.booking.from && !state.booking.to && parsed.src && !parsed.dst) {
          applyMatchedStations(
            { station: state.booking.from, confidence: 1, exact: true },
            parsed.src,
            parsed.passengers || state.booking.passengers
          );
          return;
        }
        if (!state.booking.from && state.booking.to && parsed.src && !parsed.dst) {
          applyMatchedStations(
            parsed.src,
            { station: state.booking.to, confidence: 1, exact: true },
            parsed.passengers || state.booking.passengers
          );
          return;
        }

        if (!parsed.src && !parsed.dst) {
          setAssistantMessage(t.didntUnderstand, t.askJourney);
          return;
        }

        applyMatchedStations(parsed.src, parsed.dst, parsed.passengers);
        return;
      }

      // 9. FUZZY_CONFIRM ("Did you mean Lucknow?")
      if (state.stage === 'FUZZY_CONFIRM') {
        const item = state.fuzzyQueue[0];
        if (!item) {
          proceedToBookingConfirm();
          return;
        }
        if (isAffirmative(text)) {
          state.booking[item.field] = item.candidate;
          state.fuzzyQueue.shift();
          if (state.fuzzyQueue.length > 0) {
            promptNextFuzzy();
          } else {
            checkStationsComplete();
          }
          return;
        }
        if (isNegative(text)) {
          state.booking[item.field] = null;
          state.fuzzyQueue.shift();
          state.stage = 'BOOKING_LISTEN';
          if (item.field === 'to' && state.booking.from) {
            setAssistantMessage(t.askDest(getStationLabel(state.booking.from)));
          } else if (item.field === 'from' && state.booking.to) {
            setAssistantMessage(t.askSource(getStationLabel(state.booking.to)));
          } else {
            setAssistantMessage(t.askJourney);
          }
          renderApp();
          return;
        }
        setAssistantMessage(t.didntUnderstand);
        return;
      }

      // 10. BOOKING_CONFIRM (Mandatory spoken Yes before payment)
      if (state.stage === 'BOOKING_CONFIRM') {
        if (isAffirmative(text)) {
          confirmBookingAndUnlockPayment();
          return;
        }
        if (isNegative(text)) {
          resetBookingDraft();
          state.stage = 'BOOKING_LISTEN';
          setAssistantMessage(t.askJourney);
          renderApp();
          return;
        }
        // Check if user changed passenger count by voice
        const newPax = extractPassengers(text);
        if (newPax && newPax !== state.booking.passengers) {
          updatePassengers(newPax);
          return;
        }
        setAssistantMessage(t.didntUnderstand);
        return;
      }

      // 11. PAYMENT
      if (state.stage === 'PAYMENT') {
        if (isPayCommand(text) || isAffirmative(text)) {
          initiateSafePayment();
          return;
        }
        setAssistantMessage(t.readyToPay(state.booking.totalFare));
        return;
      }

      // 12. TICKET_SHOWN
      if (state.stage === 'TICKET_SHOWN') {
        if (/new|another|book|नया|टिकट/i.test(text)) {
          startNewBooking();
          return;
        }
        speakTicketSummary();
      }
    }

    // =========================================================================
    // 8. ACCOUNT & BOOKING TRANSITION HELPERS
    // =========================================================================
    function finalizeSignupCheck() {
      const t = I18N[state.lang];
      const hashed = hashPinSync(state.tempSignup.name, state.tempSignup.pin);
      const duplicate = state.accounts.some(
        a => a.name.toLowerCase() === state.tempSignup.name.toLowerCase() && a.pinHash === hashed
      );

      if (duplicate) {
        state.stage = 'SIGNUP_VILLAGE';
        setAssistantMessage(t.duplicatePin(state.tempSignup.name));
        renderApp();
        return;
      }
      completeAccountCreation();
    }

    function completeAccountCreation() {
      const t = I18N[state.lang];
      const hashed = hashPinSync(state.tempSignup.name, state.tempSignup.pin);
      const newAcc = {
        id: 'USR-' + Date.now(),
        name: state.tempSignup.name,
        pinHash: hashed,
        village: state.tempSignup.village || '',
        paymentToken: 'UPI-TOK-****' + String(Math.floor(1000 + Math.random() * 9000))
      };
      state.accounts.push(newAcc);
      saveAccounts(state.accounts);
      state.currentUser = newAcc;
      // Clear plain PIN from memory immediately!
      state.tempSignup = { name: '', pin: '', village: '' };

      state.stage = 'BOOKING_LISTEN';
      // Speak mandatory PIN reminder in user's language (without repeating the PIN itself!)
      setAssistantMessage(t.pinReminder, t.askJourney, true);
      renderApp();
    }

    function attemptReturningLogin(name, pin) {
      const t = I18N[state.lang];
      const hashed = hashPinSync(name, pin);
      const match = state.accounts.find(
        a => a.name.toLowerCase() === name.toLowerCase() && a.pinHash === hashed
      );
      if (match) {
        state.currentUser = match;
        state.tempLoginName = '';
        state.stage = 'BOOKING_LISTEN';
        // Never read user's PIN aloud in spoken summary!
        setAssistantMessage(t.loginSuccess(match.name), t.askJourney, true);
        renderApp();
      } else {
        setAssistantMessage(t.loginFailed);
        renderApp();
      }
    }

    function getStationLabel(station) {
      if (!station) return '';
      return station.local[state.lang] || station.name;
    }

    function applyMatchedStations(srcMatch, dstMatch, passengers) {
      state.booking.passengers = passengers || state.booking.passengers || 1;
      state.fuzzyQueue = [];

      if (srcMatch) {
        if (srcMatch.exact) {
          state.booking.from = srcMatch.station;
        } else {
          state.fuzzyQueue.push({ field: 'from', candidate: srcMatch.station });
        }
      }

      if (dstMatch) {
        if (dstMatch.exact) {
          state.booking.to = dstMatch.station;
        } else {
          state.fuzzyQueue.push({ field: 'to', candidate: dstMatch.station });
        }
      }

      saveDraft(state.booking);

      if (state.fuzzyQueue.length > 0) {
        promptNextFuzzy();
        return;
      }

      checkStationsComplete();
    }

    function promptNextFuzzy() {
      const t = I18N[state.lang];
      const item = state.fuzzyQueue[0];
      state.stage = 'FUZZY_CONFIRM';
      setAssistantMessage(t.didYouMean(getStationLabel(item.candidate)));
      renderApp();
    }

    function checkStationsComplete() {
      const t = I18N[state.lang];
      if (state.booking.from && state.booking.to && state.booking.from.code === state.booking.to.code) {
        state.booking.to = null;
        state.stage = 'BOOKING_LISTEN';
        setAssistantMessage(t.askDest(getStationLabel(state.booking.from)));
        renderApp();
        return;
      }
      if (state.booking.from && !state.booking.to) {
        state.stage = 'BOOKING_LISTEN';
        setAssistantMessage(t.askDest(getStationLabel(state.booking.from)));
        renderApp();
        return;
      }
      if (!state.booking.from && state.booking.to) {
        state.stage = 'BOOKING_LISTEN';
        setAssistantMessage(t.askSource(getStationLabel(state.booking.to)));
        renderApp();
        return;
      }
      proceedToBookingConfirm();
    }

    function proceedToBookingConfirm() {
      const t = I18N[state.lang];
      const dist = getRouteDistanceKm(state.booking.from.code, state.booking.to.code);
      const fare = calculateOrdinaryFare(dist, state.booking.passengers);
      state.booking.distanceKm = dist;
      state.booking.farePerPerson = fare.perPerson;
      state.booking.totalFare = fare.total;
      state.booking.voiceConfirmed = false;
      state.booking.paymentStatus = 'IDLE';
      state.booking.idempotencyKey = `IDEM-${state.booking.from.code}-${state.booking.to.code}-${state.booking.passengers}-${Date.now().toString().slice(-6)}`;
      saveDraft(state.booking);

      state.stage = 'BOOKING_CONFIRM';
      setAssistantMessage(
        t.confirmBooking(
          getStationLabel(state.booking.from),
          getStationLabel(state.booking.to),
          state.booking.passengers,
          state.booking.totalFare
        )
      );
      renderApp();
    }

    function updatePassengers(newPax) {
      const clamped = Math.max(1, Math.min(6, newPax));
      state.booking.passengers = clamped;
      const fare = calculateOrdinaryFare(state.booking.distanceKm, clamped);
      state.booking.totalFare = fare.total;
      state.booking.voiceConfirmed = false;
      saveDraft(state.booking);
      const t = I18N[state.lang];
      setAssistantMessage(
        t.confirmBooking(
          getStationLabel(state.booking.from),
          getStationLabel(state.booking.to),
          state.booking.passengers,
          state.booking.totalFare
        )
      );
      renderApp();
    }

    function confirmBookingAndUnlockPayment() {
      const t = I18N[state.lang];
      state.booking.voiceConfirmed = true;
      saveDraft(state.booking);
      state.stage = 'PAYMENT';
      setAssistantMessage(t.readyToPay(state.booking.totalFare));
      renderApp();
    }

    function initiateSafePayment() {
      const t = I18N[state.lang];

      // Safety gate: never allow payment without explicit confirmation
      if (!state.booking.voiceConfirmed) {
        setAssistantMessage(
          t.confirmBooking(
            getStationLabel(state.booking.from),
            getStationLabel(state.booking.to),
            state.booking.passengers,
            state.booking.totalFare
          )
        );
        return;
      }

      // Idempotency guard: prevent double charge on retry or double-tap
      if (state.booking.paymentStatus === 'PROCESSING' || state.booking.paymentStatus === 'CONFIRMED') {
        setAssistantMessage(t.duplicatePayBlocked);
        document.getElementById('statIdempotency').textContent = `Blocked Duplicate (${state.booking.idempotencyKey.slice(-6)})`;
        return;
      }

      // Low-network / offline mid-booking drop handling
      if (state.network === 'offline') {
        state.booking.paymentStatus = 'QUEUED_OFFLINE';
        state.pendingResumePayment = true;
        saveDraft(state.booking);
        document.getElementById('statIdempotency').textContent = `Queued Offline • Safe`;
        setAssistantMessage(t.weakNetwork, t.weakNetworkSub, true);
        renderApp();
        return;
      }

      // Process payment with idempotency lock
      state.booking.paymentStatus = 'PROCESSING';
      document.getElementById('statIdempotency').textContent = `Locked • ${state.booking.idempotencyKey.slice(-6)}`;
      renderApp();

      const waitMs = state.network === '2g' ? 1800 : 850;
      scheduleTimer(() => {
        // Check if network dropped during payment flight!
        if (state.network === 'offline') {
          state.booking.paymentStatus = 'QUEUED_OFFLINE';
          state.pendingResumePayment = true;
          saveDraft(state.booking);
          setAssistantMessage(I18N[state.lang].weakNetwork, I18N[state.lang].weakNetworkSub, true);
          renderApp();
          return;
        }

        // Confirm only once actually booked
        state.booking.paymentStatus = 'CONFIRMED';
        state.booking.ticketNo = 'UTS' + Math.floor(10000000 + Math.random() * 89999999);
        syncBackend('/api/bookings/pay', {
          idempotency_key: state.booking.idempotencyKey,
          user_name: state.currentUser ? state.currentUser.name : 'Guest',
          from_code: state.booking.from.code,
          to_code: state.booking.to.code,
          passengers: state.booking.passengers,
          total_fare: state.booking.totalFare,
          ticket_no: state.booking.ticketNo
        });
        state.booking.bookedAt = new Date();
        state.pendingResumePayment = false;
        clearDraft();
        document.getElementById('statIdempotency').textContent = `Settled 1x • ${state.booking.idempotencyKey.slice(-6)}`;

        state.stage = 'TICKET_SHOWN';
        speakTicketSummary();
        renderApp();
      }, waitMs);
    }

    function speakTicketSummary() {
      const t = I18N[state.lang];
      setAssistantMessage(
        t.ticketConfirmed(
          getStationLabel(state.booking.from),
          getStationLabel(state.booking.to),
          state.booking.passengers,
          state.booking.totalFare
        )
      );
    }

    function resetBookingDraft() {
      state.booking = {
        from: null,
        to: null,
        passengers: 1,
        distanceKm: 0,
        farePerPerson: 0,
        totalFare: 0,
        voiceConfirmed: false,
        idempotencyKey: null,
        paymentStatus: 'IDLE',
        ticketNo: null,
        bookedAt: null
      };
      state.fuzzyQueue = [];
      state.pendingResumePayment = false;
      clearDraft();
      document.getElementById('statIdempotency').textContent = 'Idle';
    }

    function startNewBooking() {
      resetBookingDraft();
      state.stage = 'BOOKING_LISTEN';
      setAssistantMessage(I18N[state.lang].askJourney);
      renderApp();
    }

    // =========================================================================
    // 9. NETWORK SIMULATION (4G / 2G / OFFLINE DROP + AUTO-RESUME)
    // =========================================================================
    function setNetworkMode(mode) {
      const prev = state.network;
      state.network = mode;
      const t = I18N[state.lang];

      const dot = document.getElementById('phoneNetDot');
      const label = document.getElementById('phoneNetLabel');
      const banner = document.getElementById('networkBanner');
      const telBadge = document.getElementById('telemetryNetBadge');

      document.querySelectorAll('.net-btn').forEach(b => {
        b.classList.remove('border-emerald-600', 'bg-emerald-50', 'text-emerald-900', 'border-amber-500', 'bg-amber-50', 'text-amber-900', 'border-red-500', 'bg-red-50', 'text-red-900', 'border-2');
        b.classList.add('border', 'border-slate-200', 'bg-white', 'text-slate-700');
      });

      if (mode === '4g') {
        dot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400';
        label.textContent = '4G • Online';
        banner.classList.add('hidden');
        telBadge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800';
        telBadge.textContent = '4G Online';
        document.getElementById('net4gBtn').className = 'net-btn py-2 px-2 rounded-xl text-xs font-bold border-2 border-emerald-600 bg-emerald-50 text-emerald-900 transition';
      } else if (mode === '2g') {
        dot.className = 'w-2.5 h-2.5 rounded-full bg-amber-400';
        label.textContent = '2G • Low Data';
        banner.classList.add('hidden');
        telBadge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800';
        telBadge.textContent = '2G Weak';
        document.getElementById('net2gBtn').className = 'net-btn py-2 px-2 rounded-xl text-xs font-bold border-2 border-amber-500 bg-amber-50 text-amber-900 transition';
      } else {
        dot.className = 'w-2.5 h-2.5 rounded-full bg-red-400';
        label.textContent = 'Offline • Cached';
        banner.classList.remove('hidden');
        document.getElementById('networkBannerText').textContent = t.weakNetwork;
        document.getElementById('networkBannerSub').textContent = t.weakNetworkSub;
        telBadge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-800';
        telBadge.textContent = 'Offline Drop';
        document.getElementById('netOffBtn').className = 'net-btn py-2 px-2 rounded-xl text-xs font-bold border-2 border-red-500 bg-red-50 text-red-900 transition';

        // Save progress & speak localized weak-network message
        saveDraft(state.booking);
        speakText(t.weakNetwork);
      }

      // Auto-resume if network returned after an offline drop!
      if (prev === 'offline' && mode !== 'offline') {
        if (state.pendingResumePayment && state.stage === 'PAYMENT') {
          setAssistantMessage(t.networkRestored, '', true);
          scheduleTimer(() => initiateSafePayment(), 900);
        } else if (state.stage !== 'WELCOME' && state.stage !== 'TICKET_SHOWN') {
          setAssistantMessage(t.networkRestored, state.lastAssistantSub, true);
        }
      }

      updateMicUI();
      renderApp();
    }

    // =========================================================================
    // 10. UI RENDERING (MOBILE STAGE + CONTEXTUAL DEMO CHIPS)
    // =========================================================================
    function renderSteps() {
      const t = I18N[state.lang];
      let active = 1;
      if (['BOOKING_LISTEN', 'FUZZY_CONFIRM'].includes(state.stage)) active = 2;
      else if (['BOOKING_CONFIRM', 'PAYMENT'].includes(state.stage)) active = 3;
      else if (state.stage === 'TICKET_SHOWN') active = 4;

      for (let i = 1; i <= 4; i++) {
        const el = document.getElementById(`step-${i}`);
        el.textContent = t.steps[i - 1];
        if (i < active) {
          el.className = 'py-1 rounded-lg bg-emerald-100 text-emerald-800 transition';
        } else if (i === active) {
          el.className = 'py-1 rounded-lg bg-[#0F2942] text-white transition';
        } else {
          el.className = 'py-1 rounded-lg bg-white text-slate-400 transition';
        }
      }
    }

    function renderStageContent() {
      const container = document.getElementById('stageContent');
      const micContainer = document.getElementById('micContainer');
      const t = I18N[state.lang];

      // Update user chip in status bar
      const userChip = document.getElementById('activeUserChip');
      if (state.currentUser) {
        userChip.classList.remove('hidden');
        userChip.textContent = `👤 ${state.currentUser.name}${state.currentUser.village ? ' (' + state.currentUser.village + ')' : ''}`;
      } else {
        userChip.classList.add('hidden');
      }

      micContainer.classList.remove('hidden');

      if (state.stage === 'WELCOME') {
        container.innerHTML = `
          <div class="grid grid-cols-2 gap-3 my-2">
            <button id="btnNewUser" type="button" class="p-4 rounded-2xl bg-orange-50 hover:bg-orange-100 border-2 border-orange-200 flex flex-col items-center gap-2 text-center transition">
              <span class="text-3xl">🆕</span>
              <span class="text-base font-extrabold text-orange-950">${t.newUserBtn}</span>
            </button>
            <button id="btnReturningUser" type="button" class="p-4 rounded-2xl bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 flex flex-col items-center gap-2 text-center transition">
              <span class="text-3xl">👤</span>
              <span class="text-base font-extrabold text-blue-950">${t.returningUserBtn}</span>
            </button>
          </div>
        `;
        document.getElementById('btnNewUser').addEventListener('click', () => {
          state.stage = 'SIGNUP_NAME';
          setAssistantMessage(I18N[state.lang].askName);
          renderApp();
        });
        document.getElementById('btnReturningUser').addEventListener('click', () => {
          state.stage = 'LOGIN_LISTEN';
          setAssistantMessage(
            state.lang === 'hi' ? 'कृपया अपना नाम और 4 अंकों का पिन बोलिए।' : 'Please say your name and 4-digit PIN.'
          );
          renderApp();
        });
        return;
      }

      if (['SIGNUP_NAME', 'SIGNUP_PIN', 'SIGNUP_VILLAGE', 'LOGIN_LISTEN', 'LOGIN_PIN'].includes(state.stage)) {
        const iconMap = {
          SIGNUP_NAME: '🪪',
          SIGNUP_PIN: '🔢',
          SIGNUP_VILLAGE: '🏡',
          LOGIN_LISTEN: '🔑',
          LOGIN_PIN: '🔢'
        };
        const labelMap = {
          SIGNUP_NAME: state.lang === 'hi' ? 'अपना नाम बोलें' : 'Speak Your Name',
          SIGNUP_PIN: state.lang === 'hi' ? '4 अंकों का पिन बोलें' : 'Speak 4-Digit PIN',
          SIGNUP_VILLAGE: state.lang === 'hi' ? 'अपने गाँव का नाम बोलें' : 'Speak Village Name',
          LOGIN_LISTEN: state.lang === 'hi' ? 'नाम और पिन बोलें' : 'Speak Name & PIN',
          LOGIN_PIN: state.lang === 'hi' ? 'अपना पिन बोलें' : 'Speak Your PIN'
        };
        container.innerHTML = `
          <div class="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-5 text-center">
            <div class="text-4xl mb-2">${iconMap[state.stage]}</div>
            <p class="text-lg font-extrabold text-slate-800">${labelMap[state.stage]}</p>
            ${state.tempSignup.name ? `<p class="text-sm font-semibold text-slate-500 mt-1">👤 ${state.tempSignup.name}</p>` : ''}
          </div>
        `;
        return;
      }

      if (state.stage === 'SIGNUP_PIN_CONFIRM') {
        const maskedDots = '● ● ● ●';
        container.innerHTML = `
          <div class="bg-orange-50 border-2 border-orange-200 rounded-2xl p-4 text-center space-y-3">
            <p class="text-2xl font-black tracking-[0.35em] text-orange-900">${maskedDots}</p>
            <div class="grid grid-cols-2 gap-3">
              <button id="pinYesBtn" type="button" class="py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow transition">✓ ${t.yesLabel}</button>
              <button id="pinNoBtn" type="button" class="py-3.5 rounded-xl bg-white hover:bg-red-50 text-red-700 border-2 border-red-200 font-extrabold text-base transition">✕ ${t.noLabel}</button>
            </div>
          </div>
        `;
        document.getElementById('pinYesBtn').addEventListener('click', () => finalizeSignupCheck());
        document.getElementById('pinNoBtn').addEventListener('click', () => {
          state.tempSignup.pin = '';
          state.stage = 'SIGNUP_PIN';
          setAssistantMessage(I18N[state.lang].askPinNew(state.tempSignup.name));
          renderApp();
        });
        return;
      }

      if (state.stage === 'BOOKING_LISTEN') {
        container.innerHTML = `
          <div class="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div class="flex-1 bg-white rounded-xl p-3 border border-slate-200 text-center">
                <span class="text-[11px] font-bold uppercase text-slate-400 block">FROM</span>
                <span class="text-lg font-extrabold text-[#0F2942]">${state.booking.from ? state.booking.from.code : '---'}</span>
                <span class="text-xs text-slate-600 block truncate">${state.booking.from ? getStationLabel(state.booking.from) : 'Speak station'}</span>
              </div>
              <span class="text-xl font-black text-orange-500">➔</span>
              <div class="flex-1 bg-white rounded-xl p-3 border border-slate-200 text-center">
                <span class="text-[11px] font-bold uppercase text-slate-400 block">TO</span>
                <span class="text-lg font-extrabold text-[#0F2942]">${state.booking.to ? state.booking.to.code : '---'}</span>
                <span class="text-xs text-slate-600 block truncate">${state.booking.to ? getStationLabel(state.booking.to) : 'Speak station'}</span>
              </div>
            </div>
            <div class="text-center text-xs font-semibold text-slate-500">
              🚂 ${state.network === 'offline' ? 'Offline station matching active' : 'Cached offline station directory ready'}
            </div>
          </div>
        `;
        return;
      }

      if (state.stage === 'FUZZY_CONFIRM') {
        const item = state.fuzzyQueue[0];
        const st = item ? item.candidate : null;
        container.innerHTML = `
          <div class="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 text-center space-y-3">
            <span class="inline-block px-3 py-1 rounded-full bg-amber-200 text-amber-950 text-xs font-extrabold uppercase">Station Check</span>
            <div>
              <p class="text-2xl font-black text-slate-900">${st ? getStationLabel(st) : ''}</p>
              <p class="text-sm font-bold text-slate-600">${st ? `${st.name} (${st.code})` : ''}</p>
            </div>
            <div class="grid grid-cols-2 gap-3 pt-1">
              <button id="fuzzyYesBtn" type="button" class="py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow transition">✓ ${t.yesLabel}</button>
              <button id="fuzzyNoBtn" type="button" class="py-3.5 rounded-xl bg-white hover:bg-red-50 text-red-700 border-2 border-red-200 font-extrabold text-base transition">✕ ${t.noLabel}</button>
            </div>
          </div>
        `;
        document.getElementById('fuzzyYesBtn').addEventListener('click', () => handleVoiceInput(state.lang === 'hi' ? 'हाँ' : 'Yes'));
        document.getElementById('fuzzyNoBtn').addEventListener('click', () => handleVoiceInput(state.lang === 'hi' ? 'नहीं' : 'No'));
        return;
      }

      if (state.stage === 'BOOKING_CONFIRM') {
        const b = state.booking;
        container.innerHTML = `
          <div class="bg-white border-2 border-[#0F2942] rounded-2xl p-4 shadow-md space-y-3">
            <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <div>
                <span class="text-2xl font-black text-[#0F2942]">${b.from.code}</span>
                <span class="block text-xs font-bold text-slate-600">${getStationLabel(b.from)}</span>
              </div>
              <div class="text-center">
                <span class="text-orange-500 text-xl font-black">━━➔</span>
                <span class="block text-[11px] font-bold text-slate-400">${b.distanceKm} km • II ORD</span>
              </div>
              <div class="text-right">
                <span class="text-2xl font-black text-[#0F2942]">${b.to.code}</span>
                <span class="block text-xs font-bold text-slate-600">${getStationLabel(b.to)}</span>
              </div>
            </div>

            <div class="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2">
              <span class="text-sm font-bold text-slate-700">👥 Passengers</span>
              <div class="flex items-center gap-3">
                <button id="paxMinus" type="button" class="w-9 h-9 rounded-full bg-white border-2 border-slate-300 text-lg font-black text-slate-800 hover:bg-slate-100">−</button>
                <span class="text-xl font-black text-[#0F2942] w-6 text-center">${b.passengers}</span>
                <button id="paxPlus" type="button" class="w-9 h-9 rounded-full bg-white border-2 border-slate-300 text-lg font-black text-slate-800 hover:bg-slate-100">+</button>
              </div>
            </div>

            <div class="flex items-center justify-between bg-emerald-50 rounded-xl px-4 py-2.5 border border-emerald-200">
              <span class="text-sm font-bold text-emerald-900">Total General Fare</span>
              <span class="text-2xl font-black text-emerald-800">₹${b.totalFare}</span>
            </div>

            <div class="grid grid-cols-2 gap-3 pt-1">
              <button id="confirmYesBtn" type="button" class="py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow transition">✓ ${t.yesLabel}</button>
              <button id="confirmNoBtn" type="button" class="py-3.5 rounded-xl bg-white hover:bg-red-50 text-red-700 border-2 border-red-200 font-extrabold text-base transition">✕ ${t.noLabel}</button>
            </div>
          </div>
        `;
        document.getElementById('paxMinus').addEventListener('click', () => updatePassengers(b.passengers - 1));
        document.getElementById('paxPlus').addEventListener('click', () => updatePassengers(b.passengers + 1));
        document.getElementById('confirmYesBtn').addEventListener('click', () => confirmBookingAndUnlockPayment());
        document.getElementById('confirmNoBtn').addEventListener('click', () => {
          resetBookingDraft();
          state.stage = 'BOOKING_LISTEN';
          setAssistantMessage(I18N[state.lang].askJourney);
          renderApp();
        });
        return;
      }

      if (state.stage === 'PAYMENT') {
        const b = state.booking;
        const isProcessing = b.paymentStatus === 'PROCESSING';
        const isQueued = b.paymentStatus === 'QUEUED_OFFLINE';
        const tokenMask = state.currentUser ? state.currentUser.paymentToken : 'UPI-TOK-****7291';

        container.innerHTML = `
          <div class="bg-white border-2 border-emerald-600 rounded-2xl p-4 shadow-md space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-extrabold uppercase tracking-wider text-emerald-700">✓ Voice Confirmed</span>
              <span class="text-xs font-bold text-slate-500">${b.from.code} ➔ ${b.to.code} (${b.passengers})</span>
            </div>
            <div class="flex items-center justify-between bg-slate-50 rounded-xl p-3 border border-slate-200">
              <div>
                <span class="text-xs text-slate-500 block">Safe Tokenized UPI</span>
                <span class="text-sm font-extrabold text-slate-800">${tokenMask}</span>
              </div>
              <span class="text-2xl font-black text-[#0F2942]">₹${b.totalFare}</span>
            </div>
            <button id="payNowBtn" type="button"
              class="w-full py-4 rounded-2xl ${isProcessing ? 'bg-slate-400' : 'bg-emerald-600 hover:bg-emerald-700'} text-white font-extrabold text-lg shadow-lg transition flex items-center justify-center gap-2">
              ${isProcessing ? '⏳ Processing Safely...' : (isQueued ? '⏳ Waiting for Network...' : '🔒 ' + t.payBtn(b.totalFare))}
            </button>
            <button id="testDoublePayBtn" type="button" class="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition">
              Test Retry / Double-Tap Guard
            </button>
          </div>
        `;
        document.getElementById('payNowBtn').addEventListener('click', () => initiateSafePayment());
        document.getElementById('testDoublePayBtn').addEventListener('click', () => initiateSafePayment());
        return;
      }

      if (state.stage === 'TICKET_SHOWN') {
        const b = state.booking;
        micContainer.classList.add('hidden');
        const timeStr = b.bookedAt ? b.bookedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
        const dateStr = b.bookedAt ? b.bookedAt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '';

        container.innerHTML = `
          <div class="bg-emerald-700 rounded-3xl p-1.5 shadow-xl">
            <div class="bg-white rounded-[1.35rem] overflow-hidden">
              <div class="bg-emerald-600 text-white px-4 py-3 flex items-center justify-between">
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider opacity-90">INDIAN RAILWAYS • UTS GENERAL</span>
                  <h3 class="text-lg font-black leading-tight">HAPPY JOURNEY TICKET</h3>
                </div>
                <span class="px-2.5 py-1 rounded-lg bg-white text-emerald-800 text-xs font-black">PAID ₹${b.totalFare}</span>
              </div>

              <div class="p-4 space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <span class="text-3xl font-black text-[#0F2942] block leading-none">${b.from.code}</span>
                    <span class="text-sm font-extrabold text-slate-700">${getStationLabel(b.from)}</span>
                  </div>
                  <span class="text-2xl font-black text-orange-500">➔</span>
                  <div class="text-right">
                    <span class="text-3xl font-black text-[#0F2942] block leading-none">${b.to.code}</span>
                    <span class="text-sm font-extrabold text-slate-700">${getStationLabel(b.to)}</span>
                  </div>
                </div>

                <div class="grid grid-cols-3 gap-2 bg-slate-50 rounded-xl p-3 border border-slate-200 text-center">
                  <div>
                    <span class="text-[10px] font-bold text-slate-500 uppercase block">Passengers</span>
                    <span class="text-xl font-black text-slate-900">${b.passengers}</span>
                  </div>
                  <div>
                    <span class="text-[10px] font-bold text-slate-500 uppercase block">Class</span>
                    <span class="text-xl font-black text-slate-900">II ORD</span>
                  </div>
                  <div>
                    <span class="text-[10px] font-bold text-slate-500 uppercase block">Valid</span>
                    <span class="text-lg font-black text-emerald-700">3 Hrs</span>
                  </div>
                </div>

                <div class="flex items-center justify-between gap-3 pt-1">
                  <div class="text-xs space-y-1">
                    <p class="font-extrabold text-slate-800">Ticket: <span class="font-mono text-[#0F2942]">${b.ticketNo}</span></p>
                    <p class="text-slate-600 font-semibold">${dateStr} • ${timeStr}</p>
                    <p class="text-slate-600 font-semibold">Passenger: ${state.currentUser ? state.currentUser.name : 'Guest'}</p>
                  </div>
                  <!-- Deterministic Vector QR Graphic -->
                  <svg class="w-16 h-16 shrink-0 border border-slate-200 rounded-lg p-1 bg-white" viewBox="0 0 21 21" fill="#0F2942" aria-label="Ticket QR Code">
                    <rect x="0" y="0" width="7" height="7"/><rect x="1" y="1" width="5" height="5" fill="#fff"/><rect x="2" y="2" width="3" height="3"/>
                    <rect x="14" y="0" width="7" height="7"/><rect x="15" y="1" width="5" height="5" fill="#fff"/><rect x="16" y="2" width="3" height="3"/>
                    <rect x="0" y="14" width="7" height="7"/><rect x="1" y="15" width="5" height="5" fill="#fff"/><rect x="2" y="16" width="3" height="3"/>
                    <rect x="9" y="1" width="2" height="2"/><rect x="11" y="3" width="2" height="3"/><rect x="8" y="6" width="3" height="2"/>
                    <rect x="2" y="9" width="3" height="2"/><rect x="7" y="9" width="4" height="3"/><rect x="13" y="9" width="2" height="4"/>
                    <rect x="17" y="10" width="3" height="2"/><rect x="9" y="14" width="3" height="2"/><rect x="14" y="15" width="2" height="4"/>
                    <rect x="17" y="14" width="4" height="3"/><rect x="10" y="18" width="3" height="3"/><rect x="18" y="18" width="3" height="3"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3 mt-4">
            <button id="speakTicketBtn" type="button" class="py-3.5 rounded-2xl bg-orange-100 hover:bg-orange-200 text-orange-950 font-extrabold text-sm transition">
              🔊 Speak Ticket
            </button>
            <button id="bookAnotherBtn" type="button" class="py-3.5 rounded-2xl bg-[#0F2942] hover:bg-slate-800 text-white font-extrabold text-sm transition">
              + ${t.bookAnother}
            </button>
          </div>
        `;
        document.getElementById('speakTicketBtn').addEventListener('click', () => speakTicketSummary());
        document.getElementById('bookAnotherBtn').addEventListener('click', () => startNewBooking());
      }
    }

    function renderDemoChips() {
      const box = document.getElementById('demoChips');
      let chips = [];

      if (state.stage === 'WELCOME' || state.stage === 'LOGIN_LISTEN') {
        chips = [
          { label: 'Returning: "Ramesh 1234"', text: 'Ramesh 1234' },
          { label: 'New User (HI): "मेरा नाम सुनीता है"', text: 'मेरा नाम सुनीता है' },
          { label: 'New User (EN): "My name is Kiran"', text: 'My name is Kiran' },
          { label: 'Duplicate Test: "Ramesh"', text: 'Ramesh' }
        ];
      } else if (state.stage === 'SIGNUP_NAME') {
        chips = [
          { label: '"मेरा नाम सुनीता है"', text: 'मेरा नाम सुनीता है' },
          { label: '"Ramesh" (Duplicate Test)', text: 'Ramesh' },
          { label: '"My name is Ajay"', text: 'My name is Ajay' }
        ];
      } else if (state.stage === 'SIGNUP_PIN' || state.stage === 'LOGIN_PIN') {
        chips = [
          { label: '"4 2 7 9"', text: '4279' },
          { label: '"1 2 3 4" (Tiebreaker Test)', text: '1234' },
          { label: '"पांच आठ दो एक"', text: 'पांच आठ दो एक' }
        ];
      } else if (state.stage === 'SIGNUP_PIN_CONFIRM' || state.stage === 'FUZZY_CONFIRM' || state.stage === 'BOOKING_CONFIRM') {
        chips = [
          { label: 'HI: "हाँ, सही है"', text: 'हाँ, सही है' },
          { label: 'EN: "Yes"', text: 'Yes' },
          { label: 'MR: "हो"', text: 'हो' },
          { label: 'TE: "అవును"', text: 'అవును' },
          { label: 'TA: "ஆம்"', text: 'ஆம்' },
          { label: 'KN: "ಹೌದು"', text: 'ಹೌದು' },
          { label: 'No / Change', text: 'No' }
        ];
      } else if (state.stage === 'SIGNUP_VILLAGE') {
        chips = [
          { label: 'Village: "रामपुर"', text: 'रामपुर' },
          { label: 'Village: "Safedabad"', text: 'Safedabad' }
        ];
      } else if (state.stage === 'BOOKING_LISTEN') {
        chips = [
          { label: 'HI: "मुझे बाराबंकी से लखनऊ जाना है"', text: 'मुझे बाराबंकी से लखनऊ जाना है' },
          { label: 'Fuzzy Accent: "Barabnki to Laknau 2"', text: 'Barabnki to Laknau for 2 people' },
          { label: 'EN: "Barabanki to Varanasi 3 tickets"', text: 'I want to go from Barabanki to Varanasi for 3 people' },
          { label: 'MR: "मला पुण्यावरून मुंबईला जायचे आहे"', text: 'मला पुण्यावरून मुंबईला जायचे आहे' },
          { label: 'TE: "నేను హైదరాబాద్ నుండి విజయవాడ వెళ్ళాలి"', text: 'నేను హైదరాబాద్ నుండి విజయవాడ వెళ్ళాలి' },
          { label: 'TA: "நான் சென்னையில் இருந்து மதுரை செல்ல வேண்டும்"', text: 'நான் சென்னையில் இருந்து மதுரை செல்ல வேண்டும்' },
          { label: 'KN: "ನಾನು ಬೆಂಗಳೂರಿನಿಂದ ಮೈಸೂರಿಗೆ ಹೋಗಬೇಕು"', text: 'ನಾನು ಬೆಂಗಳೂರಿನಿಂದ ಮೈಸೂರಿಗೆ ಹೋಗಬೇಕು' }
        ];
      } else if (state.stage === 'PAYMENT') {
        chips = [
          { label: 'HI: "पैसे दें"', text: 'पैसे दें' },
          { label: 'EN: "Pay now"', text: 'Pay now' }
        ];
      } else if (state.stage === 'TICKET_SHOWN') {
        chips = [
          { label: '"Book another ticket"', text: 'Book another ticket' }
        ];
      }

      box.innerHTML = '';
      chips.forEach(c => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-left text-xs font-semibold px-3 py-2 rounded-xl bg-slate-100 hover:bg-orange-100 hover:text-orange-950 text-slate-800 border border-slate-200 transition';
        btn.textContent = c.label;
        btn.addEventListener('click', () => handleVoiceInput(c.text));
        box.appendChild(btn);
      });
    }

    function renderApp() {
      renderSteps();
      renderStageContent();
      renderDemoChips();
      updateMicUI();
    }

    // =========================================================================
    // 11. EVENT LISTENERS & INITIALIZATION
    // =========================================================================
    document.getElementById('micBtn').addEventListener('click', startLiveMic);

    document.getElementById('replaySpeechBtn').addEventListener('click', () => {
      if (state.lastAssistantText) speakText(state.lastAssistantText);
    });

    document.getElementById('toggleSoundBtn').addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      document.getElementById('soundIcon').textContent = state.soundOn ? '🔊' : '🔇';
      document.getElementById('soundLabel').textContent = state.soundOn ? 'Voice On' : 'Muted';
      if (!state.soundOn && 'speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
    });

    document.getElementById('langSelect').addEventListener('change', (e) => {
      state.lang = e.target.value;
      const t = I18N[state.lang];
      if (state.stage === 'WELCOME') {
        setAssistantMessage(t.welcomeTitle, t.welcomeSub, true);
      } else if (state.stage === 'BOOKING_LISTEN') {
        setAssistantMessage(t.askJourney, '', true);
      }
      if (state.network === 'offline') {
        document.getElementById('networkBannerText').textContent = t.weakNetwork;
        document.getElementById('networkBannerSub').textContent = t.weakNetworkSub;
      }
      renderApp();
    });

    document.getElementById('customVoiceForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('customVoiceInput');
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      handleVoiceInput(val);
    });

    document.getElementById('net4gBtn').addEventListener('click', () => setNetworkMode('4g'));
    document.getElementById('net2gBtn').addEventListener('click', () => setNetworkMode('2g'));
    document.getElementById('netOffBtn').addEventListener('click', () => setNetworkMode('offline'));

    document.getElementById('resetDemoBtn').addEventListener('click', () => {
      clearAllTimers();
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      state.currentUser = null;
      state.stage = 'WELCOME';
      state.tempSignup = { name: '', pin: '', village: '' };
      state.tempLoginName = '';
      resetBookingDraft();
      setNetworkMode('4g');
      document.getElementById('heardBox').classList.add('hidden');
      const t = I18N[state.lang];
      setAssistantMessage(t.welcomeTitle, t.welcomeSub, false);
      renderApp();
    });

    
    // =========================================================================
    // BACKEND API SYNC (Used when running via `docker compose up` / server.py)
    // =========================================================================
    async function syncBackend(path, payload) {
      if (state.network === 'offline') return null;
      try {
        const res = await fetch(path, {
          method: payload ? 'POST' : 'GET',
          headers: payload ? { 'Content-Type': 'application/json' } : {},
          body: payload ? JSON.stringify(payload) : undefined
        });
        if (!res.ok) return { errorStatus: res.status, data: await res.json().catch(() => ({})) };
        return await res.json();
      } catch (e) {
        return null; // Graceful fallback to offline local state
      }
    }

    // Boot App
    (function init() {
      const t = I18N[state.lang];
      setAssistantMessage(t.welcomeTitle, t.welcomeSub, false);
      renderApp();
      syncBackend('/api/health').then(r => { if (r && r.status === 'ok') { const el = document.getElementById('statCache'); if (el) el.textContent = r.cached_stations + ' stations (API + Offline)'; } });
    })();
