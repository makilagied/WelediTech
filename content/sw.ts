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
      processKicker: 'TUNAVYOFANYA KAZI',
      processTitleLines: ['Anza kwa upana.', 'Maliza kwa usahihi.'],
      processIntro:
        'Kila mradi hufuata njia ileile inayoelekea lengo moja: kukusanya kila taarifa, kulenga yaliyo muhimu, kujenga hatua kwa hatua na kuboresha katika matumizi halisi.',
      expectKicker: 'UNACHOWEZA KUTARAJIA',
      expectTitleLines: ['Uwazi katika', 'kila hatua.'],
      expectIntro: 'Viwango tunavyoleta katika kila mradi, uwe mdogo au mkubwa.',
      relatedTitle: 'Huduma zinazohusiana',
      ctaButton: 'Zungumza nasi kuhusu huduma hii',
    },
    footer: {
      note: 'Sehemu nyingi. Mwelekeo mmoja wazi.',
      rights: 'Haki zote zimehifadhiwa.',
      companyTitle: 'Kampuni',
      contactTitle: 'Mawasiliano',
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
    work: {
      kicker: 'TUNAPOLETA TOFAUTI',
      title: 'Ugumu ni mahali pazuri pa kuanzia.',
      intro:
        'Kila taasisi hufikia wakati ambapo teknolojia yake inahitaji kwenda sambamba na malengo yake. Tunachukua mkanganyiko huo na kuugeuza kuwa hatua inayofuata iliyo wazi.',
      link: 'Tueleze changamoto yako',
      indexLabel: 'FURSA',
      themes: [
        { title: 'Bidhaa za kidijitali', description: 'Tunachukua wazo lenye matumaini kutoka mahitaji yaliyotawanyika hadi bidhaa ambayo watu wanaitegemea.' },
        { title: 'Majukwaa yaliyounganishwa', description: 'Tunaunganisha huduma na data muhimu ili zifanye kazi kama kitu kimoja, bila usumbufu.' },
        { title: 'Uendeshaji wenye akili', description: 'Tunatumia uendeshaji wa kiotomatiki na akili bandia kugeuza kazi ngumu kuwa matokeo yaliyo wazi na yenye manufaa.' },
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
    },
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
      title: 'Weledi ni umahiri.',
      body: 'Weledi ni neno la Kiswahili linalomaanisha ujuzi na umahiri wa kitaaluma unaotokana na kuijua kazi kwa kina. Hicho ndicho kiwango tunachojiwekea katika kila mfumo tunaoujenga.',
    },
    servicesTitleLines: ['Huduma nyingi.', 'Timu moja.'],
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
      submitEmail: 'Tuma kwa barua pepe',
      submitWhatsapp: 'Tuma kwa WhatsApp',
      note: 'Kutuma kutafungua programu yako ya barua pepe ukiwa na ujumbe tayari.',
      sent: 'Programu yako ya barua pepe inapaswa kufunguka sasa. Isipofunguka, tuandikie moja kwa moja kwenye',
      subject: 'Maombi ya mradi kutoka kwa',
      bodyLabels: { name: 'Jina', organization: 'Taasisi', email: 'Barua pepe', phone: 'Simu', service: 'Huduma' },
    },
    details: { title: 'Njia nyingine za kuwasiliana', email: 'Barua pepe', phone: 'Simu', whatsapp: 'WhatsApp', address: 'Ofisi' },
  },
}
