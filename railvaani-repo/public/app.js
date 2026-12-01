// =========================================================================
    // 1. OFFLINE CACHED STATION DIRECTORY (Indian Railways Codes & Aliases)
    // =========================================================================
    const STATIONS = [
      { code: 'BBK', name: 'Barabanki Jn', kmFromBBK: 0, local: { hi: 'बाराबंकी', en: 'Barabanki', mr: 'बाराबंकी', te: 'బారాబంకి', ta: 'பாரபங்கி', kn: 'ಬಾರಾಬಂಕಿ', ml: 'ബാരാബങ്കി' }, aliases: ['barabanki', 'barabanki jn', 'barabnki', 'barbanki', 'barabanki junction', 'bbk', 'बाराबंकी', 'बारबंकी'] },
      { code: 'LKO', name: 'Lucknow', kmFromBBK: 28, local: { hi: 'लखनऊ', en: 'Lucknow', mr: 'लखनऊ', te: 'లక్నో', ta: 'லக்னோ', kn: 'ಲಕ್ನೋ', ml: 'ലഖ്നൗ' }, aliases: ['lucknow', 'laknau', 'luknow', 'lakhnau', 'charbagh', 'lko', 'लखनऊ', 'लखनउ', 'లక్నో', 'லக்னோ', 'ಲಕ್ನೋ', 'ലഖ്നൗ'] },
      { code: 'AY', name: 'Ayodhya Dham', kmFromBBK: 99, local: { hi: 'अयोध्या धाम', en: 'Ayodhya Dham', mr: 'अयोध्या', te: 'అయోధ్య', ta: 'அயோத்தி', kn: 'ಅಯೋಧ್ಯೆ', ml: 'അയോധ്യ' }, aliases: ['ayodhya', 'ayodhya dham', 'faizabad', 'ayodya', 'ay', 'अयोध्या', 'अयोध्या धाम', 'फैजाबाद'] },
      { code: 'CNB', name: 'Kanpur Central', kmFromBBK: 98, local: { hi: 'कानपुर सेंट्रल', en: 'Kanpur Central', mr: 'कानपूर', te: 'కాన్పూర్', ta: 'கான்பூர்', kn: 'ಕಾನ್ಪುರ', ml: 'കാൺപൂർ' }, aliases: ['kanpur', 'kanpur central', 'kanpor', 'kaanpur', 'cnb', 'कानपुर', 'कानपूर'] },
      { code: 'GD', name: 'Gonda Jn', kmFromBBK: 108, local: { hi: 'गोंडा', en: 'Gonda', mr: 'गोंडा', te: 'గోండా', ta: 'கோண்டா', kn: 'ಗೊಂಡಾ', ml: 'ഗോണ്ട' }, aliases: ['gonda', 'gonda jn', 'goda', 'gd', 'गोंडा'] },
      { code: 'PRYJ', name: 'Prayagraj Jn', kmFromBBK: 178, local: { hi: 'प्रयागराज', en: 'Prayagraj', mr: 'प्रयागराज', te: 'ప్రయాగ్‌రాజ్', ta: 'பிரயாக்ராஜ்', kn: 'ಪ್ರಯಾಗ್‌ರಾಜ್', ml: 'പ്രയാഗ്‌രാജ്' }, aliases: ['prayagraj', 'allahabad', 'ilahabad', 'prayag', 'pryj', 'ald', 'प्रयागराज', 'इलाहाबाद'] },
      { code: 'GKP', name: 'Gorakhpur Jn', kmFromBBK: 242, local: { hi: 'गोरखपुर', en: 'Gorakhpur', mr: 'गोरखपूर', te: 'గోరఖ్‌పూర్', ta: 'கோரக்பூர்', kn: 'ಗೋರಖ್‌ಪುರ', ml: 'ഗൊരഖ്പൂർ' }, aliases: ['gorakhpur', 'gorakpur', 'gorkhpur', 'gkp', 'गोरखपुर'] },
      { code: 'BSB', name: 'Varanasi Jn', kmFromBBK: 254, local: { hi: 'वाराणसी', en: 'Varanasi', mr: 'वाराणसी', te: 'వారణాసి', ta: 'வாரணாசி', kn: 'ವಾರಣಾಸಿ', ml: 'വാരണാസി' }, aliases: ['varanasi', 'banaras', 'benaras', 'varanashi', 'kashi', 'bsb', 'वाराणसी', 'बनारस', 'काशी'] },
      { code: 'DDU', name: 'Pt. DDU Jn', kmFromBBK: 267, local: { hi: 'दीनदयाल उपाध्याय नगर', en: 'Pt. DDU Jn', mr: 'मुघलसराय', te: 'ముఘల్‌సరాయ్', ta: 'முகல்சராய்', kn: 'ಮುಘಲ್‌ಸರಾಯ್', ml: 'മുഗൾസരായ്' }, aliases: ['ddu', 'mughalsarai', 'mugalsarai', 'deen dayal upadhyaya', 'मुगलसराय', 'दीनदयाल'] },
      { code: 'NDLS', name: 'New Delhi', kmFromBBK: 418, local: { hi: 'नई दिल्ली', en: 'New Delhi', mr: 'नवी दिल्ली', te: 'న్యూఢిల్లీ', ta: 'புது தில்லி', kn: 'ನವದೆಹಲಿ', ml: 'ന്യൂഡൽഹി' }, aliases: ['new delhi', 'delhi', 'dilli', 'ndls', 'नई दिल्ली', 'दिल्ली', 'नवी दिल्ली', 'న్యూఢిల్లీ', 'தில்லி', 'ದೆಹಲಿ', 'ഡൽഹി'] },
      { code: 'PNBE', name: 'Patna Jn', kmFromBBK: 440, local: { hi: 'पटना', en: 'Patna', mr: 'पाटणा', te: 'పాట్నా', ta: 'பாட்னா', kn: 'ಪಾಟ್ನಾ', ml: 'പട്ന' }, aliases: ['patna', 'patna jn', 'patana', 'pnbe', 'पटना', 'पाटणा'] },
      { code: 'HWH', name: 'Howrah Jn', kmFromBBK: 890, local: { hi: 'हावड़ा', en: 'Howrah', mr: 'हावडा', te: 'హౌరా', ta: 'ஹவுரா', kn: 'ಹೌರಾ', ml: 'ഹൗറ' }, aliases: ['howrah', 'kolkata', 'calcutta', 'hawrah', 'hwh', 'हावड़ा', 'कोलकाता'] },
      { code: 'CSMT', name: 'Mumbai CSMT', kmFromBBK: 1380, local: { hi: 'मुंबई', en: 'Mumbai CSMT', mr: 'मुंबई', te: 'ముంబై', ta: 'மும்பை', kn: 'ಮುಂಬೈ', ml: 'മുംബൈ' }, aliases: ['mumbai', 'mumbai csmt', 'bombay', 'csmt', 'cst', 'मुंबई', 'मुंबईला', 'मुंबईपासून', 'बंबई', 'ముంబై', 'மும்பை', 'ಮುಂಬೈ', 'മുംബൈ'] },
      { code: 'PUNE', name: 'Pune Jn', kmFromBBK: 1290, local: { hi: 'पुणे', en: 'Pune', mr: 'पुणे', te: 'పూణే', ta: 'புனே', kn: 'ಪುಣೆ', ml: 'പൂനെ' }, aliases: ['pune', 'poona', 'puna', 'पुणे', 'पुण्यावरून', 'पुण्याहून', 'पुण्याला', 'पूनम'] },
      { code: 'NGP', name: 'Nagpur Jn', kmFromBBK: 820, local: { hi: 'नागपुर', en: 'Nagpur', mr: 'नागपूर', te: 'నాగ్‌పూర్', ta: 'நாக்பூர்', kn: 'ನಾಗ್ಪುರ', ml: 'നാഗ്പൂർ' }, aliases: ['nagpur', 'nagpoor', 'ngp', 'नागपुर', 'नागपूर', 'नागपूरला'] },
      { code: 'HYB', name: 'Hyderabad Deccan', kmFromBBK: 1260, local: { hi: 'हैदराबाद', en: 'Hyderabad', mr: 'हैदराबाद', te: 'హైదరాబాద్', ta: 'ஹைதராபாத்', kn: 'ಹೈದರಾಬಾದ್', ml: 'ഹൈദരാബാദ്' }, aliases: ['hyderabad', 'haidrabad', 'secunderabad', 'hyb', 'sc', 'हैदराबाद', 'హైదరాబాద్', 'హైదరాబాదు'] },
      { code: 'BZA', name: 'Vijayawada Jn', kmFromBBK: 1410, local: { hi: 'विजयवाड़ा', en: 'Vijayawada', mr: 'विजयवाडा', te: 'విజయవాడ', ta: 'விஜயவாடா', kn: 'ವಿಜಯವಾಡ', ml: 'വിജയവാഡ' }, aliases: ['vijayawada', 'vijaywada', 'bezawada', 'bza', 'विजयवाड़ा', 'విజయవాడ'] },
      { code: 'MAS', name: 'Chennai Central', kmFromBBK: 1890, local: { hi: 'चेन्नई', en: 'Chennai Central', mr: 'चेन्नई', te: 'చెన్నై', ta: 'சென்னை', kn: 'ಚೆನ್ನೈ', ml: 'ചെന്നൈ' }, aliases: ['chennai', 'chenai', 'madras', 'mas', 'चेन्नई', 'சென்னை', 'சென்னையில்', 'சென்னைக்கு'] },
      { code: 'MDU', name: 'Madurai Jn', kmFromBBK: 2210, local: { hi: 'मदुरै', en: 'Madurai', mr: 'मदुराई', te: 'మదురై', ta: 'மதுரை', kn: 'ಮದುರೈ', ml: 'മധുര' }, aliases: ['madurai', 'madurai jn', 'madrai', 'mdu', 'मदुरै', 'மதுரை', 'மதுரைக்கு'] },
      { code: 'SBC', name: 'KSR Bengaluru', kmFromBBK: 1920, local: { hi: 'बेंगलुरु', en: 'Bengaluru', mr: 'बेंगळुरू', te: 'బెంగళూరు', ta: 'பெங்களூரு', kn: 'ಬೆಂಗಳೂರು', ml: 'ബെംഗളൂരു' }, aliases: ['bengaluru', 'bangalore', 'banglore', 'bengalooru', 'sbc', 'बेंगलुरु', 'बंगलोर', 'ಬೆಂಗಳೂರು', 'ಬೆಂಗಳೂರಿನಿಂದ', 'ಬೆಂಗಳೂರಿಗೆ'] },
      { code: 'MYS', name: 'Mysuru Jn', kmFromBBK: 2050, local: { hi: 'मैसूरु', en: 'Mysuru', mr: 'म्हैसूर', te: 'మైసూర్', ta: 'மைசூரு', kn: 'ಮೈಸೂರು', ml: 'മൈസൂരു' }, aliases: ['mysuru', 'mysore', 'maisur', 'mys', 'मैसूर', 'ಮೈಸೂರು', 'ಮೈಸೂರಿಗೆ'] },
      { code: 'ERS', name: 'Ernakulam Jn', kmFromBBK: 2350, local: { hi: 'एर्नाकुलम', en: 'Ernakulam (Kochi)', mr: 'एर्नाकुलम', te: 'ఎర్నాకుళం', ta: 'எர்ணாகுளம்', kn: 'ಎರ್ನಾಕುಲಂ', ml: 'എറണാകുളം' }, aliases: ['ernakulam', 'kochi', 'cochin', 'ers', 'എറണാകുളം', 'കൊച്ചി', 'എറണാകുളത്തു'] },
      { code: 'TVC', name: 'Thiruvananthapuram', kmFromBBK: 2560, local: { hi: 'तिरुवनंतपुरम', en: 'Thiruvananthapuram', mr: 'तिरुवनंतपुरम', te: 'తిరువనంతపురం', ta: 'திருவனந்தபுரம்', kn: 'ತಿರುವನಂತಪುರಂ', ml: 'തിരുവനന്തപുരം' }, aliases: ['thiruvananthapuram', 'trivandrum', 'tvc', 'തിരുവനന്തപുരം', 'തിരുവനന്തപുരത്തേക്ക്'] }
    ];

    const ROUTE_DISTANCES = {
      'BBK-LKO': 28, 'BBK-AY': 99, 'BBK-CNB': 98, 'BBK-GD': 108, 'BBK-PRYJ': 178,
      'BBK-GKP': 242, 'BBK-BSB': 254, 'BBK-DDU': 267, 'BBK-NDLS': 418, 'BBK-PNBE': 440,
      'PUNE-CSMT': 192, 'PUNE-NGP': 790, 'HYB-BZA': 351, 'MAS-MDU': 497, 'SBC-MYS': 139,
      'ERS-TVC': 205, 'LKO-CNB': 72, 'LKO-BSB': 283, 'LKO-NDLS': 506, 'LKO-AY': 128, 'CNB-NDLS': 440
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

    function calculateOrdinaryFare(distanceKm, passengers) {
      let perPerson = 10;
      if (distanceKm <= 45) perPerson = 10;
      else if (distanceKm <= 75) perPerson = 20;
      else if (distanceKm <= 115) perPerson = 25;
      else if (distanceKm <= 160) perPerson = 35;
      else if (distanceKm <= 215) perPerson = 45;
      else if (distanceKm <= 300) perPerson = 55;
      else if (distanceKm <= 450) perPerson = 95;
      else if (distanceKm <= 750) perPerson = 135;
      else if (distanceKm <= 1250) perPerson = 210;
      else perPerson = 290;
      return { perPerson, total: perPerson * passengers };
    }

    // =========================================================================
    // 2. COMPLETE MULTILINGUAL PHRASEBOOK (ALL UI LABELS + TTS IN 7 LANGUAGES)
    // =========================================================================
    const I18N = {
      hi: {
        langName: 'हिन्दी', speechCode: 'hi-IN',
        steps: ['1. लॉगिन', '2. यात्रा', '3. पुष्टि', '4. टिकट'],
        tapToSpeak: 'बोलने के लिए माइक दबाएं', listening: 'सुन रहा हूँ... अब बोलिए',
        welcomeTitle: 'नमस्ते! रेलवाणी में आपका स्वागत है।',
        welcomeSub: 'नए खाते के लिए अपना नाम बोलें, या पुराने खाते के लिए नाम और पिन बोलें।',
        askName: 'कृपया अपना नाम बोलिए।',
        askNameAndPin: 'कृपया अपना नाम और 4 अंकों का पिन बोलिए।',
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
        readyToPay: (total) => `धन्यवाद। अब ${total} रुपये का भुगतान करने के लिए पैसे दें बोलें या बटन दबाएं।`,
        ticketConfirmed: (from, to, pax, total) => `बधाई हो! आपका टिकट बुक हो गया है। ${from} से ${to}, ${pax} यात्री, ${total} रुपये। शुभ यात्रा!`,
        weakNetwork: 'नेटवर्क कमज़ोर है, कृपया थोड़ा इंतज़ार करें.',
        weakNetworkSub: 'आपकी बुकिंग सुरक्षित है। नेटवर्क आते ही आगे बढ़ेंगे।',
        networkRestored: 'नेटवर्क वापस आ गया है। आपकी बुकिंग आगे बढ़ रही है।',
        didntUnderstand: 'माफ़ कीजिए, मैं ठीक से सुन नहीं पाया। कृपया धीरे से दोबारा बोलिए।',
        duplicatePayBlocked: 'आपका भुगतान पहले से सुरक्षित है। दोबारा पैसे नहीं काटे जाएंगे।',
        yesLabel: 'हाँ, सही है', noLabel: 'नहीं, बदलें',
        newUserBtn: 'नया खाता बनाएं', returningUserBtn: 'पहले से खाता है',
        payBtn: (total) => `₹${total} सुरक्षित भुगतान करें`,
        bookAnother: 'नया टिकट बुक करें', youSaid: 'आपने बोला',
        replayBtn: '🔊 फिर से सुनें',
        stageLabels: { SIGNUP_NAME: 'अपना नाम बोलें', SIGNUP_PIN: '4 अंकों का पिन बोलें', SIGNUP_VILLAGE: 'गाँव का नाम बोलें', LOGIN_LISTEN: 'नाम और पिन बोलें', LOGIN_PIN: 'अपना पिन बोलें' },
        ui: {
          from: 'कहाँ से', to: 'कहाँ तक', speakStation: 'स्टेशन बोलें',
          offlineReady: 'ऑफ़लाइन स्टेशन सूची तैयार', offlineActive: 'ऑफ़लाइन स्टेशन मिलान चालू',
          stationCheck: 'स्टेशन जांच', passengers: 'यात्री', totalFare: 'कुल किराया',
          secondOrd: 'साधारण (II ORD)', voiceConfirmed: '✓ आवाज़ से पुष्टि हो गई',
          safeUpi: 'सुरक्षित टोकन UPI', processingPay: 'सुरक्षित भुगतान हो रहा है...',
          waitingNet: 'नेटवर्क का इंतज़ार है...', retryGuard: 'दोबारा भुगतान सुरक्षा जांचें',
          ticketHeader: 'भारतीय रेल • साधारण टिकट', ticketTitle: 'शुभ यात्रा टिकट',
          paid: 'भुगतान', classLabel: 'श्रेणी', validLabel: 'मान्य', validHrs: '3 घंटे',
          ticketNo: 'टिकट नंबर', passengerName: 'यात्री', speakTicket: '🔊 टिकट सुनें',
          micUnavailable: 'इस ब्राउज़र में माइक उपलब्ध नहीं है। दाईं ओर दिए बटन दबाकर जांचें।'
        }
      },
      mr: {
        langName: 'मराठी', speechCode: 'mr-IN',
        steps: ['1. लॉगिन', '2. प्रवास', '3. खात्री', '4. तिकीट'],
        tapToSpeak: 'बोलण्यासाठी माइक दाबा', listening: 'ऐकत आहे... आता बोला',
        welcomeTitle: 'नमस्कार! रेलवाणी मध्ये आपले स्वागत आहे.',
        welcomeSub: 'नवीन खात्यासाठी तुमचे नाव बोला, किंवा जुन्या खात्यासाठी नाव आणि पिन बोला.',
        askName: 'कृपया तुमचे नाव सांगा.',
        askNameAndPin: 'कृपया तुमचे नाव आणि ४ अंकी पिन बोला.',
        askPinNew: (name) => `धन्यवाद ${name}. आता तुमचा ४ अंकी पिन बोला.`,
        confirmPin: (pinSpoken) => `तुम्ही ${pinSpoken} बोललात का? खात्रीसाठी हो बोला.`,
        pinReminder: 'कृपया तुमचा पिन लक्षात ठेवा, तिकीट बुक करताना तो उपयोगी पडेल.',
        duplicatePin: (name) => `${name} आणि हा पिन आधीच आहे. कृपया तुमच्या गावाचे नाव सांगा.`,
        askReturningPin: (name) => `नमस्कार ${name}. कृपया तुमचा ४ अंकी पिन बोला.`,
        loginSuccess: (name) => `स्वागत आहे ${name}. तुम्हाला कुठून कुठे जायचे आहे?`,
        loginFailed: 'हे नाव आणि पिन सापडले नाही. कृपया पुन्हा बोला किंवा नवीन खाते बनवा.',
        askJourney: 'तुम्हाला कुठून कुठे जायचे आहे? उदाहरण: पुण्यावरून मुंबईला.',
        askDest: (from) => `${from} वरून तुम्हाला कोणत्या स्टेशनला जायचे आहे?`,
        askSource: (to) => `${to} ला जाण्यासाठी तुम्ही कोणत्या स्टेशनवरून बसणार?`,
        didYouMean: (station) => `तुम्हाला ${station} म्हणायचे आहे का? हो किंवा नाही बोला.`,
        confirmBooking: (from, to, pax, total) => `${from} ते ${to}, ${pax} प्रवासी, एकूण भाडे ${total} रुपये. हे बरोबर आहे का? पेमेंट आधी हो बोला.`,
        readyToPay: (total) => `धन्यवाद. ${total} रुपये भरण्यासाठी पेमेंट करा बोला किंवा बटण दाबा.`,
        ticketConfirmed: (from, to, pax, total) => `तुमचे तिकीट बुक झाले आहे! ${from} ते ${to}, ${pax} प्रवासी, ${total} रुपये. शुभ प्रवास!`,
        weakNetwork: 'नेटवर्क कमकुवत आहे, कृपया थोडा वेळ थांबा.',
        weakNetworkSub: 'तुमची बुकिंग सुरक्षित आहे. नेटवर्क आल्यावर पुढे सुरू होईल.',
        networkRestored: 'नेटवर्क परत आले आहे. बुकिंग पुढे सुरू होत आहे.',
        didntUnderstand: 'माफ करा, नीट ऐकू आले नाही. कृपया पुन्हा हळू बोला.',
        duplicatePayBlocked: 'तुमचे पेमेंट सुरक्षित आहे. दोनदा पैसे कापले जाणार नाहीत.',
        yesLabel: 'हो, बरोबर आहे', noLabel: 'नाही, बदला',
        newUserBtn: 'नवीन खाते बनवा', returningUserBtn: 'जुने खाते आहे',
        payBtn: (total) => `₹${total} सुरक्षित पेमेंट करा`,
        bookAnother: 'नवीन तिकीट बुक करा', youSaid: 'तुम्ही बोललात',
        replayBtn: '🔊 पुन्हा ऐका',
        stageLabels: { SIGNUP_NAME: 'तुमचे नाव बोला', SIGNUP_PIN: '४ अंकी पिन बोला', SIGNUP_VILLAGE: 'गावाचे नाव बोला', LOGIN_LISTEN: 'नाव आणि पिन बोला', LOGIN_PIN: 'तुमचा पिन बोला' },
        ui: {
          from: 'कुठून', to: 'कुठे', speakStation: 'स्टेशन बोला',
          offlineReady: 'ऑफलाइन स्टेशन यादी तयार', offlineActive: 'ऑफलाइन स्टेशन जुळणी सुरू',
          stationCheck: 'स्टेशन तपासणी', passengers: 'प्रवासी', totalFare: 'एकूण भाडे',
          secondOrd: 'साधारण (II ORD)', voiceConfirmed: '✓ आवाजाने खात्री झाली',
          safeUpi: 'सुरक्षित टोकन UPI', processingPay: 'सुरक्षित पेमेंट होत आहे...',
          waitingNet: 'नेटवर्कची प्रतीक्षा...', retryGuard: 'दुहेरी पेमेंट संरक्षण तपासा',
          ticketHeader: 'भारतीय रेल्वे • साधारण तिकीट', ticketTitle: 'शुभ प्रवास तिकीट',
          paid: 'भरले', classLabel: 'दर्जा', validLabel: 'वैधता', validHrs: '३ तास',
          ticketNo: 'तिकीट क्र.', passengerName: 'प्रवासी', speakTicket: '🔊 तिकीट ऐका',
          micUnavailable: 'या ब्राउझरमध्ये माइक उपलब्ध नाही. उजवीकडील बटणे वापरून तपासा.'
        }
      },
      te: {
        langName: 'తెలుగు', speechCode: 'te-IN',
        steps: ['1. లాగిన్', '2. ప్రయాణం', '3. నిర్ధారణ', '4. టికెట్'],
        tapToSpeak: 'మాట్లాడటానికి మైక్ నొక్కండి', listening: 'వింటున్నాను... ఇప్పుడు మాట్లాడండి',
        welcomeTitle: 'నమస్కారం! రైల్‌వాణికి స్వాగతం.',
        welcomeSub: 'కొత్త ఖాతా కోసం మీ పేరు చెప్పండి, లేదా పాత ఖాతా కోసం పేరు మరియు పిన్ చెప్పండి.',
        askName: 'దయచేసి మీ పేరు చెప్పండి.',
        askNameAndPin: 'దయచేసి మీ పేరు మరియు 4 అంకెల పిన్ చెప్పండి.',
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
        readyToPay: (total) => `ధన్యవాదాలు. ${total} రూపాయలు చెల్లించడానికి చెల్లించండి అని చెప్పండి లేదా బటన్ నొక్కండి.`,
        ticketConfirmed: (from, to, pax, total) => `మీ టికెట్ బుక్ అయింది! ${from} నుండి ${to}, ${pax} ప్రయాణికులు, ${total} రూపాయలు. శుభ ప్రయాణం!`,
        weakNetwork: 'నెట్‌వర్క్ బలహీనంగా ఉంది, దయచేసి కొంచెం వేచి ఉండండి.',
        weakNetworkSub: 'మీ బుకింగ్ సేవ్ చేయబడింది. నెట్‌వర్క్ రాగానే కొనసాగుతుంది.',
        networkRestored: 'నెట్‌వర్క్ వచ్చింది. మీ బుకింగ్ కొనసాగుతోంది.',
        didntUnderstand: 'క్షమించండి, స్పష్టంగా వినిపించలేదు. దయచేసి మళ్ళీ నెమ్మదిగా చెప్పండి.',
        duplicatePayBlocked: 'మీ చెల్లింపు సురక్షితంగా ఉంది. రెండుసార్లు డబ్బులు కట్ కావు.',
        yesLabel: 'అవును, సరైనదే', noLabel: 'కాదు, మార్చండి',
        newUserBtn: 'కొత్త ఖాతా', returningUserBtn: 'పాత ఖాతా',
        payBtn: (total) => `₹${total} సురక్షితంగా చెల్లించండి`,
        bookAnother: 'కొత్త టికెట్ బుక్ చేయండి', youSaid: 'మీరు చెప్పారు',
        replayBtn: '🔊 మళ్ళీ వినండి',
        stageLabels: { SIGNUP_NAME: 'మీ పేరు చెప్పండి', SIGNUP_PIN: '4 అంకెల పిన్ చెప్పండి', SIGNUP_VILLAGE: 'గ్రామం పేరు చెప్పండి', LOGIN_LISTEN: 'పేరు మరియు పిన్ చెప్పండి', LOGIN_PIN: 'మీ పిన్ చెప్పండి' },
        ui: {
          from: 'ఎక్కడి నుండి', to: 'ఎక్కడికి', speakStation: 'స్టేషన్ చెప్పండి',
          offlineReady: 'ఆఫ్‌లైన్ స్టేషన్ జాబితా సిద్ధంగా ఉంది', offlineActive: 'ఆఫ్‌లైన్ స్టేషన్ మ్యాచింగ్',
          stationCheck: 'స్టేషన్ తనిఖీ', passengers: 'ప్రయాణికులు', totalFare: 'మొత్తం ఛార్జీ',
          secondOrd: 'సాధారణ (II ORD)', voiceConfirmed: '✓ వాయిస్‌తో నిర్ధారించబడింది',
          safeUpi: 'సురక్షిత టోకెన్ UPI', processingPay: 'చెల్లింపు జరుగుతోంది...',
          waitingNet: 'నెట్‌వర్క్ కోసం వేచి ఉంది...', retryGuard: 'డబుల్ పేమెంట్ రక్షణ పరీక్ష',
          ticketHeader: 'భారతీయ రైల్వే • సాధారణ టికెట్', ticketTitle: 'శుభ ప్రయాణ టికెట్',
          paid: 'చెల్లించబడింది', classLabel: 'తరగతి', validLabel: 'చెల్లుబాటు', validHrs: '3 గం.',
          ticketNo: 'టికెట్ నం.', passengerName: 'ప్రయాణికుడు', speakTicket: '🔊 టికెట్ వినండి',
          micUnavailable: 'ఈ బ్రౌజర్‌లో మైక్ అందుబాటులో లేదు. కుడివైపు బటన్లను ఉపయోగించండి.'
        }
      },
      ta: {
        langName: 'தமிழ்', speechCode: 'ta-IN',
        steps: ['1. உள்நுழை', '2. பயணம்', '3. உறுதி', '4. டிக்கெட்'],
        tapToSpeak: 'பேச மைக்கை அழுத்தவும்', listening: 'கேட்கிறேன்... இப்போது பேசுங்கள்',
        welcomeTitle: 'வணக்கம்! ரயில்வாணிக்கு நல்வரவு.',
        welcomeSub: 'புதிய கணக்கிற்கு உங்கள் பெயரைச் சொல்லுங்கள், அல்லது பெயர் மற்றும் பின் சொல்லுங்கள்.',
        askName: 'தயவுசெய்து உங்கள் பெயரைச் சொல்லுங்கள்.',
        askNameAndPin: 'உங்கள் பெயர் மற்றும் 4 இலக்க பின் எண்ணைச் சொல்லுங்கள்.',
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
        readyToPay: (total) => `நன்றி. ${total} ரூபாய் செலுத்த செலுத்துங்கள் என்று சொல்லுங்கள் அல்லது பொத்தானை அழுத்தவும்.`,
        ticketConfirmed: (from, to, pax, total) => `உங்கள் டிக்கெட் முன்பதிவு செய்யப்பட்டது! ${from} முதல் ${to}, ${pax} பயணி, ${total} ரூபாய். இனிய பயணம்!`,
        weakNetwork: 'நெட்வொர்க் பலவீனமாக உள்ளது, தயவுசெய்து சிறிது காத்திருக்கவும்.',
        weakNetworkSub: 'உங்கள் விவரங்கள் சேமிக்கப்பட்டுள்ளன. நெட்வொர்க் வந்ததும் தொடரும்.',
        networkRestored: 'நெட்வொர்க் திரும்பிவிட்டது. உங்கள் முன்பதிவு தொடர்கிறது.',
        didntUnderstand: 'மன்னிக்கவும், தெளிவாகக் கேட்கவில்லை. தயவுசெய்து மீண்டும் மெதுவாகச் சொல்லுங்கள்.',
        duplicatePayBlocked: 'உங்கள் கட்டணம் பாதுகாப்பாக உள்ளது. இருமுறை பணம் பிடிக்கப்படாது.',
        yesLabel: 'ஆம், சரி', noLabel: 'இல்லை, மாற்று',
        newUserBtn: 'புதிய கணக்கு', returningUserBtn: 'பழைய கணக்கு',
        payBtn: (total) => `₹${total} பாதுகாப்பாக செலுத்து`,
        bookAnother: 'புதிய டிக்கெட் பதிவு', youSaid: 'நீங்கள் சொன்னது',
        replayBtn: '🔊 மீண்டும் கேள்',
        stageLabels: { SIGNUP_NAME: 'உங்கள் பெயரைச் சொல்லுங்கள்', SIGNUP_PIN: '4 இலக்க பின் சொல்லுங்கள்', SIGNUP_VILLAGE: 'கிராமத்தின் பெயர் சொல்லுங்கள்', LOGIN_LISTEN: 'பெயர் மற்றும் பின் சொல்லுங்கள்', LOGIN_PIN: 'உங்கள் பின் சொல்லுங்கள்' },
        ui: {
          from: 'புறப்படும் இடம்', to: 'சேரும் இடம்', speakStation: 'நிலையம் சொல்லுங்கள்',
          offlineReady: 'ஆஃப்லைன் நிலைய பட்டியல் தயார்', offlineActive: 'ஆஃப்லைன் நிலைய தேடல்',
          stationCheck: 'நிலைய சரிபார்ப்பு', passengers: 'பயணிகள்', totalFare: 'மொத்த கட்டணம்',
          secondOrd: 'பொது (II ORD)', voiceConfirmed: '✓ குரல் மூலம் உறுதி செய்யப்பட்டது',
          safeUpi: 'பாதுகாப்பான டோக்கன் UPI', processingPay: 'கட்டணம் செயலாக்கப்படுகிறது...',
          waitingNet: 'நெட்வொர்க்கிற்காக காத்திருக்கிறது...', retryGuard: 'இருமுறை கட்டண பாதுகாப்பு',
          ticketHeader: 'இந்திய ரயில்வே • பொது டிக்கெட்', ticketTitle: 'இனிய பயண டிக்கெட்',
          paid: 'செலுத்தப்பட்டது', classLabel: 'வகுப்பு', validLabel: 'செல்லுபடி', validHrs: '3 மணி',
          ticketNo: 'டிக்கெட் எண்', passengerName: 'பயணி', speakTicket: '🔊 டிக்கெட் கேள்',
          micUnavailable: 'இந்த உலாவியில் மைக் இல்லை. வலதுபுற பொத்தான்களைப் பயன்படுத்தவும்.'
        }
      },
      kn: {
        langName: 'ಕನ್ನಡ', speechCode: 'kn-IN',
        steps: ['1. ಲಾಗಿನ್', '2. ಪ್ರಯಾಣ', '3. ಖಚಿತ', '4. ಟಿಕೆಟ್'],
        tapToSpeak: 'ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿರಿ', listening: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ... ಈಗ ಮಾತನಾಡಿ',
        welcomeTitle: 'ನಮಸ್ಕಾರ! ರೈಲ್‌ವಾಣಿಗೆ ಸ್ವಾಗತ.',
        welcomeSub: 'ಹೊಸ ಖಾತೆಗಾಗಿ ನಿಮ್ಮ ಹೆಸರನ್ನು ಹೇಳಿ, ಅಥವಾ ಹಳೆಯ ಖಾತೆಗಾಗಿ ಹೆಸರು ಮತ್ತು ಪಿನ್ ಹೇಳಿ.',
        askName: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ಹೇಳಿ.',
        askNameAndPin: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು 4 ಅಂಕಿಯ ಪಿನ್ ಹೇಳಿ.',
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
        readyToPay: (total) => `ಧನ್ಯವಾದಗಳು. ${total} ರೂಪಾಯಿ ಪಾವತಿಸಲು ಪಾವತಿಸಿ ಎಂದು ಹೇಳಿ ಅಥವಾ ಬಟನ್ ಒತ್ತಿರಿ.`,
        ticketConfirmed: (from, to, pax, total) => `ನಿಮ್ಮ ಟಿಕೆಟ್ ಬುಕ್ ಆಗಿದೆ! ${from} ಇಂದ ${to}, ${pax} ಪ್ರಯಾಣಿಕರು, ${total} ರೂಪಾಯಿ. ಶುಭ ಪ್ರಯಾಣ!`,
        weakNetwork: 'ನೆಟ್‌ವರ್ಕ್ ದುರ್ಬಲವಾಗಿದೆ, ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಕಾಯಿರಿ.',
        weakNetworkSub: 'ನಿಮ್ಮ ಬುಕಿಂಗ್ ಸುರಕ್ಷಿತವಾಗಿದೆ. ನೆಟ್‌ವರ್ಕ್ ಬಂದ ತಕ್ಷಣ ಮುಂದುವರಿಯುತ್ತದೆ.',
        networkRestored: 'ನೆಟ್‌ವರ್ಕ್ ಮರಳಿದೆ. ನಿಮ್ಮ ಬುಕಿಂಗ್ ಮುಂದುವರಿಯುತ್ತಿದೆ.',
        didntUnderstand: 'ಕ್ಷಮಿಸಿ, ಸರಿಯಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಮತ್ತೆ ಹೇಳಿ.',
        duplicatePayBlocked: 'ನಿಮ್ಮ ಪಾವತಿ ಸುರಕ್ಷಿತವಾಗಿದೆ. ಎರಡು ಬಾರಿ ಹಣ ಕಡಿತವಾಗುವುದಿಲ್ಲ.',
        yesLabel: 'ಹೌದು, ಸರಿ', noLabel: 'ಇಲ್ಲ, ಬದಲಿಸಿ',
        newUserBtn: 'ಹೊಸ ಖಾತೆ', returningUserBtn: 'ಹಳೆಯ ಖಾತೆ',
        payBtn: (total) => `₹${total} ಸುರಕ್ಷಿತವಾಗಿ ಪಾವತಿಸಿ`,
        bookAnother: 'ಹೊಸ ಟಿಕೆಟ್ ಬುಕ್ ಮಾಡಿ', youSaid: 'ನೀವು ಹೇಳಿದ್ದು',
        replayBtn: '🔊 ಮತ್ತೆ ಕೇಳಿ',
        stageLabels: { SIGNUP_NAME: 'ನಿಮ್ಮ ಹೆಸರು ಹೇಳಿ', SIGNUP_PIN: '4 ಅಂಕಿಯ ಪಿನ್ ಹೇಳಿ', SIGNUP_VILLAGE: 'ಗ್ರಾಮದ ಹೆಸರು ಹೇಳಿ', LOGIN_LISTEN: 'ಹೆಸರು ಮತ್ತು ಪಿನ್ ಹೇಳಿ', LOGIN_PIN: 'ನಿಮ್ಮ ಪಿನ್ ಹೇಳಿ' },
        ui: {
          from: 'ಎಲ್ಲಿಂದ', to: 'ಎಲ್ಲಿಗೆ', speakStation: 'ನಿಲ್ದಾಣ ಹೇಳಿ',
          offlineReady: 'ಆಫ್‌ಲೈನ್ ನಿಲ್ದಾಣ ಪಟ್ಟಿ ಸಿದ್ಧ', offlineActive: 'ಆಫ್‌ಲೈನ್ ನಿಲ್ದಾಣ ಹುಡುಕಾಟ',
          stationCheck: 'ನಿಲ್ದಾಣ ಪರಿಶೀಲನೆ', passengers: 'ಪ್ರಯಾಣಿಕರು', totalFare: 'ಒಟ್ಟು ದರ',
          secondOrd: 'ಸಾಮಾನ್ಯ (II ORD)', voiceConfirmed: '✓ ಧ್ವನಿಯಿಂದ ಖಚಿತವಾಗಿದೆ',
          safeUpi: 'ಸುರಕ್ಷಿತ ಟೋಕನ್ UPI', processingPay: 'ಪಾವತಿ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ...',
          waitingNet: 'ನೆಟ್‌ವರ್ಕ್‌ಗಾಗಿ ಕಾಯುತ್ತಿದೆ...', retryGuard: 'ಎರಡು ಬಾರಿ ಪಾವತಿ ತಡೆ',
          ticketHeader: 'ಭಾರತೀಯ ರೈಲ್ವೆ • ಸಾಮಾನ್ಯ ಟಿಕೆಟ್', ticketTitle: 'ಶುಭ ಪ್ರಯಾಣ ಟಿಕೆಟ್',
          paid: 'ಪಾವತಿಸಿದೆ', classLabel: 'ವರ್ಗ', validLabel: 'ಮಾನ್ಯತೆ', validHrs: '3 ಗಂಟೆ',
          ticketNo: 'ಟಿಕೆಟ್ ಸಂಖ್ಯೆ', passengerName: 'ಪ್ರಯಾಣಿಕ', speakTicket: '🔊 ಟಿಕೆಟ್ ಕೇಳಿ',
          micUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮೈಕ್ ಲಭ್ಯವಿಲ್ಲ. ಬಲಭಾಗದ ಬಟನ್ ಬಳಸಿ.'
        }
      },
      ml: {
        langName: 'മലയാളം', speechCode: 'ml-IN',
        steps: ['1. ലോഗിൻ', '2. യാത്ര', '3. ഉറപ്പ്', '4. ടിക്കറ്റ്'],
        tapToSpeak: 'സംസാരിക്കാൻ മൈക്ക് അമർത്തുക', listening: 'കേൾക്കുന്നു... ഇപ്പോൾ സംസാരിക്കൂ',
        welcomeTitle: 'നമസ്കാരം! റെയിൽവാണിയിലേക്ക് സ്വാഗതം.',
        welcomeSub: 'പുതിയ അക്കൗണ്ടിനായി പേര് പറയുക, അല്ലെങ്കിൽ പേരും പിൻ നമ്പറും പറയുക.',
        askName: 'ദയവായി നിങ്ങളുടെ പേര് പറയുക.',
        askNameAndPin: 'നിങ്ങളുടെ പേരും 4 അക്ക പിൻ നമ്പറും പറയുക.',
        askPinNew: (name) => `നന്ദി ${name}. ഇനി 4 അക്ക പിൻ നമ്പർ പറയുക.`,
        confirmPin: (pinSpoken) => `നിങ്ങൾ ${pinSpoken} ആണോ പറഞ്ഞത്? ഉറപ്പിക്കാൻ അതെ എന്ന് പറയുക.`,
        pinReminder: 'നിങ്ങളുടെ പിൻ ഓർത്തു വയ്ക്കുക, ടിക്കറ്റ് ബുക്ക് ചെയ്യുമ്പോൾ ഇത് ആവശ്യമാണ്.',
        duplicatePin: (name) => `${name} എന്ന പേരിലും ഈ പിന്നിലും അക്കൗണ്ട് ഉണ്ട്. നിങ്ങളുടെ ഗ്രാമത്തിന്റെ പേര് പറയുക.`,
        askReturningPin: (name) => `നമസ്കാരം ${name}. നിങ്ങളുടെ 4 അക്ക പിൻ നമ്പർ പറയുക.`,
        loginSuccess: (name) => `സ്വാഗതം ${name}. എവിടെ നിന്ന് എവിടേക്കാണ് പോകേണ്ടത്?`,
        loginFailed: 'ഈ പേരും പിന്നും കണ്ടെത്താനായില്ല. ദയവായി വീണ്ടും പറയുക.',
        askJourney: 'എവിടെ നിന്ന് എവിടേക്കാണ് പോകേണ്ടത്? ഉദാ: എറണാകുളം മുതൽ തിരുവനന്തപുരം വരെ.',
        askDest: (from) => `${from} നിന്ന് ഏത് സ്റ്റേഷനിലേക്കാണ് പോകേണ്ടത്?`,
        askSource: (to) => `${to} ലേക്ക് പോകാൻ ഏത് സ്റ്റേഷനിൽ നിന്നാണ് കയറുന്നത്?`,
        didYouMean: (station) => `നിങ്ങൾ ${station} ആണോ ഉദ്ദേശിച്ചത്? അതെ അല്ലെങ്കിൽ ഇല്ല എന്ന് പറയുക.`,
        confirmBooking: (from, to, pax, total) => `${from} മുതൽ ${to} വരെ, ${pax} യാത്രക്കാർ, ആകെ നിരക്ക് ${total} രൂപ. ഇത് ശരിയാണോ? പണമടയ്ക്കുന്നതിന് മുമ്പ് അതെ എന്ന് പറയുക.`,
        readyToPay: (total) => `നന്ദി. ${total} രൂപ അടയ്ക്കാൻ ബട്ടൺ അമർത്തുക അല്ലെങ്കിൽ പേ ചെയ്യൂ എന്ന് പറയുക.`,
        ticketConfirmed: (from, to, pax, total) => `നിങ്ങളുടെ ടിക്കറ്റ് ബുക്ക് ചെയ്തു! ${from} മുതൽ ${to} വരെ, ${pax} യാത്രക്കാർ, ${total} രൂപ. ശുഭയാത്ര!`,
        weakNetwork: 'നെറ്റ്‌വർക്ക് ദുർബലമാണ്, ദയവായി അല്പം കാത്തിരിക്കൂ.',
        weakNetworkSub: 'നിങ്ങളുടെ ബുക്കിംഗ് സുരക്ഷിതമാണ്. നെറ്റ്‌വർക്ക് വരുമ്പോൾ തുടരും.',
        networkRestored: 'നെറ്റ്‌വർക്ക് തിരിച്ചെത്തി. നിങ്ങളുടെ ബുക്കിംഗ് തുടരുന്നു.',
        didntUnderstand: 'ക്ഷമിക്കണം, വ്യക്തമായി കേട്ടില്ല. ദയവായി പതുക്കെ വീണ്ടും പറയുക.',
        duplicatePayBlocked: 'നിങ്ങളുടെ പണമടയ്ക്കൽ സുരക്ഷിതമാണ്. രണ്ടുതവണ പണം നഷ്ടപ്പെടില്ല.',
        yesLabel: 'അതെ, ശരിയാണ്', noLabel: 'ഇല്ല, മാറ്റുക',
        newUserBtn: 'പുതിയ അക്കൗണ്ട്', returningUserBtn: 'പഴയ അക്കൗണ്ട്',
        payBtn: (total) => `₹${total} സുരക്ഷിതമായി അടയ്ക്കുക`,
        bookAnother: 'പുതിയ ടിക്കറ്റ് ബുക്ക് ചെയ്യുക', youSaid: 'നിങ്ങൾ പറഞ്ഞത്',
        replayBtn: '🔊 വീണ്ടും കേൾക്കുക',
        stageLabels: { SIGNUP_NAME: 'പേര് പറയുക', SIGNUP_PIN: '4 അക്ക പിൻ പറയുക', SIGNUP_VILLAGE: 'ഗ്രാമത്തിന്റെ പേര് പറയുക', LOGIN_LISTEN: 'പേരും പിന്നും പറയുക', LOGIN_PIN: 'പിൻ പറയുക' },
        ui: {
          from: 'എവിടെ നിന്ന്', to: 'എവിടേക്ക്', speakStation: 'സ്റ്റേഷൻ പറയുക',
          offlineReady: 'ഓഫ്‌ലൈൻ സ്റ്റേഷൻ പട്ടിക തയ്യാർ', offlineActive: 'ഓഫ്‌ലൈൻ സ്റ്റേഷൻ തിരയൽ',
          stationCheck: 'സ്റ്റേഷൻ പരിശോധന', passengers: 'യാത്രക്കാർ', totalFare: 'ആകെ നിരക്ക്',
          secondOrd: 'ജനറൽ (II ORD)', voiceConfirmed: '✓ ശബ്ദത്തിലൂടെ ഉറപ്പിച്ചു',
          safeUpi: 'സുരക്ഷിത ടോക്കൺ UPI', processingPay: 'പണമടയ്ക്കൽ നടക്കുന്നു...',
          waitingNet: 'നെറ്റ്‌വർക്കിനായി കാത്തിരിക്കുന്നു...', retryGuard: 'ഇരട്ട പണമടയ്ക്കൽ തടയൽ',
          ticketHeader: 'ഇന്ത്യൻ റെയിൽവേ • ജനറൽ ടിക്കറ്റ്', ticketTitle: 'ശുഭയാത്ര ടിക്കറ്റ്',
          paid: 'അടച്ചു', classLabel: 'ക്ലാസ്', validLabel: 'കാലാവധി', validHrs: '3 മണിക്കൂർ',
          ticketNo: 'ടിക്കറ്റ് നം.', passengerName: 'യാത്രക്കാരൻ', speakTicket: '🔊 ടിക്കറ്റ് കേൾക്കുക',
          micUnavailable: 'ഈ ബ്രൗസറിൽ മൈക്ക് ലഭ്യമല്ല. വലതുവശത്തെ ബട്ടണുകൾ ഉപയോഗിക്കുക.'
        }
      },
      en: {
        langName: 'English', speechCode: 'en-IN',
        steps: ['1. Login', '2. Journey', '3. Confirm', '4. Ticket'],
        tapToSpeak: 'Tap the Mic & Speak', listening: 'Listening... Please speak now',
        welcomeTitle: 'Welcome to RailVaani!',
        welcomeSub: 'Say your name to create a new account, or say your name and 4-digit PIN to log in.',
        askName: 'Please say your name aloud.',
        askNameAndPin: 'Please say your name and 4-digit PIN.',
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
        yesLabel: 'Yes, Correct', noLabel: 'No, Change',
        newUserBtn: 'New User', returningUserBtn: 'Returning User',
        payBtn: (total) => `Pay ₹${total} Safely`,
        bookAnother: 'Book Another Ticket', youSaid: 'You said',
        replayBtn: '🔊 Replay',
        stageLabels: { SIGNUP_NAME: 'Speak Your Name', SIGNUP_PIN: 'Speak 4-Digit PIN', SIGNUP_VILLAGE: 'Speak Village Name', LOGIN_LISTEN: 'Speak Name & PIN', LOGIN_PIN: 'Speak Your PIN' },
        ui: {
          from: 'FROM', to: 'TO', speakStation: 'Speak station',
          offlineReady: 'Cached offline station directory ready', offlineActive: 'Offline station matching active',
          stationCheck: 'Station Check', passengers: 'Passengers', totalFare: 'Total General Fare',
          secondOrd: 'II ORD', voiceConfirmed: '✓ Voice Confirmed',
          safeUpi: 'Safe Tokenized UPI', processingPay: 'Processing Safely...',
          waitingNet: 'Waiting for Network...', retryGuard: 'Test Retry / Double-Tap Guard',
          ticketHeader: 'INDIAN RAILWAYS • UTS GENERAL', ticketTitle: 'HAPPY JOURNEY TICKET',
          paid: 'PAID', classLabel: 'Class', validLabel: 'Valid', validHrs: '3 Hrs',
          ticketNo: 'Ticket', passengerName: 'Passenger', speakTicket: '🔊 Speak Ticket',
          micUnavailable: 'Microphone is unavailable in this browser preview. Tap any Quick Voice Simulator button.'
        }
      }
    };

    // =========================================================================
    // 3. SAFETY HELPERS: SALTED PIN HASHING
    // =========================================================================
    function hashPinSync(name, pin) {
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
    // 4. LANGUAGE STICKINESS + AUTO-DETECTION & FUZZY STATION MATCHER
    // =========================================================================
    function detectLanguageFromText(text, currentLang, langLocked) {
      // Unambiguous non-Devanagari Indian scripts always auto-detect
      if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
      if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
      if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
      if (/[\u0D00-\u0D7F]/.test(text)) return 'ml';

      // Devanagari: respect Marathi if user is in Marathi OR used Marathi markers
      if (/[\u0900-\u097F]/.test(text)) {
        if (/(मला|आहे|जायचे|पुण्यावरून|पुण्याहून|मुंबईला|मुंबईपासून|हो|नाही|गाव|प्रवासी|ते|माझे|तुमचे|बरोबर)/.test(text)) return 'mr';
        if (/(मुझे|मेरा|जाना|हूँ|है|हाँ|नहीं|यात्री|पैसे दें|बाराबंकी से)/.test(text)) return 'hi';
        // Ambiguous Devanagari (e.g., name "सुनीता", village "रामपुर", digits) -> KEEP currentLang if mr/hi!
        if (currentLang === 'mr' || currentLang === 'hi') return currentLang;
        return 'hi';
      }

      // If user explicitly chose a regional language (mr/te/ta/kn/ml/hi), don't flip to 'en' on short button/command words like "Yes", "No", "Pay now", "Ramesh 1234"
      if (langLocked) {
        const lower = text.toLowerCase();
        // Only switch to English if user speaks a full English sentence when locked to another language? No — keep locked!
        if (/\b(mala|jayche|pune te)\b/.test(lower)) return 'mr';
        return currentLang;
      }

      const lower = text.toLowerCase();
      if (/\b(mujhe|jaana|jana|haan|nahi|namaste|mera|naam|ticket chahiye|do ticket|teen ticket)\b/.test(lower)) return 'hi';
      if (/\b(mala|jayche|pune te)\b/.test(lower)) return 'mr';
      if (/\b(i want to go|my name is|book another ticket)\b/.test(lower)) return 'en';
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
        .replace(/[^a-z0-9\u0900-\u0D7F\s]/g, ' ')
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
        { rx: /\b(six|6|छह|सहा|ఆరు|ஆறு|ಆರು|ആറ്)\b/i, val: 6 },
        { rx: /\b(five|5|पांच|पाँच|पाच|ఐదు|ஐந்து|ಐದು|അഞ്ച്)\b/i, val: 5 },
        { rx: /\b(four|4|चार|నాలుగు|நான்கு|ನಾಲ್ಕು|നാല്)\b/i, val: 4 },
        { rx: /\b(three|3|तीन|మూడు|மூன்று|ಮೂರು|മൂന്ന്)\b/i, val: 3 },
        { rx: /\b(two|2|दो|दोन|రెండు|இரண்டு|ಎರಡು|രണ്ട്)\b/i, val: 2 },
        { rx: /\b(one|1|एक|ఒకటి|ஒன்று|ಒಂದು|ഒന്ന്)\b/i, val: 1 }
      ];
      for (const item of wordMap) {
        if (item.rx.test(text)) return item.val;
      }
      return null;
    }

    function parseJourneyUtterance(text) {
      const passengers = extractPassengers(text) || 1;
      const connectors = [
        /\s+to\s+/i, /\s+से\s+/, /\s+ते\s+/, /\s+वरून\s+/, /\s+हून\s+/, /\s+पासून\s+/,
        /\s+నుండి\s+/, /\s+இருந்து\s+/, /\s+முதல்\s+/, /ನಿಂದ\s+/, /ದಿಂದ\s+/, /\s+മുതൽ\s+/, /\s+നിന്ന്\s+/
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
        const cleaned = chunk
          .replace(/\b(i want to go|from|book|ticket|tickets|for|people|persons|passengers?|please|me|want|go|travel)\b/gi, ' ')
          .replace(/(मुझे|मैं|जाना|है|के लिए|टिकट|यात्री|मला|जायचे|आहे|నేను|వెళ్ళాలి|நான்|செல்ல|வேண்டும்|ನಾನು|ಹೋಗಬೇಕು|ഞാൻ|പോകണം|വരെ|को|ला|ಗೆ)/g, ' ')
          .replace(/\b[1-6]\b/g, ' ')
          .replace(/\s+/g, ' ').trim();
        if (!cleaned) return null;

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
        return { src: findBestStationInChunk(leftPart), dst: findBestStationInChunk(rightPart), passengers };
      }

      const tokens = text.replace(/[,.;?!]/g, ' ').split(/\s+/).filter(t => t.length >= 2);
      const found = [];
      for (const tok of tokens) {
        const m = fuzzyMatchStation(tok);
        if (m && !found.some(f => f.station.code === m.station.code)) found.push(m);
      }
      return { src: found[0] || null, dst: found[1] || null, passengers };
    }

    function isAffirmative(text) {
      return /\b(yes|yeah|yep|ok|okay|correct|right|confirm|sure|haan|ha|han|ji|sahi|ho|hoy|barobar|avunu|aam|houdu|athe)\b/i.test(text) ||
             /(हाँ|हां|जी|सही|ठीक|हो|होय|बरोबर|అవును|ஆம்|சரி|ಹೌದು|ಸರಿ|അതെ|ശരി)/.test(text);
    }

    function isNegative(text) {
      return /\b(no|nope|wrong|change|cancel|nahi|na|galat|kaadu|illai|illa)\b/i.test(text) ||
             /(नहीं|ना|गलत|बदल|नाही|కాదు|இல்லை|ಇಲ್ಲ|ഇല്ല)/.test(text);
    }

    function isPayCommand(text) {
      return /\b(pay|payment|book|proceed|upi|paise|bhugtan)\b/i.test(text) ||
             /(पैसे|भुगतान|पेमेंट|చెల్లించండి|செலுத்து|ಪಾವತಿಸಿ|അടയ്ക്കുക|പേ)/.test(text);
    }

    function extractFourDigitPin(text) {
      let s = text.toLowerCase();
      const digitWords = {
        'zero': '0', 'one': '1', 'two': '2', 'three': '3', 'four': '4',
        'five': '5', 'six': '6', 'seven': '7', 'eight': '8', 'nine': '9',
        'शून्य': '0', 'एक': '1', 'दो': '2', 'दोन': '2', 'तीन': '3', 'चार': '4',
        'पांच': '5', 'पाँच': '5', 'पाच': '5', 'छह': '6', 'सहा': '6', 'सात': '7', 'आठ': '8', 'नौ': '9', 'नऊ': '9',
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
        .replace(/\b(my name is|i am|this is|name|pin|login|new user|returning|mera naam|main|hoon|hai|ji|maze naav)\b/gi, ' ')
        .replace(/(मेरा नाम|मैं|हूँ|है|जी|माझे नाव|मी|आहे|నా పేరు|என் பெயர்|ನನ್ನ ಹೆಸರು|എന്റെ പേര്)/g, ' ')
        .replace(/\d+/g, ' ')
        .replace(/[^a-zA-Z\u0900-\u0D7F\s]/g, ' ')
        .replace(/\s+/g, ' ').trim();
      if (!cleaned) return null;
      const parts = cleaned.split(' ').slice(0, 2).join(' ');
      return parts.charAt(0).toUpperCase() + parts.slice(1);
    }

    // =========================================================================
    // 5. APPLICATION STATE & PERSISTENCE
    // =========================================================================
    const STORAGE_KEY_ACCOUNTS = 'railvaani_accounts_v1';
    const STORAGE_KEY_DRAFT = 'railvaani_draft_v1';

    function loadAccounts() {
      const seed = [{
        id: 'USR-SEED-1', name: 'Ramesh',
        pinHash: hashPinSync('Ramesh', '1234'),
        village: 'Deva', paymentToken: 'UPI-TOK-****7291', preferredLang: 'hi'
      }];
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
      try { localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(list)); } catch (e) {}
    }

    function saveDraft(draftObj) {
      try { localStorage.setItem(STORAGE_KEY_DRAFT, JSON.stringify(draftObj)); } catch (e) {}
    }

    function clearDraft() {
      try { localStorage.removeItem(STORAGE_KEY_DRAFT); } catch (e) {}
    }

    const state = {
      lang: 'hi',
      langLocked: false,
      soundOn: true,
      network: '4g',
      listening: false,
      stage: 'WELCOME',
      accounts: loadAccounts(),
      currentUser: null,
      tempSignup: { name: '', pin: '', village: '' },
      tempLoginName: '',
      booking: {
        from: null, to: null, passengers: 1, distanceKm: 0,
        farePerPerson: 0, totalFare: 0, voiceConfirmed: false,
        idempotencyKey: null, paymentStatus: 'IDLE', ticketNo: null, bookedAt: null
      },
      fuzzyQueue: [],
      lastAssistantText: '',
      lastAssistantSub: '',
      lastHeard: '',
      pendingResumePayment: false
    };

    // =========================================================================
    // 6. TEXT-TO-SPEECH & WEB SPEECH RECOGNITION (Native Voice Matching)
    // =========================================================================
    let recognition = null;
    let activeTimers = [];
    let cachedVoices = [];

    function refreshVoices() {
      if ('speechSynthesis' in window) {
        try { cachedVoices = window.speechSynthesis.getVoices() || []; } catch (e) {}
      }
    }
    if ('speechSynthesis' in window) {
      refreshVoices();
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }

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
      const targetBcp = I18N[lang].speechCode; // e.g. 'mr-IN', 'te-IN', 'ml-IN'
      const wave = document.getElementById('speakingWave');
      if (!state.soundOn || !('speechSynthesis' in window)) {
        wave.classList.add('hidden');
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = targetBcp;
        utter.rate = 0.94;
        utter.pitch = 1.0;

        if (!cachedVoices.length) refreshVoices();
        const exactVoice = cachedVoices.find(v => v.lang && v.lang.toLowerCase() === targetBcp.toLowerCase()) ||
                           cachedVoices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang + '-')) ||
                           cachedVoices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang));
        if (exactVoice) utter.voice = exactVoice;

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

    function getCurrentStagePrompt() {
      const t = I18N[state.lang];
      switch (state.stage) {
        case 'WELCOME': return [t.welcomeTitle, t.welcomeSub];
        case 'SIGNUP_NAME': return [t.askName, ''];
        case 'SIGNUP_PIN': return [t.askPinNew(state.tempSignup.name), ''];
        case 'SIGNUP_PIN_CONFIRM': return [t.confirmPin(state.tempSignup.pin.split('').join(' - ')), ''];
        case 'SIGNUP_VILLAGE': return [t.duplicatePin(state.tempSignup.name), ''];
        case 'LOGIN_LISTEN': return [t.askNameAndPin, ''];
        case 'LOGIN_PIN': return [t.askReturningPin(state.tempLoginName), ''];
        case 'BOOKING_LISTEN':
          if (state.booking.from && !state.booking.to) return [t.askDest(getStationLabel(state.booking.from)), ''];
          if (!state.booking.from && state.booking.to) return [t.askSource(getStationLabel(state.booking.to)), ''];
          return [t.askJourney, ''];
        case 'FUZZY_CONFIRM': {
          const item = state.fuzzyQueue[0];
          return [item ? t.didYouMean(getStationLabel(item.candidate)) : t.askJourney, ''];
        }
        case 'BOOKING_CONFIRM':
          return [t.confirmBooking(getStationLabel(state.booking.from), getStationLabel(state.booking.to), state.booking.passengers, state.booking.totalFare), ''];
        case 'PAYMENT':
          return [t.readyToPay(state.booking.totalFare), ''];
        case 'TICKET_SHOWN':
          return [t.ticketConfirmed(getStationLabel(state.booking.from), getStationLabel(state.booking.to), state.booking.passengers, state.booking.totalFare), ''];
        default:
          return [t.welcomeTitle, t.welcomeSub];
      }
    }

    function startLiveMic() {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        setAssistantMessage(I18N[state.lang].ui.micUnavailable, '', true);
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

        recognition.onstart = () => { state.listening = true; updateMicUI(); };
        recognition.onresult = (event) => {
          state.listening = false;
          updateMicUI();
          handleVoiceInput(event.results[0][0].transcript);
        };
        recognition.onerror = () => {
          state.listening = false;
          updateMicUI();
          setAssistantMessage(I18N[state.lang].didntUnderstand);
        };
        recognition.onend = () => { state.listening = false; updateMicUI(); };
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
    function handleVoiceInput(rawTranscript, skipAutoDetect = false) {
      const text = (rawTranscript || '').trim();
      if (!text) {
        setAssistantMessage(I18N[state.lang].didntUnderstand);
        return;
      }

      if (!skipAutoDetect) {
        const detected = detectLanguageFromText(text, state.lang, state.langLocked);
        if (detected !== state.lang) {
          state.lang = detected;
          document.getElementById('langSelect').value = detected;
        }
      }

      const kb = (1.1 + Math.min(text.length * 0.025, 1.8)).toFixed(1);
      document.getElementById('statPacket').textContent = `Opus 8kbps • ${kb} KB`;

      state.lastHeard = text;
      const heardBox = document.getElementById('heardBox');
      heardBox.classList.remove('hidden');
      document.getElementById('heardPrefix').textContent = I18N[state.lang].youSaid;
      document.getElementById('heardText').textContent = `"${text}"`;
      document.getElementById('detectedLangBadge').textContent = I18N[state.lang].langName;

      const delay = state.network === '2g' ? 550 : 120;
      scheduleTimer(() => processStageInput(text), delay);
    }

    function processStageInput(text) {
      const t = I18N[state.lang];

      if (state.stage === 'WELCOME') {
        const pin = extractFourDigitPin(text);
        const name = extractName(text);
        if (name && pin) { attemptReturningLogin(name, pin); return; }
        if (name) {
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

      if (state.stage === 'SIGNUP_NAME') {
        const name = extractName(text);
        if (!name) { setAssistantMessage(t.askName); return; }
        state.tempSignup = { name, pin: '', village: '' };
        state.stage = 'SIGNUP_PIN';
        setAssistantMessage(t.askPinNew(name));
        renderApp();
        return;
      }

      if (state.stage === 'SIGNUP_PIN') {
        const pin = extractFourDigitPin(text);
        if (!pin) { setAssistantMessage(t.askPinNew(state.tempSignup.name)); return; }
        state.tempSignup.pin = pin;
        state.stage = 'SIGNUP_PIN_CONFIRM';
        setAssistantMessage(t.confirmPin(pin.split('').join(' - ')));
        renderApp();
        return;
      }

      if (state.stage === 'SIGNUP_PIN_CONFIRM') {
        if (isAffirmative(text)) { finalizeSignupCheck(); return; }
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

      if (state.stage === 'SIGNUP_VILLAGE') {
        const village = extractName(text);
        if (!village) { setAssistantMessage(t.duplicatePin(state.tempSignup.name)); return; }
        state.tempSignup.village = village;
        completeAccountCreation();
        return;
      }

      if (state.stage === 'LOGIN_LISTEN') {
        const pin = extractFourDigitPin(text);
        const name = extractName(text);
        if (name && pin) { attemptReturningLogin(name, pin); return; }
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

      if (state.stage === 'LOGIN_PIN') {
        const pin = extractFourDigitPin(text);
        if (!pin) { setAssistantMessage(t.askReturningPin(state.tempLoginName)); return; }
        attemptReturningLogin(state.tempLoginName, pin);
        return;
      }

      if (state.stage === 'BOOKING_LISTEN') {
        const parsed = parseJourneyUtterance(text);
        if (state.booking.from && !state.booking.to && parsed.src && !parsed.dst) {
          applyMatchedStations({ station: state.booking.from, confidence: 1, exact: true }, parsed.src, parsed.passengers || state.booking.passengers);
          return;
        }
        if (!state.booking.from && state.booking.to && parsed.src && !parsed.dst) {
          applyMatchedStations(parsed.src, { station: state.booking.to, confidence: 1, exact: true }, parsed.passengers || state.booking.passengers);
          return;
        }
        if (!parsed.src && !parsed.dst) {
          setAssistantMessage(t.didntUnderstand, t.askJourney);
          return;
        }
        applyMatchedStations(parsed.src, parsed.dst, parsed.passengers);
        return;
      }

      if (state.stage === 'FUZZY_CONFIRM') {
        const item = state.fuzzyQueue[0];
        if (!item) { proceedToBookingConfirm(); return; }
        if (isAffirmative(text)) {
          state.booking[item.field] = item.candidate;
          state.fuzzyQueue.shift();
          if (state.fuzzyQueue.length > 0) promptNextFuzzy();
          else checkStationsComplete();
          return;
        }
        if (isNegative(text)) {
          state.booking[item.field] = null;
          state.fuzzyQueue.shift();
          state.stage = 'BOOKING_LISTEN';
          if (item.field === 'to' && state.booking.from) setAssistantMessage(t.askDest(getStationLabel(state.booking.from)));
          else if (item.field === 'from' && state.booking.to) setAssistantMessage(t.askSource(getStationLabel(state.booking.to)));
          else setAssistantMessage(t.askJourney);
          renderApp();
          return;
        }
        setAssistantMessage(t.didntUnderstand);
        return;
      }

      if (state.stage === 'BOOKING_CONFIRM') {
        if (isAffirmative(text)) { confirmBookingAndUnlockPayment(); return; }
        if (isNegative(text)) {
          resetBookingDraft();
          state.stage = 'BOOKING_LISTEN';
          setAssistantMessage(t.askJourney);
          renderApp();
          return;
        }
        const newPax = extractPassengers(text);
        if (newPax && newPax !== state.booking.passengers) { updatePassengers(newPax); return; }
        setAssistantMessage(t.didntUnderstand);
        return;
      }

      if (state.stage === 'PAYMENT') {
        if (isPayCommand(text) || isAffirmative(text)) { initiateSafePayment(); return; }
        setAssistantMessage(t.readyToPay(state.booking.totalFare));
        return;
      }

      if (state.stage === 'TICKET_SHOWN') {
        if (/new|another|book|नया|नवीन|కొత్త|புதிய|ಹೊಸ|പുതിയ/i.test(text)) { startNewBooking(); return; }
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
        paymentToken: 'UPI-TOK-****' + String(Math.floor(1000 + Math.random() * 9000)),
        preferredLang: state.lang
      };
      state.accounts.push(newAcc);
      saveAccounts(state.accounts);
      state.currentUser = newAcc;
      state.tempSignup = { name: '', pin: '', village: '' };

      state.stage = 'BOOKING_LISTEN';
      setAssistantMessage(t.pinReminder, t.askJourney, true);
      renderApp();
    }

    function attemptReturningLogin(name, pin) {
      const hashed = hashPinSync(name, pin);
      const match = state.accounts.find(
        a => a.name.toLowerCase() === name.toLowerCase() && a.pinHash === hashed
      );
      if (match) {
        state.currentUser = match;
        // Restore user's native preferred language if not explicitly locked to another
        if (!state.langLocked && match.preferredLang && I18N[match.preferredLang]) {
          state.lang = match.preferredLang;
          document.getElementById('langSelect').value = state.lang;
        }
        const t = I18N[state.lang];
        state.tempLoginName = '';
        state.stage = 'BOOKING_LISTEN';
        setAssistantMessage(t.loginSuccess(match.name), t.askJourney, true);
        renderApp();
      } else {
        setAssistantMessage(I18N[state.lang].loginFailed);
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
        if (srcMatch.exact) state.booking.from = srcMatch.station;
        else state.fuzzyQueue.push({ field: 'from', candidate: srcMatch.station });
      }
      if (dstMatch) {
        if (dstMatch.exact) state.booking.to = dstMatch.station;
        else state.fuzzyQueue.push({ field: 'to', candidate: dstMatch.station });
      }

      saveDraft(state.booking);
      if (state.fuzzyQueue.length > 0) { promptNextFuzzy(); return; }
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
      if (!state.booking.voiceConfirmed) {
        setAssistantMessage(t.confirmBooking(getStationLabel(state.booking.from), getStationLabel(state.booking.to), state.booking.passengers, state.booking.totalFare));
        return;
      }
      if (state.booking.paymentStatus === 'PROCESSING' || state.booking.paymentStatus === 'CONFIRMED') {
        setAssistantMessage(t.duplicatePayBlocked);
        document.getElementById('statIdempotency').textContent = `Blocked Duplicate (${state.booking.idempotencyKey.slice(-6)})`;
        return;
      }
      if (state.network === 'offline') {
        state.booking.paymentStatus = 'QUEUED_OFFLINE';
        state.pendingResumePayment = true;
        saveDraft(state.booking);
        document.getElementById('statIdempotency').textContent = 'Queued Offline • Safe';
        setAssistantMessage(t.weakNetwork, t.weakNetworkSub, true);
        renderApp();
        return;
      }

      state.booking.paymentStatus = 'PROCESSING';
      document.getElementById('statIdempotency').textContent = `Locked • ${state.booking.idempotencyKey.slice(-6)}`;
      renderApp();

      const waitMs = state.network === '2g' ? 1800 : 850;
      scheduleTimer(() => {
        const curT = I18N[state.lang];
        if (state.network === 'offline') {
          state.booking.paymentStatus = 'QUEUED_OFFLINE';
          state.pendingResumePayment = true;
          saveDraft(state.booking);
          setAssistantMessage(curT.weakNetwork, curT.weakNetworkSub, true);
          renderApp();
          return;
        }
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
        from: null, to: null, passengers: 1, distanceKm: 0,
        farePerPerson: 0, totalFare: 0, voiceConfirmed: false,
        idempotencyKey: null, paymentStatus: 'IDLE', ticketNo: null, bookedAt: null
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
        b.className = 'net-btn py-2 px-2 rounded-xl text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition';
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
        saveDraft(state.booking);
        speakText(t.weakNetwork);
      }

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
    // 10. UI RENDERING (100% LOCALIZED PER USER NATIVE LANGUAGE)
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
        if (i < active) el.className = 'py-1 rounded-lg bg-emerald-100 text-emerald-800 transition';
        else if (i === active) el.className = 'py-1 rounded-lg bg-[#0F2942] text-white transition';
        else el.className = 'py-1 rounded-lg bg-white text-slate-400 transition';
      }
      document.getElementById('replaySpeechBtn').textContent = t.replayBtn;
    }

    function renderStageContent() {
      const container = document.getElementById('stageContent');
      const micContainer = document.getElementById('micContainer');
      const t = I18N[state.lang];
      const u = t.ui;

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
          setAssistantMessage(I18N[state.lang].askNameAndPin);
          renderApp();
        });
        return;
      }

      if (['SIGNUP_NAME', 'SIGNUP_PIN', 'SIGNUP_VILLAGE', 'LOGIN_LISTEN', 'LOGIN_PIN'].includes(state.stage)) {
        const iconMap = { SIGNUP_NAME: '🪪', SIGNUP_PIN: '🔢', SIGNUP_VILLAGE: '🏡', LOGIN_LISTEN: '🔑', LOGIN_PIN: '🔢' };
        container.innerHTML = `
          <div class="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-5 text-center">
            <div class="text-4xl mb-2">${iconMap[state.stage]}</div>
            <p class="text-lg font-extrabold text-slate-800">${t.stageLabels[state.stage]}</p>
            ${state.tempSignup.name ? `<p class="text-sm font-semibold text-slate-500 mt-1">👤 ${state.tempSignup.name}</p>` : ''}
          </div>
        `;
        return;
      }

      if (state.stage === 'SIGNUP_PIN_CONFIRM') {
        container.innerHTML = `
          <div class="bg-orange-50 border-2 border-orange-200 rounded-2xl p-4 text-center space-y-3">
            <p class="text-2xl font-black tracking-[0.35em] text-orange-900">● ● ● ●</p>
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
                <span class="text-[11px] font-bold uppercase text-slate-400 block">${u.from}</span>
                <span class="text-lg font-extrabold text-[#0F2942]">${state.booking.from ? state.booking.from.code : '---'}</span>
                <span class="text-xs text-slate-600 block truncate">${state.booking.from ? getStationLabel(state.booking.from) : u.speakStation}</span>
              </div>
              <span class="text-xl font-black text-orange-500">➔</span>
              <div class="flex-1 bg-white rounded-xl p-3 border border-slate-200 text-center">
                <span class="text-[11px] font-bold uppercase text-slate-400 block">${u.to}</span>
                <span class="text-lg font-extrabold text-[#0F2942]">${state.booking.to ? state.booking.to.code : '---'}</span>
                <span class="text-xs text-slate-600 block truncate">${state.booking.to ? getStationLabel(state.booking.to) : u.speakStation}</span>
              </div>
            </div>
            <div class="text-center text-xs font-semibold text-slate-500">
              🚂 ${state.network === 'offline' ? u.offlineActive : u.offlineReady}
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
            <span class="inline-block px-3 py-1 rounded-full bg-amber-200 text-amber-950 text-xs font-extrabold uppercase">${u.stationCheck}</span>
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
        document.getElementById('fuzzyYesBtn').addEventListener('click', () => handleVoiceInput(t.yesLabel, true));
        document.getElementById('fuzzyNoBtn').addEventListener('click', () => handleVoiceInput(t.noLabel, true));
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
                <span class="block text-[11px] font-bold text-slate-400">${b.distanceKm} km • ${u.secondOrd}</span>
              </div>
              <div class="text-right">
                <span class="text-2xl font-black text-[#0F2942]">${b.to.code}</span>
                <span class="block text-xs font-bold text-slate-600">${getStationLabel(b.to)}</span>
              </div>
            </div>

            <div class="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2">
              <span class="text-sm font-bold text-slate-700">👥 ${u.passengers}</span>
              <div class="flex items-center gap-3">
                <button id="paxMinus" type="button" class="w-9 h-9 rounded-full bg-white border-2 border-slate-300 text-lg font-black text-slate-800 hover:bg-slate-100">−</button>
                <span class="text-xl font-black text-[#0F2942] w-6 text-center">${b.passengers}</span>
                <button id="paxPlus" type="button" class="w-9 h-9 rounded-full bg-white border-2 border-slate-300 text-lg font-black text-slate-800 hover:bg-slate-100">+</button>
              </div>
            </div>

            <div class="flex items-center justify-between bg-emerald-50 rounded-xl px-4 py-2.5 border border-emerald-200">
              <span class="text-sm font-bold text-emerald-900">${u.totalFare}</span>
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
              <span class="text-xs font-extrabold uppercase tracking-wider text-emerald-700">${u.voiceConfirmed}</span>
              <span class="text-xs font-bold text-slate-500">${getStationLabel(b.from)} ➔ ${getStationLabel(b.to)} (${b.passengers})</span>
            </div>
            <div class="flex items-center justify-between bg-slate-50 rounded-xl p-3 border border-slate-200">
              <div>
                <span class="text-xs text-slate-500 block">${u.safeUpi}</span>
                <span class="text-sm font-extrabold text-slate-800">${tokenMask}</span>
              </div>
              <span class="text-2xl font-black text-[#0F2942]">₹${b.totalFare}</span>
            </div>
            <button id="payNowBtn" type="button"
              class="w-full py-4 rounded-2xl ${isProcessing ? 'bg-slate-400' : 'bg-emerald-600 hover:bg-emerald-700'} text-white font-extrabold text-lg shadow-lg transition flex items-center justify-center gap-2">
              ${isProcessing ? '⏳ ' + u.processingPay : (isQueued ? '⏳ ' + u.waitingNet : '🔒 ' + t.payBtn(b.totalFare))}
            </button>
            <button id="testDoublePayBtn" type="button" class="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition">
              ${u.retryGuard}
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
                  <span class="text-[11px] font-bold uppercase tracking-wider opacity-90">${u.ticketHeader}</span>
                  <h3 class="text-lg font-black leading-tight">${u.ticketTitle}</h3>
                </div>
                <span class="px-2.5 py-1 rounded-lg bg-white text-emerald-800 text-xs font-black">${u.paid} ₹${b.totalFare}</span>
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
                    <span class="text-[10px] font-bold text-slate-500 uppercase block">${u.passengers}</span>
                    <span class="text-xl font-black text-slate-900">${b.passengers}</span>
                  </div>
                  <div>
                    <span class="text-[10px] font-bold text-slate-500 uppercase block">${u.classLabel}</span>
                    <span class="text-lg font-black text-slate-900">II ORD</span>
                  </div>
                  <div>
                    <span class="text-[10px] font-bold text-slate-500 uppercase block">${u.validLabel}</span>
                    <span class="text-lg font-black text-emerald-700">${u.validHrs}</span>
                  </div>
                </div>

                <div class="flex items-center justify-between gap-3 pt-1">
                  <div class="text-xs space-y-1">
                    <p class="font-extrabold text-slate-800">${u.ticketNo}: <span class="font-mono text-[#0F2942]">${b.ticketNo}</span></p>
                    <p class="text-slate-600 font-semibold">${dateStr} • ${timeStr}</p>
                    <p class="text-slate-600 font-semibold">${u.passengerName}: ${state.currentUser ? state.currentUser.name : 'Guest'}</p>
                  </div>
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
              ${u.speakTicket}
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
      const t = I18N[state.lang];
      let chips = [];

      if (state.stage === 'WELCOME' || state.stage === 'LOGIN_LISTEN') {
        chips = [
          { label: 'Returning: "Ramesh 1234"', text: 'Ramesh 1234', skipDetect: true },
          { label: 'HI: "मेरा नाम सुनीता है"', text: 'मेरा नाम सुनीता है', skipDetect: false },
          { label: 'MR: "माझे नाव प्रिया आहे"', text: 'माझे नाव प्रिया आहे', skipDetect: false },
          { label: 'TE: "నా పేరు రవి"', text: 'నా పేరు రవి', skipDetect: false },
          { label: 'TA: "என் பெயர் கார்த்திக்"', text: 'என் பெயர் கார்த்திக்', skipDetect: false },
          { label: 'KN: "ನನ್ನ ಹೆಸರು ಅನಿಲ್"', text: 'ನನ್ನ ಹೆಸರು ಅನಿಲ್', skipDetect: false },
          { label: 'ML: "എന്റെ പേര് അരുൺ"', text: 'എന്റെ പേര് അരുൺ', skipDetect: false }
        ];
      } else if (state.stage === 'SIGNUP_NAME') {
        chips = [
          { label: '"सुनीता"', text: 'सुनीता', skipDetect: true },
          { label: '"प्रिया"', text: 'प्रिया', skipDetect: true },
          { label: '"రవి"', text: 'రవి', skipDetect: true },
          { label: '"Ramesh" (Duplicate)', text: 'Ramesh', skipDetect: true }
        ];
      } else if (state.stage === 'SIGNUP_PIN' || state.stage === 'LOGIN_PIN') {
        chips = [
          { label: '"4 2 7 9"', text: '4279', skipDetect: true },
          { label: '"1 2 3 4" (Tiebreaker)', text: '1234', skipDetect: true }
        ];
      } else if (state.stage === 'SIGNUP_PIN_CONFIRM' || state.stage === 'FUZZY_CONFIRM' || state.stage === 'BOOKING_CONFIRM') {
        chips = [
          { label: `${t.langName}: "${t.yesLabel}"`, text: t.yesLabel, skipDetect: true },
          { label: `${t.langName}: "${t.noLabel}"`, text: t.noLabel, skipDetect: true }
        ];
      } else if (state.stage === 'SIGNUP_VILLAGE') {
        chips = [
          { label: '"रामपुर"', text: 'रामपुर', skipDetect: true },
          { label: '"Safedabad"', text: 'Safedabad', skipDetect: true }
        ];
      } else if (state.stage === 'BOOKING_LISTEN') {
        chips = [
          { label: 'HI: "मुझे बाराबंकी से लखनऊ जाना है"', text: 'मुझे बाराबंकी से लखनऊ जाना है', skipDetect: false },
          { label: 'MR: "मला पुण्यावरून मुंबईला जायचे आहे"', text: 'मला पुण्यावरून मुंबईला जायचे आहे', skipDetect: false },
          { label: 'TE: "నేను హైదరాబాద్ నుండి విజయవాడ వెళ్ళాలి"', text: 'నేను హైదరాబాద్ నుండి విజయవాడ వెళ్ళాలి', skipDetect: false },
          { label: 'TA: "நான் சென்னையில் இருந்து மதுரை செல்ல வேண்டும்"', text: 'நான் சென்னையில் இருந்து மதுரை செல்ல வேண்டும்', skipDetect: false },
          { label: 'KN: "ನಾನು ಬೆಂಗಳೂರಿನಿಂದ ಮೈಸೂರಿಗೆ ಹೋಗಬೇಕು"', text: 'ನಾನು ಬೆಂಗಳೂರಿನಿಂದ ಮೈಸೂರಿಗೆ ಹೋಗಬೇಕು', skipDetect: false },
          { label: 'ML: "ഞാൻ എറണാകുളം മുതൽ തിരുവനന്തപുരം വരെ"', text: 'ഞാൻ എറണാകുളം മുതൽ തിരുവനന്തപുരം വരെ', skipDetect: false },
          { label: 'Fuzzy: "Barabnki to Laknau 2"', text: 'Barabnki to Laknau 2', skipDetect: true }
        ];
      } else if (state.stage === 'PAYMENT') {
        chips = [
          { label: `${t.langName}: "${t.payBtn(state.booking.totalFare)}"`, text: t.yesLabel, skipDetect: true }
        ];
      } else if (state.stage === 'TICKET_SHOWN') {
        chips = [
          { label: `${t.langName}: "${t.bookAnother}"`, text: 'new', skipDetect: true }
        ];
      }

      box.innerHTML = '';
      chips.forEach(c => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-left text-xs font-semibold px-3 py-2 rounded-xl bg-slate-100 hover:bg-orange-100 hover:text-orange-950 text-slate-800 border border-slate-200 transition';
        btn.textContent = c.label;
        btn.addEventListener('click', () => handleVoiceInput(c.text, c.skipDetect));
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
      state.langLocked = true; // Respect explicit user language selection across all steps!
      if (state.currentUser) {
        state.currentUser.preferredLang = state.lang;
        saveAccounts(state.accounts);
      }
      const [mainP, subP] = getCurrentStagePrompt();
      setAssistantMessage(mainP, subP, true);
      if (state.network === 'offline') {
        const t = I18N[state.lang];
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
      state.langLocked = false;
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
        return null;
      }
    }

    (function init() {
      const t = I18N[state.lang];
      setAssistantMessage(t.welcomeTitle, t.welcomeSub, false);
      renderApp();
      syncBackend('/api/health').then(r => { if (r && r.status === 'ok') { const el = document.getElementById('statCache'); if (el) el.textContent = r.cached_stations + ' stations (API + Offline)'; } });
    })();
