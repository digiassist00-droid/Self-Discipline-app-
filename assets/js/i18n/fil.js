/* Self-Discipline in 10 Days — Filipino strings */
window.SD_I18N = window.SD_I18N || {};
window.SD_I18N.fil = {
  meta: { locale: 'fil-PH', name: 'Filipino', htmlLang: 'fil' },

  a11y: {
    skip: 'Lumaktaw sa nilalaman', mainNav: 'Pangunahing navigation', language: 'Wika',
    toDark: 'Lumipat sa dark mode', toLight: 'Lumipat sa light mode', sync: 'Backup at sync'
  },
  brand: { tagline: 'Sistema ng disiplina' },
  nav: { overview: 'Buod', understand: 'Unawain', remember: 'Tandaan', apply: 'Isabuhay', dashboard: 'Dashboard' },
  common: {
    close: 'Isara', cancel: 'Kanselahin', dismiss: 'Isara', delete: 'Burahin', discard: 'Itapon ang mga pagbabago',
    keepEditing: 'Ituloy ang pag-edit', continue: 'Ituloy', confirm: 'Kumpirmahin', ok: 'OK', reload: 'I-reload',
    readMore: 'Basahin pa', prev: 'Nakaraan', next: 'Susunod', none: 'Wala', dash: '—', minutes: 'min', of: 'sa'
  },
  stage: { Decision: 'Pagpapasya', Preparation: 'Paghahanda', Action: 'Pagkilos', Completion: 'Pagtatapos', n: 'Stage {n}', nOf4: 'Stage {n} sa 4' },

  /* ---------------- BUOD ---------------- */
  overview: {
    eyebrow: 'Maikling buod ng libro',
    titleA: 'Self-Discipline', titleB: 'in 10 Days',
    sub: 'Kumpletong gabay mula sa pag-iisip hanggang sa paggawa — pag-unawa kay Hyde, pagbasag sa mga harang sa isip, at pagkilos sa 4 na magkakaugnay na stage.',
    author: 'Theodore Bryant, MSW · Hub Publishing',
    ctaApply: 'Simulan na', ctaLearn: 'Tuklasin ang mga ideya',
    resumeLabel: 'Ituloy kung saan ka huminto',
    resumeMeta: '{stage} · {pct}% tapos',
    truthTitle: 'Ang pangunahing katotohanan',
    truthText: 'Ang self-discipline ay hindi ugaling ipinanganak ka na. Isa itong <em>kasanayang natututunan</em>. Ibinibigay ng sistema ng librong ito ang mga sikolohikal na kasangkapan para makausad ka mula sa pagnanais hanggang sa paggawa — sa bawat pagkakataon.',
    open: 'Basahin pa',
    parts: [
      { eyebrow: 'Bahagi 1', title: 'Ang pundasyon', cards: [
        { id: 'hyde', tag: 'Pangunahing konsepto', title: 'Kilalanin si Hyde', text: 'Ang rebelde sa loob mo na lumalaban sa bawat pagtatangka mong magdisiplina. Hindi siya kaaway — isa siyang malikhaing bata na kailangang makuha ang loob.' },
        { id: 'poisons', tag: '5 lason', title: 'Mga sandata ni Hyde', text: 'Pagdududa, Negatibong Pananaw, Talunang Pag-iisip, Pagtakas at Pagpapaliban — ang limang paraan ng paninira ni Hyde sa pagsisikap mo.' },
        { id: 'selftalk', tag: 'Kasangkapan #1', title: 'Self-talk na nakatuon sa pagkilos', text: 'Positibo, Tiyak, Kasalukuyan. Ang una at pinakamabilis na sandata laban sa mga lihim na panlilinlang ni Hyde.' }
      ] },
      { eyebrow: 'Bahagi 2', title: 'Ang 5 takot · Araw 1–5', cards: [
        { id: 'fear-failure', tag: 'Araw 1', title: 'Takot na mabigo', text: 'Ang pinakakaraniwang harang. Ginagamit ni Hyde ang mga nakaraan mong kabiguan para kumbinsihin kang walang saysay ang sumubok.' },
        { id: 'fear-success', tag: 'Araw 2', title: 'Takot na magtagumpay', text: 'Lihim na pangamba sa tunay na kahulugan ng pag-abot sa goal mo — mas maraming responsibilidad, bagong pagkakakilanlan, wala nang dahilan.' },
        { id: 'fear-rejection', tag: 'Araw 3', title: 'Takot na itakwil', text: 'Pag-aalalang huhusgahan, pagtatawanan o iiwan ka ng iba kapag hinabol mo ang goal mo — o kapag nabigo ka.' },
        { id: 'fear-mediocrity', tag: 'Araw 4', title: 'Takot na maging karaniwan', text: 'Ang takot na hindi ka sapat na magaling — pinipigilan ka bago ka pa magsimula para iligtas ang ego mo sa totoong pagsubok.' },
        { id: 'fear-risks', tag: 'Araw 5', title: 'Takot sa panganib', text: 'Pinalalaki ni Hyde ang kawalang-katiyakan para manatili kang ligtas pero nakatigil. Laging may panganib ang paglago — at ayaw iyon ni Hyde.' }
      ] },
      { eyebrow: 'Bahagi 3', title: 'Ang 5 power tool · Araw 6–10', cards: [
        { id: 'visualization', tag: 'Tool ng Araw 6', title: 'Visualization', text: 'Isipin nang buong damdamin ang tagumpay mo. Hindi lubos na makilala ng subconscious mo ang malinaw na imahinasyon mula sa totoong nangyari.' },
        { id: 'rewards', tag: 'Tool ng Araw 7', title: 'Sistema ng gantimpala', text: 'Bigyan si Hyde ng dahilan para makipagtulungan. Maliliit at agarang gantimpala pagkatapos ng bawat hakbang ang nagpapanatili ng motibasyon.' },
        { id: 'vitaminds', tag: 'Tool ng Araw 8', title: 'Vitaminds', text: 'Mga nakasulat na paalala na nakadikit sa paligid mo — parang bitamina para sa isip. Palitan ang mga ito nang madalas.' },
        { id: 'relaxation', tag: 'Tool ng Araw 9', title: 'Pagre-relax', text: 'Isang minutong sadyang pagre-relax bago ang bawat gawain ang nagpapatahimik kay Hyde at nagbubukas ng daan sa pagkilos.' },
        { id: 'goalsheet', tag: 'Tool ng Araw 10', title: 'Goal sheet', text: 'Ang goal mo, hinati sa maliliit na hakbang na may petsa. Ang mapang ayaw ni Hyde na hawak mo.' }
      ] },
      { eyebrow: 'Bahagi 4', title: 'Ang 4-stage na proseso', cards: [
        { id: 'stage-decision', tag: 'Stage 1', title: 'Pagpapasya', text: 'Buuin ang sikolohikal mong pundasyon. Sadyang tingnan ang dalawang panig — ang makukuha mo AT ang isusuko mo.' },
        { id: 'stage-prep', tag: 'Stage 2', title: 'Paghahanda', text: 'Gumawa ng simpleng to-do list araw-araw na may maliliit na hakbang. Sampung minutong pagpaplano, oras-oras ng bagong panahon.' },
        { id: 'stage-action', tag: 'Stage 3', title: 'Pagkilos', text: 'Kumilos gamit ang mga tool mo. Isang minutong pagre-relax bago ang bawat hakbang. Huwag umasa ng perpekto — tuloy lang.' },
        { id: 'stage-completion', tag: 'Stage 4', title: 'Pagtatapos at pagpapanatili', text: 'Manatiling alisto malapit sa finish line. Ginagamit ni Hyde ang tagumpay mo laban sa iyo. Gamitin ang Kamalayan, Saloobin at Pagkilos.' }
      ] }
    ]
  },

  /* ---------------- UNAWAIN ---------------- */
  understand: {
    eyebrow: 'Mas malalim na pag-aaral',
    title: 'Ang kailangan mong maunawaan',
    lead: 'Ang sikolohiya kung bakit nabibigo ang self-discipline — at kung paano ito babaguhin.',
    insightTitle: 'Ang #1 na aral',
    insight: 'Ang self-discipline ay hindi katangian ng pagkatao. Isa itong <strong>kasanayang natututunan</strong>. Ang sinumang nagsasabing "Wala lang talaga akong disiplina" ay nagkakamali tungkol sa tunay na kahulugan ng self-discipline.',
    hydeTitle: 'Ang modelo ni Hyde',
    hydeP1: 'May dalawang puwersa sa loob mo. Si <strong>Jekyll</strong> — ang bahagi mong naghahangad ng disiplina, pagiging produktibo at paglago. Si <strong>Hyde</strong> — ang batang nasa loob mo na tumututol sa istruktura, naghahanap ng agarang saya, at palihim na kumokontra sa mga goal mo.',
    hydeP2: 'Hindi masama si Hyde. Siya ang pinagmumulan ng pagiging malikhain at mapaglaro mo. Hindi kailanman ang layunin na talunin si Hyde — kundi <em>gawin siyang kakampi</em> sa pamamagitan ng pakikipagtulungan, kompromiso at gantimpala.',
    hydeQuote: 'Walang makapag-uutos sa akin — kahit ako mismo.',
    hydeQuoteBy: 'Lihim na motto ni Hyde',
    poisonsTitle: 'Paano ka sinisira ni Hyde: ang 5 lason',
    poisonCards: [
      { tag: 'Lason 1', title: 'Pagdududa', text: '"Hindi ’yan gagana." "Masyadong simple para makatulong." Inaatake ni Hyde ang paraan para hindi ka na magsimula.' },
      { tag: 'Lason 2', title: 'Negatibong Pananaw', text: 'Itinututok ang pansin mo sa lahat ng mali sa buhay mo. "Para saan pa?" Ang saloobin mo ang nagdidikta sa lahat ng kilos mo.' },
      { tag: 'Lason 3', title: 'Talunang Pag-iisip', text: '"Baka gumana sa iba, pero hindi sa akin." Ginagawang sandata ni Hyde ang mga insecurity at pagdududa mo sa sarili.' },
      { tag: 'Lason 4', title: 'Pagtakas', text: 'Naghahanap ng mga "mas mahalagang" gagawin ngayon. Kahit ano, maiwasan lang ang hirap ng pagkilos.' },
      { tag: 'Lason 5', title: 'Pagpapaliban', text: '"Mamaya na lang." Bawat pagpapaliban ay dagdag na harang hanggang tuluyan ka nang hindi makagalaw.' }
    ],
    selfTalkTitle: 'Paano gumagana ang self-talk',
    selfTalkP1: 'Pinaniniwalaan ng subconscious mo ang anumang sabihin mo rito — kahit walang patunay. May mga pagtatalo itong hindi mo namamalayan, at madalas, si Hyde ang nananalo. Kapag sinabi mong "Dapat gawin ko ito," ang naririnig ng subconscious mo ay "HINDI ko ito ginagawa ngayon," kaya hindi ka nito itinutulak na kumilos.',
    selfTalkP2: 'Ang self-talk na nakatuon sa pagkilos ay dapat <strong>Positibo + Tiyak + nasa Kasalukuyan.</strong>',
    weakTitle: 'Mahina', strongTitle: 'Matibay',
    weak: ['"Dapat ko nang gawin ang report ko."', '"Susubukan kong mag-ehersisyo nang mas madalas."', '"Kailangan ko nang tigilan ang pagpapaliban."'],
    strong: ['"Isinusulat ko na ngayon ang report ko."', '"Nag-eehersisyo ako araw-araw nang 6 a.m."', '"Sinisimulan ko agad ang mga gawain."'],
    toolsTitle: 'Ang 5 power tool',
    tools: [
      { title: 'Visualization', text: 'Isipin ang sarili mong natatapos ang goal at nararamdaman ang gantimpala. Isang minuto, ulit-ulitin.' },
      { title: 'Sistema ng gantimpala', text: 'Itugma ang laki ng gantimpala sa laki ng hakbang. Gantimpalaan agad pagkatapos. Laging batiin muna ang sarili.' },
      { title: 'Vitaminds', text: 'Maiikling pampasiglang parirala na nakalagay kung saan lagi mong makikita. Palitan nang regular.' },
      { title: 'Pagre-relax', text: 'Isang minutong malalim at sadyang paghinga bago ang anumang hakbang na inaayawan mo.' },
      { title: 'Goal sheet', text: 'Ang goal mo, hinati sa maliliit, kongkreto at may petsang hakbang.' }
    ],
    orderTitle: 'Ang 4-stage na proseso — bakit mahalaga ang pagkakasunod-sunod',
    orderCalloutTitle: 'Ang pinakakaraniwang pagkakamali',
    orderCallout: 'Diretso agad sa Pagkilos ang marami nang hindi tinatapos ang Pagpapasya at Paghahanda. Kaya nabibigo ang karamihan ng pagtatangkang magdisiplina. Naka-lock ang bawat stage sa app na ito hangga’t hindi naise-save ang nauna — mismong para protektahan ka sa pagkakamaling iyon.'
  },

  /* ---------------- TANDAAN ---------------- */
  remember: {
    eyebrow: 'Mabilisang gabay',
    title: 'Ang dapat tandaan',
    lead: 'Ang mga pangunahing prinsipyong dapat mong maalala kapag nagsisimula nang bumulong si Hyde.',
    cards: [
      { title: 'Kasanayan ang self-discipline', text: 'Hindi ito ugaling likas. Natututunan, napapraktis at napagagaling ito.' },
      { title: 'Hindi mo kaaway si Hyde', text: 'Makipag-areglo, makipagtulungan at mag-alok ng gantimpala. Sayang ang lakas sa pakikipag-away.' },
      { title: 'Dapat PSP ang self-talk', text: 'Positibo. Tiyak. Nasa kasalukuyan. "Ginagawa ko na ang X ngayon."' },
      { title: 'Huwag laktawan ang Pagpapasya at Paghahanda', text: 'Ang dalawang stage na nilalaktawan ng marami ang dahilan kung bakit gumuguho ang pagsisikap pagdating sa Pagkilos.' },
      { title: 'Hatiin sa maliliit na hakbang', text: '"Madali kung paunti-unti." Ang bawat malaking goal ay maliliit na hakbang na pinagdugtong.' },
      { title: '1 minuto bago ang bawat gawain', text: 'Ang pagre-relax bago ang anumang hakbang na inaayawan mo ay nagpapatahimik kay Hyde.' },
      { title: 'Tingnan ang dalawang panig', text: 'May kapalit ang bawat goal. Maging tapat sa kung ano ang isusuko mo.' },
      { title: 'Gantimpalaan ang bawat hakbang', text: 'Batiin muna ang sarili, palagi. Laki ng gantimpala = laki ng hakbang.' },
      { title: 'Palit-palitan ang mga tool', text: 'Nagiging "invisible" ang Vitaminds at nagsasawa ang self-talk. Palitan ang mga ito.' },
      { title: 'Alisto malapit sa dulo', text: 'Ginagamit ni Hyde ang mga tagumpay mo laban sa iyo kapag malapit na ang dulo.' },
      { title: 'Huwag umasa ng perpekto', text: 'Normal ang madapa. Bigyan ng kredito ang sarili sa pagsubok at tuloy lang.' },
      { title: 'Magreview araw-araw', text: '10 minutong pagpaplano araw-araw ang pinakasimpleng upgrade na magagawa mo.' }
    ],
    antidotesTitle: 'Ang 5 lason ni Hyde — mabilisang panlunas',
    antidotesLead: 'Bigkasin nang malakas ang panlunas sa sandaling mapansin mo ang lason.',
    antidotes: [
      { name: 'Pagdududa', text: '"Kung napapansin ko ang mga salitang sumisira sa akin, gumagana na ang sistema."' },
      { name: 'Negatibong Pananaw', text: '"Ako ang pumipili ng saloobin ko. Para sa akin ang saloobin ko, hindi laban sa akin."' },
      { name: 'Talunang Pag-iisip', text: '"Walang makapipigil sa akin. Nakikinabang ako sa kaalaman at pagsisikap."' },
      { name: 'Pagtakas', text: '"Ang abalang ito ba ay si Hyde lang na hinihila ako palayo sa landas ko?"' },
      { name: 'Pagpapaliban', text: '"Makatwiran ba ang pagpapalibang ito, o si Hyde ba ito na pumipigil sa goal ko?"' }
    ]
  },

  /* ---------------- MGA LASON ---------------- */
  poisons: {
    decision: {
      'Cynicism': { name: 'Pagdududa', quote: '"Hindi ’yan gagana sa akin."', antidote: '"Kung napapansin ko ang mga salitang sumisira sa akin, gumagana na ang sistema."' },
      'Negativism': { name: 'Negatibong Pananaw', quote: '"Para saan pa ang lahat ng ’to?"', antidote: '"Ako ang pumipili ng saloobin ko. Kasindami ng masama ang mabuti sa mundo — ako ang magpapasya kung saan ako titingin."' },
      'Defeatism': { name: 'Talunang Pag-iisip', quote: '"Gumagana sa iba, hindi sa akin."', antidote: '"Walang makapipigil sa akin. Nakikinabang ako sa kaalaman anuman ang naging resulta noon."' },
      'Escapism': { name: 'Pagtakas', quote: '"Uunahin ko muna ’yung iba."', antidote: '"Ang gawaing ito ba ay si Hyde lang na hinihila ako palayo sa landas ko sa disiplina?"' },
      'Delayism': { name: 'Pagpapaliban', quote: '"Bukas na lang ako magsisimula."', antidote: '"Gumagana lang ang programa kapag ginagawa talaga ang mga exercise — hindi lang iniisip."' }
    },
    completion: {
      'I deserve a break': { name: '"Deserve ko ng pahinga"', quote: 'Ginagamit ni Hyde ang tagumpay para bigyang-katwiran ang pagpapabaya.', antidote: '"Kasanayan ang self-discipline na patuloy kong pinapraktis. Planadong pahinga, oo. Pahingang gawa ni Hyde, hindi."' },
      'Time to celebrate': { name: '"Oras na para magdiwang"', quote: 'Nagiging dahilan para huminto ang magagandang pangyayari.', antidote: '"Puwede akong magdiwang AT panatilihin ang momentum ko. Hindi nagkakansela ang dalawang ’yan."' },
      'Bad events distract me': { name: '"Nadi-distract ako sa mga problema"', quote: 'Ginagamit ni Hyde ang mabuti AT masamang pangyayari.', antidote: '"Ginagamit ni Hyde ang mabuti at masamang pangyayari para hadlangan ang progreso ko. Pinipili kong manatili sa tamang landas."' },
      "I've got this now": { name: '"Kaya ko na ’to"', quote: 'Dahil sa sobrang kumpiyansa, nabibitawan mo ang mga tool mo.', antidote: '"Ang sobrang kumpiyansa ay panlilinlang ni Hyde sa huling bahagi. Mananatili akong alisto at patuloy na gagamitin ang mga tool ko."' }
    },
    active: 'Aktibo',
    antidotesFor: 'Panlunas sa mga aktibo'
  },

  /* ---------------- ISABUHAY ---------------- */
  apply: {
    eyebrow: 'Ikaapat na Bahagi · Pagsasama-sama ng lahat',
    title: 'Ang 4-Stage na Proseso ng Self-Discipline',
    lead: 'Dumadaan ang bawat goal sa 4 na magkakaugnay na stage. Ang isinulat mo sa Stage 1 at 2 ay awtomatikong dala sa Stage 3 at 4 — walang uulit-ulitin.',
    activeGoal: 'Aktibong goal', newGoal: 'Bagong goal', noGoal: '— Wala pang goal — magsimula sa Stage 1 —',
    unsaved: 'May hindi pa naka-save', stagesAria: 'Mga stage'
  },
  carry: {
    hint: 'I-tap para ipakita o itago', goal: 'Goal', benefits: 'Makukuha', costs: 'Kapalit', poisons: 'Mga lason ni Hyde na minarkahan',
    launch: 'Petsa ng simula', steps: 'Mga planong hakbang', selfTalk: 'Self-talk', vitaminds: 'Vitaminds', visual: 'Visualization',
    bigReward: 'Pangkalahatang gantimpala', noSteps: 'Wala pang planong hakbang.', recentLogs: 'Mga huling daily log', noLogs: 'Wala pang daily log.',
    history: 'Mga na-save na maintenance note', noGoal: 'Wala pang napiling goal.'
  },
  s1: {
    title: 'Stage ng Pagpapasya', sub: 'Buuin muna ang sikolohikal mong pundasyon bago ang lahat.',
    whyTitle: 'Bakit may stage na ito',
    why: 'May dalawang panig ang goal mo — ang makukuha mo at ang isusuko mo. Kapag hindi mo sinadyang tingnan ang dalawa, ang mga nakatagong kapalit ay nagiging angkla na palihim na humihila sa iyo pabalik pagdating sa Pagkilos.',
    goal: 'Ang goal mo', goalPh: 'Isulat ang goal mo nang malinaw at tiyak…',
    gain: 'Ang makukuha ko', gainPh: 'Ilista ang bawat benepisyo ng paghabol at pag-abot sa goal na ito…',
    cost: 'Ang isusuko ko', costPh: 'Oras, ginhawa, pera, relasyon, dating pagkakakilanlan, ibang goal…',
    hydeTitle: 'Hyde check — aling mga lason ang aktibo ngayon?', hydeHint: 'I-tap ang lahat ng tumutugma. Lalabas sa ibaba ang mga panlunas.',
    checkTitle: 'Checklist ng Pagpapasya',
    checks: [
      'Naisulat ko na ang goal ko nang malinaw at tiyak',
      'Tapat kong inilista ang mga benepisyo AT ang mga kapalit',
      'Natukoy ko na kung aling mga lason ni Hyde ang pinakaaktibo sa akin',
      'Desidido ako sa goal na ito kahit alam ko ang kapalit nito',
      'Naiintindihan kong kasanayan ang self-discipline, hindi likas na ugali'
    ],
    save: 'I-save at buksan ang Paghahanda'
  },
  s2: {
    title: 'Stage ng Paghahanda', sub: 'Lahat gustong manalo. Hindi lahat gustong maghandang manalo.',
    carryTitle: 'Mula sa Stage ng Pagpapasya mo',
    tenTitle: 'Ang sikreto ng 10 minuto',
    ten: 'Sampung minutong pagpaplano araw-araw ang lilikha ng oras-oras na panahong hindi mo alam na mayroon ka. Simpleng to-do list na may maliliit na hakbang lang ang kailangan.',
    launch: 'Petsa ng simula',
    stepsTitle: 'Hatiin ang goal mo sa maliliit na hakbang', stepsHint: 'Hanggang 6 na hakbang. Lagyan ang bawat isa ng gantimpala at tantiyang oras.',
    stepPh: 'Hakbang {n}: ang pinakamadaling unang gagawin…', rewardPh: 'Gantimpala', timePh: 'Oras',
    addStep: 'Magdagdag ng hakbang', stepCount: '({n} sa 6)', removeStep: 'Alisin ang hakbang {n}', stepAria: 'Hakbang {n}', rewardAria: 'Gantimpala sa hakbang {n}', timeAria: 'Minuto para sa hakbang {n}',
    toolsTitle: 'Ang mga tool mo para sa goal na ito', toolsHint: 'Dala ang mga ito sa Stage 3 para makita mo habang kumikilos ka.',
    selfTalk: 'Self-talk na parirala (PSP)', selfTalkPh: 'hal. Nagsusulat ako ng 500 salita tuwing umaga nang 7 a.m.',
    selfTalkHint: 'Positibo · Tiyak · Nasa kasalukuyan. Bigkasin nang malakas tuwing umaga at gabi.',
    vitaminds: 'Vitaminds', vitamindsPh: 'Sumulat ng 2–3 maiikling parirala na ididikit mo sa paligid…',
    visual: 'Visualization', visualPh: 'Nakikita ko ang sarili kong…  Nararamdaman ko…  Ganito ang sandaling matapos ko ang goal na ito…',
    bigReward: 'Pangkalahatang gantimpala', bigRewardPh: 'hal. Weekend trip, bagong libro, kain sa labas…', bigRewardHint: 'Mabubuksan kapag tapos na ang lahat ng hakbang.',
    checkTitle: 'Checklist ng Paghahanda',
    checks: [
      'May tiyak na akong petsa ng simula',
      'Nahati ko na ang goal ko sa maliliit at kongkretong hakbang',
      'May gantimpala ang bawat hakbang',
      'Handa na ang PSP self-talk ko',
      'Naisulat ko na ang Vitaminds na ididikit ko sa paligid',
      'Nagawa ko na ang visualization exercise ko'
    ],
    save: 'I-save at buksan ang Pagkilos'
  },
  s3: {
    title: 'Stage ng Pagkilos', sub: 'Gawin ang mga hakbang mo. Subaybayan ang totoong progreso. Kunin ang totoong gantimpala.',
    carryTitle: 'Ang buong plano mo mula sa Stage 1 at 2', today: 'Ngayon: {date}',
    execTitle: 'Gawin ang mga hakbang mo',
    execHint: 'Ito ang mga hakbang na pinlano mo sa Stage 2. Gawin ito sa totoong buhay, saka markahang tapos — mabubuksan agad ang gantimpala mo.',
    progress: '{done} sa {total} hakbang ang tapos', progressAll: 'Tapos na ang lahat ng hakbang — ang galing mo!',
    noSteps: 'Wala pang planong hakbang', noStepsText: 'Bumalik sa Stage 2 at hatiin ang goal mo sa maliliit na hakbang. Lalabas sila rito bilang totoo mong checklist.',
    goPrep: 'Magplano ng hakbang sa Stage 2',
    doNow: 'Gawin mo na ang hakbang na ito sa totoong buhay. Markahan lang na tapos kapag talagang natapos mo na — hindi bago.',
    markDone: 'Markahang tapos', undo: 'I-undo', doneAt: 'Natapos {when}', noReward: 'Walang gantimpala', approx: '~{n} min',
    rewardTitle: 'Tracker ng gantimpala',
    rewardHint: 'Kunin ang bawat gantimpala sa sandaling matapos ang hakbang nito. Batiin muna ang sarili — nang malakas — saka kunin ang gantimpala. Ito ang nagpapanatiling kakampi si Hyde.',
    rewardStep: 'Hakbang {n}', claim: 'Kunin', claimed: 'Nakuha na', locked: 'Naka-lock', noRewards: 'Wala pang gantimpala sa mga hakbang. Idagdag ang mga ito sa Stage 2.',
    bigTitle: 'Tapos ang lahat ng hakbang!', bigText: 'Oras na para kunin ang pangkalahatang gantimpala mo: {reward}', bigTextNone: 'Tapos na ang bawat planong hakbang — mahusay!',
    alertTitle: 'Hyde alert — kung tumututol ka ngayon…', alertHint: 'Tanungin ang sarili: "Ano mismo ang sinasabi ko sa sarili ko na nagpapaayaw sa akin sa hakbang na ito?"',
    hydeSays: 'Ang sinasabi ni Hyde', hydeSaysPh: 'Isulat ang sinasabi sa iyo ni Hyde ngayon…',
    myResponse: 'Ang sagot ko kay Hyde', myResponsePh: 'Sagutin si Hyde gamit ang PSP self-talk mo…',
    reviewTitle: 'Review sa pagtatapos ng araw', reviewHint: 'Isang entry kada araw. Kapag nag-save ulit ngayong araw, maa-update ang entry ngayon.',
    reviewHintSaved: 'Naka-save na ang entry ngayong araw. Kapag nag-save ulit, maa-update ito.',
    done: 'Ang natapos ko ngayon', donePh: 'Ilista ang bawat hakbang na natapos mo…',
    tomorrow: 'Ang ililipat sa bukas', tomorrowPh: 'Mga hakbang na hindi natapos — walang paghuhusga, plano lang…',
    checkTitle: 'Checklist ng pagkilos araw-araw',
    checks: [
      '1 minutong pagre-relax bago ang bawat hakbang',
      'Binati ko ang sarili ko pagkatapos ng bawat natapos na hakbang',
      'Na-ekis ko na ang mga natapos na hakbang sa listahan ko',
      'Nagawa ko ang review sa pagtatapos ng araw',
      'Binigyan ko ng kredito ang sarili sa pagsubok — kahit nadapa ako'
    ],
    save: 'I-save ang progreso ngayon'
  },
  s4: {
    title: 'Pagtatapos at Pagpapanatili', sub: 'Kamalayan · Saloobin · tuloy-tuloy na Pagkilos',
    allTitle: 'Lahat ng goal mo sa isang tingin', allHint: 'I-tap ang isang goal para i-review ito at isulat ang maintenance note nito.',
    stepsDone: '{done}/{total} hakbang', updated: 'Na-update {when}',
    dangerTitle: 'Ang pinakadelikadong stage ni Hyde',
    danger: 'Dito ka pinakamahina. Ginagamit ni Hyde ang tagumpay mo laban sa iyo: "Ang sipag ko na, deserve ko ng pahinga." Manatiling alisto.',
    carryTitle: 'Buong kasaysayan ng goal na ito',
    typeTitle: 'Nasaan na ang goal na ito?',
    completed: 'Tapos na', completedSub: 'Pinananatili na ang resulta',
    close: 'Malapit nang matapos', closeSub: 'Tinatapos ang huling bahagi',
    awareTitle: 'Kamalayan check — gumagapang ba si Hyde?', awareHint: 'I-tap ang lahat ng tumutugma.',
    stallTitle: 'Kung natitigil ka, daanan ito', stallHint: 'I-tap ang bawat hakbang para markahan.',
    stall: [
      'Tukuyin ang <strong>tiyak na gawain</strong> na iniiwasan ko ngayon',
      'Itanong: "Anong lason o paniniwala ang ginagamit ni Hyde? Ano ang sinasabi ko sa sarili ko tungkol dito?"',
      'Ano ang <em>makukuha</em> ko sa pagpapaliban? Sulit ba?',
      'Ano ang <em>mawawala</em> sa akin kapag ipinagpaliban ko? Maging tapat.',
      'Isipin ang magagandang bunga ng pag-abot sa goal ko. Damhin talaga.'
    ],
    notes: 'Ang maintenance note ko', notesPh: 'Ano ang kailangan kong panatilihin? Ano ang nanganganib? Ano ang ginagawa ko para manatili sa tamang landas?',
    checkTitle: 'Checklist ng pagtatapos at pagpapanatili',
    checks: [
      'Hindi ko hinahayaang gawin akong kampante ng tagumpay',
      'Binabantayan ko ang consistency ko — gumagawa ba ako, hindi lang nag-iisip?',
      'Ginagamit ko pa rin ang mga tool ko (Vitaminds, self-talk, visualization)',
      'Patuloy kong ginagantimpalaan ang sarili sa mga hakbang ng pagpapanatili',
      'Binigyan ko si Hyde ng magiliw na pangalan para tuloy ang pagtutulungan namin'
    ],
    save: 'I-save ang maintenance note',
    typeLabel: { completed: 'Tapos na', maintaining: 'Malapit nang matapos' }
  },
  lock: {
    s2Title: 'Tapusin muna ang Stage ng Pagpapasya',
    s2Text: 'Mabubuksan ang Paghahanda kapag na-save mo na ang Stage 1. Ang pagtingin muna sa dalawang panig ng goal mo ang nagpapatibay sa plano.',
    goS1: 'Pumunta sa Stage 1',
    s3Title: 'Tapusin muna ang Stage 1 at 2',
    s3Text: 'Mabubuksan ang Pagkilos kapag na-save mo na ang Pagpapasya at Paghahanda para sa goal na ito. Pinoprotektahan ka nito sa #1 na dahilan kung bakit nabibigo ang pagsisikap na magdisiplina.',
    s4Text: 'Mabubuksan ang Pagtatapos kapag na-save mo na ang Pagpapasya at Paghahanda para sa goal na ito.',
    goBack: 'Pumunta sa stage na kailangan mo',
    stageLocked: 'Naka-lock'
  },
  checklist: { progress: '{done} sa {total} ang may check' },

  /* ---------------- MGA DIALOG ---------------- */
  ng: { title: 'Magsimula ng bagong goal', lead: 'Bigyan ito ng maikli at malinaw na pangalan. Pupunan mo ang detalye sa Stage 1.', label: 'Pangalan ng goal', ph: 'hal. Magbasa ng 20 pahina gabi-gabi', create: 'Gumawa ng goal' },
  confirm: {
    deleteTitle: 'Burahin ang goal na ito?', deleteText: 'Mabubura sa device na ito ang "{goal}" at ang buong kasaysayan nito. Hindi na ito maibabalik.',
    clearTitle: 'Burahin ang LAHAT ng data?', clearText: 'Mabubura sa device na ito ang bawat goal at ang buong activity log. Mag-download muna ng backup kung baka kailanganin mo pa. Hindi na ito maibabalik.', clearBtn: 'Burahin lahat',
    discardTitle: 'Itapon ang hindi pa naka-save?', discardText: 'May mga pagbabago ka sa goal na ito na hindi pa naka-save. Kapag itinuloy mo, mawawala ang mga ito.',
    importTitle: 'I-restore ang backup na ito?', importText: 'Ire-restore ang {n} goal mula sa backup na ginawa noong {date}. PAPALITAN nito ang mga goal na nasa device na ito ngayon.', importBtn: 'I-restore',
    disconnectTitle: 'I-disconnect ang Google Sheets?', disconnectText: 'Hihinto ang sync sa device na ito. Mananatili ang mga goal mo sa device na ito at sa Sheet.', disconnectBtn: 'I-disconnect',
    pullTitle: 'Palitan ang data sa device na ito?', pullText: 'Kokopyahin ng Pull ang laman ng Sheet sa device na ito at papalitan ang mga lokal mong goal. Para pagsamahin ang dalawa, gamitin ang Smart merge.', pullBtn: 'I-pull at palitan',
    unknownDate: 'hindi alam na petsa'
  },
  conflict: {
    title: 'Magkaiba ang data mo', lead: 'Mas bago ang mga pagbabago sa device na ito kaysa sa Google Sheet. Aling bersyon ang susundin?',
    local: 'Ito ang gamitin', remote: 'Gamitin ang Sheet', merge: 'Smart merge',
    thisDevice: 'Device na ito', sheet: 'Google Sheet ({device})', lastSaved: 'Huling na-save {when}', goals: '{n} goal', newer: 'Mas bago'
  },
  install: { title: 'I-install ang app na ito', sub: 'Idagdag sa home screen para full-screen at magamit kahit offline.', iosSub: 'I-tap ang Share, saka "Add to Home Screen".', btn: 'I-install', manual: 'Gamitin ang menu ng browser → "Add to Home screen".' },

  /* ---------------- SYNC ---------------- */
  sync: {
    eyebrow: 'Panatilihing ligtas ang data mo', title: 'Backup at sync',
    lead: 'Naka-save sa device na ito ang mga goal mo. Gumawa ng backup file, o mag-connect ng Google Sheet para mag-sync sa phone, tablet at laptop mo.',
    localTitle: 'Backup file (gumagana kahit offline)', localLead: 'I-download ang lahat ng goal mo bilang isang file. Itago ito sa ligtas na lugar, gaya ng Google Drive o email mo.',
    export: 'I-download ang backup', exportSub: 'Magse-save ng .json file', import: 'I-restore mula sa file', importSub: 'Papalitan ang data sa device na ito',
    sheetTitle: 'Google Sheets sync', sheetLead: 'Isang beses lang i-setup, mga 5 minuto. Libre — Google account lang ang kailangan.',
    step1: 'Buksan ang <a href="https://sheets.google.com" target="_blank" rel="noopener noreferrer">Google Sheets</a> at gumawa ng bagong blangkong spreadsheet (kahit anong pangalan).',
    step2: 'Pumunta sa <strong>Extensions → Apps Script</strong>. Burahin ang sample na code, i-paste ang script (button sa ibaba), saka i-click ang <strong>Save</strong>.',
    step3: 'I-click ang <strong>Deploy → New deployment</strong>. Piliin ang type na <strong>Web app</strong>, Execute as <strong>Me</strong>, Who has access <strong>Anyone</strong>. I-click ang <strong>Deploy</strong> at payagan ang access.',
    step4: 'Kopyahin ang <strong>Web app URL</strong> (nagtatapos sa <code>/exec</code>) at i-paste sa ibaba.',
    copyScript: 'Kopyahin ang Apps Script code (v3)',
    oldScript: 'Lumang script ang gamit ng Sheet mo. I-update ito sa v3 para hindi pumalya ang malalaking backup: i-paste ang bagong code, saka Deploy → Manage deployments → Edit → Version: New version → Deploy. Hindi magbabago ang URL mo.',
    urlLabel: 'Web app URL', urlHint: 'Ituring na parang password ang link na ito — sinumang may hawak nito ay makababasa at makapagbabago ng naka-sync mong data.',
    deviceLabel: 'Pangalan ng device', devicePh: 'hal. Phone ko, Laptop sa trabaho', defaultDevice: 'Device ko',
    connect: 'I-save at i-test', disconnect: 'I-disconnect',
    controls: 'Mga kontrol ng sync', merge: 'Smart merge (inirerekomenda)',
    mergeHint: 'Kinukuha ang pinakabagong bersyon ng bawat goal mula sa dalawang panig. Pinakaligtas kung higit sa isa ang device mo. Awtomatiko ring nagme-merge ang app pagbukas nito at nagpu-push pagkatapos ng bawat save.',
    push: 'I-push sa Sheet', pushSub: 'Sheet = device na ito', pull: 'I-pull mula sa Sheet', pullSub: 'Device na ito = Sheet',
    log: 'Sync log', logEmpty: 'Wala pang aktibidad sa sync.',
    stNotConnected: 'Hindi naka-connect', stNotConnectedSub: 'Nasa device na ito lang ang data mo.',
    stConnected: 'Naka-connect sa Google Sheets', stSynced: 'Huling sync {when}', stNever: 'Hindi pa nasi-sync',
    stError: 'Pumalya ang huling sync', stErrorSub: '{when} — tingnan ang sync log sa ibaba', stBusy: 'Nagsi-sync…',
    shortOk: 'Naka-sync', shortErr: 'May error', shortBusy: 'Nagsi-sync', shortOff: 'Off',
    setup: 'I-setup ang sync', open: 'Backup at sync', quickMerge: 'Mag-sync ngayon',
    scriptV: 'Script v{v}'
  },
  slog: {
    configSaved: 'Na-save ang settings para sa "{device}". Tine-test ang koneksyon…',
    needUrl: 'Ilagay muna ang Web app URL mo.',
    badUrl: 'Mukhang hindi ito Google Apps Script Web app URL (https://script.google.com/macros/s/…/exec).',
    testing: 'Tine-test ang koneksyon…',
    connected: 'Naka-connect na! Round trip {ms} ms.',
    connectedOld: 'Naka-connect ({ms} ms), pero lumang script ang gamit ng Sheet. I-update sa v3 (tingnan sa itaas).',
    badReply: 'Error ang sagot ng Sheet: {err}',
    connFail: 'Hindi naka-connect: {err}. Suriin ang URL at kung naka-set sa "Anyone" ang access.',
    disconnected: 'Na-disconnect sa Google Sheets.',
    copied: 'Nakopya ang Apps Script code.',
    pushing: 'Nagpu-push mula sa "{device}"…', pushed: 'Tapos ang push — {n} goal ang na-save sa Sheet.',
    pushFail: 'Pumalya ang push: {err}', tooBig: 'Pumalya ang push: mas malaki ang data mo kaysa sa kayang hawakan ng isang cell ng Sheet. I-update ang Apps Script sa v3 (tingnan sa itaas) at subukan ulit.',
    pulling: 'Nagpu-pull mula sa Sheet…', sheetEmpty: 'Walang laman ang Sheet — walang mapu-pull.',
    pulled: 'Tapos ang pull — {n} goal ang na-load mula sa "{device}".', pullFail: 'Pumalya ang pull: {err}',
    merging: 'Sinimulan ang smart merge…', mergeEmpty: 'Walang laman ang Sheet — ina-upload ang data ng device na ito.',
    merged: 'Tapos ang smart merge — {n} goal, {logs} log entry.', mergeFail: 'Pumalya ang smart merge: {err}',
    autoSkip: 'Nilaktawan ang auto-sync pagbukas — may hindi ka pa naka-save.', autoCheck: 'Sinusuri ang Sheet pagbukas…',
    keptLocal: 'Naresolba ang conflict: pinanatili ang data ng device na ito.',
    exported: 'Na-download ang backup file ({n} goal).', imported: 'Na-restore ang {n} goal mula sa backup file.',
    importFail: 'Pumalya ang restore: {err}', timeout: 'nag-time out ang request', offline: 'mukhang offline ka', badJson: 'hindi valid na data ang sagot'
  },

  /* ---------------- DASHBOARD ---------------- */
  dash: {
    eyebrow: 'Tracker ng progreso', title: 'Ang dashboard ng mga goal mo', lead: 'Kasaysayan, progreso at buod ng lahat ng nai-log mo sa Isabuhay.',
    stTotal: 'Mga goal', stActive: 'Ginagawa pa', stDone: 'Tapos na', stLogs: 'Aktibidad',
    history: 'Kasaysayan ng mga goal', clearAll: 'Burahin lahat', filterAria: 'I-filter ayon sa stage', all: 'Lahat',
    backup: 'Backup at sync', lastSync: 'Huling sync sa Sheet', lastLocal: 'Huling lokal na save', lastExport: 'Huling backup file',
    overall: 'Kabuuang progreso', avg: 'Average na progreso',
    ringSub: '{n} goal ang sinusubaybayan sa lahat ng 4 na stage.', ringNone: 'I-save ang una mong goal sa Isabuhay para magsimulang sumubaybay.',
    week: 'Ngayong linggo', weekTotal: '{n} aksyon', activity: 'Activity log', entries: '{n} entry',
    noActivity: 'Wala pang aktibidad — mag-save ng goal para simulan ang log mo.',
    emptyTitle: 'Wala pang goal', emptyText: 'Pumunta sa Isabuhay, gumawa ng goal at i-save ang Stage 1 — lalabas ito rito.', emptyBtn: 'Pumunta sa Isabuhay',
    emptyFilterTitle: 'Walang goal sa stage na ito', emptyFilterText: 'Subukan ang ibang filter sa itaas.',
    started: 'Sinimulan {date}', updated: 'na-update {when}', steps: '{done}/{total} hakbang', rewards: '{n} gantimpala ang nakuha',
    details: 'Detalye', hide: 'Itago', continue: 'Ituloy', delete: 'Burahin',
    dSelfTalk: 'Self-talk', dBenefits: 'Makukuha', dCosts: 'Kapalit', dLaunch: 'Simula', dReward: 'Pangkalahatang gantimpala',
    dSteps: 'Mga hakbang at pagkilos', dNoSteps: 'Walang naitalang hakbang.', dLogs: 'Mga huling daily log', dNotes: 'Mga maintenance note', claimedTag: '(nakuha na)'
  },

  /* ---------------- ACTIVITY LOG ---------------- */
  log: {
    created: 'Nagsimula ng bagong goal: "{goal}"',
    savedDecision: 'Na-save ang Pagpapasya — "{goal}"',
    savedPrep: 'Na-save ang Paghahanda, bukas na ang Pagkilos — "{goal}"',
    savedAction: 'Nai-log ang progreso ngayon — "{goal}"',
    savedCompletion: 'Na-save ang maintenance note — "{goal}"',
    completedGoal: 'Minarkahang tapos ang "{goal}"',
    stepDone: 'Natapos ang hakbang na "{step}" — {goal}',
    stepUndo: 'Binuksan ulit ang hakbang na "{step}" — {goal}',
    reward: 'Nakuha ang gantimpalang "{reward}" — {goal}',
    deleted: 'Binura ang goal na "{goal}"',
    imported: 'Na-restore ang {n} goal mula sa backup file'
  },

  /* ---------------- TOAST ---------------- */
  toast: {
    needGoalName: 'Ilagay muna ang pangalan ng goal',
    created: 'Nagawa ang "{goal}" — magsimula sa Stage ng Pagpapasya',
    savedDecision: 'Na-save ang Pagpapasya — bukas na ang Paghahanda',
    savedPrep: 'Na-save ang Paghahanda — bukas na ang Pagkilos at Pagtatapos',
    savedAction: 'Na-save ang progreso ngayon',
    savedCompletion: 'Na-save ang maintenance note',
    goalCompleted: 'Minarkahang tapos ang goal — ang husay mo!',
    maxSteps: 'Hanggang 6 na hakbang lang kada goal',
    needOneStep: 'Magdagdag ng kahit isang hakbang bago mag-save',
    stepDone: 'Tapos ang hakbang — kunin ang gantimpala mo!',
    stepUndo: 'Binuksan ulit ang hakbang',
    rewardClaimed: 'Nakuha ang gantimpala: {reward}',
    completeFirst: 'Tapusin muna ang hakbang',
    switched: 'Lumipat sa "{goal}"',
    loaded: 'Na-load ang "{goal}" — ituloy mula sa {stage}',
    deleted: 'Nabura ang goal',
    cleared: 'Nabura ang lahat ng data',
    locked2: 'I-save muna ang Stage 1 para mabuksan ang Paghahanda',
    locked34: 'I-save muna ang Stage 1 at 2 para mabuksan ang stage na ito',
    copied: 'Nakopya ang script',
    copyFail: 'Hindi makopya nang awtomatiko — piliin at kopyahin nang mano-mano ang code',
    exported: 'Na-download ang backup file',
    imported: 'Na-restore ang {n} goal',
    badFile: 'Hindi valid na backup ang file na iyan',
    pushed: 'Na-push sa Google Sheet',
    pulled: 'Na-load ang {n} goal mula sa Sheet',
    merged: 'Naka-sync — updated ang {n} goal',
    syncFail: 'Pumalya ang sync — tingnan ang sync log',
    syncBusy: 'May sync pang tumatakbo…',
    setupFirst: 'I-setup muna ang Google Sheets sync',
    sheetEmpty: 'Wala pang data ang Sheet. Mag-push muna.',
    keptLocal: 'Pinanatili ang data ng device na ito',
    disconnected: 'Na-disconnect sa Google Sheets',
    connected: 'Naka-connect sa Google Sheets',
    updateReady: 'May bagong bersyon na',
    offline: 'Offline ka — naka-save sa device na ito ang mga pagbabago',
    online: 'Online ka na ulit',
    themeDark: 'Naka-dark mode', themeLight: 'Naka-light mode',
    langChanged: 'Wika: Filipino',
    storageFull: 'Hindi ma-save — puno na ang storage ng device na ito. Mag-download ng backup at magbakante ng espasyo.'
  },

  time: { justNow: 'ngayon lang', m: '{n} min ang nakalipas', h: '{n} oras ang nakalipas', d: '{n} araw ang nakalipas', never: 'Hindi pa', today: 'Ngayon', yesterday: 'Kahapon' },
  days: ['Lun', 'Mar', 'Miy', 'Huw', 'Biy', 'Sab', 'Lin'],

  /* ---------------- MGA PAHINA NG LIBRO ---------------- */
  modals: {
    'hyde': { tag: 'Pangunahing konsepto', title: 'Kilalanin si Hyde — ang rebelde sa loob mo', body: [
      ['tags', ['Pundasyon', 'Dapat maunawaan']],
      ['p', 'May dalawang puwersa sa loob ng bawat tao. Si <strong>Jekyll</strong> — ang bahagi mong naghahangad ng disiplina, paglago at pagiging produktibo. Si <strong>Hyde</strong> — ang batang nasa loob mo na tumututol sa istruktura, naghahanap ng agarang saya, at hindi namamalayang kumokontra sa mga goal mo.'],
      ['callout', 'Mahalaga', 'HUWAG ituring na kaaway si Hyde. Ang pakikipag-away sa sarili ay pag-aaksaya ng lakas na kailangan mo para sa mga goal mo. Sa halip, gawin siyang kakampi sa pamamagitan ng pakikipag-areglo, kompromiso at gantimpala.'],
      ['h', 'Paano kumikilos si Hyde'],
      ['ul', ['Kumikilos nang <strong>hindi mo namamalayan</strong> — hindi mo naririnig ang mga pagtatalong napapanalunan niya', 'Gumagamit ng negatibong self-talk na tumatakbo sa likod na parang musikang hindi mo naririnig', 'Lumalaban sa anumang awtoridad — kahit ikaw pa ang awtoridad', 'Naniniwalang ang istruktura ay pagkawala ng kalayaan, saya at pagkamalikhain', 'Lalong nagiging agresibo habang lalong nagiging mahalaga sa iyo ang goal mo']],
      ['quote', 'May bahagi sa iyo na ayaw ng self-discipline. Tandaan ito sa bawat hakbang.'],
      ['h', 'Ang dapat gawin'],
      ['p', 'Bigyan si Hyde ng personal at magiliw na palayaw — mas maganda kung ang palayaw mo noong bata ka. Tawagin si Hyde sa pangalan kapag nakikipag-areglo ka. Ang simpleng gawaing ito ay nagpapatotoo at nagpapalakas sa pagtutulungan ninyo.']
    ] },
    'poisons': { tag: '5 lason', title: 'Ang limang paboritong sandata ni Hyde', body: [
      ['tags', ['Dapat makilala', 'Bantayan araw-araw']],
      ['p', 'Ito ang limang taktika ni Hyde sa paninira ng self-discipline. Para silang makatwirang dahilan para huminto — pero mga mapanlinlang at mapanirang uri sila ng self-talk.'],
      ['h', 'Pagdududa (Cynicism)'], ['p', '"Hindi ’yan gagana." "Masyadong simple." Inaatake ni Hyde ang paraan para hindi ka na magsimula. <strong>Panlunas:</strong> "Kung napapansin ko na ang mga pattern na sumisira sa akin, gumagana na ang sistema."'],
      ['h', 'Negatibong Pananaw (Negativism)'], ['p', 'Itinututok ni Hyde ang pansin mo sa lahat ng mali sa buhay mo para patayin ang motibasyon. <strong>Panlunas:</strong> Ikaw ang pumipili ng saloobin mo. Pumili nang may kamalayan.'],
      ['h', 'Talunang Pag-iisip (Defeatism)'], ['p', '"Baka gumana sa iba, pero hindi sa akin." <strong>Panlunas:</strong> "Walang makapipigil sa akin. Nakikinabang ako sa kaalaman."'],
      ['h', 'Pagtakas (Escapism)'], ['p', 'Naghahanap si Hyde ng mga "mas mahalagang" bagay na kailangang gawin NGAYON MISMO. <strong>Panlunas:</strong> "Ang gawaing ito ba ay si Hyde lang na hinihila ako palayo sa landas ko?"'],
      ['h', 'Pagpapaliban (Delayism)'], ['p', '"Mamaya na lang." Bawat pagpapaliban ay dagdag na harang. <strong>Panlunas:</strong> Para sa akin ba o laban sa akin ang pagpapalibang ito?'],
      ['callout', 'Tandaan', 'Lahat ng limang lason ay mapanlinlang na self-talk. Labanan ang bawat isa nang may kamalayan at nang malakas, tuwing mapapansin mo ito.']
    ] },
    'selftalk': { tag: 'Kasangkapan #1', title: 'Self-talk na nakatuon sa pagkilos', body: [
      ['tags', ['Gamitin araw-araw', 'Pinakamabilis na tool']],
      ['p', 'Tuloy-tuloy ang self-talk — karamihan dito ay hindi mo namamalayan. Napapanalunan ni Hyde ang mga pagtatalong hindi mo alam na nangyayari. Inilalabas ng self-talk na nakatuon sa pagkilos ang mga pagtatalong iyon at pinapanalo mo nang may kamalayan.'],
      ['h', 'Ang 3 kailangan: PSP'],
      ['callout', 'Positibo · Tiyak · Nasa kasalukuyan', 'Ang kasalukuyan lang ang naiintindihan ng subconscious mo. Anumang sabihin mo rito sa kasalukuyang panahunan, pinaniniwalaan nito at pinagsisikapang mangyari.'],
      ['h', 'Bakit hindi gumagana ang "dapat"'],
      ['p', 'Kapag sinabi mong "Dapat gawin ko ito," ang naririnig ng subconscious mo ay: "HINDI ko ito ginagawa." Samantala, si Hyde ay gumagamit ng mga mensaheng nasa kasalukuyan — at siya ang nananalo.'],
      ['h', 'Paano ito gawin'],
      ['ul', ['Gamitin ito nang sadya kapag napansin mong umaandar ang mga taktika ni Hyde', 'Bigkasin ito tuwing umaga at gabi', 'Gawin itong tiyak sa eksaktong goal mo', 'Sabihin nang malakas kung kaya', 'Isabay sa visualization para sa pinakamalakas na epekto']],
      ['compare', { weakTitle: 'Mahina', weak: ['Dapat mag-ehersisyo ako.', 'Susubukan kong kumain nang mas maayos.', 'Kailangan ko nang tigilan ang pagpapaliban.'], strongTitle: 'Matibay', strong: ['Nag-eehersisyo ako araw-araw nang 6 a.m.', 'Kumakain ako ngayon ng masustansyang pagkain.', 'Sinisimulan ko agad ang mga gawain.'] }]
    ] },
    'fear-failure': { tag: 'Araw 1', title: 'Takot na mabigo', body: [
      ['tags', ['Pinakakaraniwang harang']],
      ['p', 'Ang takot na mabigo ang pinakaaasahang sandata ni Hyde. Ginagamit nito ang mga nakaraan mong kabiguan — o kahit ang iniisip mong kabiguan sa hinaharap — para paniwalain kang walang saysay o delikado ang sumubok.'],
      ['h', 'Paano ito lumalabas'],
      ['ul', ['"Paano kung sumubok ako at mabigo — ulit?"', 'Pagpapaliban para hindi na kailangang harapin ang totoong kabiguan', 'Pagsuko sa unang hadlang', 'Pagtatakda ng imposibleng taas ng pamantayan para "inaasahan" na ang kabiguan']],
      ['h', 'Ang totoo'],
      ['p', 'Impormasyon ang kabiguan, hindi pagkakakilanlan. May dalang aral ang bawat kabiguan kung ano ang dapat baguhin.'],
      ['callout', 'Pagsasanay', 'Isulat ang isang kabiguan mo noon. Saka isulat ang tatlong bagay na natutunan mo mula rito.']
    ] },
    'fear-success': { tag: 'Araw 2', title: 'Takot na magtagumpay', body: [
      ['tags', ['Nakatagong harang']],
      ['p', 'Ikinagugulat ito ng marami. Bakit ka matatakot na makuha ang gusto mo? Dahil may kasamang pagbabago ang tagumpay — at kinatatakutan ni Hyde ang pagbabago.'],
      ['h', 'Ang posibleng kahulugan ng tagumpay (na kinatatakutan ni Hyde)'],
      ['ul', ['Mas maraming responsibilidad at inaasahan mula sa iba', 'Bagong pagkakakilanlan — "Hindi ako ganoong klase ng tao"', 'Mawawala ang mga dahilan mo ngayon para hindi sumubok', 'Inggit o hinanakit ng mga tao sa paligid mo', 'Ang pressure na kailangang panatilihin ang tagumpay']],
      ['h', 'Paano ito labanan'],
      ['p', 'Ilabas sa liwanag ang nakatagong takot. Pangalanan ito nang malinaw. Sa dilim kumikilos si Hyde.']
    ] },
    'fear-rejection': { tag: 'Araw 3', title: 'Takot na itakwil', body: [
      ['tags', ['Harang na panlipunan']],
      ['p', 'Ginagamit ni Hyde ang takot mo sa iisipin ng iba para manatili kang nakatigil. Kapag hindi ka sumubok, hindi ka mahuhusgahan.'],
      ['h', 'Mga karaniwang palatandaan'],
      ['ul', ['Itinatago ang mga goal para walang makakita kung mabigo ka', 'Kailangan muna ng pagsang-ayon bago magsimula', 'Binibitawan ang goal kapag may nagdududa', 'Iniiwasan ang mga gawaing baka magmukha kang katawa-tawa']],
      ['callout', 'Tandaan', 'Ang mga taong pinakatakot sa tagumpay mo ay sila ring nagpapaalala sa iyo kung gaano kalaki ang mga goal mo.']
    ] },
    'fear-mediocrity': { tag: 'Araw 4', title: 'Takot na maging karaniwan', body: [
      ['tags', ['Harang na nagtatanggol sa ego']],
      ['p', 'Ito ang kabalintunaan: ang takot na maging karaniwan mismo ang pumipigil sa maraming tao na kumilos.'],
      ['h', 'Ganito ang tunog nito'],
      ['ul', ['"Hihintayin ko munang handa na ako para magawa ko nang maayos."', '"Ayokong maglabas ng gawang mas mababa sa pamantayan ko."', '"Kung hindi ko magagawa nang maayos, para saan pa?"']],
      ['h', 'Ang totoo'],
      ['p', 'Ang pagsisimula nang karaniwan at unti-unting paghusay ang tanging daan papunta sa kahusayan. Ang bawat eksperto ay minsang naging palpak.']
    ] },
    'fear-risks': { tag: 'Araw 5', title: 'Takot sa panganib', body: [
      ['tags', ['Harang na pangkaligtasan']],
      ['p', 'Pinalalaki ni Hyde ang kawalang-katiyakan at ang mga sakunang posibleng mangyari para manatili ka sa komportable at pamilyar.'],
      ['h', 'Paano pinalalaki ni Hyde ang panganib'],
      ['ul', ['"Paano kung magkamali ang lahat?"', 'Ginagawang sakuna ang maliliit na kawalang-katiyakan', 'Sobrang pagtantiya sa posibilidad ng masamang resulta', 'Minamaliit ang kakayahan mong bumangon mula sa dagok']],
      ['h', 'Baguhin ang pananaw'],
      ['p', 'Itanong: "Ano ang makatotohanang pinakamasamang puwedeng mangyari? Kakayanin ko ba?" Kadalasan, oo.']
    ] },
    'visualization': { tag: 'Power tool · Araw 6', title: 'Visualization', body: [
      ['tags', ['Tool araw-araw', '1 minuto']],
      ['p', 'Hindi lubos na makilala ng subconscious mo ang pagkakaiba ng malinaw na iniisip na karanasan at ng totoong karanasan.'],
      ['h', 'Paano ito gawin'],
      ['ul', ['Maglaan ng 1 minuto — sa umaga, bago ang mga gawain, bago matulog', 'Pumikit at isipin ang sarili mong <em>natatapos</em> ang goal mo', 'Magdagdag ng detalye ng pandama: ang nakikita, naririnig at nararamdaman mo', 'Damhin talaga sa katawan mo ang saya ng tagumpay', 'Gamitin ito nang madalas sa buong araw']],
      ['callout', 'Susi', 'Palit-palitan ang mga visualization mo. Kapag paulit-ulit ang iisang larawan sa isip, nawawalan ito ng bisa.']
    ] },
    'rewards': { tag: 'Power tool · Araw 7', title: 'Sistema ng gantimpala', body: [
      ['tags', ['Tool para makipagtulungan si Hyde']],
      ['p', 'Sa pamamagitan ng gantimpala mo makukuha ang aktibong pakikipagtulungan ni Hyde sa halip na tahimik niyang pagtutol.'],
      ['h', 'Ang mga patakaran'],
      ['ul', ['Gantimpalaan ang sarili <em>agad</em> pagkatapos ng bawat hakbang', 'Itugma ang laki ng gantimpala sa laki ng hakbang', 'Isulat ang gantimpala katabi ng bawat hakbang sa to-do list mo', '<strong>Laging batiin muna ang sarili</strong>', 'Pag-isipan ang bonus na gantimpala kapag natapos ang lahat']],
      ['callout', 'Bakit ito gumagana', 'Ang mga gantimpalang pinakanakaka-motivate ay ’yung dumarating agad pagkatapos ng kilos. Ang malalayong gantimpala ay nagbibigay kay Hyde ng sobrang oras para tumutol.'],
      ['h', 'Sa app na ito'],
      ['p', 'Pumunta sa Stage 3 (Pagkilos) — lalabas doon ang bawat hakbang na pinlano mo sa Stage 2 kasama ang gantimpala nito. Markahang tapos ang isang hakbang at puwede mo nang kunin agad ang gantimpala sa Tracker ng gantimpala. Tapusin ang lahat ng hakbang at mabubuksan ang pangkalahatang gantimpala mo.']
    ] },
    'vitaminds': { tag: 'Power tool · Araw 8', title: 'Vitaminds', body: [
      ['tags', ['Tool sa kapaligiran']],
      ['p', 'Ang Vitaminds ay maiikling pampasiglang parirala na isinulat sa papel at inilagay sa paligid mo.'],
      ['h', 'Paano gamitin'],
      ['ul', ['Sumulat ng 2–3 maikli at malakas na parirala', 'Ilagay ang mga ito kung saan lagi mong makikita', 'Kapag nakita mo ang isa, mag-relax nang isang minuto at namnamin ang mensahe', '<strong>Palitan ang mga ito nang regular</strong>']],
      ['phrases', ['"Umuusad ako araw-araw."', '"Madali kung paunti-unti, mahirap kung minsanan."', '"Sinisimulan ko agad ang mga gawain."']]
    ] },
    'relaxation': { tag: 'Power tool · Araw 9', title: 'Pagre-relax', body: [
      ['tags', ['1-minutong tool', 'Bago ang bawat hakbang']],
      ['p', 'Isang minuto lang ng sadyang pagre-relax bago ang anumang gawaing inaayawan mo ay nagpapatahimik sa ingay ni Hyde at nagbubukas ng daan sa pagkilos.'],
      ['h', 'Paano ito gawin'],
      ['ul', ['Itigil ang ginagawa mo nang eksaktong isang minuto', 'Huminga nang mabagal at malalim', 'Sadyang i-relax ang mga kalamnan mo', 'Hayaang lumitaw ang pagtutol — huwag labanan, obserbahan lang', 'Saka simulan ang hakbang']],
      ['callout', 'Bago matulog at paggising', 'Ito ang dalawang pinakamakapangyarihang oras para pagsamahin ang pagre-relax, visualization at self-talk.']
    ] },
    'goalsheet': { tag: 'Power tool · Araw 10', title: 'Goal sheet', body: [
      ['tags', ['Tool sa pagpaplano', 'Pang-alis ng sandata ni Hyde']],
      ['p', 'Ang goal sheet ay nakasulat na paghahati ng goal mo sa maliliit, kongkreto at may petsang hakbang ng pagkilos.'],
      ['h', 'Ang laman nito'],
      ['ul', ['Ang goal mo, malinaw na nakasulat sa itaas', 'Bawat hakbang, hinati sa pinakamaliit na posibleng gawain', 'Tantiyang oras para sa bawat hakbang', 'Gantimpala katabi ng bawat hakbang', 'Target na petsa para sa bawat hakbang']],
      ['h', 'Bakit mahalaga ang maliliit na hakbang'],
      ['p', 'Ang lakas ni Hyde ay nagmumula sa pagpaparamdam na imposibleng laki ng goal mo. Ipinapakita ng goal sheet na ang bawat malaking tagumpay ay maraming maliliit na hakbang lang.'],
      ['callout', 'Patakaran', 'Kapag higit sa 5 araw nang nasa to-do list mo ang iisang hakbang, masyado itong malaki. Hatiin ito sa mas maliliit na bahagi.'],
      ['h', 'Sa app na ito'],
      ['p', 'Ito mismo ang ginagawa ng builder na "Hatiin ang goal mo sa maliliit na hakbang" sa Stage 2. Kapag na-save, dala ito sa Stage 3 bilang totoo mong checklist sa pagkilos.']
    ] },
    'stage-decision': { tag: 'Stage 1', title: 'Ang Stage ng Pagpapasya', body: [
      ['tags', ['Buuin muna ang pundasyon', 'Huwag laktawan']],
      ['p', 'Sa Stage ng Pagpapasya mo pipiliin ang goal mo at <em>patitibayin ang pasyang iyon</em>.'],
      ['h', 'Ang exercise ng barya na may dalawang mukha'],
      ['p', 'May dalawang panig ang bawat goal: ang makukuha mo AT ang isusuko mo.'],
      ['ul', ['Isulat ang goal mo sa itaas ng pahina', 'Kaliwang bahagi: ilista ang lahat ng benepisyo at magandang resulta', 'Kanang bahagi: ilista ang lahat ng kailangan mong isuko']],
      ['callout', 'Ang panlilinlang ni Hyde dito', 'Gumagamit si Hyde ng "lahat o wala" na pag-iisip para magmukhang mas malaki ang kapalit kaysa sa totoo.']
    ] },
    'stage-prep': { tag: 'Stage 2', title: 'Ang Stage ng Paghahanda', body: [
      ['tags', ['Bago ang anumang pagkilos', '10 minuto araw-araw']],
      ['quote', 'Lahat gustong manalo. Hindi lahat gustong maghandang manalo.'],
      ['h', 'Ang 6-hakbang na plano araw-araw'],
      ['ul', ['<strong>1.</strong> Piliin ang goal mo', '<strong>2.</strong> Magtakda ng tiyak na petsa ng simula', '<strong>3.</strong> Gumawa ng to-do list na may maliliit na hakbang', '<strong>4.</strong> Isulat ang gantimpala katabi ng bawat hakbang', '<strong>5.</strong> I-ekis ang bawat hakbang kapag tapos na', '<strong>6.</strong> I-review ang progreso mo sa pagtatapos ng araw']],
      ['callout', 'Kailangan', 'Gamitin araw-araw ang visualization, Vitaminds at self-talk habang naghahanda — bago magsimula ang Pagkilos.']
    ] },
    'stage-action': { tag: 'Stage 3', title: 'Ang Stage ng Pagkilos', body: [
      ['tags', ['Kumilos', 'Gamitin ang mga tool mo']],
      ['p', 'Maligayang pagdating sa Pagkilos. Dapat natapos mo na ang Stage ng Pagpapasya at Paghahanda bago ka makarating dito.'],
      ['h', 'Ang ikot ng pagkilos'],
      ['ul', ['Gamitin ang to-do list mo araw-araw na may maliliit na hakbang', 'Mag-relax nang 1 minuto bago ang bawat hakbang', 'I-ekis ang bawat natapos na hakbang', 'Gantimpalaan ang sarili sa bawat natapos na hakbang', 'Mag-review sa pagtatapos ng araw']],
      ['callout', 'Mahalaga', 'Kapag nadapa ka, HUWAG mong pagalitan ang sarili mo. Isa sa mga panlilinlang ni Hyde ang pagmamaliit sa sarili.']
    ] },
    'stage-completion': { tag: 'Stage 4', title: 'Pagtatapos at Pagpapanatili', body: [
      ['tags', ['Pinakamahinang stage', 'Kamalayan · Saloobin · Pagkilos']],
      ['p', 'Ang galing ng nagawa mo. Ito ang pinakadelikadong sandali — ginagamit na ngayon ni Hyde ang tagumpay mo laban sa iyo.'],
      ['h', 'Ang 3 susi: Kamalayan · Saloobin · Kilos'],
      ['p', '<strong>Kamalayan:</strong> Manatiling alisto. Huwag hayaang bigyang-katwiran ni Hyde ang pagpapabaya.'],
      ['p', '<strong>Saloobin:</strong> Gamitin ang self-talk, visualization at Vitaminds para mapanatili ang momentum mo.'],
      ['p', '<strong>Kilos:</strong> Bantayan ang plano mo araw-araw. Gumagawa ka ba talaga, o iniisip mo lang gawin?'],
      ['callout', 'Kung nahihirapan ka rito', 'Halos laging ibig sabihin nito na kulang ang pagsisikap sa Pagpapasya at Paghahanda. Bumalik at gawin ulit iyon nang mas masinsinan.']
    ] }
  }
};
