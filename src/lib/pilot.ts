import type { Locale } from "./i18n/locale";

export const PILOT_PATH = "/pilot/";

// External retention benchmark after matched air exposure:
// https://www.jingjinji.cn/xwzx/ywbb/4fdbb9010ad04a67aed849c4e8acc06d.htm
const en = {
  nav: "Pilot",
  name: "Formulation pilot",
  title: "Choose what\nto test next.",
  lead: "We shortlist formulations by simulation. Your lab tests them. Together we choose the next round.",
  contact: "Discuss a pilot",
  illustration: "Concept illustration",
  story: "How one round shapes the next",
  opening:
    "There are more possible formulations than your lab can test in one batch. We start with the decision those first samples need to help you make.",
  rounds: [
    {
      stage: "Before the first batch",
      title: "Start with the formulation you use today",
      body: "Together we choose a reference your lab can reproduce, the property you want to improve and the limits a new formulation must meet. We agree on the test conditions and what improvement would justify changing the formulation.",
    },
    {
      stage: "Round one",
      title: "Give each sample a reason to be tested",
      body: "We simulate candidates and rank them against your targets. Some earn a place because they look promising. We also pick candidates where a measurement could settle an uncertain prediction. Your lab prepares those formulations and tests them alongside the reference under the same conditions.",
    },
    {
      stage: "Reading the results",
      title: "Look closely at the surprises",
      body: "Suppose the highest-ranked candidate improves the target property but becomes difficult to process. We record both observations. Together we match predictions to measurements under the same conditions and look for compositions the model overrated or overlooked. We use those results to update the model and score the untested candidates again.",
    },
    {
      stage: "Round two and beyond",
      title: "Change the shortlist",
      body: "If a lower-ranked candidate performs well within the process limits, we test nearby formulations in the next batch. If repeat measurements disagree, we use a test slot to resolve that discrepancy first. After each batch, your team sees what moved up or down the list and which measurement changed our recommendation.",
    },
    {
      stage: "Pilot decision",
      title: "Check the gain in your process",
      body: "Your team retests the leading candidate against the reference under its intended processing conditions. We review what held up and what remains uncertain, then decide together whether to start a paid project, change direction or close the pilot.",
    },
  ],
  experience: "Our formulation work",
  fields: "Solid polyelectrolytes and fine chemicals",
  benchmark: "Published industry reference",
  measure: "relative gain in conductivity retention",
  benchmarkStory:
    "In the published electrolyte work, each round screened for conductivity and stability in air. Lab measurements recalibrated the predictions for the next batch. Later selections reached beyond the usual composition range. The measured gain was in conductivity retained after exposure.",
  comparison:
    "Sulfide solid electrolytes retained about 85% of their ionic conductivity, up from 62%, after four hours in air at a dew point of −50 °C.",
};

export const PILOT_COPY = {
  en,
  zh: {
    nav: "试点",
    name: "配方研发试点",
    title: "下一轮，\n测哪些配方？",
    lead: "我们用模拟筛选配方，你的实验室做验证，再一起决定下一轮测什么。",
    contact: "洽谈试点",
    illustration: "概念示意图",
    story: "一轮实验怎样改变下一轮？",
    opening:
      "可选的配方很多，实验室一轮能测的样品有限。挑选第一批之前，我们先和你们商量，这次测量要帮团队做哪个决定。",
    rounds: [
      {
        stage: "试点开始前",
        title: "从你们正在用的配方出发",
        body: "先选一个实验室能稳定复现的现用配方作对照。我们和你们一起定下想改善的性质、必须满足的工艺约束和测试条件，也先约好，改善到什么程度才值得换配方。",
      },
      {
        stage: "第一轮",
        title: "每个入选样品都有一个要回答的问题",
        body: "我们用模拟预测候选配方的性能，按目标排序。首批名额一部分给最有希望的候选，另一部分留给模型拿不准、一次实测就可能改变排序的配方。你们的实验室制样，把候选和对照放在相同条件下测试。",
      },
      {
        stage: "拿到第一批实测后",
        title: "预测落空的地方，往往最值得看",
        body: "假设排在首位的配方确实改善了目标性能，加工时却很不稳定。这两项观察都要保留。双方把同一条件下的预测和实测逐一对照，找出模型高估或低估了哪些组成，再用这批结果校正模型，给还没测的候选重新打分。",
      },
      {
        stage: "第二轮及以后",
        title: "用实测结果重排下一批候选",
        body: "如果原本排名靠后的候选实测表现好、加工也稳定，下一批就围绕它调整组成，检验优势能否复现。如果同一配方的两次测量相互矛盾，就先留一个名额复测。每轮结束，你们都能看到哪些候选上升或退出，以及哪项测量改变了推荐。",
      },
      {
        stage: "试点收尾",
        title: "回到你们的实际工艺复核",
        body: "你们按实际使用条件，把最有希望的候选和现用配方再测一次。我们一起确认哪些改善能够复现、哪些问题仍未解决，再决定是否进入付费项目、换一个方向验证，或结束试点。",
      },
    ],
    experience: "我们做过的方向",
    fields: "固态聚电解质与精细化学品",
    benchmark: "公开行业参考",
    measure: "离子电导率保持率相对提升",
    benchmarkStory:
      "这项公开的电解质研究每轮同时筛选电导率和空气稳定性。实验室的测量用于校正下一批预测，后来筛出的候选中，有些超出了以往常用的组成范围。最终测到的提升体现在空气暴露后的电导率保持率上。",
    comparison:
      "硫化物固态电解质在露点 −50 °C 的空气中暴露 4 小时后，离子电导率保持率从约 62% 提高到约 85%。",
  },
  sv: {
    nav: "Pilot",
    name: "Pilotprojekt för formuleringar",
    title: "Vad vill ni\ntesta härnäst?",
    lead: "Vi väljer ut formuleringar med simulering. Ni testar dem i labbet. Tillsammans väljer vi nästa omgång.",
    contact: "Diskutera ett pilotprojekt",
    illustration: "Konceptbild",
    story: "Hur en testomgång styr nästa",
    opening:
      "Det finns många möjliga formuleringar, men labbet hinner bara testa ett fåtal. Därför börjar vi med det beslut som den första omgången ska hjälpa er att fatta.",
    rounds: [
      {
        stage: "Före första omgången",
        title: "Börja med formuleringen ni använder i dag",
        body: "Vi väljer tillsammans en referens som ert labb kan reproducera, en egenskap att förbättra och de processkrav som måste uppfyllas. Vi kommer också överens om testförhållanden och hur stor förbättring som skulle motivera ett byte.",
      },
      {
        stage: "Första omgången",
        title: "Låt varje prov besvara en fråga",
        body: "Vi simulerar och rangordnar kandidaterna utifrån era mål. Några väljs för att de verkar lovande. Andra väljs för att en mätning kan avgöra om modellen har rangordnat dem rätt. Ert labb framställer proverna och testar dem tillsammans med referensen under samma förhållanden.",
      },
      {
        stage: "När mätningarna är klara",
        title: "Undersök det oväntade",
        body: "Anta att den högst rankade formuleringen förbättrar målegenskapen men är svår att bearbeta. Vi tar vara på båda observationerna. Tillsammans jämför vi förutsägelser med mätningar under samma förhållanden och ser vilka sammansättningar modellen över- eller underskattade. Sedan uppdaterar vi modellen och bedömer de oprövade kandidaterna igen.",
      },
      {
        stage: "Andra och följande omgångar",
        title: "Låt resultaten ändra urvalet",
        body: "Om en lägre rankad kandidat fungerar bra inom processens ramar testar vi närliggande sammansättningar i nästa omgång. Om upprepade mätningar ger olika svar gör vi först ett omprov. Efter varje omgång ser ni vilka kandidater som har bytt plats och vilken mätning som ändrade vår rekommendation.",
      },
      {
        stage: "Beslut efter piloten",
        title: "Kontrollera förbättringen i er process",
        body: "Ni testar den mest lovande kandidaten mot referensen under de avsedda processförhållandena. Vi går tillsammans igenom vilka förbättringar som gick att upprepa och vad som återstår att undersöka. Sedan beslutar vi om ett betalt projekt, en ny inriktning eller att avsluta piloten.",
      },
    ],
    experience: "Våra forskningsområden",
    fields: "Fasta polyelektrolyter och finkemikalier",
    benchmark: "Publicerat branschresultat",
    measure: "relativ ökning av bibehållen jonkonduktivitet",
    benchmarkStory:
      "I det publicerade arbetet med elektrolyter vägdes både konduktivitet och luftstabilitet in i varje omgång. Mätningarna användes för att kalibrera modellen inför nästa urval. Bland de senare kandidaterna fanns sammansättningar utanför det tidigare använda intervallet. Förbättringen gällde bibehållen jonkonduktivitet efter exponering för luft.",
    comparison:
      "Fasta sulfidelektrolyter behöll cirka 85 % av sin jonkonduktivitet, jämfört med 62 % för referensen, efter fyra timmar i luft vid en daggpunkt på −50 °C.",
  },
} satisfies Record<Locale, typeof en>;
