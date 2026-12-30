/* Guided demo on /demo/.
   Asha, a cartoon guide, walks a visitor through real screen recordings of the demo software
   (the same recordings as the video tour: /tour/media/*.mp4, 1280x760; the phone one is 390x780).
   Each chapter is a list of beats:
     { play: [from, to], rate, ff }      play part of a recording; ff labels a fast-forward
     { say, hi, at, zoom, focus, pos }   freeze at `at` seconds, zoom the camera to `zoom`, light up `focus`,
                                         and Asha says the line (hi = the Hindi line). Boxes are fractions
                                         of the video frame: R(x, y, width, height).
     { cut: t }                          jump ahead to t seconds with a quick flash
   The times and boxes were read off the recordings frame by frame. If a recording is replaced,
   check them again. The demo page also wakes the live demo server here (see "Live demo status"). */
(function () {
  "use strict";
  const root = document.getElementById("guided");
  if (!root) return;

  const R = (x, y, w, h) => ({ x, y, w, h });
  const OCC = R(.22, .44, .5, .2), OCC_F = R(.235, .475, .27, .11);   // bed occupancy strip on the IPD page

  const CHAPTERS = [
    { id: "opd", title: "Reception", sub: "Register and print the slip", path: "opd/new", beats: [
      { at: 0, pos: "right", wave: true,
        say: "Hi, I'm Asha! Let me show you one patient's day at a hospital that runs on Tenvura. These are real recordings of the software, and every patient is made up.",
        hi: "नमस्ते, मैं आशा हूँ! चलिए, आपको Tenvura पर चलने वाले एक अस्पताल में एक मरीज़ का पूरा दिन दिखाती हूँ। ये सॉफ़्टवेयर की असली रिकॉर्डिंग हैं, और हर मरीज़ काल्पनिक है।" },
      { play: [0, 5.6], rate: 3, ff: "Logging in" },
      { at: 6.0, zoom: R(.22, .23, .77, .2), focus: R(.228, .248, .755, .163),
        say: "This is reception's home screen: today's patients, admitted patients, free beds and today's collection, all at a glance.",
        hi: "यह रिसेप्शन की होम स्क्रीन है: आज के मरीज़, भर्ती मरीज़, खाली बेड और आज की वसूली, सब एक नज़र में।" },
      { play: [6.0, 8.2], rate: 1 },
      { play: [8.2, 16.8], rate: 4, ff: "Typing the patient's details" },
      { play: [16.8, 19.0], rate: 1 },
      { at: 19.0, zoom: R(.23, .33, .5, .27), focus: R(.235, .355, .475, .225),
        say: "Now the clever part. Pick the doctor, and the fee fills itself. Nobody at the desk has to remember a price list.",
        hi: "अब काम की बात। डॉक्टर चुनिए, और फ़ीस अपने आप भर जाती है। रिसेप्शन पर किसी को रेट याद नहीं रखने पड़ते।" },
      { play: [19.0, 21.4], rate: 1.5 },
      { at: 22.0, zoom: R(.3, .23, .4, .54), focus: R(.305, .25, .39, .5),
        say: "Saved! Ravi gets a patient ID and a visit number, and his slip is one click away.",
        hi: "सेव हो गया! रवि को मरीज़ ID और विज़िट नंबर मिल गया, और उसकी पर्ची बस एक क्लिक दूर है।" },
      { play: [22.0, 24.5], rate: 2, ff: "Opening the slip" },
      { at: 24.5, zoom: R(.43, .12, .56, .36), focus: R(.905, .325, .075, .125),
        say: "The slip carries your logo, the doctor's details and a private QR code. Scan it later, and Ravi's record opens.",
        hi: "पर्ची पर आपका लोगो, डॉक्टर की जानकारी और एक निजी QR कोड होता है। बाद में इसे स्कैन करें, तो रवि का रिकॉर्ड खुल जाता है।" }
    ] },
    { id: "billing", title: "Billing counter", sub: "Tests in one click", path: "billing/investigations", beats: [
      { play: [0, 2.8], rate: 2, ff: "Searching by mobile number" },
      { at: 3.0, zoom: R(.35, .5, .52, .5), focus: R(.375, .665, .46, .33),
        say: "At the billing counter, find any patient by mobile number. Their details and last visit come up straight away.",
        hi: "बिलिंग काउंटर पर किसी भी मरीज़ को मोबाइल नंबर से ढूँढिए। उसकी जानकारी और पिछली विज़िट तुरंत सामने आ जाती है।" },
      { play: [3.0, 6.0], rate: 1.5 },
      { at: 6.0, zoom: R(.29, .17, .63, .38), focus: R(.305, .425, .565, .09),
        say: "Common tests are one click each: X-ray, ECG, CT scans. The rate comes from your own price list.",
        hi: "आम जाँचें बस एक क्लिक में: एक्स-रे, ECG, CT स्कैन। रेट आपकी अपनी रेट लिस्ट से आता है।" },
      { play: [6.0, 10.6], rate: 2, ff: "Adding an X-ray and an ECG" },
      { play: [10.6, 11.0], rate: 1 },
      { at: 11.0, zoom: R(.29, .5, .63, .48), focus: R(.3, .565, .61, .39),
        say: "The total adds itself up. Take cash, UPI or card, even a mix, and save. It goes straight into today's collection.",
        hi: "कुल रकम अपने आप जुड़ जाती है। नकद, UPI या कार्ड लीजिए, चाहें तो मिलाकर भी, और सेव कीजिए। सब सीधे आज की वसूली में जुड़ जाता है।" },
      { play: [11.0, 13.6], rate: 1.5 }
    ] },
    { id: "ipd", title: "Beds & admission", sub: "Live beds, admit in steps", path: "ipd", beats: [
      { play: [0, 2.0], rate: 1.5 },
      { at: 2.0, zoom: OCC, focus: OCC_F,
        say: "Here are the beds, live. Two are taken and five are free, and the count changes by itself as patients come and go.",
        hi: "ये रहे बेड, लाइव। दो भरे हैं और पाँच खाली, और मरीज़ों के आने-जाने के साथ गिनती अपने आप बदलती है।" },
      { at: 2.0, zoom: R(.7, .44, .29, .2), focus: R(.71, .49, .27, .1),
        say: "Ward by ward too: semi-private, private and emergency.",
        hi: "वार्ड के हिसाब से भी: सेमी-प्राइवेट, प्राइवेट और इमरजेंसी।" },
      { play: [2.0, 10.2], rate: 4, ff: "Finding the patient" },
      { play: [10.2, 13.0], rate: 1.5 },
      { at: 13.0, zoom: R(.3, .1, .62, .3), focus: R(.612, .168, .29, .105),
        say: "Choose the ward, then a bed. The list shows that ward's free beds, with the charge per day.",
        hi: "वार्ड चुनिए, फिर बेड। सूची में उस वार्ड के खाली बेड, रोज़ के चार्ज के साथ, दिखते हैं।" },
      { play: [13.0, 15.0], rate: 1.5 },
      { cut: 18.3 },
      { at: 18.5, zoom: OCC, focus: OCC_F,
        say: "Admitted! Three beds are taken now, and four are left.",
        hi: "भर्ती हो गया! अब तीन बेड भरे हैं, और चार बचे हैं।" },
      { play: [18.5, 20.0], rate: 1 },
      { at: 20.0, zoom: R(.22, .47, .77, .2), focus: R(.23, .495, .75, .145),
        say: "Ravi is in bed SPW-NAC-01, with his doctor and admission time. Advance, OT and bill are one click away.",
        hi: "रवि बेड SPW-NAC-01 पर है, अपने डॉक्टर और भर्ती के समय के साथ। एडवांस, OT और बिल बस एक क्लिक दूर हैं।" }
    ] },
    { id: "discharge", title: "Discharge", sub: "Final bill, worked out", path: "ipd/discharge", beats: [
      { play: [0, 2.0], rate: 1 },
      { at: 2.0, zoom: R(.19, .05, .62, .36), focus: R(.2, .14, .6, .12),
        say: "When Ravi is ready to go home, discharge him right from the bed list. His details are already filled in.",
        hi: "जब रवि घर जाने को तैयार हो, तो बेड की सूची से ही डिस्चार्ज कीजिए। उसकी जानकारी पहले से भरी है।" },
      { play: [2.0, 10.6], rate: 4, ff: "Typing the diagnosis" },
      { play: [10.6, 11.0], rate: 1 },
      { at: 11.0, zoom: R(.19, .3, .62, .37), focus: R(.2, .355, .6, .24),
        say: "The final bill works itself out: file charge, bed days and the doctor's fee, minus the discount and any advance already paid.",
        hi: "फ़ाइनल बिल अपने आप बनता है: फ़ाइल चार्ज, बेड के दिन और डॉक्टर की फ़ीस, फिर छूट और पहले दिया एडवांस घटाकर।" },
      { play: [11.0, 12.5], rate: 1 },
      { at: 12.5, zoom: OCC, focus: OCC_F,
        say: "And his bed is free again, without anyone touching a register.",
        hi: "और उसका बेड फिर से खाली, बिना किसी रजिस्टर को छुए।" },
      { play: [12.5, 15.0], rate: 1.5 },
      { at: 15.0, zoom: R(.2, .3, .6, .4), focus: R(.485, .512, .3, .105),
        say: "The bill prints with your hospital's name, paid in full. The discharge summary is one click away.",
        hi: "बिल आपके अस्पताल के नाम के साथ छपता है, पूरा भुगतान दर्ज। डिस्चार्ज समरी बस एक क्लिक दूर है।" }
    ] },
    { id: "reports", title: "Owner's reports", sub: "The day's money, by mode", path: "reports/daily", beats: [
      { play: [0, 6.5], rate: 4, ff: "The owner logs in" },
      { play: [6.5, 14.6], rate: 3, ff: "Opening this week's report" },
      { at: 15.0, zoom: R(.24, .3, .5, .48), focus: R(.245, .355, .475, .4),
        say: "Now the owner's side. The whole week's money, split by cash, UPI and card. No adding up at night.",
        hi: "अब मालिक की तरफ़। पूरे हफ़्ते की वसूली, नकद, UPI और कार्ड में बँटी हुई। रात को जोड़-घटाना नहीं।" },
      { play: [15.0, 17.0], rate: 1 },
      { at: 17.0, zoom: R(.24, .34, .74, .56), focus: R(.245, .37, .72, .51),
        say: "Day by day as well, so an odd day stands out at once.",
        hi: "दिन के हिसाब से भी, ताकि कोई अलग-सा दिन तुरंत नज़र आ जाए।" },
      { play: [17.0, 23.5], rate: 3, ff: "Opening doctor-wise revenue" },
      { at: 23.5, zoom: R(.24, .52, .74, .48), focus: R(.245, .615, .72, .38),
        say: "And how many patients each doctor saw, and what they brought in.",
        hi: "और हर डॉक्टर ने कितने मरीज़ देखे, और उनसे कितनी कमाई हुई।" }
    ] },
    { id: "phone", title: "On the phone", sub: "Everything, anywhere", path: "ipd", phone: true, beats: [
      { play: [0, 6.4], rate: 4, ff: "Logging in on the phone" },
      { play: [6.4, 9.5], rate: 1.5 },
      { at: 9.5, zoom: R(0, .4, 1, .57), focus: R(.03, .43, .94, .52),
        say: "It all works on a phone too. The owner can see today's patients from home...",
        hi: "यह सब फ़ोन पर भी चलता है। मालिक घर बैठे आज के मरीज़ देख सकते हैं..." },
      { play: [9.5, 15.0], rate: 2, ff: "Opening the beds" },
      { at: 15.0, zoom: R(0, .34, 1, .26), focus: R(.03, .37, .94, .2),
        say: "...and every bed in the hospital, from anywhere.",
        hi: "...और अस्पताल का हर बेड, कहीं से भी।" }
    ] }
  ];
  const OUTRO = {
    say: "That was a whole hospital day. Now try it yourself: it's free, and nothing you do can break it.",
    hi: "यह था अस्पताल का पूरा दिन। अब खुद आज़माइए: यह मुफ़्त है, और आप कुछ भी करें, कुछ नहीं बिगड़ेगा।"
  };
  const HELLO = { say: "Hi, I'm Asha. Shall I show you around the software?", hi: "नमस्ते, मैं आशा हूँ। क्या मैं आपको सॉफ़्टवेयर दिखाऊँ?" };
  // Hindi for text this script writes (the page's own text is in assets/i18n-hi.js)
  const HI = {
    "Reception": "रिसेप्शन", "Register and print the slip": "रजिस्ट्रेशन और पर्ची",
    "Billing counter": "बिलिंग काउंटर", "Tests in one click": "एक क्लिक में जाँचें",
    "Beds & admission": "बेड और भर्ती", "Live beds, admit in steps": "लाइव बेड, आसान भर्ती",
    "Discharge": "डिस्चार्ज", "Final bill, worked out": "फ़ाइनल बिल, अपने आप",
    "Owner's reports": "मालिक की रिपोर्ट", "The day's money, by mode": "दिन की वसूली, तरीके के हिसाब से",
    "On the phone": "फ़ोन पर", "Everything, anywhere": "सब कुछ, कहीं से भी",
    "Logging in": "लॉग इन हो रहा है", "Typing the patient's details": "मरीज़ का विवरण भरा जा रहा है",
    "Searching by mobile number": "मोबाइल नंबर से खोज", "Adding an X-ray and an ECG": "एक्स-रे और ECG जोड़े जा रहे हैं",
    "Finding the patient": "मरीज़ को ढूँढा जा रहा है", "Typing the diagnosis": "डायग्नोसिस लिखा जा रहा है",
    "The owner logs in": "मालिक लॉग इन कर रहे हैं", "Opening this week's report": "इस हफ़्ते की रिपोर्ट खुल रही है",
    "Opening doctor-wise revenue": "डॉक्टर के हिसाब से कमाई खुल रही है", "Logging in on the phone": "फ़ोन पर लॉग इन",
    "Opening the beds": "बेड खुल रहे हैं", "Opening the slip": "पर्ची खुल रही है", "Skipping ahead": "आगे बढ़ते हैं", "Fast forward": "तेज़ी से आगे",
    "Chapter": "भाग", "of": "में से", "Play": "चलाएँ", "Pause": "रोकें", "Back": "पीछे", "Next": "आगे",
    "Voice on": "आवाज़ चालू", "Voice off": "आवाज़ बंद", "Full screen": "पूरी स्क्रीन", "Playback speed": "रफ़्तार",
    "This device has no Hindi voice. The captions stay on.": "इस डिवाइस में हिंदी आवाज़ नहीं है। कैप्शन चालू रहेंगे।",
    "This device has no voice. The captions stay on.": "इस डिवाइस में आवाज़ नहीं है। कैप्शन चालू रहेंगे।",
    "This device's Hindi voice isn't answering. The captions stay on.": "इस डिवाइस की हिंदी आवाज़ जवाब नहीं दे रही। कैप्शन चालू रहेंगे।",
    "This device's voice isn't answering. The captions stay on.": "इस डिवाइस की आवाज़ जवाब नहीं दे रही। कैप्शन चालू रहेंगे।",
    "Asha speaks with your device's own computer voice.": "आशा आपके डिवाइस की अपनी कंप्यूटर आवाज़ में बोलती है।",
    "Tap for sound": "आवाज़ के लिए टैप करें"
  };

  /* ---------- helpers ---------- */
  const $ = id => document.getElementById(id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isHi = () => document.documentElement.lang === "hi";
  const t = en => (isHi() && HI[en]) || en;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const countWords = s => s.trim().split(/\s+/).length;
  const fmt = ms => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

  const player = $("gdPlayer"), view = $("gdView"), device = $("gdDevice"), cam = $("gdCam"), video = $("gdVideo"),
        spot = $("gdSpot"), guide = $("gdGuide"), asha = $("gdAsha"), bubble = $("gdBubble"), lineEl = $("gdLine"),
        caption = $("gdCaption"), ffEl = $("gdFF"), pausedEl = $("gdPaused"), card = $("gdCard"), flashEl = $("gdFlash"),
        poster = $("gdPoster"), endEl = $("gdEnd"), track = $("gdTrack"), timeEl = $("gdTime"), playBtn = $("gdPlay"),
        speedBtn = $("gdSpeed"), voiceBtn = $("gdVoice"), toast = $("gdToast"), live = $("gdLive"), unmuteBtn = $("gdUnmute");

  /* ---------- Asha (drawn here so the page stays light) ---------- */
  asha.innerHTML = `<svg class="asha-svg" viewBox="0 0 220 260" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="gdSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d49a72"/><stop offset="1" stop-color="#c2845c"/></linearGradient>
    <linearGradient id="gdHair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b1d28"/><stop offset="1" stop-color="#130d14"/></linearGradient>
    <linearGradient id="gdCoat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3f8f"/><stop offset="1" stop-color="#132a63"/></linearGradient>
  </defs>
  <g class="a-body">
    <path d="M60 100C54 52 84 28 112 28c32 0 54 26 50 72-2 32 6 56 12 78H48c6-22 14-46 12-78z" fill="url(#gdHair)"/>
    <path d="M26 262c2-48 30-72 66-80h36c36 8 64 32 66 80z" fill="url(#gdCoat)"/>
    <path d="M92 182l18 44 18-44z" fill="#12b3a4"/>
    <path d="M92 182l18 44-11 14-21-42z" fill="#2a4fa6"/>
    <path d="M128 182l-18 44 11 14 21-42z" fill="#2a4fa6"/>
    <g transform="translate(142 210) rotate(-4)"><rect width="30" height="19" rx="4" fill="#fff"/><rect width="30" height="6" rx="3" fill="#2457f5"/><circle cx="8" cy="12.5" r="3.2" fill="#c9d6ff"/><rect x="14" y="10" width="12" height="2.4" rx="1.2" fill="#c3cbe0"/><rect x="14" y="14" width="9" height="2.4" rx="1.2" fill="#dbe1ee"/></g>
    <path d="M97 146v38q13 12 26 0v-38z" fill="#b5764f"/>
    <path d="M97 170q13 10 26 0v14q-13 12-26 0z" fill="#a86b46" opacity=".55"/>
    <g class="a-head">
      <ellipse cx="73" cy="101" rx="7" ry="10" fill="#c58560"/>
      <ellipse cx="147" cy="101" rx="7" ry="10" fill="#c58560"/>
      <circle cx="73" cy="114" r="3.2" fill="#f2c14e"/>
      <ellipse cx="110" cy="97" rx="37" ry="44" fill="url(#gdSkin)"/>
      <path d="M71 96c-5-38 19-54 43-54 26 0 42 18 37 50-5-18-21-30-43-29-15 1-28 13-37 33z" fill="url(#gdHair)"/>
      <path d="M108 63c14-5 32 1 43 29-9-12-23-20-39-22z" fill="#3a2a36" opacity=".32"/>
      <path d="M72 92c-6 20-4 42 4 58-8-6-14-28-12-48z" fill="url(#gdHair)"/>
      <path d="M85 84q8-5 16-1.5M119 82.5q8-3.5 16 1.5" fill="none" stroke="#2a1c22" stroke-width="3" stroke-linecap="round"/>
      <g class="a-eyes">
        <ellipse cx="94" cy="97" rx="4.4" ry="5.4" fill="#1d1626"/>
        <ellipse cx="126" cy="97" rx="4.4" ry="5.4" fill="#1d1626"/>
        <circle cx="95.6" cy="95.2" r="1.5" fill="#fff"/>
        <circle cx="127.6" cy="95.2" r="1.5" fill="#fff"/>
        <path d="M89.2 93.6l-3-2.2M130.8 93.6l3-2.2" stroke="#1d1626" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      <path d="M110 101q-3.5 9-.5 12.5 3 .5 4.5-2" fill="none" stroke="#a8694a" stroke-width="2" stroke-linecap="round"/>
      <circle cx="87" cy="113" r="7" fill="#ee8a78" opacity=".28"/>
      <circle cx="133" cy="113" r="7" fill="#ee8a78" opacity=".28"/>
      <path class="a-m0" d="M98 122q12 10 24 0" fill="none" stroke="#7a2e2e" stroke-width="3" stroke-linecap="round"/>
      <path class="a-m1" d="M99 121.5q11 9.5 22 0-11 3.5-22 0z" fill="#5a1f24"/>
      <g class="a-m2"><path d="M99 120.5q11 16.5 22 0-11 4-22 0z" fill="#5a1f24"/><ellipse cx="110" cy="129.5" rx="5" ry="2.4" fill="#d86a6a"/></g>
      <circle cx="147.5" cy="100" r="6.5" fill="#1d2433"/>
      <path d="M147 106q1 20-22 22.5" fill="none" stroke="#1d2433" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="123.5" cy="128.6" r="3.2" fill="#1d2433"/>
    </g>
  </g>
  <g class="a-arm">
    <path d="M46 210c-1-22 0-42 2-62h19c1 20 2 40 3 62z" fill="url(#gdCoat)"/>
    <circle cx="58" cy="206" r="13" fill="#1a3478"/>
    <rect x="46.5" y="142" width="21" height="8" rx="3.5" fill="#e9eef8"/>
    <ellipse cx="57" cy="132" rx="9.5" ry="10.5" fill="#c98a62"/>
    <rect x="53.4" y="104" width="7.4" height="25" rx="3.7" fill="#c98a62"/>
    <ellipse cx="47.6" cy="134" rx="4" ry="6.5" transform="rotate(-24 47.6 134)" fill="#bd7f58"/>
    <path d="M60 126q6 2 5 9" fill="none" stroke="#a8694a" stroke-width="1.6" stroke-linecap="round"/>
  </g>
</svg>`;

  /* ---------- the beat list ---------- */
  const BEATS = [];
  CHAPTERS.forEach((c, ch) => {
    BEATS.push({ type: "title", ch });
    c.beats.forEach(b => BEATS.push(Object.assign({ ch, type: b.play ? "play" : b.cut != null ? "cut" : "say" }, b)));
  });
  BEATS.push({ type: "outro", ch: CHAPTERS.length - 1, say: OUTRO.say, hi: OUTRO.hi });
  for (const b of BEATS) {
    b.est = b.type === "title" ? 1700 : b.type === "play" ? (b.play[1] - b.play[0]) / b.rate * 1000
          : b.type === "cut" ? 700 : Math.max(2400, countWords(b.say) * 330 + 900);
  }
  const CUM = []; let TOTAL = 0;
  for (const b of BEATS) { CUM.push(TOTAL); TOTAL += b.est; }
  const CH_START = CHAPTERS.map((_, ch) => BEATS.findIndex(b => b.ch === ch));
  const CH_END = CHAPTERS.map((_, ch) => ch < CHAPTERS.length - 1 ? CUM[CH_START[ch + 1]] : TOTAL);
  const firstFrame = ch => { const b = BEATS.slice(CH_START[ch] + 1).find(x => x.ch === ch && (x.play || x.at != null)); return b ? (b.play ? b.play[0] : b.at) : 0; };

  /* ---------- state ---------- */
  let i = -1, playing = false, started = false, ended = false, speed = 1, voiceOn = true;
  let bt = 0, ready = false, token = 0, loadedCh = -1, side = "right", compact = false, autoPaused = false, userStopped = false;
  let say = null, raf = 0, last = 0, startOffset = 0, talkTimer = 0, walkTimer = 0, toastTimer = 0;

  /* ---------- chapters and progress ---------- */
  const chapsEl = $("gdChaps");
  function buildChapters() {
    chapsEl.innerHTML = "";
    CHAPTERS.forEach((c, ch) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "gd-chap"; b.dataset.ch = ch;
      b.innerHTML = `<b>${ch + 1}</b><span></span><i></i>`;
      b.querySelector("span").textContent = t(c.title);
      b.addEventListener("click", () => { userStopped = false; jump(CH_START[ch]); });
      chapsEl.appendChild(b);
    });
    track.innerHTML = "";
    CHAPTERS.forEach((c, ch) => {
      const seg = document.createElement("span");
      seg.className = "gd-seg"; seg.style.flexGrow = String(CH_END[ch] - CUM[CH_START[ch]]);
      seg.innerHTML = "<i></i>"; seg.title = t(c.title);
      track.appendChild(seg);
    });
  }
  function elapsed() {
    if (i < 0) return 0;
    const b = BEATS[i];
    return CUM[i] + Math.min(b.est, b.type === "play" ? bt : bt * speed);
  }
  function renderProgress() {
    const e = ended ? TOTAL : elapsed();
    [...track.children].forEach((seg, ch) => {
      const a = CUM[CH_START[ch]], z = CH_END[ch];
      seg.firstChild.style.width = clamp((e - a) / (z - a) * 100, 0, 100) + "%";
    });
    track.setAttribute("aria-valuenow", String(Math.round(e / TOTAL * 100)));
    track.setAttribute("aria-valuetext", `${fmt(e / speed)} / ${fmt(TOTAL / speed)}`);
    timeEl.textContent = `${fmt(e / speed)} / ${fmt(TOTAL / speed)}`;
    const ch = i < 0 ? -1 : BEATS[i].ch;
    [...chapsEl.children].forEach((el, n) => {
      el.classList.toggle("on", n === ch && !ended);
      el.classList.toggle("done", ended || n < ch);
      const a = CUM[CH_START[n]], z = CH_END[n];
      el.lastChild.style.width = clamp((e - a) / (z - a) * 100, 0, 100) + "%";
    });
  }

  /* ---------- video ---------- */
  function waitFor(el, ev, ms) {
    return new Promise(res => { let done = false; const fin = () => { if (done) return; done = true; el.removeEventListener(ev, fin); res(); }; el.addEventListener(ev, fin); setTimeout(fin, ms); });
  }
  async function loadChapter(ch) {
    if (loadedCh === ch) return;
    const c = CHAPTERS[ch];
    loadedCh = ch;
    $("gdAddr").textContent = `demo-hospital/${c.path}`;
    view.classList.toggle("is-phone", !!c.phone);
    video.poster = `/tour/media/${c.id}.jpg`;
    video.preload = "auto";
    video.src = `/tour/media/${c.id}.mp4`;
    video.load();
    if (video.readyState < 2) await waitFor(video, "loadeddata", 9000);
  }
  function seek(time) {
    return new Promise(res => {
      if (Math.abs(video.currentTime - time) < 0.03) { res(); return; }
      let done = false; const fin = () => { if (done) return; done = true; video.removeEventListener("seeked", fin); res(); };
      video.addEventListener("seeked", fin);
      try { video.currentTime = time; } catch (e) { fin(); }
      setTimeout(fin, 2500);
    });
  }

  /* ---------- camera, spotlight, guide ---------- */
  const GUIDE_W = 0.31;   // share of the screen width the guide and her speech bubble take on wide screens
  const guideBox = s => s === "left" ? R(0, .34, GUIDE_W, .66) : R(1 - GUIDE_W, .34, GUIDE_W, .66);
  const overlap = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  function frameFor(b, s) {
    const phone = !!CHAPTERS[b.ch].phone, reserve = compact || phone ? 0 : GUIDE_W;
    const left = s === "left" ? reserve : 0, w = 1 - reserve;
    const z = b.zoom;
    if (!z) return { k: 1, tx: 0, ty: 0, fr: b.focus || null };
    const k = clamp(Math.min(w * .94 / z.w, .94 / z.h), 1, 2.4);
    const tx = clamp(left + w / 2 - (z.x + z.w / 2) * k, 1 - k, 0), ty = clamp(.5 - (z.y + z.h / 2) * k, 1 - k, 0);
    const f = b.focus || z;
    return { k, tx, ty, fr: { x: f.x * k + tx, y: f.y * k + ty, w: f.w * k, h: f.h * k } };
  }
  function chooseSide(b) {
    if (b.pos) return b.pos;
    if (compact || CHAPTERS[b.ch].phone) return "left";
    // Stand on the side away from what she is pointing at (so she walks across as the story moves),
    // unless that side would cover more of it
    const f = b.focus || b.zoom, away = f && f.x + f.w / 2 < .5 ? "right" : "left";
    const cover = s => { const { fr } = frameFor(b, s); return fr ? overlap(fr, guideBox(s)) : 0; };
    const other = away === "left" ? "right" : "left";
    return cover(away) <= cover(other) + 0.004 ? away : other;
  }
  function setCamera(b, s) {
    const { k, tx, ty, fr } = b ? frameFor(b, s) : { k: 1, tx: 0, ty: 0, fr: null };
    cam.style.transform = `translate(${(tx * 100).toFixed(3)}%, ${(ty * 100).toFixed(3)}%) scale(${k.toFixed(4)})`;
    if (fr) {
      Object.assign(spot.style, { left: fr.x * 100 + "%", top: fr.y * 100 + "%", width: fr.w * 100 + "%", height: fr.h * 100 + "%" });
      spot.classList.add("on");
    } else spot.classList.remove("on");
    return fr;
  }
  function moveGuide(s, center) {
    const was = guide.className;
    side = s;
    guide.classList.toggle("is-left", s === "left" && !center);
    guide.classList.toggle("is-right", s === "right" && !center);
    guide.classList.toggle("is-center", !!center);
    if (was !== guide.className && !reduce && started) {
      guide.classList.add("walking"); clearTimeout(walkTimer);
      walkTimer = setTimeout(() => guide.classList.remove("walking"), 1150);
    }
  }
  function point(fr, s) {
    asha.classList.remove("waving");
    if (!fr) { asha.classList.remove("pointing"); return; }
    const vw = view.clientWidth, vh = view.clientHeight;
    const aw = asha.offsetWidth || vw * .16, ah = aw * 260 / 220;
    const left = s === "left" ? vw * .01 : vw * .99 - aw;          // where Asha will stand
    const sx = left + aw * (s === "left" ? 1 - 58 / 220 : 58 / 220), sy = vh - ah * (1 - 206 / 260);   // her shoulder
    const fx = device.offsetLeft + (fr.x + fr.w / 2) * device.offsetWidth, fy = device.offsetTop + (fr.y + fr.h / 2) * device.offsetHeight;
    let deg = Math.atan2(fx - sx, -(fy - sy)) * 180 / Math.PI;     // 0 = straight up, negative = to the left
    if (s === "left") deg = -deg;                                   // she is drawn mirrored on the left
    asha.style.setProperty("--arm", clamp(deg, -82, -8).toFixed(1) + "deg");
    asha.classList.add("pointing");
  }
  function wave(on) { asha.classList.toggle("waving", !!on && !reduce); if (on) asha.classList.remove("pointing"); }
  function talk(on) {
    clearInterval(talkTimer); talkTimer = 0;
    asha.classList.remove("m1", "m2");
    asha.classList.toggle("talking", !!on);
    if (!on || reduce) return;
    talkTimer = setInterval(() => { const r = Math.random(); asha.classList.toggle("m1", r < .42); asha.classList.toggle("m2", r > .7); }, 115);
  }

  /* ---------- overlays ---------- */
  function showCard(ch) {
    const c = CHAPTERS[ch];
    $("gdCardN").textContent = `${t("Chapter")} ${ch + 1} ${t("of")} ${CHAPTERS.length}`;
    $("gdCardT").textContent = t(c.title);
    $("gdCardS").textContent = t(c.sub);
    card.hidden = false; card.classList.remove("show"); void card.offsetWidth; card.classList.add("show");
  }
  function hideCard() { card.classList.remove("show"); card.hidden = true; }
  function showFF(b) {
    const r = b.rate * speed;
    if (!b.ff && r < 2) { ffEl.hidden = true; return; }
    $("gdFFRate").textContent = `${+r.toFixed(1)}×`;
    $("gdFFText").textContent = b.ff ? t(b.ff) : "";
    ffEl.classList.remove("skip"); ffEl.hidden = false;
  }
  function flash() {
    flashEl.classList.remove("go"); void flashEl.offsetWidth; flashEl.classList.add("go");
    $("gdFFRate").textContent = "⏭"; $("gdFFText").textContent = t("Skipping ahead");
    ffEl.classList.add("skip"); ffEl.hidden = false;
  }
  function notice(msg) {
    toast.textContent = msg; toast.hidden = false; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.classList.remove("show"); toast.hidden = true; }, 4200);
  }

  /* ---------- lines, words and voice ---------- */
  function setLine(text) {
    lineEl.textContent = "";
    const spans = [], starts = []; let pos = 0;
    for (const part of text.split(/(\s+)/)) {
      if (part && !/^\s+$/.test(part)) {
        const sp = document.createElement("span"); sp.className = "w"; sp.textContent = part;
        lineEl.appendChild(sp); spans.push(sp); starts.push(pos);
      } else if (part) lineEl.appendChild(document.createTextNode(part));
      pos += part.length;
    }
    caption.textContent = text;
    return { text, spans, starts, lit: 0, charPos: 0, done: false, voice: false, utter: null, hold: 0 };
  }
  function lightWords(s, n) {
    n = Math.min(n, s.spans.length);
    for (let k = s.lit; k < n; k++) s.spans[k].classList.add("on");
    s.lit = Math.max(s.lit, n);
  }
  function showBubble() { bubble.hidden = false; bubble.classList.remove("pop"); void bubble.offsetWidth; bubble.classList.add("pop"); }
  function hideBubble() { bubble.hidden = true; }

  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  let voices = [];
  const loadVoices = () => { try { voices = synth.getVoices(); } catch (e) { voices = []; } };
  if (synth) { loadVoices(); if (synth.addEventListener) synth.addEventListener("voiceschanged", loadVoices); }
  const FEMALE = /female|woman|lekha|veena|heera|neerja|swara|kalpana|aditi|raveena|priya|isha|ananya|samantha|karen|moira|tessa|fiona|victoria|zira|aria|jenny|sonia|libby|natasha|susan|serena|हिन्दी/i;
  const MALE = /\b(male|rishi|ravi|hemant|prabhat|madhur|daniel|alex|fred|tom|aaron|arthur|oliver|george|ryan|guy|david|mark)\b/i;
  // A voice on the device itself is preferred: online voices (often the only Hindi one on Windows
  // and phones) skip a line said straight after another is stopped, and stop after about 15 seconds.
  function pickVoice(lang) {
    const prefs = lang === "hi" ? ["hi-in", "hi"] : ["en-in", "en-gb", "en-us", "en-au", "en"];
    const of = p => voices.filter(v => v.lang.replace("_", "-").toLowerCase().startsWith(p));
    const tests = [x => FEMALE.test(x.name) && !MALE.test(x.name), x => !MALE.test(x.name)];
    for (const local of [true, false]) for (const ok of tests) for (const p of prefs) {
      const v = of(p).find(x => !!x.localService === local && ok(x)); if (v) return v;
    }
    return null;
  }
  // Short pieces, cut after a full stop, danda, comma or colon, so no single piece runs past the
  // online voices' time limit. Each piece keeps its place in the line for the word highlighting.
  function pieces(text, base) {
    const out = []; let start = 0;
    const re = /[.!?।:;,]+\s+/g; let m;
    while ((m = re.exec(text))) {
      const end = m.index + m[0].length;
      if (end - start >= 60 || /[.!?।]/.test(m[0])) { out.push([start, end]); start = end; }
    }
    if (start < text.length) out.push([start, text.length]);
    return out.map(([a, b]) => ({ text: text.slice(a, b), at: base + a })).filter(x => x.text.trim());
  }
  // Phones and browsers let a page make sound only after the visitor has tapped or clicked on it.
  // A tap counts when the finger lifts (not when it lands), and Safari has no way to ask whether it
  // has happened, so the page keeps its own note of the first tap or key press that counted.
  let voiceFailed = false, waitingForTap = false, unlockedAt = -1e9, tapped = false, blocked = false, primed = false, misses = 0, heard = false;
  const activation = navigator.userActivation || null;
  const mayTalk = () => !blocked && (tapped || !!(activation && activation.hasBeenActive));
  function voiceLabel() {
    voiceBtn.setAttribute("aria-pressed", String(voiceOn));
    voiceBtn.querySelector("span").textContent = t(!voiceOn ? "Voice off" : waitingForTap ? "Tap for sound" : "Voice on");
    voiceBtn.classList.toggle("gd-nudge", voiceOn && waitingForTap);
    if (unmuteBtn) { unmuteBtn.querySelector("span").textContent = t("Tap for sound"); unmuteBtn.hidden = !(voiceOn && waitingForTap && playing); }
  }
  function askForTap() { waitingForTap = true; voiceLabel(); }
  function speak(s, from, now) {
    if (!synth || !voiceOn || voiceFailed) return false;
    if (!mayTalk()) { askForTap(); return false; }
    const lang = isHi() ? "hi" : "en", v = pickVoice(lang);
    if (!v && voices.length) {           // with no list at all yet, the browser is left to pick its own voice for the language
      notice(t(lang === "hi" ? "This device has no Hindi voice. The captions stay on." : "This device has no voice. The captions stay on."));
      return false;
    }
    const id = {}, list = pieces(s.text.slice(from), from), rate = { 1: 1, 1.5: 1.3, 2: 1.6 }[speed] || 1;
    if (!list.length) return false;
    let k = 0, tries = 0;
    s.utter = id; s.started = false; s.t0 = 0;
    const sayPiece = () => {
      if (s.utter !== id) return;
      const piece = list[k], u = new SpeechSynthesisUtterance(piece.text);
      if (v) u.voice = v;
      u.lang = v ? v.lang.replace("_", "-") : lang === "hi" ? "hi-IN" : "en-IN";
      u.pitch = 1.06; u.rate = rate;
      u.onstart = () => {
        if (s.utter !== id) return;
        if (!s.started) { s.started = true; s.t0 = performance.now(); }
        heard = true;
      };
      u.onboundary = e => {
        if (s.utter !== id || (e.name && e.name !== "word")) return;
        s.charPos = piece.at + e.charIndex;
        let n = 0; while (n < s.starts.length && s.starts[n] <= s.charPos) n++;
        lightWords(s, n);
      };
      u.onend = () => {
        if (s.utter !== id) return;
        s.charPos = piece.at + piece.text.length;
        let n = 0; while (n < s.starts.length && s.starts[n] < s.charPos) n++;
        lightWords(s, n);
        if (++k < list.length) { sayPiece(); return; }
        // A voice that "finishes" far too soon said nothing (an English voice handed Hindi words does this)
        const spoke = s.t0 ? performance.now() - s.t0 : 0, expected = (s.text.length - from) / 15 * 1000 / rate;
        if (expected > 2500 && spoke < expected * 0.3) { missLine(s); return; }
        s.done = true; s.utter = null; misses = 0; lightWords(s, s.spans.length); talk(false);
      };
      u.onerror = e => {
        if (s.utter !== id || e.error === "interrupted" || e.error === "canceled") return;
        if (e.error === "not-allowed") { s.utter = null; s.voice = false; tapped = false; blocked = true; synth.cancel(); askForTap(); return; }
        missLine(s);
      };
      s.keep = u;                                   // held, or some browsers drop it half-way
      synth.speak(u);
    };
    // A line said straight after another was stopped is sometimes dropped, so if it hasn't started
    // after a moment it is said once more. Voices fetched from the internet can be slow on a phone,
    // so the second try gets longer before the line carries on as captions.
    const begin = () => {
      if (s.utter !== id) return;
      if (synth.paused) synth.resume();
      sayPiece();
      setTimeout(() => {
        if (s.utter !== id || s.started || s.done) return;
        if (++tries < 2) { synth.cancel(); setTimeout(begin, 300); }
        else missLine(s);
      }, tries ? 8000 : 2500);
    };
    if (now && !synth.speaking && !synth.pending) begin();     // inside a tap: start at once (an iPhone needs this)
    else { synth.cancel(); setTimeout(begin, 150); }
    return true;
  }
  // This line's voice didn't come: it carries on as captions, timed from now. After two lines in a
  // row without a voice, Asha stays quiet (captions only) until the voice button is pressed again.
  function missLine(s) {
    s.utter = null; s.voice = false; s.fresh = false;
    synth.cancel();
    if (s === say) { bt = 0; if (playing) talk(true); }
    if (!heard && !activation && !misses) { misses = 1; tapped = false; blocked = true; askForTap(); return; }   // Safari: that tap may not have counted
    if (++misses >= 2 && !voiceFailed) {
      voiceFailed = true;
      notice(t(isHi() ? "This device's Hindi voice isn't answering. The captions stay on." : "This device's voice isn't answering. The captions stay on."));
    }
  }
  function stopVoice() { if (say) say.utter = null; if (synth) synth.cancel(); }
  const wordStart = (s, c) => { let st = 0; for (const x of s.starts) { if (x <= c) st = x; else break; } return st; };

  function startSay(b) {
    const text = isHi() && b.hi ? b.hi : b.say;
    say = setLine(text);
    showBubble();
    live.textContent = text;
    if (playing) { say.voice = speak(say, 0); talk(true); }
    else { lightWords(say, say.spans.length); say.fresh = true; }
  }

  /* ---------- running the beats ---------- */
  function go(k, offset) {
    stopVoice(); talk(false);
    i = clamp(k, 0, BEATS.length - 1); startOffset = offset || 0;
    enter();
  }
  async function enter() {
    const my = ++token, b = BEATS[i];
    ready = false; bt = 0; say = null;
    ffEl.hidden = true; pausedEl.hidden = true; endEl.hidden = true;
    if (b.type !== "say" && b.type !== "outro") { hideBubble(); point(null); }
    if (b.type === "title") { showCard(b.ch); setCamera(null); }
    renderProgress();
    await loadChapter(b.ch);
    if (my !== token) return;
    if (b.type === "title") {
      if (CHAPTERS[b.ch].phone) moveGuide("left");
      await seek(firstFrame(b.ch));
    } else if (b.type === "play") {
      hideCard(); setCamera(null);
      await seek(b.play[0] + startOffset * b.rate / 1000);
      if (my !== token) return;
      video.playbackRate = Math.min(16, b.rate * speed);
      showFF(b);
      if (playing) video.play().catch(() => {});
    } else if (b.type === "cut") {
      hideCard(); flash();
      await seek(b.cut);
    } else if (b.type === "say") {
      hideCard(); video.pause();
      if (b.at != null) await seek(b.at);
      if (my !== token) return;
      const s = chooseSide(b);
      moveGuide(s);
      point(setCamera(b, s), s);
      if (b.wave) wave(true);
      pausedEl.hidden = false;
      startSay(b);
    } else if (b.type === "outro") {
      hideCard(); video.pause(); setCamera(null);
      moveGuide(compact ? "left" : "right");
      wave(true);
      startSay(b);
    }
    if (my === token) { ready = true; startOffset = 0; }
  }
  function next() { if (i < BEATS.length - 1) go(i + 1); else finish(); }
  function finish() {
    playing = false; ended = true; stopVoice(); talk(false); video.pause();
    wave(true); endEl.hidden = false; endEl.classList.remove("show"); void endEl.offsetWidth; endEl.classList.add("show");
    setPlayUI(); renderProgress();
  }
  function update(dt) {
    const b = BEATS[i];
    if (b.type === "play") {
      const ct = video.currentTime;
      bt = Math.max(0, (ct - b.play[0]) / b.rate * 1000);
      if (ct >= b.play[1] - 0.04 || video.ended) { video.pause(); next(); }
      return;
    }
    bt += dt;
    if (b.type === "title" || b.type === "cut") { if (bt * speed >= b.est) next(); return; }
    // say / outro
    const dur = b.est / speed;
    if (say.voice) {
      if (!say.done && bt > dur * 2.5 + 4000) say.done = true;     // a voice that never finishes
      if (say.done) { if (!say.hold) say.hold = bt; if (bt - say.hold > 450) { if (b.type === "outro") finish(); else next(); } }
    } else {
      const talkFor = Math.min(dur - 700 / speed, say.spans.length * 270 / speed);
      lightWords(say, Math.ceil(say.spans.length * clamp(bt / talkFor, 0, 1)));
      if (bt >= talkFor && asha.classList.contains("talking")) talk(false);
      if (bt >= dur) { if (b.type === "outro") finish(); else next(); }
    }
  }
  function frame(now) {
    const dt = Math.min(120, now - last); last = now;
    if (playing && ready && i >= 0) update(dt);
    renderProgress();
    raf = playing ? requestAnimationFrame(frame) : 0;
  }
  function loop() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }

  function setPlayUI() {
    playBtn.innerHTML = playing ? ICON.pause : ICON.play;
    playBtn.setAttribute("aria-label", t(playing ? "Pause" : "Play"));
    root.classList.toggle("gd-playing", playing);
    voiceLabel();
  }
  function start(at) {
    started = true; ended = false; playing = true;
    poster.hidden = true; root.classList.add("gd-started");
    wave(false); setPlayUI(); go(at || 0); loop();
  }
  function play() {
    if (ended) { ended = false; start(0); return; }
    if (!started) { start(0); return; }
    playing = true; autoPaused = false; setPlayUI(); loop();
    const b = BEATS[i];
    if (!ready) return;
    if (b.type === "play") video.play().catch(() => {});
    if ((b.type === "say" || b.type === "outro") && say && !say.done) {
      if (say.fresh) { bt = 0; startSay(b); return; }
      if (voiceOn) say.voice = speak(say, wordStart(say, say.charPos)) || say.voice;
      talk(true);
    }
  }
  function pause(auto) {
    if (!playing) return;
    playing = false; autoPaused = !!auto; if (!auto) userStopped = true;
    video.pause(); stopVoice(); talk(false); setPlayUI();
  }
  function toggle() { playing ? pause() : play(); }
  function jump(k, offset) {
    if (!started) { started = true; poster.hidden = true; root.classList.add("gd-started"); wave(false); }
    ended = false; endEl.hidden = true;
    const wasPlaying = playing || !userStopped;
    playing = wasPlaying; setPlayUI();
    go(k, offset); if (playing) loop();
  }
  function step(d) {
    if (i < 0) { start(0); return; }
    if (d < 0 && bt > 1500 && BEATS[i].type !== "title") { jump(i); return; }
    let k = i + d;
    while (k > 0 && k < BEATS.length - 1 && BEATS[k].type === "cut") k += d;
    jump(clamp(k, 0, BEATS.length - 1));
  }

  /* ---------- controls ---------- */
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>'
  };
  playBtn.addEventListener("click", toggle);
  $("gdStart").addEventListener("click", () => { userStopped = false; start(0); });
  $("gdPrev").addEventListener("click", () => step(-1));
  $("gdNext").addEventListener("click", () => step(1));
  $("gdReplay").addEventListener("click", () => { userStopped = false; start(0); });
  speedBtn.addEventListener("click", () => {
    speed = speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1;
    speedBtn.textContent = `${speed}×`;
    const b = BEATS[i];
    if (b && b.type === "play") { video.playbackRate = Math.min(16, b.rate * speed); showFF(b); }
    if (b && say && say.voice && !say.done && playing) say.voice = speak(say, wordStart(say, say.charPos));
    renderProgress();
  });
  // The first tap or key press that counts lets Asha talk: she picks up from the word she is on.
  // Every part of a tap is listened to, because browsers count different parts (the lift, on phones).
  // Safari can't be asked, so only the parts of a tap it counts are used there: the lift, the click, a key
  const COUNTS = new Set(["touchend", "click", "keydown"]);
  function onGesture(e) {
    if (activation ? !activation.hasBeenActive : !COUNTS.has(e.type)) return;   // this part of the tap doesn't count (yet)
    if (e.type === "keydown" && e.key === "Escape") return;
    tapped = true; blocked = false;
    if (!synth || !voiceOn) return;
    if (waitingForTap) {
      waitingForTap = false; unlockedAt = performance.now(); voiceLabel();
      if (playing && say && !say.done && !say.voice && !say.fresh) {
        say.voice = speak(say, say.starts[Math.min(say.lit, say.spans.length - 1)] || 0, true);
        if (say.voice) { talk(true); primed = true; return; }
      }
    }
    // An iPhone lets a page speak only if its first sound starts inside a tap: a silent one is enough
    if (!primed && !synth.speaking && !synth.pending) {
      primed = true;
      try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); } catch (err) { /* no voice at all */ }
    }
  }
  ["pointerdown", "pointerup", "touchend", "mousedown", "click", "keydown"].forEach(n => document.addEventListener(n, onGesture, true));
  voiceBtn.addEventListener("click", () => {
    if (!synth) { notice(t("This device has no voice. The captions stay on.")); return; }
    if (performance.now() - unlockedAt < 1000) return;     // that tap was the one that turned the sound on
    voiceOn = !voiceOn;
    if (voiceOn) { voiceFailed = false; misses = 0; } else waitingForTap = false;
    voiceLabel();
    if (voiceOn) notice(t("Asha speaks with your device's own computer voice."));
    if (!say || say.done) return;
    if (voiceOn && playing) { say.voice = speak(say, wordStart(say, say.charPos)); talk(true); }
    else if (!voiceOn) { stopVoice(); say.voice = false; }
  });
  $("gdFull").addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (player.requestFullscreen) player.requestFullscreen().catch(() => {});
  });
  track.addEventListener("click", e => {
    const r = track.getBoundingClientRect(), want = clamp((e.clientX - r.left) / r.width, 0, .999) * TOTAL;
    let k = 0; while (k < BEATS.length - 1 && CUM[k + 1] <= want) k++;
    jump(k, BEATS[k].type === "play" ? want - CUM[k] : 0);
  });
  player.addEventListener("keydown", e => {
    const onButton = e.target.closest("button, a");
    if ((e.key === " " || e.key === "k") && !(onButton && e.key === " ")) { e.preventDefault(); toggle(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    else if (e.key === "m") voiceBtn.click();
    else if (e.key === "f") $("gdFull").click();
  });

  /* ---------- size, visibility, language ---------- */
  const measure = () => { compact = view.clientWidth < 640; root.classList.toggle("gd-compact", compact); };
  measure();
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(view); else addEventListener("resize", measure);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(es => {
      const r = es[0].intersectionRatio;
      if (r > 0 && video.preload === "none" && loadedCh < 0) { video.preload = "metadata"; }
      if (!started && r >= .55 && !reduce && !userStopped) start(0);
      else if (started && playing && r < .2) pause(true);
      else if (started && autoPaused && r >= .5) play();
    }, { threshold: [0, .2, .5, .55, .8] }).observe(player);
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(true); });
  function relabel() {
    buildChapters(); renderProgress(); setPlayUI(); voiceLabel();
    if (!started) { say = setLine(isHi() ? HELLO.hi : HELLO.say); lightWords(say, say.spans.length); }
    else if (say && i >= 0 && BEATS[i].say) { stopVoice(); const b = BEATS[i]; say = setLine(isHi() && b.hi ? b.hi : b.say); lightWords(say, say.spans.length); say.done = true; }
  }
  new MutationObserver(relabel).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  // Before it starts: Asha waves next to the start button
  video.poster = "/tour/media/opd.jpg";
  moveGuide("right");
  relabel();
  showBubble();
  wave(true);

  /* ---------- Voice check: /demo/?voicecheck lists this device's voices and tries them ----------
     For finding out why a phone stays silent: open the link on it and look (or send a screenshot). */
  if (/[?&]voicecheck\b/.test(location.search)) {
    const box = document.createElement("section");
    box.className = "gd-vcheck"; box.setAttribute("translate", "no");
    box.innerHTML = '<h3>Voice check</h3><p class="vc-ua"></p><div class="vc-btns"><button type="button" class="btn btn-sky" data-l="hi">Try the Hindi voice</button>' +
      '<button type="button" class="btn btn-line" data-l="en">Try the English voice</button></div><pre class="vc-log"></pre>' +
      '<table><thead><tr><th>Voice</th><th>Language</th><th>Where</th></tr></thead><tbody></tbody></table>';
    player.after(box);
    const out = box.querySelector(".vc-log"), rows = box.querySelector("tbody");
    const log = m => { out.textContent += m + "\n"; };
    box.querySelector(".vc-ua").textContent = navigator.userAgent;
    const fill = () => {
      rows.textContent = "";
      const rank = v => /^hi/i.test(v.lang) ? 0 : /^en.IN/i.test(v.lang) ? 1 : 2;
      const mine = voices.filter(v => /^(hi|en)/i.test(v.lang)).sort((a, b) => rank(a) - rank(b) || a.lang.localeCompare(b.lang));
      for (const v of mine) {
        const tr = document.createElement("tr");
        for (const x of [v.name, v.lang, v.localService ? "on the device" : "online"]) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); }
        rows.appendChild(tr);
      }
      const tr = document.createElement("tr"), td = document.createElement("td");
      td.colSpan = 3; td.textContent = `${voices.length} voices in all, ${voices.filter(v => /^hi/i.test(v.lang)).length} Hindi.`;
      tr.appendChild(td); rows.appendChild(tr);
    };
    if (synth) { fill(); if (synth.addEventListener) synth.addEventListener("voiceschanged", () => { loadVoices(); fill(); }); }
    else log("This browser cannot speak at all.");
    box.querySelectorAll("[data-l]").forEach(btn => btn.addEventListener("click", () => {
      if (!synth) return;
      if (playing) pause();
      const l = btn.dataset.l, v = pickVoice(l), t0 = performance.now();
      const u = new SpeechSynthesisUtterance(l === "hi" ? "नमस्ते, मैं आशा हूँ। क्या आप मुझे सुन पा रहे हैं?" : "Hello, I'm Asha. Can you hear me?");
      if (v) u.voice = v;
      u.lang = v ? v.lang.replace("_", "-") : l === "hi" ? "hi-IN" : "en-IN";
      log(`${l === "hi" ? "Hindi" : "English"}: ${v ? `${v.name} (${v.lang}, ${v.localService ? "on the device" : "online"})` : `no voice found, trying the browser's own for ${u.lang}`}`);
      let began = false;
      u.onstart = () => { began = true; log(`  started after ${Math.round(performance.now() - t0)} ms`); };
      u.onend = () => log(`  finished after ${Math.round(performance.now() - t0)} ms`);
      u.onerror = e => { began = true; log(`  error: ${e.error}`); };
      synth.speak(u);
      setTimeout(() => { if (!began) log("  nothing yet after 6 seconds (press the button once more)"); }, 6000);
    }));
  }

  /* ---------- Live demo status: wakes the demo server so it opens faster ----------
     The live demo sleeps when nobody uses it. Asking it for any small file wakes it up; the
     answer can't be read from here (another site), but getting one at all means it is awake.
     Keep this address in step with demo/open/index.html. */
  const status = document.getElementById("demoStatus");
  if (status && "fetch" in window) {
    const label = status.querySelector("span");
    const set = (cls, en) => { status.className = "launch-status " + cls; label.textContent = en; };
    set("is-waking", "Waking the demo up for you…");
    const slow = setTimeout(() => set("is-slow", "Still waking up. It will open, just a little slowly."), 25000);
    const ctl = "AbortController" in window ? new AbortController() : null;
    const stop = setTimeout(() => ctl && ctl.abort(), 95000);
    fetch(status.dataset.ping + "?wake=" + Date.now(), { mode: "no-cors", cache: "no-store", signal: ctl && ctl.signal })
      .then(() => set("is-ready", "The demo is awake and ready"))
      .catch(() => set("is-slow", "Couldn't check the demo. It may take a minute to open."))
      .finally(() => { clearTimeout(slow); clearTimeout(stop); });
  }

  /* ---------- Demo logins: reception or owner ---------- */
  const roles = {
    staff: { user: "demo-staff", items: ["Register a patient and print the slip", "Bill tests in one click", "Admit a patient to a free bed"] },
    owner: { user: "demo-owner", items: ["See the money by cash, UPI and card", "Charts of patients, visits and busy hours", "Change doctors, fees, beds and prices"] }
  };
  const tabs = document.querySelectorAll(".launch-tab");
  let typeTimer = 0;
  tabs.forEach(tab => tab.addEventListener("click", () => {
    const r = roles[tab.dataset.role]; if (!r) return;
    tabs.forEach(x => { x.setAttribute("aria-selected", String(x === tab)); x.tabIndex = x === tab ? 0 : -1; });
    const code = document.getElementById("launchUser"), copy = document.getElementById("launchUserCopy");
    copy.dataset.copy = r.user;
    clearInterval(typeTimer);
    if (reduce) code.textContent = r.user;
    else { let n = 0; code.textContent = ""; code.classList.add("typing"); typeTimer = setInterval(() => { code.textContent = r.user.slice(0, ++n); if (n >= r.user.length) { clearInterval(typeTimer); code.classList.remove("typing"); } }, 55); }
    const list = document.getElementById("launchTry");
    list.innerHTML = "";
    r.items.forEach((txt, n) => { const li = document.createElement("li"); li.textContent = txt; li.style.setProperty("--d", n); list.appendChild(li); });
  }));
  document.querySelectorAll(".launch-tabs").forEach(box => box.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const list = [...box.querySelectorAll(".launch-tab")], n = list.indexOf(document.activeElement);
    if (n < 0) return;
    const to = list[(n + (e.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
    to.focus(); to.click();
  }));
})();
