// Content from "Islam: The Minimum Basics". Arabic for Quran from the Tanzil/quran-json Uthmani text;
// recitation audio: Mahmoud Khalil Al-Husary (via everyayah.com); dua audio: Hisn al-Muslim recordings.
window.SECTIONS = [
{
  id: "overview", n: 1, title: "Overview", blurb: "What it takes to become Muslim",
  cards: [
    { id: "ov1", h: "One thing is required", b: "Conversion requires one thing: sincerely saying the shahada (Kalima 2). There is no test or waiting period, and you are not expected to know everything first." },
    { id: "ov2", h: "Where people say it", b: "Most people say the shahada at a mosque in front of an imam or two witnesses." },
    { id: "ov3", h: "Ghusl afterwards", b: "A full-body wash (ghusl) is recommended after saying the shahada." }
  ],
  phrases: [],
  quiz: [
    { q: "What is required to become Muslim?", a: ["Sincerely saying the shahada", "Passing a test on the Quran", "A one-year waiting period", "Memorising all six kalimas"], c: 0 },
    { q: "Which kalima is the shahada said to become Muslim?", a: ["Kalima 1", "Kalima 2", "Kalima 3", "Kalima 6"], c: 1 },
    { q: "What is recommended after saying the shahada?", a: ["Wudu only", "A full-body wash (ghusl)", "Fasting for a day", "Going on Hajj"], c: 1 },
    { q: "Who do most people say it in front of?", a: ["An imam or two witnesses", "Their whole family", "Nobody at all", "A judge"], c: 0 }
  ]
},
{
  id: "faith", n: 2, title: "Articles of Faith", blurb: "Iman: what Muslims believe",
  cards: [
    { id: "fa1", h: "1. God (Allah)", b: "One, with no partners, children or equals." },
    { id: "fa2", h: "2. Angels", b: "Created beings who carry out God's commands." },
    { id: "fa3", h: "3. Revealed books", b: "Torah (Tawrat), Psalms (Zabur), Gospel (Injil) and the Quran, the final revelation." },
    { id: "fa4", h: "4. Prophets", b: "Including Adam, Nuh (Noah), Ibrahim (Abraham), Musa (Moses), Isa (Jesus, honoured as a prophet and the Messiah, not divine), and Muhammad, the last prophet." },
    { id: "fa5", h: "5. Day of Judgement", b: "Resurrection, accountability for deeds, heaven (Jannah) and hell (Jahannam)." },
    { id: "fa6", h: "6. Divine decree (qadar)", b: "God knows and wills all things; people remain responsible for their choices." },
    { id: "fa7", h: "Three levels of the religion", b: "From a famous hadith: Islam (outward practice), Iman (inner belief) and Ihsan (worshipping God as though you see Him)." }
  ],
  phrases: [],
  quiz: [
    { q: "How many articles of faith are there?", a: ["Four", "Five", "Six", "Seven"], c: 2 },
    { q: "What is the Zabur?", a: ["The Gospel", "The Psalms", "The Torah", "A prayer"], c: 1 },
    { q: "How is Isa (Jesus) understood in Islam?", a: ["As divine", "As a prophet and the Messiah, not divine", "As an angel", "He is not mentioned"], c: 1 },
    { q: "What does qadar mean?", a: ["Charity", "Divine decree", "Pilgrimage", "Fasting"], c: 1 },
    { q: "Which level means worshipping God as though you see Him?", a: ["Islam", "Iman", "Ihsan", "Taqwa"], c: 2 },
    { q: "Who is the last prophet?", a: ["Musa", "Ibrahim", "Isa", "Muhammad"], c: 3 }
  ]
},
{
  id: "pillars", n: 3, title: "Five Pillars", blurb: "The core practices",
  cards: [
    { id: "pi1", h: "Shahada", b: "Declaration of faith." },
    { id: "pi2", h: "Salah", b: "Five daily prayers." },
    { id: "pi3", h: "Zakat", b: "Giving 2.5% of savings above a set threshold each lunar year." },
    { id: "pi4", h: "Sawm", b: "Fasting from dawn to sunset in Ramadan." },
    { id: "pi5", h: "Hajj", b: "Pilgrimage to Mecca once in a lifetime, if able." }
  ],
  phrases: [],
  quiz: [
    { q: "What percentage of savings is given as zakat?", a: ["1%", "2.5%", "5%", "10%"], c: 1 },
    { q: "Which pillar is fasting?", a: ["Salah", "Hajj", "Sawm", "Zakat"], c: 2 },
    { q: "How often is Hajj required?", a: ["Every year", "Once in a lifetime, if able", "Every Ramadan", "Never"], c: 1 },
    { q: "Salah means…", a: ["Five daily prayers", "Charity", "Pilgrimage", "Declaration of faith"], c: 0 }
  ]
},
{
  id: "prayers", n: 4, title: "Daily Prayers", blurb: "Times, wudu and how to pray",
  table: { head: ["Prayer", "When", "Units"], rows: [["Fajr", "Dawn, before sunrise", "2"], ["Dhuhr", "Just after midday", "4"], ["Asr", "Afternoon", "4"], ["Maghrib", "Just after sunset", "3"], ["Isha", "Night", "4"]] },
  cards: [
    { id: "pr1", h: "The five prayers", b: "Fajr (2 rak'ah), Dhuhr (4), Asr (4), Maghrib (3) and Isha (4). Check exact local times with a prayer app or your mosque's timetable. Pray facing Mecca (the qibla)." },
    { id: "pr2", h: "Wudu: washing before prayer", steps: ["Intend in your heart and say Bismillah.", "Wash hands to the wrists, 3 times.", "Rinse mouth 3 times, then nose 3 times.", "Wash face, hairline to chin and ear to ear, 3 times.", "Wash arms to and including the elbows, right then left, 3 times.", "Wipe wet hands over the head once, then wipe the ears.", "Wash feet to and including the ankles, right then left, 3 times."], b: "Wudu is broken by using the toilet, passing wind, deep sleep or losing consciousness." },
    { id: "pr3", h: "How to pray one rak'ah", steps: ["Stand facing the qibla and intend the prayer.", "Takbir: raise hands and say Allahu akbar. (First rak'ah only: recite the Thana and Ta'awwudh.)", "Recite Al-Fatiha, then a short surah (short surah in the first two rak'ah only).", "Ruku (bow): say Subhana rabbiyal-'azim 3 times.", "Rise: Sami'a Allahu liman hamidah, then Rabbana wa lakal-hamd.", "Sujud (prostrate): Subhana rabbiyal-a'la 3 times; sit briefly (Rabbighfir li); prostrate again.", "Sit after every second rak'ah and at the end: recite the Tashahhud. In the final sitting add the Salawat and a closing dua.", "Finish: turn right, then left, saying As-salamu 'alaykum wa rahmatullah each time."] }
  ],
  phrases: [],
  quiz: [
    { q: "How many rak'ah is Maghrib?", a: ["2", "3", "4", "5"], c: 1 },
    { q: "How many rak'ah is Fajr?", a: ["2", "3", "4", "1"], c: 0 },
    { q: "Which prayer is in the afternoon?", a: ["Dhuhr", "Asr", "Isha", "Fajr"], c: 1 },
    { q: "Which direction do you pray?", a: ["East", "Towards Mecca (the qibla)", "Any direction", "Towards Medina"], c: 1 },
    { q: "In wudu, how far are the arms washed?", a: ["To the wrists", "To and including the elbows", "To the shoulders", "Fingers only"], c: 1 },
    { q: "Which of these breaks wudu?", a: ["Eating", "Deep sleep", "Talking", "Walking"], c: 1 },
    { q: "What do you say in ruku (bowing)?", a: ["Subhana rabbiyal-a'la", "Subhana rabbiyal-'azim", "Rabbighfir li", "Allahu akbar"], c: 1 },
    { q: "How do you finish the prayer?", a: ["Stand up silently", "Turn right, then left, saying As-salamu 'alaykum wa rahmatullah", "Say Amin", "Prostrate once more"], c: 1 }
  ]
},
{
  id: "kalimas", n: 5, title: "Kalimas", blurb: "Traditional declarations",
  cards: [
    { id: "ka0", h: "About the kalimas", b: "The six kalimas are a traditional set of declarations taught to children and new Muslims, especially in South Asian communities. Only the first two (the declaration of faith) are essential; the rest are valued remembrances." }
  ],
  phrases: [
    { id: "k1", t: "Kalima 1: Tayyibah (Purity)", ar: "لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَّسُوْلُ اللّٰهِ", tr: "La ilaha illallahu Muhammadur rasulullah.", en: "There is no god but God; Muhammad is the messenger of God." },
    { id: "k2", t: "Kalima 2: Shahadah (Testimony)", key: true, ar: "أَشْهَدُ أَنْ لَّا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ", tr: "Ash-hadu an la ilaha illallahu wahdahu la sharika lahu, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.", en: "I bear witness that there is no god but God, alone, without partner, and I bear witness that Muhammad is His servant and messenger.", note: "This is the declaration said to become Muslim." },
    { id: "k3", t: "Kalima 3: Tamjeed (Glorification)", ar: "سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيْمِ", tr: "Subhanallahi wal-hamdu lillahi wa la ilaha illallahu wallahu akbar, wa la hawla wa la quwwata illa billahil-'aliyyil-'azim.", en: "Glory be to God, all praise is God's, there is no god but God, and God is the Greatest. There is no power and no strength except through God, the Most High, the Magnificent." },
    { id: "k4", t: "Kalima 4: Tawheed (Oneness)", ar: "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِيْ وَيُمِيْتُ، وَهُوَ حَيٌّ لَّا يَمُوْتُ أَبَدًا أَبَدًا، ذُو الْجَلَالِ وَالْإِكْرَامِ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ", tr: "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu, yuhyi wa yumitu, wa huwa hayyun la yamutu abadan abada, dhul-jalali wal-ikram, biyadihil-khayr, wa huwa 'ala kulli shay'in qadir.", en: "There is no god but God, alone, without partner. His is the dominion and His is the praise. He gives life and causes death, and He is ever-living and never dies. Owner of majesty and honour, in His hand is all good, and He has power over all things." },
    { id: "k5", t: "Kalima 5: Astaghfar (Seeking forgiveness)", ar: "أَسْتَغْفِرُ اللّٰهَ رَبِّيْ مِنْ كُلِّ ذَنْبٍ أَذْنَبْتُهُ عَمَدًا أَوْ خَطَأً، سِرًّا أَوْ عَلَانِيَةً، وَأَتُوْبُ إِلَيْهِ مِنَ الذَّنْبِ الَّذِيْ أَعْلَمُ، وَمِنَ الذَّنْبِ الَّذِيْ لَا أَعْلَمُ، إِنَّكَ أَنْتَ عَلَّامُ الْغُيُوْبِ، وَسَتَّارُ الْعُيُوْبِ، وَغَفَّارُ الذُّنُوْبِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيْمِ", tr: "Astaghfirullaha rabbi min kulli dhambin adhnabtuhu 'amadan aw khata'an, sirran aw 'alaniyatan, wa atubu ilayhi minadh-dhambil-ladhi a'lamu wa minadh-dhambil-ladhi la a'lamu, innaka anta 'allamul-ghuyubi wa sattarul-'uyubi wa ghaffarudh-dhunub, wa la hawla wa la quwwata illa billahil-'aliyyil-'azim.", en: "I seek forgiveness from God, my Lord, for every sin I committed, deliberately or by mistake, secretly or openly. I turn to Him from the sins I know and the sins I do not know. You are the Knower of the unseen, the Concealer of faults and the Forgiver of sins. There is no power and no strength except through God, the Most High, the Magnificent." },
    { id: "k6", t: "Kalima 6: Radd-e-Kufr (Rejecting disbelief)", ar: "اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا وَّأَنَا أَعْلَمُ بِهٖ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ بِهٖ، تُبْتُ عَنْهُ وَتَبَرَّأْتُ مِنَ الْكُفْرِ وَالشِّرْكِ وَالْكِذْبِ وَالْغِيْبَةِ وَالْبِدْعَةِ وَالنَّمِيْمَةِ وَالْفَوَاحِشِ وَالْبُهْتَانِ وَالْمَعَاصِيْ كُلِّهَا، وَأَسْلَمْتُ وَأَقُوْلُ لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَّسُوْلُ اللّٰهِ", tr: "Allahumma inni a'udhu bika min an ushrika bika shay'an wa ana a'lamu bih, wa astaghfiruka lima la a'lamu bih, tubtu 'anhu wa tabarra'tu minal-kufri wash-shirki wal-kidhbi wal-ghibati wal-bid'ati wan-namimati wal-fawahishi wal-buhtani wal-ma'asi kulliha, wa aslamtu wa aqulu la ilaha illallahu Muhammadur rasulullah.", en: "O God, I seek refuge in You from knowingly associating anything with You, and I ask Your forgiveness for what I do not know. I repent of it and free myself from disbelief, associating partners with God, lying, backbiting, innovation, gossip, indecency, slander and all sins. I submit, and I say: there is no god but God; Muhammad is the messenger of God." }
  ],
  quiz: [
    { q: "Which kalimas are essential?", a: ["All six", "The first two", "Only Kalima 6", "None"], c: 1 },
    { q: "Kalima 3 is called…", a: ["Tawheed", "Tamjeed", "Tayyibah", "Astaghfar"], c: 1 },
    { q: "Which kalima seeks forgiveness?", a: ["Kalima 2", "Kalima 4", "Kalima 5", "Kalima 1"], c: 2 },
    { q: "'Ash-hadu' means…", a: ["I seek refuge", "I bear witness", "Glory be", "I intend"], c: 1 },
    { q: "'La hawla wa la quwwata illa billah' means…", a: ["There is no power and no strength except through God", "God is the Greatest", "Peace be upon you", "I seek forgiveness"], c: 0 }
  ]
},
{
  id: "salah", n: 6, title: "Salah Prayers", blurb: "Learn these in order",
  cards: [
    { id: "sa0", h: "Memorise in this order", b: "With these you can complete every daily prayer. Start with the Takbir and Al-Fatiha, then work down the list." }
  ],
  phrases: [
    { id: "takbir", t: "Takbir", when: "Opening, and moving between positions", ar: "اَللّٰهُ أَكْبَرُ", tr: "Allahu akbar.", en: "God is the Greatest." },
    { id: "thana", t: "Thana", when: "Opening praise, first rak'ah", ar: "سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلٰهَ غَيْرُكَ", tr: "Subhanaka Allahumma wa bihamdika, wa tabarakasmuka, wa ta'ala jadduka, wa la ilaha ghayruk.", en: "Glory and praise be to You, O God. Blessed is Your name, exalted is Your majesty, and there is no god but You.", audio: [{ f: "h28" }] },
    { id: "taawwudh", t: "Ta'awwudh and Basmala", when: "Before Al-Fatiha", ar: "أَعُوْذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ، بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ", tr: "A'udhu billahi minash-shaytanir-rajim. Bismillahir-rahmanir-rahim.", en: "I seek refuge in God from Satan, the outcast. In the name of God, the Most Compassionate, the Most Merciful.", audio: [{ f: "h193" }, { f: "q001", s: 0, e: 5128 }] },
    { id: "fatiha", t: "Al-Fatiha (Surah 1)", key: true, quran: true, when: "Recited in every rak'ah", lines: [
      { ar: "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ", tr: "Bismillahir-rahmanir-rahim", en: "In the name of God, the Most Compassionate, the Most Merciful", a: { f: "q001", s: 0, e: 5128 } },
      { ar: "ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ", tr: "Al-hamdu lillahi rabbil-'alamin", en: "All praise belongs to God, Lord of all the worlds", a: { f: "q001", s: 5128, e: 11405 } },
      { ar: "ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ", tr: "Ar-rahmanir-rahim", en: "the Most Compassionate, the Most Merciful", a: { f: "q001", s: 11405, e: 15906 } },
      { ar: "مَٰلِكِ يَوۡمِ ٱلدِّينِ", tr: "Maliki yawmid-din", en: "Master of the Day of Judgement", a: { f: "q001", s: 15906, e: 20538 } },
      { ar: "إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ", tr: "Iyyaka na'budu wa iyyaka nasta'in", en: "You alone we worship, and You alone we ask for help", a: { f: "q001", s: 20538, e: 27390 } },
      { ar: "ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ", tr: "Ihdinas-siratal-mustaqim", en: "Guide us along the straight path", a: { f: "q001", s: 27390, e: 32753 } },
      { ar: "صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ", tr: "Siratal-ladhina an'amta 'alayhim, ghayril-maghdubi 'alayhim wa lad-dallin. (Amin)", en: "the path of those You have blessed, not of those who earned Your anger, nor of those who went astray", a: { f: "q001", s: 32753, e: 47703 } }
    ] },
    { id: "ikhlas", t: "Al-Ikhlas (Surah 112)", quran: true, when: "A short surah after Al-Fatiha", lines: [
      { ar: "قُلۡ هُوَ ٱللَّهُ أَحَدٌ", tr: "Qul huwa-llahu ahad", en: "Say: He is God, the One", a: { f: "q112", s: 0, e: 5833 } },
      { ar: "ٱللَّهُ ٱلصَّمَدُ", tr: "Allahus-samad", en: "God, the Eternal, on whom all depend", a: { f: "q112", s: 5833, e: 10883 } },
      { ar: "لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ", tr: "Lam yalid wa lam yulad", en: "He neither begets nor was begotten", a: { f: "q112", s: 10883, e: 16821 } },
      { ar: "وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ", tr: "Wa lam yakun lahu kufuwan ahad", en: "and there is nothing comparable to Him", a: { f: "q112", s: 16821, e: 24953 } }
    ] },
    { id: "falaq", t: "Al-Falaq (Surah 113)", quran: true, when: "A short surah after Al-Fatiha", lines: [
      { ar: "قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ", tr: "Qul a'udhu birabbil-falaq", en: "Say: I seek refuge in the Lord of daybreak", a: { f: "q113", s: 0, e: 6304 } },
      { ar: "مِن شَرِّ مَا خَلَقَ", tr: "Min sharri ma khalaq", en: "from the harm of what He has created", a: { f: "q113", s: 6304, e: 11772 } },
      { ar: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", tr: "Wa min sharri ghasiqin idha waqab", en: "and from the harm of the darkness when it settles", a: { f: "q113", s: 11772, e: 19460 } },
      { ar: "وَمِن شَرِّ ٱلنَّفَّـٰثَٰتِ فِي ٱلۡعُقَدِ", tr: "Wa min sharrin-naffathati fil-'uqad", en: "and from the harm of those who blow on knots", a: { f: "q113", s: 19460, e: 28689 } },
      { ar: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", tr: "Wa min sharri hasidin idha hasad", en: "and from the harm of the envier when he envies", a: { f: "q113", s: 28689, e: 36455 } }
    ] },
    { id: "nas", t: "An-Nas (Surah 114)", quran: true, when: "A short surah after Al-Fatiha", lines: [
      { ar: "قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ", tr: "Qul a'udhu birabbin-nas", en: "Say: I seek refuge in the Lord of people", a: { f: "q114", s: 0, e: 7923 } },
      { ar: "مَلِكِ ٱلنَّاسِ", tr: "Malikin-nas", en: "the King of people", a: { f: "q114", s: 7923, e: 12633 } },
      { ar: "إِلَٰهِ ٱلنَّاسِ", tr: "Ilahin-nas", en: "the God of people", a: { f: "q114", s: 12633, e: 17604 } },
      { ar: "مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ", tr: "Min sharril-waswasil-khannas", en: "from the harm of the whisperer who withdraws", a: { f: "q114", s: 17604, e: 27042 } },
      { ar: "ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ", tr: "Alladhi yuwaswisu fi sudurin-nas", en: "who whispers into the hearts of people", a: { f: "q114", s: 27042, e: 37525 } },
      { ar: "مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ", tr: "Minal-jinnati wan-nas", en: "from among jinn and people", a: { f: "q114", s: 37525, e: 46023 } }
    ] },
    { id: "ruku", t: "In ruku (bowing)", when: "Say 3 times", ar: "سُبْحَانَ رَبِّيَ الْعَظِيْمِ", tr: "Subhana rabbiyal-'azim", en: "Glory to my Lord, the Magnificent", audio: [{ f: "h33" }] },
    { id: "rise", t: "Rising from ruku", ar: "سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ", tr: "Sami'a Allahu liman hamidah", en: "God hears whoever praises Him", audio: [{ f: "h38" }] },
    { id: "rabbana", t: "Standing upright", ar: "رَبَّنَا وَلَكَ الْحَمْدُ", tr: "Rabbana wa lakal-hamd", en: "Our Lord, to You belongs all praise", audio: [{ f: "h39" }], anote: "The recording continues with an optional longer form: hamdan kathiran tayyiban mubarakan fih (much good and blessed praise)." },
    { id: "sujud", t: "In sujud (prostration)", when: "Say 3 times", ar: "سُبْحَانَ رَبِّيَ الْأَعْلٰى", tr: "Subhana rabbiyal-a'la", en: "Glory to my Lord, the Most High", audio: [{ f: "h41" }] },
    { id: "between", t: "Sitting between prostrations", ar: "رَبِّ اغْفِرْ لِيْ", tr: "Rabbighfir li", en: "My Lord, forgive me", audio: [{ f: "h48" }], anote: "The recording says it twice." },
    { id: "tashahhud", t: "Tashahhud", key: true, when: "Every sitting", ar: "اَلتَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، اَلسَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، اَلسَّلَامُ عَلَيْنَا وَعَلٰى عِبَادِ اللّٰهِ الصَّالِحِيْنَ، أَشْهَدُ أَنْ لَّا إِلٰهَ إِلَّا اللّٰهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ", tr: "At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu 'alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh. As-salamu 'alayna wa 'ala 'ibadillahis-salihin. Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.", en: "All greetings, prayers and good things are for God. Peace be upon you, O Prophet, and God's mercy and blessings. Peace be upon us and upon God's righteous servants. I bear witness that there is no god but God, and that Muhammad is His servant and messenger.", audio: [{ f: "h52" }] },
    { id: "salawat", t: "Salawat Ibrahimiyya", when: "Final sitting", ar: "اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ، إِنَّكَ حَمِيْدٌ مَجِيْدٌ، اَللّٰهُمَّ بَارِكْ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ، إِنَّكَ حَمِيْدٌ مَجِيْدٌ", tr: "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad, kama sallayta 'ala Ibrahima wa 'ala ali Ibrahim, innaka hamidun majid. Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad, kama barakta 'ala Ibrahima wa 'ala ali Ibrahim, innaka hamidun majid.", en: "O God, send Your grace on Muhammad and his family as You did on Abraham and his family; You are Praiseworthy, Glorious. O God, bless Muhammad and his family as You blessed Abraham and his family; You are Praiseworthy, Glorious.", audio: [{ f: "h53" }] },
    { id: "closing", t: "Closing dua", when: "Final sitting, before ending", ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", tr: "Rabbana atina fid-dunya hasanah, wa fil-akhirati hasanah, wa qina 'adhaban-nar.", en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.", audio: [{ f: "h235" }] },
    { id: "taslim", t: "Taslim", when: "Ending the prayer: turn right, then left", ar: "اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ", tr: "As-salamu 'alaykum wa rahmatullah.", en: "Peace be upon you, and God's mercy." }
  ],
  quiz: [
    { q: "Which is recited in every rak'ah?", a: ["Al-Ikhlas", "Al-Fatiha", "The Thana", "The Salawat"], c: 1 },
    { q: "When is the Thana recited?", a: ["Every rak'ah", "First rak'ah only", "In sujud", "At the end"], c: 1 },
    { q: "'Subhana rabbiyal-a'la' is said in…", a: ["Ruku (bowing)", "Sujud (prostration)", "Standing", "Tashahhud"], c: 1 },
    { q: "'Rabbighfir li' means…", a: ["My Lord, forgive me", "Our Lord, give us good", "God is the Greatest", "Glory to my Lord"], c: 0 },
    { q: "When is the Salawat Ibrahimiyya recited?", a: ["Every sitting", "In the final sitting", "Before Al-Fatiha", "In ruku"], c: 1 },
    { q: "'Qul huwa-llahu ahad' begins which surah?", a: ["An-Nas", "Al-Falaq", "Al-Ikhlas", "Al-Fatiha"], c: 2 }
  ]
},
{
  id: "duas", n: 7, title: "Daily Duas", blurb: "Words for daily life",
  cards: [],
  phrases: [
    { id: "salam", t: "Greeting", when: "Greeting someone", ar: "اَلسَّلَامُ عَلَيْكُمْ — وَعَلَيْكُمُ السَّلَامُ", tr: "As-salamu 'alaykum / reply: Wa 'alaykum as-salam", en: "Peace be upon you / And upon you peace" },
    { id: "bismillah", t: "Bismillah", when: "Before eating or starting anything", ar: "بِسْمِ اللّٰهِ", tr: "Bismillah", en: "In the name of God", audio: [{ f: "h12" }] },
    { id: "aftereat", t: "After eating", ar: "اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ", tr: "Alhamdulillahil-ladhi at'amana wa saqana wa ja'alana muslimin", en: "Praise be to God who fed us, gave us drink and made us Muslims" },
    { id: "alhamdulillah", t: "Alhamdulillah", when: "Gratitude", ar: "اَلْحَمْدُ لِلّٰهِ", tr: "Alhamdulillah", en: "Praise be to God" },
    { id: "inshaallah", t: "Insha'Allah", when: "Future plans", ar: "إِنْ شَاءَ اللّٰهُ", tr: "Insha'Allah", en: "If God wills" },
    { id: "mashaallah", t: "Masha'Allah", when: "Admiring something", ar: "مَا شَاءَ اللّٰهُ", tr: "Masha'Allah", en: "God has willed it" },
    { id: "astaghfirullah", t: "Astaghfirullah", when: "After a mistake", ar: "أَسْتَغْفِرُ اللّٰهَ", tr: "Astaghfirullah", en: "I seek God's forgiveness" },
    { id: "jazakallah", t: "JazakAllahu khayran", when: "Thanking someone", ar: "جَزَاكَ اللّٰهُ خَيْرًا", tr: "JazakAllahu khayran", en: "May God reward you with good", audio: [{ f: "h198" }] }
  ],
  quiz: [
    { q: "What do you say before eating?", a: ["Alhamdulillah", "Bismillah", "Insha'Allah", "Masha'Allah"], c: 1 },
    { q: "Talking about future plans, you say…", a: ["Masha'Allah", "Insha'Allah", "Astaghfirullah", "Bismillah"], c: 1 },
    { q: "How do you reply to As-salamu 'alaykum?", a: ["Wa 'alaykum as-salam", "JazakAllahu khayran", "Alhamdulillah", "Amin"], c: 0 },
    { q: "'JazakAllahu khayran' is said when…", a: ["Admiring something", "Thanking someone", "After a mistake", "Before sleeping"], c: 1 },
    { q: "Admiring something, you say…", a: ["Masha'Allah", "Astaghfirullah", "Insha'Allah", "Bismillah"], c: 0 }
  ]
},
{
  id: "ramadan", n: 8, title: "Ramadan", blurb: "The month of fasting",
  cards: [
    { id: "ra1", h: "What Ramadan is", b: "Ramadan is the ninth month of the Islamic calendar. It marks when the Quran was first revealed, and Muslims spend it fasting from dawn to sunset. Ramadan is expected to begin on Monday, 8 February 2027, according to astronomical calculations. Eid al-Fitr could fall on 9 or 10 March, depending on when the moon is sighted." },
    { id: "ra2", h: "The fast", list: ["From dawn (Fajr) to sunset (Maghrib), there's no food, no drink (not even water), no smoking and no sexual intimacy.", "Eating or drinking by accident doesn't break the fast. You just carry on.", "Medicines that aren't swallowed, such as injections and eye drops, are generally allowed. Swallowed medicines break the fast."] },
    { id: "ra3", h: "Who doesn't fast", list: ["People who are ill, travelling, pregnant, breastfeeding or menstruating. They make up the missed days later.", "People who are chronically ill or elderly. They pay fidya instead, which means feeding someone in need for each day missed."] },
    { id: "ra4", h: "A typical day", list: ["Suhoor: a meal before dawn. It's recommended even if it's small.", "Iftar: breaking the fast at sunset, traditionally with dates and water, then Maghrib prayer, then the main meal. Many mosques host free community iftars.", "Taraweeh: extra night prayers in congregation after Isha. They're optional but very popular."] },
    { id: "ra5", h: "The spiritual side", list: ["The point is self-discipline and closeness to God, not just hunger. People try to avoid arguing, gossip and anger, and they read more Quran, give more charity and make more dua.", "The last ten nights are the most intense. One of the odd nights is Laylat al-Qadr, the Night of Power, which is described as better than a thousand months."] },
    { id: "ra6", h: "Ending Ramadan", list: ["Zakat al-fitr: a small charity paid per person before the Eid prayer, about £5–10 in the UK, so that people in need can celebrate too.", "Eid al-Fitr: a morning Eid prayer, new clothes, family visits, food and gifts. The greeting is Eid Mubarak."] }
  ],
  phrases: [
    { id: "rmubarak", t: "Ramadan Mubarak / Ramadan Kareem", ar: "رَمَضَانُ مُبَارَكٌ — رَمَضَانُ كَرِيْمٌ", tr: "Ramadan Mubarak / Ramadan Kareem", en: "Blessed Ramadan / Generous Ramadan" },
    { id: "niyyah", t: "Intention for the fast", ar: "نَوَيْتُ صَوْمَ غَدٍ مِنْ شَهْرِ رَمَضَانَ", tr: "Nawaytu sawma ghadin min shahri Ramadan", en: "I intend to fast tomorrow in the month of Ramadan", note: "An intention in your heart is enough; some people also say this." },
    { id: "iftardua", t: "Dua at iftar", ar: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوْقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللّٰهُ", tr: "Dhahaba-dh-dhama'u wabtallatil-'uruq wa thabatal-ajru insha'Allah", en: "The thirst is gone, the veins are moistened, and the reward is confirmed, if God wills.", audio: [{ f: "h176" }] },
    { id: "eid", t: "Eid Mubarak", ar: "عِيْدٌ مُبَارَكٌ", tr: "Eid Mubarak", en: "Blessed Eid" }
  ],
  quiz: [
    { q: "Ramadan is which month of the Islamic calendar?", a: ["First", "Seventh", "Ninth", "Twelfth"], c: 2 },
    { q: "Does eating by accident break the fast?", a: ["Yes, start again tomorrow", "No, you just carry on", "Only if it's water", "Only after midday"], c: 1 },
    { q: "What is suhoor?", a: ["The meal at sunset", "A meal before dawn", "Night prayers", "Charity before Eid"], c: 1 },
    { q: "What is fidya?", a: ["Feeding someone in need for each day missed", "Night prayer", "The Eid greeting", "A pre-dawn meal"], c: 0 },
    { q: "Laylat al-Qadr is in…", a: ["The first ten nights", "The last ten nights", "The night before Ramadan", "Eid night"], c: 1 },
    { q: "Iftar is traditionally broken with…", a: ["Bread and milk", "Dates and water", "Soup", "Rice"], c: 1 }
  ]
}
];
