import type { Dictionary } from './types'

// Swahili copy. Drafted to match the English site; have a native speaker review before launch.
export const sw: Dictionary = {
  meta: {
    siteTitle: 'Weledi Tech | Kutoka ugumu, hadi uwazi.',
    siteDescription:
      'Weledi Tech ni mshirika wa uhandisi wa programu anayeunganisha mifumo, data na mawazo yako kuwa programu iliyo wazi, inayoaminika na iliyojengwa kuipeleka biashara yako mbele.',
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
    learnMore: 'Soma zaidi',
    breadcrumb: { label: 'Njia ya ukurasa', home: 'Weledi', services: 'Huduma' },
    contactCta: {
      kicker: 'UNA CHANGAMOTO AKILINI?',
      titleLines: ['Tulete uwazi', 'pamoja.'],
      body: 'Tueleze kinachovutana pande tofauti. Tutakusaidia kupata njia iliyo wazi.',
      button: 'Zungumza na timu yetu',
      asideLabel: 'KAZI NZURI HUANZA NA MAZUNGUMZO',
    },
    servicePage: {
      buildKicker: 'TUNACHOJENGA',
      processKicker: 'TUNAVYOTEKELEZA',
      processTitleLines: ['Anza kwa upana.', 'Maliza kwa usahihi.'],
      processIntro:
        'Kila mradi hufuata njia ileile inayoelekea lengo moja: kukusanya kila taarifa, kulenga yaliyo muhimu, kujenga hatua kwa hatua na kuboresha katika matumizi halisi.',
      expectKicker: 'UNACHOWEZA KUTARAJIA',
      expectTitleLines: ['Uwazi katika', 'kila hatua.'],
      expectIntro: 'Viwango tunavyoleta katika kila mradi, uwe mdogo au mkubwa.',
      relatedKicker: 'HUDUMA ZAIDI',
      relatedTitle: 'Gundua huduma zetu nyingine',
      ctaButton: 'Zungumza nasi kuhusu huduma hii',
    },
    footer: {
      note: 'Sehemu nyingi. Mwelekeo mmoja wazi.',
      rights: 'Haki zote zimehifadhiwa.',
      servicesTitle: 'Huduma',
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
      controlLabel: 'GUNDUA UWEZO WETU',
      tabsLabel: 'Uwezo wa Weledi Tech',
    },
    capabilities: [
      { label: 'Uhandisi', title: 'Mahitaji mengi. Mfumo mmoja kamili.', detail: 'Programu iliyoundwa kulingana na jinsi biashara yako inavyofanya kazi kweli.' },
      { label: 'Majukwaa ya wingu', title: 'Miundombinu iliyotawanyika, sasa kwa mpangilio mmoja.', detail: 'Majukwaa imara, rahisi kuendesha na tayari kwa mahitaji halisi.' },
      { label: 'Akili bandia na data', title: 'Kutoka kelele, hadi taarifa zenye maana.', detail: 'Akili bandia na data zinazolenga maamuzi muhimu zaidi.' },
    ],
    rail: {
      ariaLabel: 'Kutoka ugumu hadi uwazi',
      inputs: ['Mifumo ya zamani', 'Data iliyotawanyika', 'Malengo yanayoshindana'],
      output: 'Mwelekeo mmoja wazi',
      link: 'Mfahamu mshirika wako wa uhandisi',
    },
    servicesSection: {
      kicker: 'TUNACHOFANYA',
      titleLines: ['Fani nne.', 'Matokeo mamoja.'],
      intro: 'Fikra za bidhaa, uhandisi, wingu na data vinafanya kazi kama timu moja, ili kila uamuzi uelekee matokeo yaleyale.',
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

  services: {
    'custom-software': {
      name: 'Programu maalum',
      summary: 'Programu za wavuti na bidhaa za kidijitali zinazounganisha michakato iliyotawanyika kuwa huduma moja iliyo wazi na inayoaminika.',
      tags: ['Uhandisi wa bidhaa', 'Programu za wavuti'],
      metaTitle: 'Utengenezaji wa programu maalum',
      metaDescription:
        'Weledi Tech husanifu na kujenga programu za wavuti na bidhaa za kidijitali zinazounganisha michakato iliyotawanyika kuwa mfumo mmoja ulio wazi na unaoaminika.',
      heroTitleLines: ['Programu maalum,', 'kwa ajili yako.'],
      heroIntro:
        'Programu za kawaida mara chache huendana na jinsi taasisi yako inavyofanya kazi kweli. Tunasanifu na kujenga programu za wavuti na bidhaa za kidijitali kulingana na watu wako, michakato yako na matokeo unayohitaji.',
      buildTitleLines: ['Programu inayoendana', 'na kazi yako.'],
      buildIntro: 'Kuanzia huduma kwa wateja hadi zana za ndani, tunajenga programu inayoondoa usumbufu badala ya kuuongeza.',
      build: [
        { title: 'Programu kwa wateja', description: 'Tovuti, majukwaa na programu za wavuti ambazo wateja wako wanaweza kuzitegemea, zilizoundwa kwa uwazi kwenye kifaa chochote.' },
        { title: 'Mifumo ya ndani', description: 'Zana zinazochukua nafasi ya majedwali na kazi za mkono, zikiipa timu yako chanzo kimoja cha taarifa za uhakika.' },
        { title: 'Dashibodi na ripoti', description: 'Mwonekano wazi wa takwimu muhimu, uliojengwa juu ya data unayoweza kuiamini.' },
        { title: 'Muunganiko na API', description: 'Kuunganisha mifumo yako, washirika wako na watoa huduma za malipo ili taarifa zitiririke bila kuingizwa upya.' },
      ],
      process: [
        { title: 'Kusanya', description: 'Tunazungumza na watakaotumia programu ili kuelewa jinsi kazi inavyofanyika leo.' },
        { title: 'Lenga', description: 'Tunakubaliana juu ya vipaumbele na michoro ya awali kabla ya kuanza kujenga.' },
        { title: 'Jenga', description: 'Tunajenga kwa awamu fupi, na programu inayofanya kazi unayoweza kuikagua kila hatua.' },
        { title: 'Boresha', description: 'Tunazindua kwa umakini, kisha tunaendelea kuboresha kulingana na matumizi halisi.' },
      ],
      expect: [
        { title: 'Maendeleo yanayoonekana', description: 'Programu inayofanya kazi mapema na mara kwa mara, si ukimya mrefu unaofuatwa na mshangao.' },
        { title: 'Imejengwa kudumu', description: 'Msimbo safi, wenye maelezo, ambao timu yako inaweza kuuelewa, kuutunza na kuuendeleza.' },
        { title: 'Usalama tangu mwanzo', description: 'Udhibiti wa ufikiaji, ulinzi wa data na uthabiti vinazingatiwa tangu usanifu wa kwanza.' },
      ],
    },
    'cloud-platforms': {
      name: 'Majukwaa ya wingu',
      summary: 'Misingi salama inayounganisha miundombinu yako na kurahisisha kukua, kutoa huduma mpya na kubadilika kwa kujiamini.',
      tags: ['Usanifu wa wingu', 'Uhandisi wa majukwaa'],
      metaTitle: 'Majukwaa na miundombinu ya wingu',
      metaDescription:
        'Weledi Tech husanifu majukwaa ya wingu yaliyo salama na yanayoaminika, yanayounganisha miundombinu yako na kurahisisha kukua na kubadilika.',
      heroTitleLines: ['Misingi ya wingu', 'unayoweza kujengea.'],
      heroIntro:
        'Seva, huduma na mazingira yanayoongezwa moja moja huwa magumu kuendesha na kuyaamini. Tunasanifu majukwaa ya wingu yanayoyaweka kwa mpangilio mmoja: salama, yanayofuatiliwa na tayari kwa mahitaji halisi.',
      buildTitleLines: ['Miundombinu,', 'kwa mpangilio mmoja.'],
      buildIntro: 'Kila kitu ambacho mifumo yako inahitaji ili kufanya kazi kwa usalama, kukua bila matatizo na kubadilika bila usumbufu.',
      build: [
        { title: 'Usanifu wa wingu', description: 'Muundo ulio wazi wa mahali mifumo yako inapoendeshwa, inavyounganishwa na inavyokua.' },
        { title: 'Uhamishaji', description: 'Kuhama kwa mpango kutoka seva za ndani au huduma za zamani kwenda kwenye wingu, kwa usumbufu mdogo.' },
        { title: 'Utoaji wa kiotomatiki', description: 'Matoleo ya kiotomatiki yanayojirudia, ili kutoa mabadiliko kuwe jambo la kawaida badala ya hatari.' },
        { title: 'Ufuatiliaji na uthabiti', description: 'Mwonekano wa jinsi mifumo yako inavyofanya kazi, pamoja na nakala rudufu na mpango wa urejeshaji kabla haujahitajika.' },
      ],
      process: [
        { title: 'Kusanya', description: 'Tunakagua unachoendesha leo, gharama zake na mahali hatari zilipo.' },
        { title: 'Lenga', description: 'Tunakubaliana juu ya usanifu lengwa na mpango wa hatua kwa hatua wa kuufikia.' },
        { title: 'Jenga', description: 'Tunajenga jukwaa kwa awamu, tukihamisha huduma kwa usalama na kuthibitisha kila hatua.' },
        { title: 'Boresha', description: 'Tunaboresha utendaji na gharama kadri matumizi yako yanavyoongezeka.' },
      ],
      expect: [
        { title: 'Usalama kwa usanifu', description: 'Ufikiaji, usimbaji fiche na mipaka ya mtandao hupangwa tangu mwanzo.' },
        { title: 'Gharama zinazotabirika', description: 'Miundombinu inayolingana na mahitaji halisi, na mwonekano wazi wa matumizi yako.' },
        { title: 'Mshangao mdogo', description: 'Ufuatiliaji na tahadhari zinazoonyesha matatizo kabla wateja wako hawajayaona.' },
      ],
    },
    'applied-intelligence': {
      name: 'Akili bandia na data',
      summary: 'Uwezo wa akili bandia na data unaogeuza kelele kuwa taarifa zenye maana, uliojengwa kwa kazi yenye manufaa badala ya mvuto tu.',
      tags: ['Ujumuishaji wa AI', 'Mifumo ya data'],
      metaTitle: 'Suluhisho za akili bandia na data',
      metaDescription:
        'Weledi Tech hujenga mifumo ya akili bandia na data ya vitendo inayogeuza taarifa zilizotawanyika kuwa maarifa wazi na uendeshaji wa kiotomatiki wenye manufaa.',
      heroTitleLines: ['Kelele nyingi,', 'maana iliyo wazi.'],
      heroIntro:
        'Taasisi nyingi zina data nyingi kuliko maarifa. Tunajenga mifumo ya akili bandia na data ya vitendo inayounganisha taarifa zilizotawanyika na kuzigeuza kuwa maamuzi, uendeshaji wa kiotomatiki na majibu ambayo watu wanaweza kuyatumia.',
      buildTitleLines: ['AI ya vitendo,', 'kutoka data yako.'],
      buildIntro: 'Uwezo unaofanya taarifa ngumu kuwa na manufaa, unaochaguliwa kulingana na tatizo badala ya mvuto wa teknolojia.',
      build: [
        { title: 'Misingi ya data', description: 'Mifumo inayokusanya data iliyotawanyika mahali pamoja, ikiwa safi na tayari kutumika.' },
        { title: 'Maarifa na ripoti', description: 'Uchambuzi na dashibodi zinazoonyesha kinachoendelea na kwa nini.' },
        { title: 'Uendeshaji wa kiotomatiki', description: 'Akili bandia inayoshughulikia kazi zinazojirudia, kama kupanga nyaraka, kujibu maswali ya kawaida au kubaini mambo yasiyo ya kawaida.' },
        { title: 'Wasaidizi wa AI', description: 'Wasaidizi wanaotegemea taarifa zako mwenyewe, waliojengwa kwa mipaka iliyo wazi na usimamizi wa binadamu.' },
      ],
      process: [
        { title: 'Kusanya', description: 'Tunatambua maamuzi na kazi ambazo taarifa bora zitaleta tofauti kubwa zaidi.' },
        { title: 'Lenga', description: 'Tunakagua data uliyonayo, tunachagua mbinu sahihi na kuweka vipimo vya mafanikio.' },
        { title: 'Jenga', description: 'Tunajenga, tunajaribu kwa mifano halisi na kuunganisha na zana ambazo watu tayari wanazitumia.' },
        { title: 'Boresha', description: 'Tunafuatilia usahihi katika matumizi na kuendelea kuboresha kadri data na mahitaji yanavyobadilika.' },
      ],
      expect: [
        { title: 'Manufaa kuliko mvuto', description: 'Tunaanza na tatizo, si teknolojia, na tunasema wazi pale akili bandia isipokuwa jibu.' },
        { title: 'Binadamu katika mchakato', description: 'Ukaguzi wa wazi pale busara inapohitajika, ili uendeshaji wa kiotomatiki usaidie watu badala ya kuwashangaza.' },
        { title: 'Matumizi ya data kwa uwajibikaji', description: 'Faragha na ulinzi wa data huzingatiwa katika kila hatua.' },
      ],
    },
    modernization: {
      name: 'Uboreshaji wa mifumo',
      summary: 'Njia iliyo wazi kutoka mifumo ya zamani iliyochanganyika hadi teknolojia rahisi kutunza, bila kuathiri mwendelezo wa biashara.',
      tags: ['Usasishaji wa mifumo', 'Mwongozo wa kiufundi'],
      metaTitle: 'Uboreshaji wa mifumo ya zamani',
      metaDescription:
        'Weledi Tech husaidia taasisi kuhama kutoka mifumo ya zamani iliyochanganyika hadi teknolojia ya kisasa iliyo rahisi kutunza, bila kuvuruga biashara.',
      heroTitleLines: ['Mifumo ya zamani,', 'njia mpya iliyo wazi.'],
      heroIntro:
        'Mifumo ya zamani hupunguza kasi ya timu, lakini kuibadilisha yote kwa mara moja ni hatari. Tunachambua ulichonacho, tunaamua cha kubakiza na tunakuhamisha hatua kwa hatua hadi teknolojia iliyo rahisi kuendesha na kubadilisha.',
      buildTitleLines: ['Kuboresha bila', 'kuvuruga.'],
      buildIntro: 'Njia ya hatua kwa hatua kutoka mifumo inayokurudisha nyuma hadi teknolojia inayokwenda nawe.',
      build: [
        { title: 'Tathmini ya kiufundi', description: 'Uchambuzi wa kweli wa mifumo yako ya sasa, hatari na chaguo zilizopo, kwa lugha rahisi.' },
        { title: 'Ramani ya uboreshaji', description: 'Mpango wa awamu unaosawazisha mafanikio ya haraka na mabadiliko ya muda mrefu.' },
        { title: 'Kujenga upya kwa awamu', description: 'Kubadilisha sehemu zenye hatari zaidi kwanza huku kila kitu kingine kikiendelea kufanya kazi.' },
        { title: 'Uhamishaji wa data', description: 'Kuhamisha kumbukumbu kwa usalama kati ya mifumo ya zamani na mipya, zikithibitishwa kila hatua.' },
      ],
      process: [
        { title: 'Kusanya', description: 'Tunachambua mifumo yako, miunganiko yake na watu wanaoitegemea.' },
        { title: 'Lenga', description: 'Tunaamua cha kubakiza, kuboresha au kubadilisha, na kwa mpangilio gani.' },
        { title: 'Jenga', description: 'Tunajenga upya kwa awamu, tukiendesha mfumo wa zamani na mpya sambamba hadi kila sehemu ithibitishwe.' },
        { title: 'Boresha', description: 'Tunaondoa kisichohitajika tena na kuweka jukwaa jipya katika hali nzuri.' },
      ],
      expect: [
        { title: 'Mwendelezo wa biashara', description: 'Shughuli zako zinaendelea wakati mabadiliko yanafanyika.' },
        { title: 'Maamuzi kwa lugha rahisi', description: 'Chaguo na athari zake zilizo wazi, ili uamue kwa kujiamini.' },
        { title: 'Urahisi wa kutunza', description: 'Teknolojia ambayo timu yako inaweza kuielewa na kuiendeleza muda mrefu baada ya sisi kumaliza.' },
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
    servicesTitleLines: ['Fani nne.', 'Timu moja.'],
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
