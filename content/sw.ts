import type { Dictionary } from './types'

// Swahili copy. Drafted to match the English site; have a native speaker review before launch.
export const sw: Dictionary = {
  meta: {
    siteTitle: 'Weledi Tech | Kutoka ugumu, hadi uwazi.',
    siteDescription:
      'Weledi Tech ni mshirika wa uhandisi wa programu nchini Tanzania. Tunajenga tovuti, programu za simu na mifumo ya biashara, tunaiunganisha na malipo, USSD, SMS na mifumo ya serikali, na tunaitunza.',
    ogImage: '/og-sw.jpg',
    ogAlt: 'Weledi Tech — kutoka ugumu, hadi uwazi',
  },

  common: {
    skipToContent: 'Ruka hadi maudhui',
    nav: {
      label: 'Menyu kuu',
      home: 'Weledi Tech, ukurasa wa mwanzo',
      services: 'Huduma',
      approach: 'Tunavyofanya kazi',
      about: 'Kuhusu sisi',
      cta: 'Zungumza na timu yetu',
      openMenu: 'Fungua menyu',
      closeMenu: 'Funga menyu',
    },
    language: { label: 'Chagua lugha' },
    breadcrumb: { label: 'Njia ya ukurasa', home: 'Weledi', services: 'Huduma' },
    contactCta: {
      kicker: 'UNA CHANGAMOTO AKILINI?',
      titleLines: ['Tulete uwazi', 'pamoja.'],
      body: 'Tueleze kinachovutana pande tofauti. Tutakusaidia kupata njia iliyo wazi.',
      button: 'Zungumza na timu yetu',
      asideLabel: 'KAZI NZURI HUANZA NA MAZUNGUMZO',
    },
    servicePage: {
      deliverKicker: 'TUNACHOTOA',
      fitKicker: 'JE, HII NI KWA AJILI YAKO?',
      fitTitleLines: ['Dalili kwamba', 'unahitaji hili.'],
      fitIntro: 'Kama mojawapo ya haya yanakuhusu, huduma hii ni mahali pazuri pa kuanzia.',
      faqKicker: 'MASWALI',
      faqTitleLines: ['Maswali kuhusu', 'huduma hii.'],
      faqIntro: 'Majibu ya moja kwa moja kwa maswali ambayo wateja huuliza zaidi.',
      relatedTitle: 'Huduma zinazohusiana',
      ctaButton: 'Zungumza nasi kuhusu huduma hii',
      cta: {
        kicker: 'TUKO TAYARI UKIWA TAYARI',
        titleStart: 'Tuzungumze kuhusu',
        body: 'Tueleze ulipo leo na unapotaka kufika. Tutarudi na hatua zinazofuata zilizo wazi.',
        asideLabel: 'TUNAJIBU NA HATUA ZA KWELI ZINAZOFUATA',
      },
    },
    footer: {
      note: 'Sehemu nyingi. Mwelekeo mmoja wazi.',
      rights: 'Haki zote zimehifadhiwa.',
      companyTitle: 'Kampuni',
      contactTitle: 'Mawasiliano',
      privacy: 'Sera ya faragha',
    },
    notFound: {
      metaTitle: 'Ukurasa haupatikani | Weledi Tech',
      title: 'Ukurasa huu haupatikani.',
      body: 'Ukurasa unaoutafuta haupo au umehamishwa.',
      home: 'Rudi mwanzo',
      contact: 'Wasiliana nasi',
    },
  },

  home: {
    eyebrow: 'UHANDISI WA PROGRAMU WENYE MWELEKEO',
    titleLines: ['Kutoka ugumu,', 'hadi uwazi.'],
    description:
      'Mifumo, data na mawazo vinavutana pande tofauti? Tunaviunganisha kuwa programu iliyo wazi, inayoaminika na iliyojengwa kuipeleka biashara yako mbele.',
    primaryCta: 'Jenga na Weledi',
    secondaryCta: 'Angalia tunavyofanya kazi',
    stage: {
      ariaLabel: 'Muhtasari wa mifumo ya Weledi Tech',
      imageAlt: 'Mikondo ya mwanga na data ikikutana katika nukta moja angavu',
      toplineLeft: 'WELEDI / MIFUMO',
      toplineRight: 'VYANZO VINGI · MWELEKEO MMOJA',
      controlLabel: 'GUNDUA TUNACHOFANYA',
      tabsLabel: 'Makundi ya huduma za Weledi Tech',
    },
    capabilities: [
      { label: 'Jenga', title: 'Mahitaji mengi. Mfumo mmoja kamili.', detail: 'Tovuti, programu za simu na mifumo ya biashara iliyoundwa kulingana na jinsi unavyofanya kazi.' },
      { label: 'Unganisha', title: 'Malipo, simu na mifumo ya umma, vikifanya kazi pamoja.', detail: 'Pesa kwa simu, USSD, SMS na miunganiko ya serikali, iliyofanywa kwa ustadi.' },
      { label: 'Endeleza', title: 'Endelea kuboresha muda mrefu baada ya kuzindua.', detail: 'Data, uboreshaji wa mifumo, ushauri na msaada vinavyokufanya uendelee mbele.' },
    ],
    rail: {
      ariaLabel: 'Kutoka ugumu hadi uwazi',
      inputs: ['Mifumo ya zamani', 'Data iliyotawanyika', 'Malengo yanayoshindana'],
      output: 'Mwelekeo mmoja wazi',
      link: 'Mfahamu mshirika wako wa uhandisi',
    },
    servicesSection: {
      kicker: 'TUNACHOFANYA',
      titleLines: ['Huduma nyingi.', 'Mshirika mmoja.'],
      intro: 'Kuanzia usanifu wa kwanza hadi mifumo inayoendesha biashara yako kila siku, tunajenga, tunaunganisha na kutunza teknolojia unayoitegemea.',
    },
    approach: {
      kicker: 'TUNAVYOFANYA KAZI',
      titleLines: ['Anza kwa upana.', 'Maliza kwa usahihi.'],
      intro: 'Kwanza tunaangalia watu, mifumo na malengo yako kwa upana, kisha tunapunguza kila kitu hadi mpango unaolenga jambo moja na maendeleo thabiti yanayoonekana.',
      link: 'Anzisha mazungumzo',
      steps: [
        { title: 'Kusanya', description: 'Tunakusanya watu, malengo, mifumo na vikwazo vyako: kila kitu kinachounda changamoto.' },
        { title: 'Lenga', description: 'Tunapunguza hadi mwelekeo ulio wazi, mpango unaotekelezeka na misingi sahihi ya kiufundi.' },
        { title: 'Jenga', description: 'Tunajenga kwa awamu ndogo, tukionyesha maendeleo mapema na kufanya maamuzi pamoja.' },
        { title: 'Boresha', description: 'Tunazindua kwa umakini, tunajifunza kutokana na matumizi halisi na tunaendelea kuboresha yaliyo muhimu.' },
      ],
    },
    industries: {
      kicker: 'SEKTA TUNAZOHUDUMIA',
      title: 'Ugumu ni mahali pazuri pa kuanzia.',
      intro:
        'Kila sekta ina taratibu, mifumo na wateja wake. Tunaleta mchakato uleule ulio wazi kwa kila moja, pamoja na miunganiko ya ndani inayofanya kazi Tanzania.',
      link: 'Tueleze kuhusu sekta yako',
      indexLabel: 'SEKTA',
      items: [
        { title: 'Huduma za fedha na SACCOS', description: 'Usimamizi wa wanachama na mikopo, pesa kwa simu na huduma za USSD zinazoaminika.' },
        { title: 'Serikali na taasisi za umma', description: 'Huduma kwa wananchi, malipo ya GePG na miunganiko na mifumo ya umma.' },
        { title: 'Elimu', description: 'Usimamizi wa shule, ada, matokeo na mawasiliano na wazazi mahali pamoja.' },
        { title: 'Afya', description: 'Mifumo ya hospitali na zahanati kwa wagonjwa, bili, famasia na ripoti.' },
        { title: 'Biashara na usambazaji', description: 'POS, usimamizi wa bidhaa na programu za mauzo zinazofanya kila tawi liende sambamba.' },
        { title: 'Fintech na huduma za simu', description: 'Majukwaa ya malipo, USSD na SMS yaliyojengwa kufikia kila simu.' },
      ],
    },
    engage: {
      kicker: 'TUNAVYOSHIRIKIANA',
      titleLines: ['Mshirika mmoja.', 'Njia sahihi ya kufanya kazi pamoja.'],
      intro: 'Kila ushirikiano huanza na mazungumzo na pendekezo lililo wazi. Kisha tunachagua mfumo unaofaa malengo, muda na bajeti yako.',
      bestForLabel: 'INAFAA KWA',
      models: [
        { title: 'Mradi wenye wigo maalum', description: 'Wigo, muda na bei vilivyokubaliwa, vinavyotolewa kwa awamu na programu inayofanya kazi kila hatua.', bestFor: 'Tovuti, programu na mifumo mipya yenye mahitaji yaliyo wazi.' },
        { title: 'Timu maalum', description: 'Timu inayofanya kazi kama sehemu ya timu yako, ikipanga na kujenga pamoja nawe hatua kwa hatua.', bestFor: 'Bidhaa zinazokua na programu kubwa za kazi.' },
        { title: 'Msaada endelevu', description: 'Makubaliano ya kila mwezi kwa matengenezo, ufuatiliaji, masasisho na maboresho ya mara kwa mara.', bestFor: 'Mifumo inayotumika tayari inayohitaji kubaki imara.' },
      ],
    },
    principles: {
      kicker: 'TOFAUTI YA WELEDI',
      titleLines: ['Timu moja.', 'Uwajibikaji mmoja.'],
      intro: 'Kuanzia mazungumzo ya kwanza hadi mifumo ambayo watu wanaitegemea kila siku, unafanya kazi na timu moja inayowajibika kwa matokeo pamoja nawe.',
      items: [
        { title: 'Imejengwa kuaminika', description: 'Usalama, uthabiti na upatikanaji kwa wote ni sehemu ya kazi tangu siku ya kwanza.' },
        { title: 'Uwazi kuliko ugumu', description: 'Tunarahisisha pale tunapoweza, tunaeleza pale tusipoweza na tunaonyesha maendeleo unayoweza kuyaona.' },
        { title: 'Imeundwa kuendelea', description: 'Programu nzuri hubaki rahisi kueleweka na kubadilika muda mrefu baada ya kuzinduliwa.' },
      ],
    },
    faq: {
      kicker: 'MASWALI',
      titleLines: ['Majibu wazi', 'kabla ya kuanza.'],
      intro: 'Maswali tunayoulizwa mara nyingi. Kama swali lako halipo hapa, tuulize moja kwa moja.',
      items: [
        { question: 'Mradi unagharimu kiasi gani?', answer: 'Inategemea wigo wa kazi. Baada ya mazungumzo ya kwanza tunakupa makadirio yaliyo wazi, na tunagawa miradi mikubwa kwa awamu ili uone thamani kabla ya kujifunga kwa kila kitu.' },
        { question: 'Mradi unachukua muda gani?', answer: 'Tovuti inaweza kuchukua wiki chache; mfumo wa biashara au programu ya simu kwa kawaida huchukua miezi kadhaa. Tunatoa kazi kwa awamu, hivyo unaona programu inayofanya kazi mapema badala ya kusubiri uzinduzi mmoja mkubwa.' },
        { question: 'Mnaweza kuunganisha na pesa kwa simu, GePG au mifumo ya serikali?', answer: 'Ndiyo. Miunganiko ya malipo, USSD na SMS, na mifumo ya serikali ni huduma zetu kuu, zilizoundwa kulingana na mahitaji rasmi na kujaribiwa kwa hali halisi.' },
        { question: 'Mnaweza kuchukua au kuboresha mfumo uliopo?', answer: 'Ndiyo. Tunaanza na tathmini ya kiufundi ya ulichonacho, kisha tunapendekeza kama kuutunza, kuuboresha au kuubadilisha hatua kwa hatua, bila kuvuruga shughuli zako.' },
        { question: 'Mnatoa msaada baada ya uzinduzi?', answer: 'Ndiyo. Matengenezo na msaada ni moja ya huduma zetu: marekebisho, masasisho, viraka vya usalama na maboresho, pamoja na njia ya wazi kwa timu yako kupata msaada.' },
        { question: 'Nani anamiliki programu mnayoijenga?', answer: 'Umiliki na leseni hukubaliwa wazi kwenye mkataba kabla kazi haijaanza, ili kusiwe na mshangao baadaye.' },
        { question: 'Tunaanzaje?', answer: 'Tutumie ujumbe ukieleza unachotaka kufanikisha. Tutapanga mazungumzo, tutauliza maswali sahihi na kurudi na hatua zinazofuata pamoja na pendekezo.' },
      ],
    },
  },

  serviceGroups: {
    build: { name: 'Jenga', intro: 'Tunasanifu na kujenga bidhaa za kidijitali ambazo wateja na timu zako wanazitumia kila siku.' },
    connect: { name: 'Unganisha', intro: 'Tunaunganisha mifumo yako na malipo, simu, huduma za umma na wingu ambavyo Tanzania inavitegemea.' },
    grow: { name: 'Endeleza', intro: 'Tunaboresha ulichonacho, tunapanga hatua zinazofuata na kuhakikisha kila kitu kinaendelea vizuri.' },
  },

  services: {
    // ---------- Jenga ----------
    'web-development': {
      name: 'Tovuti na programu za wavuti',
      summary: 'Tovuti za kampuni, lango za wateja na majukwaa ya wavuti.',
      metaTitle: 'Utengenezaji wa tovuti na programu za wavuti',
      metaDescription:
        'Weledi Tech husanifu na kujenga tovuti, lango za wateja na programu za wavuti zilizo za haraka na salama kwa biashara na taasisi nchini Tanzania.',
      heroTitleLines: ['Tovuti zinazofanya', 'kazi kwa ajili yako.'],
      heroIntro:
        'Kuanzia tovuti ya kampuni yako hadi lango za wateja na majukwaa ya mtandaoni, tunajenga huduma za wavuti zilizo za haraka, salama, rahisi kutumia na rahisi kusimamia.',
      deliverTitleLines: ['Za haraka,', 'na za kudumu.'],
      deliverIntro: 'Kila kitu unachohitaji ili upatikane, uaminike na utumike mtandaoni.',
      deliver: [
        { title: 'Tovuti za kampuni', description: 'Tovuti za kitaalamu na za haraka zinazoeleza unachofanya na kugeuza wageni kuwa wateja.' },
        { title: 'Lango za wateja', description: 'Maeneo salama ambapo wateja wanaweza kuomba huduma, kulipa, kufuatilia maombi au kusimamia akaunti zao.' },
        { title: 'Majukwaa ya wavuti', description: 'Masoko ya mtandaoni, mifumo ya kuweka nafasi na huduma za mtandaoni zilizojengwa kulingana na biashara yako.' },
        { title: 'Maudhui unayoyadhibiti', description: 'Zana rahisi za kubadilisha kurasa, habari na bidhaa bila kumtegemea msanidi programu.' },
      ],
      fit: ["Tovuti yako ni ya zamani, inachelewa au ni ngumu kubadilisha.", "Wateja wanahitaji kuomba huduma, kulipa au kufuatilia maombi mtandaoni.", "Unataka jukwaa linalokua pamoja na biashara yako."],
      faq: [
        { question: "Mnaweza kusanifu upya tovuti yetu iliyopo?", answer: "Ndiyo. Tunakagua kinachofanya kazi leo, tunabakiza chenye thamani na kujenga upya kwa kasi, uwazi na urahisi wa kubadilisha." },
        { question: "Tutaweza kubadilisha maudhui sisi wenyewe?", answer: "Ndiyo. Tunaweka zana rahisi ili timu yako ibadilishe kurasa, habari na bidhaa bila msanidi programu." },
        { question: "Tovuti inaweza kupokea malipo mtandaoni?", answer: "Ndiyo. Tunaweza kuunganisha tovuti au lango lako na pesa kwa simu, benki na malipo ya kadi." },
      ],
    },
    'mobile-app-development': {
      name: 'Programu za simu',
      summary: 'Programu za Android na iOS kwa wateja na timu.',
      metaTitle: 'Utengenezaji wa programu za simu',
      metaDescription:
        'Weledi Tech husanifu na kujenga programu za Android na iOS kwa wateja na timu za uwandani, zilizounganishwa na mifumo ambayo biashara yako tayari inaitumia.',
      heroTitleLines: ['Programu za simu', 'zinazopendwa.'],
      heroIntro:
        'Wateja na timu zako wako kwenye simu zao. Tunasanifu na kujenga programu za Android na iOS zilizo za haraka, zinazofanya kazi vizuri hata kwenye mitandao ya kawaida na zilizounganishwa na mifumo iliyo nyuma yake.',
      deliverTitleLines: ['Kwa wateja wako', 'na timu yako.'],
      deliverIntro: 'Kuanzia programu ambayo wateja wako wanaipakua hadi zana ambazo wafanyakazi wako wa uwandani wanazitegemea.',
      deliver: [
        { title: 'Programu kwa wateja', description: 'Programu za kuagiza, kuweka nafasi, kulipa na kujihudumia zinazowafanya wateja warudi.' },
        { title: 'Programu za wafanyakazi', description: 'Zana za kukusanya data, mauzo, ukaguzi na usambazaji, zikiwemo za kufanya kazi bila mtandao pale ambapo mtandao ni dhaifu.' },
        { title: 'Seva na API', description: 'Seva salama na miunganiko inayoendesha programu yako na kuiunganisha na mifumo yako iliyopo.' },
        { title: 'Uzinduzi na masasisho', description: 'Kuchapisha kwenye maduka ya programu, kufuatilia baada ya uzinduzi na maboresho ya mara kwa mara.' },
      ],
      fit: ["Wateja wako wanatarajia kukufikia kupitia programu ya simu.", "Wafanyakazi wa uwandani bado wanakusanya data kwenye karatasi au majedwali.", "Unahitaji programu inayofanya kazi vizuri kwenye mitandao ya kawaida."],
      faq: [
        { question: "Android, iOS au zote mbili?", answer: "Tunajenga kwa Android na iOS, na tunapendekeza mbinu sahihi kulingana na watumiaji wako na bajeti yako." },
        { question: "Programu inaweza kufanya kazi bila mtandao?", answer: "Ndiyo, pale inapohitajika. Programu za uwandani zinaweza kuhifadhi data kwenye simu na kusawazisha mtandao ukirudi." },
        { question: "Mnachapisha programu kwenye maduka?", answer: "Ndiyo. Tunashughulikia uchapishaji kwenye maduka ya programu, kisha tunafuatilia na kuboresha baada ya uzinduzi." },
      ],
    },
    'custom-business-systems': {
      name: 'Mifumo maalum ya biashara',
      summary: 'Mifumo ya ERP, shule, hospitali, SACCOS, POS na rasilimali watu.',
      metaTitle: 'Mifumo maalum ya biashara na usimamizi',
      metaDescription:
        'Weledi Tech hujenga mifumo maalum ya usimamizi ikiwemo ERP, shule, hospitali, SACCOS, usimamizi wa bidhaa, POS na rasilimali watu, iliyoundwa kulingana na jinsi taasisi yako inavyofanya kazi.',
      heroTitleLines: ['Mifumo iliyoundwa', 'kwa kazi yako.'],
      heroIntro:
        'Programu za kawaida zinakulazimisha kubadilisha jinsi unavyofanya kazi. Tunajenga mifumo ya usimamizi kulingana na michakato yako, kuanzia ERP na usimamizi wa bidhaa hadi mifumo ya shule, hospitali, SACCOS na rasilimali watu.',
      deliverTitleLines: ['Mfumo mmoja.', 'Kila idara.'],
      deliverIntro: 'Badilisha majedwali yaliyotawanyika na zana zisizounganishwa kwa chanzo kimoja cha taarifa za uhakika.',
      deliver: [
        { title: 'ERP na uendeshaji', description: 'Fedha, manunuzi, bidhaa na mauzo katika mfumo mmoja uliounganishwa.' },
        { title: 'Mifumo ya sekta', description: 'Mifumo ya shule, hospitali, SACCOS na mingineyo iliyojengwa kwa jinsi sekta yako inavyofanya kazi kweli.' },
        { title: 'POS na bidhaa', description: 'Mauzo na ufuatiliaji wa bidhaa unaofanya kila tawi liende sambamba.' },
        { title: 'Rasilimali watu na mishahara', description: 'Kumbukumbu za wafanyakazi, likizo na mishahara kwa idhini zilizo wazi.' },
      ],
      fit: ["Kazi inaendeshwa kwa majedwali, karatasi na zana zisizounganishwa.", "Programu za kawaida zinakulazimisha kubadilisha jinsi unavyofanya kazi.", "Matawi au idara haziwezi kuona data ileile."],
      faq: [
        { question: "Mnaweza kubadilisha majedwali yetu kuwa mfumo?", answer: "Ndiyo. Tunachambua jinsi kazi inavyofanyika leo, kisha tunajenga mfumo unaobakiza kinachofanya kazi na kuondoa hatua za mkono." },
        { question: "Mfumo unaweza kukua tunapoongeza matawi au watumiaji?", answer: "Ndiyo. Tunasanifu kwa ajili ya ukuaji tangu mwanzo, ili matawi, watumiaji na moduli mpya ziongezwe baadaye." },
        { question: "Unaweza kuunganishwa na malipo na mahitaji ya TRA?", answer: "Ndiyo. Mifumo inaweza kuunganishwa na pesa kwa simu, benki na mahitaji ya mashine za kodi pale inapohitajika." },
      ],
    },
    'ui-ux-design': {
      name: 'Usanifu wa UI/UX',
      summary: 'Utafiti, mifano na miundo ambayo watu wanaifurahia.',
      metaTitle: 'Usanifu wa UI/UX',
      metaDescription:
        'Weledi Tech husanifu bidhaa za kidijitali zilizo wazi na zinazofikika kwa wote, kuanzia utafiti wa watumiaji na mifano hadi miundo kamili na mifumo ya usanifu.',
      heroTitleLines: ['Usanifu unaofanya', 'mambo yawe rahisi.'],
      heroIntro:
        'Usanifu mzuri hugeuza michakato migumu kuwa huduma ambazo watu wanazielewa kwa haraka. Tunatafiti, tunatengeneza mifano na kusanifu miundo iliyo wazi, inayofikika kwa wote na tayari kujengwa.',
      deliverTitleLines: ['Wazi kwa watumiaji.', 'Tayari kwa wahandisi.'],
      deliverIntro: 'Kazi ya usanifu inayotokana na watumiaji halisi na inayoendana na jinsi bidhaa itakavyojengwa.',
      deliver: [
        { title: 'Utafiti wa watumiaji', description: 'Mazungumzo na majaribio na watu unaowahudumia, ili maamuzi yatokane na ushahidi.' },
        { title: 'Mifano', description: 'Miundo inayobofyeka unayoweza kujaribu na kuiboresha kabla ya kujenga chochote.' },
        { title: 'Usanifu wa miundo', description: 'Kurasa za wavuti na simu zilizokamilika zinazoakisi chapa yako na zinazofaa kwa kila mtu.' },
        { title: 'Mifumo ya usanifu', description: 'Vipengele na miongozo inayotumika tena ili kila bidhaa iwe na mwonekano mmoja.' },
      ],
      fit: ["Watumiaji wanaona bidhaa yako inachanganya au ni ngumu kutumia.", "Unapanga bidhaa mpya na unataka kujaribu mawazo kwanza.", "Bidhaa zako zina mwonekano na tabia zisizolingana."],
      faq: [
        { question: "Mnaweza kusanifu bila kujenga?", answer: "Ndiyo. Tunaweza kutoa utafiti, mifano na miundo tayari kwa wasanidi wako, au kuendelea hadi uhandisi." },
        { question: "Mnajaribuje miundo?", answer: "Tunaweka mifano inayobofyeka mbele ya watumiaji halisi na kuiboresha kulingana na tunachojifunza." },
        { question: "Miundo itafanya kazi kwa Kiswahili?", answer: "Ndiyo. Tunasanifu miundo inayofanya kazi kwa Kiingereza na Kiswahili, ikiwemo maandishi marefu." },
      ],
    },

    // ---------- Unganisha ----------
    'payment-integration': {
      name: 'Miunganiko ya malipo',
      summary: 'Pesa kwa simu, benki, kadi na malipo ya GePG.',
      metaTitle: 'Miunganiko ya malipo: pesa kwa simu, benki, kadi na GePG',
      metaDescription:
        'Weledi Tech huunganisha mifumo yako na pesa kwa simu, API za benki, malipo ya kadi na GePG, kwa miamala salama inayofuatilika na ulinganishaji safi wa hesabu.',
      heroTitleLines: ['Njia zote za kulipa,', 'mahali pamoja.'],
      heroIntro:
        'Wateja wako hulipa kwa pesa kwa simu, uhamisho wa benki na kadi, na malipo ya serikali hupitia GePG. Tunayaunganisha na mifumo yako kwa miamala salama inayofuatilika na ulinganishaji safi wa hesabu.',
      deliverTitleLines: ['Pokea malipo.', 'Hesabu zikae sawa.'],
      deliverIntro: 'Makusanyo na malipo yaliyounganishwa kuanzia mteja anapolipa hadi kwenye vitabu vyako vya hesabu.',
      deliver: [
        { title: 'Pesa kwa simu', description: 'Pokea malipo na tuma malipo kupitia pochi za pesa kwa simu.' },
        { title: 'Benki na kadi', description: 'Miunganiko ya API za benki na malipo ya kadi kwa miamala ya mtandaoni na ana kwa ana.' },
        { title: 'Muunganiko wa GePG', description: 'Malipo ya bili za serikali kupitia Mfumo wa Kielektroniki wa Malipo ya Serikali (GePG).' },
        { title: 'Ulinganishaji wa hesabu', description: 'Kulinganisha miamala na ankara kiotomatiki, pamoja na ripoti zilizo wazi kwa idara ya fedha.' },
      ],
      fit: ["Wateja wanataka kulipa kwa pesa kwa simu, kadi au uhamisho wa benki.", "Timu yako inalinganisha malipo kwa mkono.", "Unahitaji kukusanya malipo ya serikali kupitia GePG."],
      faq: [
        { question: "Mnaweza kuunganisha njia gani za malipo?", answer: "Pesa kwa simu, API za benki, malipo ya kadi na GePG, kulingana na jinsi wateja wako wanavyopenda kulipa." },
        { question: "Mnalindaje usalama wa malipo?", answer: "Tunatumia miunganisho iliyosimbwa, tunathibitisha kila muamala na kuhifadhi kumbukumbu za ukaguzi zilizo wazi." },
        { question: "Malipo yanaweza kulinganishwa kiotomatiki?", answer: "Ndiyo. Miamala inaweza kulinganishwa na ankara kiotomatiki, pamoja na ripoti ambazo idara ya fedha inaweza kuziamini." },
      ],
    },
    'ussd-sms': {
      name: 'Suluhisho za USSD na SMS',
      summary: 'Menyu za USSD na huduma za SMS kwa kila simu.',
      metaTitle: 'Suluhisho za USSD na SMS',
      metaDescription:
        'Weledi Tech hujenga menyu za USSD, SMS za jumla na huduma za SMS zinazowafikia wateja kwenye simu yoyote, iwe na intaneti au bila.',
      heroTitleLines: ['Huduma kwa', 'kila simu.'],
      heroIntro:
        'Si kila mteja ana simu janja au data. USSD na SMS humfikia kila mtu. Tunajenga menyu, taarifa na huduma za SMS za pande mbili zilizounganishwa moja kwa moja na mifumo yako.',
      deliverTitleLines: ['Menyu rahisi.', 'Ufikiaji mkubwa.'],
      deliverIntro: 'Njia zinazofanya kazi kwenye simu za kawaida, popote penye mtandao.',
      deliver: [
        { title: 'Programu za USSD', description: 'Huduma za menyu za kuangalia salio, kulipa, kujisajili na kuwasilisha maombi.' },
        { title: 'SMS za jumla', description: 'Ujumbe wa uhakika kwa tahadhari, vikumbusho na kampeni, pamoja na ripoti za kufika kwa ujumbe.' },
        { title: 'SMS za pande mbili', description: 'Huduma za maneno maalum na majibu zinazowawezesha wateja kuwasiliana kwa ujumbe.' },
        { title: 'Muunganiko wa mifumo', description: 'USSD na SMS zilizounganishwa na kanzidata zako, malipo na kanuni za biashara yako.' },
      ],
      fit: ["Wateja wako wengi wanatumia simu za kawaida au hawana data.", "Unatuma vikumbusho, tahadhari au uthibitisho kwa wateja.", "Unataka wateja waangalie salio au watume maombi popote walipo."],
      faq: [
        { question: "Wateja wanahitaji intaneti kwa USSD au SMS?", answer: "Hapana. USSD na SMS zinafanya kazi kwenye simu yoyote yenye mtandao, bila intaneti wala simu janja." },
        { question: "USSD inaweza kuunganishwa na mfumo wetu uliopo?", answer: "Ndiyo. Tunaunganisha menyu za USSD na SMS na kanzidata zako, malipo na kanuni za biashara yako." },
        { question: "Tunaweza kuona kama ujumbe umefika?", answer: "Ndiyo. SMS za jumla zina ripoti za kufika kwa ujumbe, ili uone kilichowafikia wateja wako." },
      ],
    },
    'government-integrations': {
      name: 'Miunganiko ya mifumo ya serikali',
      summary: 'Kuunganisha na mifumo ya umma kama TRA na NIDA.',
      metaTitle: 'Miunganiko ya mifumo ya serikali',
      metaDescription:
        'Weledi Tech huunganisha mifumo yako na majukwaa ya umma kama mashine za kodi za TRA (EFD/VFD) na uthibitishaji wa utambulisho wa NIDA, ili uzingatiaji wa taratibu uwe sehemu ya kazi yako.',
      heroTitleLines: ['Taratibu zote,', 'ndani ya mfumo.'],
      heroIntro:
        'Kufanya kazi na mifumo ya umma ni sehemu ya kufanya biashara. Tunaunganisha programu yako na majukwaa kama mashine za kodi za TRA (EFD/VFD) na uthibitishaji wa utambulisho wa NIDA, ili uzingatiaji wa taratibu ufanyike kiotomatiki.',
      deliverTitleLines: ['Mifumo ya umma,', 'imeunganishwa vizuri.'],
      deliverIntro: 'Miunganiko iliyoundwa kulingana na mahitaji rasmi na kujaribiwa kwa hali halisi.',
      deliver: [
        { title: 'Kodi na mashine za EFD/VFD', description: 'Unganisha mauzo na bili na mahitaji ya TRA EFD/VFD, ili risiti ziwe sahihi tangu mwanzo.' },
        { title: 'Uthibitishaji wa utambulisho', description: 'Thibitisha wateja na wafanyakazi kupitia huduma za kitambulisho cha taifa kama NIDA.' },
        { title: 'Malipo ya serikali', description: 'Bili na malipo yaliyounganishwa na GePG.' },
        { title: 'Ripoti', description: 'Ubadilishanaji sahihi wa data na ripoti kwa mamlaka unazofanya nazo kazi.' },
      ],
      fit: ["Mauzo au bili zako zinapaswa kukidhi mahitaji ya kodi ya TRA.", "Unahitaji kuthibitisha utambulisho wa wateja au wafanyakazi.", "Unakusanya malipo au kubadilishana data na taasisi za umma."],
      faq: [
        { question: "Mnaweza kuunganisha na mifumo gani ya serikali?", answer: "Majukwaa kama mashine za kodi za TRA (EFD/VFD), uthibitishaji wa utambulisho wa NIDA na GePG, kulingana na mahitaji yako." },
        { question: "Mnashughulikia mahitaji ya kiufundi?", answer: "Ndiyo. Tunasanifu miunganiko kulingana na vipimo rasmi na kuijaribu kwa hali halisi kabla ya kuanza kutumika." },
        { question: "Miunganiko inaweza kuongezwa kwenye mfumo wetu uliopo?", answer: "Ndiyo. Tunaweza kuunganisha programu yako ya sasa na mifumo ya umma bila kujenga upya kila kitu." },
      ],
    },
    'cloud-devops': {
      name: 'Wingu na DevOps',
      summary: 'Uhifadhi salama, utoaji, ufuatiliaji na nakala rudufu.',
      metaTitle: 'Uhifadhi wa wingu na DevOps',
      metaDescription:
        'Weledi Tech huandaa na kuendesha uhifadhi salama wa wingu, utoaji wa matoleo kiotomatiki, ufuatiliaji na nakala rudufu, ili mifumo yako ibaki ya haraka na ipatikane.',
      heroTitleLines: ['Daima mtandaoni.', 'Daima tayari.'],
      heroIntro:
        'Programu nzuri inahitaji makazi imara. Tunaandaa uhifadhi salama, tunaweka utoaji wa matoleo kiotomatiki na kufuatilia mifumo yako, ili ibaki ya haraka, ipatikane na ilindwe.',
      deliverTitleLines: ['Misingi imara.', 'Mshangao mdogo.'],
      deliverIntro: 'Majukwaa na taratibu zinazoweka mifumo yako salama, ya haraka na inayoweza kurejeshwa.',
      deliver: [
        { title: 'Uhifadhi wa wingu', description: 'Uhifadhi salama unaolingana na mahitaji kwa tovuti, programu na mifumo ya biashara.' },
        { title: 'Utoaji wa kiotomatiki', description: 'Njia za kutoa masasisho kwa usalama na kwa kujirudia, bila huduma kukatika.' },
        { title: 'Ufuatiliaji na tahadhari', description: 'Mwonekano wa utendaji na hitilafu, pamoja na tahadhari kabla watumiaji hawajagundua.' },
        { title: 'Nakala rudufu na urejeshaji', description: 'Nakala rudufu za mara kwa mara na mpango uliojaribiwa wa kurejesha huduma haraka.' },
      ],
      fit: ["Mifumo yako inaendeshwa kwenye seva za zamani au mashine moja.", "Kutoa masasisho ni polepole, kwa mkono au kuna hatari.", "Huna nakala rudufu wala mpango wa urejeshaji ulio wazi."],
      faq: [
        { question: "Mnaweza kuhamisha mifumo yetu kwenda kwenye wingu?", answer: "Ndiyo. Tunapanga uhamishaji hatua kwa hatua ili kupunguza usumbufu." },
        { question: "Uhifadhi wa wingu utakuwa ghali?", answer: "Tunapanga miundombinu kulingana na mahitaji yako halisi na kukupa mwonekano wazi wa gharama." },
        { question: "Nini kinatokea kitu kikiharibika?", answer: "Ufuatiliaji, tahadhari na nakala rudufu zilizojaribiwa humaanisha matatizo yanagunduliwa mapema na huduma inarejeshwa haraka." },
      ],
    },

    // ---------- Endeleza ----------
    'ai-data-analytics': {
      name: 'Akili bandia, data na uchambuzi',
      summary: 'Dashibodi, ripoti, uendeshaji wa kiotomatiki na wasaidizi wa AI.',
      metaTitle: 'Suluhisho za akili bandia, data na uchambuzi',
      metaDescription:
        'Weledi Tech hugeuza data yako kuwa dashibodi, ripoti, uendeshaji wa kiotomatiki na wasaidizi wa AI wanaosaidia kufanya maamuzi bora.',
      heroTitleLines: ['Kelele nyingi,', 'maana iliyo wazi.'],
      heroIntro:
        'Taasisi nyingi zina data nyingi kuliko maarifa. Tunaunganisha taarifa zako na kuzigeuza kuwa dashibodi, ripoti, uendeshaji wa kiotomatiki na wasaidizi wa AI ambao watu wanawatumia kweli.',
      deliverTitleLines: ['AI ya vitendo,', 'kutoka data yako.'],
      deliverIntro: 'Uwezo unaochaguliwa kulingana na tatizo, si mvuto wa teknolojia.',
      deliver: [
        { title: 'Dashibodi na ripoti', description: 'Mwonekano wazi na wa sasa wa takwimu zinazoendesha biashara yako.' },
        { title: 'Misingi ya data', description: 'Mifumo inayokusanya data iliyotawanyika mahali pamoja, ikiwa safi na tayari kutumika.' },
        { title: 'Uendeshaji wa kiotomatiki', description: 'Michakato inayoshughulikia kazi zinazojirudia kama kuingiza data, kulinganisha na kutuma taarifa.' },
        { title: 'Wasaidizi wa AI', description: 'Wasaidizi wanaotegemea taarifa zako mwenyewe, wenye mipaka iliyo wazi na usimamizi wa binadamu.' },
      ],
      fit: ["Data yako imetawanyika kwenye majedwali na mifumo mbalimbali.", "Ripoti zinachukua siku kuandaliwa kwa mkono.", "Timu yako inarudia kazi zilezile kila siku."],
      faq: [
        { question: "Tunahitaji data nyingi ili kutumia AI?", answer: "Si lazima. Tunaanza na tatizo na kukagua data uliyonayo kabla ya kupendekeza mbinu." },
        { question: "Data yetu iko salama?", answer: "Faragha na ulinzi wa data huzingatiwa kila hatua, kwa mipaka iliyo wazi ya jinsi data inavyotumika." },
        { question: "AI itachukua nafasi ya wafanyakazi wetu?", answer: "Lengo letu ni kuondoa kazi zinazojirudia ili timu yako ilenge busara na wateja, huku binadamu wakibaki katika mchakato." },
      ],
    },
    'system-modernization': {
      name: 'Uboreshaji wa mifumo',
      summary: 'Boresha mifumo ya zamani bila kuvuruga kazi.',
      metaTitle: 'Uboreshaji wa mifumo ya zamani',
      metaDescription:
        'Weledi Tech husaidia taasisi kuhama kutoka mifumo ya zamani hadi teknolojia ya kisasa iliyo rahisi kutunza, hatua kwa hatua na bila kuvuruga shughuli.',
      heroTitleLines: ['Mifumo ya zamani,', 'njia mpya iliyo wazi.'],
      heroIntro:
        'Mifumo ya zamani hupunguza kasi ya timu, lakini kuibadilisha yote kwa mara moja ni hatari. Tunachambua ulichonacho, tunaamua cha kubakiza na tunakuhamisha hatua kwa hatua hadi teknolojia iliyo rahisi kuendesha na kubadilisha.',
      deliverTitleLines: ['Kuboresha bila', 'kuvuruga.'],
      deliverIntro: 'Njia ya awamu kutoka mifumo inayokurudisha nyuma hadi teknolojia inayokwenda nawe.',
      deliver: [
        { title: 'Tathmini ya kiufundi', description: 'Uchambuzi wa kweli wa mifumo yako ya sasa, hatari na chaguo zilizopo, kwa lugha rahisi.' },
        { title: 'Ramani ya uboreshaji', description: 'Mpango wa awamu unaosawazisha mafanikio ya haraka na mabadiliko ya muda mrefu.' },
        { title: 'Kujenga upya kwa awamu', description: 'Kubadilisha sehemu zenye hatari zaidi kwanza huku kila kitu kingine kikiendelea kufanya kazi.' },
        { title: 'Uhamishaji wa data', description: 'Kuhamisha kumbukumbu kwa usalama kati ya mifumo ya zamani na mipya, zikithibitishwa kila hatua.' },
      ],
      fit: ["Mfumo wako mkuu ni wa zamani, unachelewa au ni mgumu kubadilisha.", "Watu wachache wanaelewa jinsi mfumo wa sasa unavyofanya kazi.", "Unataka kuboresha bila kusimamisha shughuli."],
      faq: [
        { question: "Ni lazima kubadilisha kila kitu kwa mara moja?", answer: "Hapana. Tunaboresha kwa awamu, tukibadilisha sehemu zenye hatari zaidi kwanza huku zingine zikiendelea kufanya kazi." },
        { question: "Nini kinatokea kwa data yetu iliyopo?", answer: "Tunahamisha kumbukumbu kwa umakini kati ya mifumo ya zamani na mipya na kuzithibitisha kila hatua." },
        { question: "Tunaamuaje cha kubakiza?", answer: "Tunaanza na tathmini ya kiufundi na kukupa chaguo na athari zake kwa lugha rahisi." },
      ],
    },
    'it-consulting': {
      name: 'Ushauri wa TEHAMA na mikakati',
      summary: 'Ushauri wa kiufundi, ukaguzi na ramani za kidijitali.',
      metaTitle: 'Ushauri wa TEHAMA na mikakati ya kidijitali',
      metaDescription:
        'Weledi Tech hutoa ushauri wa kiufundi, ukaguzi wa mifumo na ramani za mabadiliko ya kidijitali zinazogeuza malengo kuwa mpango ulio wazi.',
      heroTitleLines: ['Ushauri wazi kwa', 'maamuzi makubwa.'],
      heroIntro:
        'Maamuzi ya teknolojia ni ghali yakikosewa. Tunakusaidia kuelewa chaguo zako, kukagua ulichonacho na kujenga ramani ya vitendo kutoka ulipo hadi unapotaka kufika.',
      deliverTitleLines: ['Kutoka malengo', 'hadi mpango wazi.'],
      deliverIntro: 'Ushauri unaotokana na uzoefu wa uhandisi wa vitendo, kwa lugha rahisi.',
      deliver: [
        { title: 'Mkakati wa kidijitali', description: 'Ramani inayounganisha uwekezaji wa teknolojia na malengo ya biashara yako.' },
        { title: 'Ukaguzi wa mifumo', description: 'Tathmini ya kweli ya programu, miundombinu na usalama wako, pamoja na mapendekezo kwa vipaumbele.' },
        { title: 'Uchaguzi wa teknolojia', description: 'Msaada wa kuchagua majukwaa na wauzaji sahihi, na kuepuka kufungwa kwa gharama kubwa.' },
        { title: 'Usimamizi wa miradi', description: 'Usimamizi wa kiufundi wenye uzoefu ili miradi ibaki kwenye mstari.' },
      ],
      fit: ["Unapanga uwekezaji mkubwa wa teknolojia.", "Huna uhakika kama mifumo yako ni salama au inafaa kwa kazi yake.", "Mradi umechelewa au umetoka kwenye mstari."],
      faq: [
        { question: "Ukaguzi wa mfumo unahusisha nini?", answer: "Programu, miundombinu na usalama wako, pamoja na orodha ya mapendekezo kwa vipaumbele." },
        { question: "Mnaweza kutusaidia kuchagua muuzaji?", answer: "Ndiyo. Tunakusaidia kulinganisha majukwaa na wauzaji dhidi ya mahitaji yako na kuepuka kufungwa kwa gharama kubwa." },
        { question: "Mnaweza kusimamia mradi unaojengwa na timu nyingine?", answer: "Ndiyo. Tunaweza kutoa usimamizi wa kiufundi ili mradi ubaki kwenye mstari na ubora uwe wa juu." },
      ],
    },
    'maintenance-support': {
      name: 'Matengenezo na msaada',
      summary: 'Marekebisho, masasisho na msaada baada ya uzinduzi.',
      metaTitle: 'Matengenezo na msaada wa programu',
      metaDescription:
        'Weledi Tech huweka mifumo yako katika hali nzuri baada ya uzinduzi kwa marekebisho, masasisho, viraka vya usalama na msaada kwa timu yako.',
      heroTitleLines: ['Uzinduzi ni', 'mwanzo tu.'],
      heroIntro:
        'Programu inahitaji uangalizi ili ibaki salama na yenye manufaa. Tunaweka mifumo yako katika hali nzuri kwa marekebisho, masasisho na maboresho, na kuipa timu yako mahali pa wazi pa kupata msaada.',
      deliverTitleLines: ['Mifumo imara,', 'timu zinazojiamini.'],
      deliverIntro: 'Uangalizi endelevu kwa mifumo ambayo biashara yako inaitegemea.',
      deliver: [
        { title: 'Marekebisho ya hitilafu', description: 'Matatizo yanachunguzwa na kutatuliwa, kwa mawasiliano ya wazi kila hatua.' },
        { title: 'Masasisho na usalama', description: 'Masasisho ya mara kwa mara na viraka vya usalama vinavyolinda mifumo.' },
        { title: 'Maboresho', description: 'Maboresho madogo kulingana na maoni, ili mfumo wako uendelee kuwa bora.' },
        { title: 'Dawati la msaada', description: 'Njia ya wazi kwa timu yako kuripoti matatizo na kupata majibu.' },
      ],
      fit: ["Mfumo wako unatumika lakini hakuna anayeutunza.", "Hitilafu na maombi yanarundikana bila utaratibu ulio wazi.", "Una wasiwasi kuhusu masasisho ya usalama na huduma kukatika."],
      faq: [
        { question: "Mnaweza kutunza mifumo ambayo hamkuijenga?", answer: "Mara nyingi, ndiyo. Tunaanza na tathmini ili kuelewa mfumo kabla ya kukubaliana kuhusu msaada." },
        { question: "Tunaripotije matatizo?", answer: "Timu yako inapata njia ya wazi ya kuripoti matatizo na kufuatilia maendeleo yake." },
        { question: "Msaada endelevu unahusisha nini?", answer: "Marekebisho, masasisho, viraka vya usalama na maboresho madogo, yaliyokubaliwa kwa makubaliano ya kila mwezi." },
      ],
    },
  },

  privacy: {
    metaTitle: 'Sera ya faragha | Weledi Tech',
    metaDescription: 'Jinsi Weledi Tech inavyokusanya, kutumia na kulinda taarifa binafsi zinazoshirikiwa kupitia tovuti hii, kwa mujibu wa Sheria ya Ulinzi wa Taarifa Binafsi ya Tanzania.',
    kicker: 'FARAGHA',
    titleLines: ['Taarifa zako,', 'zinalindwa kwa umakini.'],
    intro: 'Sera hii inaeleza taarifa binafsi tunazokusanya kupitia tovuti hii, kwa nini tunazikusanya, na haki na chaguo ulizonazo.',
    updated: 'Ilisasishwa mwisho: 30 Novemba 2026',
    sections: [
      { title: 'Sisi ni nani', paragraphs: ['Weledi Tech (“sisi”) ni kampuni ya uhandisi wa programu inayohudumia taasisi nchini Tanzania. Tunawajibika kwa taarifa binafsi zinazokusanywa kupitia tovuti hii. Unaweza kuwasiliana nasi kuhusu faragha kupitia barua pepe iliyo mwisho wa sera hii.'] },
      { title: 'Tunachokusanya', paragraphs: [
        'Taarifa unazotupa: unapotumia fomu yetu ya mawasiliano au kutuandikia, tunapokea jina lako, barua pepe na ujumbe wako, pamoja na jina la taasisi, namba ya simu au huduma utakazochagua kushiriki.',
        'Taarifa za matumizi: tunatumia takwimu zinazolinda faragha zinazohesabu kutembelewa kwa kurasa bila vidakuzi (cookies) na bila kukutambua. Mtoa huduma wetu wa uhifadhi pia huhifadhi kumbukumbu za kawaida za kiufundi, kama anwani ya IP na aina ya kivinjari, ili tovuti iwe salama na ifanye kazi.',
      ] },
      { title: 'Tunavyozitumia', paragraphs: ['Tunatumia taarifa zako kujibu ombi lako, kujadili na kuandaa mapendekezo ya kazi unayouliza, na kuhifadhi kumbukumbu ya mawasiliano yetu. Tunatumia taarifa za matumizi kuelewa jinsi tovuti inavyotumika na kuiboresha tu. Hatuuzi taarifa zako binafsi wala kuzitumia kwa matangazo yasiyohusiana.'] },
      { title: 'Msingi wa kisheria', paragraphs: ['Tunachakata taarifa zako binafsi kwa ridhaa yako, unayoitoa unapowasiliana nasi, na pale inapohitajika kuchukua hatua unazoomba kabla ya kuingia mkataba nasi, kwa mujibu wa Sheria ya Ulinzi wa Taarifa Binafsi ya mwaka 2022 ya Tanzania.'] },
      { title: 'Tunaowashirikisha', paragraphs: ['Tunashiriki taarifa binafsi na watoa huduma wanaotusaidia kuendesha tovuti hii na kutuma barua pepe tu, chini ya kinga zinazofaa, au pale sheria inapotutaka. Baadhi ya watoa huduma wanaweza kuchakata taarifa nje ya Tanzania; wanapofanya hivyo, tunachukua hatua kuhakikisha taarifa zako zinabaki salama.'] },
      { title: 'Muda tunaozihifadhi', paragraphs: ['Tunahifadhi mawasiliano ya maombi kwa muda unaohitajika kujibu na kusimamia uhusiano wowote utakaofuata tu, kisha tunayafuta au kuyafanya yasitambulike isipokuwa sheria ikitutaka kuyahifadhi kwa muda mrefu zaidi.'] },
      { title: 'Haki zako', paragraphs: ['Una haki ya kuomba kuona taarifa binafsi tulizonazo kukuhusu, kuzirekebisha au kuzifuta, kupinga au kuzuia jinsi tunavyozitumia, na kuondoa ridhaa yako wakati wowote. Unaweza pia kuwasilisha malalamiko kwa Tume ya Ulinzi wa Taarifa Binafsi ya Tanzania.'] },
      { title: 'Usalama', paragraphs: ['Tunatumia hatua za kiufundi na za kitaasisi zinazofaa kulinda taarifa binafsi, ikiwemo miunganisho iliyosimbwa (HTTPS) na ufikiaji mdogo wa maombi.'] },
      { title: 'Vidakuzi', paragraphs: ['Tovuti hii haitumii vidakuzi vya matangazo wala vya ufuatiliaji. Hili likibadilika, tutasasisha sera hii na kuomba ridhaa yako pale inapohitajika.'] },
      { title: 'Mabadiliko na mawasiliano', paragraphs: ['Tunaweza kusasisha sera hii mara kwa mara; tarehe iliyo juu inaonyesha toleo la karibuni. Kwa swali au ombi lolote kuhusu faragha, wasiliana nasi kupitia barua pepe iliyo hapa chini.'] },
    ],
  },

  about: {
    metaTitle: 'Kuhusu sisi | Weledi Tech',
    metaDescription:
      'Weledi Tech ni mshirika wa uhandisi wa programu anayegeuza ugumu kuwa uwazi. Fahamu maana ya jina letu, tunachoamini na tunavyofanya kazi.',
    kicker: 'KUHUSU SISI',
    titleLines: ['Weledi unaoleta', 'uwazi.'],
    intro:
      'Weledi Tech ni mshirika wa uhandisi wa programu kwa taasisi ambazo teknolojia yake inahitaji kwenda sambamba na malengo yake. Tunaunganisha fikra za bidhaa na uhandisi ili kugeuza ugumu kuwa programu iliyo wazi na inayoaminika.',
    primaryCta: 'Fanya kazi nasi',
    name: {
      kicker: 'JINA LETU',
      word: 'Weledi',
      pronunciation: 'we · le · di',
      wordType: 'nomino · Kiswahili',
      definition: 'Ujuzi na umahiri wa kitaaluma unaotokana na kuijua kazi kwa kina.',
      body: 'Hicho ndicho kiwango tunachojiwekea katika kila mfumo tunaoujenga, na ndiyo sababu tulilichagua kuwa jina letu.',
    },
    mission: {
      kicker: 'KWA NINI TUPO',
      titleLines: ['Teknolojia iliyo wazi,', 'kwa kila taasisi.'],
      items: [
        { title: 'Dhamira yetu', description: 'Kugeuza ugumu kuwa programu iliyo wazi na inayoaminika inayozipeleka mbele taasisi za Tanzania.' },
        { title: 'Dira yetu', description: 'Tanzania ambapo kila taasisi, kubwa au ndogo, inaendeshwa na teknolojia iliyo wazi, inayoaminika na iliyojengwa kudumu.' },
      ],
    },
    local: {
      kicker: 'IMEJENGWA KWA AJILI YA TANZANIA',
      titleLines: ['Viwango vya kimataifa.', 'Uelewa wa ndani.'],
      intro: 'Tunajenga kwa viwango vya kisasa vya uhandisi, tukizingatia jinsi biashara inavyofanyika hapa kweli.',
      items: [
        { title: 'Miunganiko ya ndani', description: 'Pesa kwa simu, GePG, USSD na SMS, na mifumo ya umma ni sehemu ya kazi yetu ya kila siku.' },
        { title: 'Mazingira halisi', description: 'Tunasanifu kwa mitandao ya kawaida, simu za kawaida na timu za uwandani zinazofanya kazi bila mtandao mara nyingine.' },
        { title: 'Uelewa wa sekta', description: 'Shule, hospitali, SACCOS, wafanyabiashara na taasisi za umma kila moja ina taratibu zake. Tunazijifunza.' },
        { title: 'Kiingereza na Kiswahili', description: 'Bidhaa na miundo inayozungumza na wateja na wafanyakazi wako kwa lugha wanayoipendelea.' },
      ],
    },
    cta: {
      kicker: 'FANYA KAZI NA WELEDI',
      titleLines: ['Weledi,', 'pembeni yako.'],
      body: 'Iwe unaanzisha kitu kipya au unataka kunyoosha ulichonacho, tungependa kusikia kuhusu hilo.',
      button: 'Anzisha mazungumzo',
      asideLabel: 'TUNAJIBU NA HATUA ZA KWELI ZINAZOFUATA',
    },
  },

  contact: {
    metaTitle: 'Wasiliana nasi | Weledi Tech',
    metaDescription:
      'Zungumza na Weledi Tech kuhusu mradi wako. Tueleze unachofanyia kazi na tutakusaidia kupata njia iliyo wazi.',
    kicker: 'MAWASILIANO',
    titleLines: ['Tuzungumze kuhusu', 'unachojenga.'],
    intro: 'Tueleze kuhusu mradi wako, changamoto yako au wazo unalolifikiria. Tutakujibu na hatua za kweli zinazofuata.',
    form: {
      title: 'Tutumie ujumbe',
      name: 'Jina lako',
      organization: 'Taasisi (si lazima)',
      email: 'Barua pepe',
      phone: 'Simu (si lazima)',
      service: 'Tunaweza kukusaidia nini?',
      servicePlaceholder: 'Chagua huduma',
      other: 'Kitu kingine',
      message: 'Tueleze kuhusu mradi wako',
      submit: 'Tuma ujumbe',
      submitWhatsapp: 'Tuma kwa WhatsApp',
      note: 'Kutuma kutafungua programu yako ya barua pepe ukiwa na ujumbe tayari. Tutatumia taarifa zako kujibu tu. Soma',
      privacyLink: 'sera yetu ya faragha',
      sent: 'Programu yako ya barua pepe inapaswa kufunguka ukiwa na ujumbe tayari. Isipofunguka, tuandikie kwenye',
      subject: 'Maombi ya mradi kutoka kwa',
      bodyLabels: { name: 'Jina', organization: 'Taasisi', email: 'Barua pepe', phone: 'Simu', service: 'Huduma' },
    },
    details: { title: 'Njia nyingine za kuwasiliana', email: 'Barua pepe', phone: 'Simu', whatsapp: 'WhatsApp', address: 'Ofisi' },
    next: {
      title: 'Kinachofuata',
      steps: [
        { title: 'Tunasoma ujumbe wako', description: 'Mtu katika timu yetu anapitia unachotaka kufanikisha.' },
        { title: 'Tunazungumza', description: 'Mazungumzo mafupi kuelewa malengo, vikwazo na muda wako.' },
        { title: 'Unapata pendekezo wazi', description: 'Hatua za kweli zinazofuata, mbinu tunayopendekeza na makadirio.' },
      ],
    },
    faq: {
      kicker: 'KABLA YA KUANDIKA',
      titleLines: ['Maswali', 'ya kawaida.'],
      intro: 'Majibu ya haraka kwa maswali ambayo watu huuliza kabla ya kuwasiliana nasi.',
    },
  },
}
