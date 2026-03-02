// ─── Topic-based news with multi-country perspectives ───
// Each topic shows how the SAME event is reported differently across countries

export const newsTopics = [
  {
    id: 1,
    topic: "US-China Trade War Escalates with New Tariff Wave",
    category: "Geopolitics",
    date: "2026-03-03",
    divergenceScore: 87,
    biasSummary:
      "Western media frames new tariffs as a necessary defense against unfair trade practices and IP theft. Chinese state media portrays them as economic warfare and Western decline. India sees opportunity in the power vacuum. Russia uses the conflict to argue for de-dollarization.",
    perspectives: [
      {
        country: "USA",
        lat: 38.9072,
        lng: -77.0369,
        region: "Western Axis",
        headline: "White House Unveils Sweeping Tariffs to Counter Chinese Economic Aggression",
        summary:
          "The Biden administration announces 45% tariffs on Chinese semiconductors, EVs, and steel, citing national security and unfair subsidies. Business groups warn of consumer price spikes.",
        bias: "center-right",
        biasScore: 62,
        sources: [
          { name: "Reuters", url: "https://www.reuters.com" },
          { name: "Wall Street Journal", url: "https://www.wsj.com" },
          { name: "AP News", url: "https://apnews.com" },
        ],
      },
      {
        country: "China",
        lat: 39.9042,
        lng: 116.4074,
        region: "Eastern Axis",
        headline: "Beijing Condemns 'Economic Terrorism' as US Imposes Illegal Trade Barriers",
        summary:
          "State media denounces American tariffs as a desperate attempt by a declining empire to suppress China's peaceful rise. Retaliatory measures on US agricultural exports announced within hours.",
        bias: "state-controlled",
        biasScore: 90,
        sources: [
          { name: "Xinhua", url: "https://english.news.cn" },
          { name: "Global Times", url: "https://www.globaltimes.cn" },
        ],
      },
      {
        country: "India",
        lat: 28.6139,
        lng: 77.209,
        region: "Global South",
        headline: "India Positions as 'Third Option' as US-China Trade War Creates Manufacturing Void",
        summary:
          "Indian trade ministry signals readiness to absorb supply chain shifts. Analysts predict $40B in redirected FDI as companies seek alternatives to both Chinese and American markets.",
        bias: "nationalist",
        biasScore: 55,
        sources: [
          { name: "NDTV", url: "https://www.ndtv.com" },
          { name: "The Hindu", url: "https://www.thehindu.com" },
        ],
      },
      {
        country: "Russia",
        lat: 55.7558,
        lng: 37.6173,
        region: "Eastern Axis",
        headline: "US-China Rift Proves Dollar Hegemony is Crumbling, Says Russian Finance Ministry",
        summary:
          "Moscow argues the trade war accelerates the inevitable collapse of the dollar-based system. State media frames it as justification for the BRICS alternative payment network.",
        bias: "state-controlled",
        biasScore: 88,
        sources: [
          { name: "TASS", url: "https://tass.com" },
          { name: "RT", url: "https://www.rt.com" },
        ],
      },
    ],
  },
  {
    id: 2,
    topic: "Ukraine Peace Negotiations Stall Over Territory",
    category: "Conflict",
    date: "2026-03-03",
    divergenceScore: 95,
    biasSummary:
      "The widest narrative gap in current global news. Western outlets portray Ukraine as defending sovereignty against illegal invasion. Russian media frames it as a NATO proxy war. Middle Eastern coverage emphasizes Western double standards on occupation. India's press stays carefully neutral.",
    perspectives: [
      {
        country: "UK",
        lat: 51.5074,
        lng: -0.1278,
        region: "Western Axis",
        headline: "Zelenskyy Walks Out of Peace Talks as Russia Demands Recognition of Annexed Territories",
        summary:
          "Ukrainian president rejects 'capitulation disguised as negotiation' after Russian delegates insist on formal recognition of four occupied regions. UK pledges additional £2.5B in military aid.",
        bias: "center-left",
        biasScore: 38,
        sources: [
          { name: "BBC News", url: "https://www.bbc.com/news" },
          { name: "The Guardian", url: "https://www.theguardian.com" },
        ],
      },
      {
        country: "Russia",
        lat: 55.7558,
        lng: 37.6173,
        region: "Eastern Axis",
        headline: "Kyiv Regime Sabotages Peace Process Under Orders from Washington and London",
        summary:
          "The Ministry of Foreign Affairs states that Western handlers have instructed the Kyiv regime to reject Russia's 'generous and reasonable' proposals, proving NATO seeks to prolong conflict indefinitely.",
        bias: "state-controlled",
        biasScore: 95,
        sources: [
          { name: "TASS", url: "https://tass.com" },
          { name: "RIA Novosti", url: "https://ria.ru" },
        ],
      },
      {
        country: "Qatar",
        lat: 25.2854,
        lng: 51.531,
        region: "Middle East",
        headline: "Al Jazeera Analysis: Western Outrage Over Ukraine Exposes Double Standard on Occupation",
        summary:
          "Coverage draws direct parallels between Russian occupation of Ukrainian territory and decades-long Western-backed occupations elsewhere, questioning why one generates sanctions and the other receives arms deals.",
        bias: "center-left",
        biasScore: 35,
        sources: [
          { name: "Al Jazeera", url: "https://www.aljazeera.com" },
          { name: "Middle East Eye", url: "https://www.middleeasteye.net" },
        ],
      },
      {
        country: "India",
        lat: 28.6139,
        lng: 77.209,
        region: "Global South",
        headline: "India Reiterates Call for Diplomatic Solution as Peace Talks Collapse",
        summary:
          "New Delhi maintains its carefully balanced position, neither condemning Russia nor endorsing Western escalation. PM calls for 'dialogue over destruction' while quietly increasing Russian oil imports.",
        bias: "neutral",
        biasScore: 50,
        sources: [
          { name: "The Hindu", url: "https://www.thehindu.com" },
          { name: "NDTV", url: "https://www.ndtv.com" },
        ],
      },
    ],
  },
  {
    id: 3,
    topic: "Global Climate Summit: Carbon Tax Agreement Divides Nations",
    category: "Climate",
    date: "2026-03-02",
    divergenceScore: 72,
    biasSummary:
      "Developed nations frame the carbon tax as progress; developing nations call it economic imperialism. Brazil leverages its Amazon position. China agrees in principle while seeking exemptions for 'developing economy' status.",
    perspectives: [
      {
        country: "UK",
        lat: 51.5074,
        lng: -0.1278,
        region: "Western Axis",
        headline: "Historic Carbon Tax Framework Could Cut Emissions 40% by 2035, Scientists Say",
        summary:
          "European leaders celebrate breakthrough agreement as the most ambitious climate legislation since Paris. Critics note enforcement mechanisms remain vague and voluntary.",
        bias: "center",
        biasScore: 48,
        sources: [
          { name: "Financial Times", url: "https://www.ft.com" },
          { name: "BBC News", url: "https://www.bbc.com/news" },
        ],
      },
      {
        country: "Brazil",
        lat: -15.7801,
        lng: -47.9292,
        region: "Global South",
        headline: "Brazil Demands Amazon Preservation Payments Before Signing Any Carbon Tax Deal",
        summary:
          "President argues that nations which industrialized by burning fossil fuels for 200 years cannot now impose carbon costs on developing economies. Demands $50B annual Amazon preservation fund.",
        bias: "left-nationalist",
        biasScore: 30,
        sources: [
          { name: "Folha de S.Paulo", url: "https://www1.folha.uol.com.br" },
          { name: "Reuters", url: "https://www.reuters.com" },
        ],
      },
      {
        country: "China",
        lat: 39.9042,
        lng: 116.4074,
        region: "Eastern Axis",
        headline: "China Will Meet Climate Goals 'On Its Own Timeline,' Rejects Western Pressure",
        summary:
          "Beijing agrees to carbon reduction targets in principle but insists on a 15-year phase-in period, arguing that its 'developing economy' status entitles it to a different standard.",
        bias: "state-controlled",
        biasScore: 78,
        sources: [
          { name: "Xinhua", url: "https://english.news.cn" },
          { name: "SCMP", url: "https://www.scmp.com" },
        ],
      },
      {
        country: "South Africa",
        lat: -33.9249,
        lng: 18.4241,
        region: "Global South",
        headline: "African Union Calls Carbon Tax 'Climate Colonialism' Without Technology Transfer",
        summary:
          "South African delegation leads African bloc in demanding free access to green technology before any tax implementation. 'You cannot tax the poorest continent for the richest continent's sins.'",
        bias: "left",
        biasScore: 25,
        sources: [
          { name: "Daily Maverick", url: "https://www.dailymaverick.co.za" },
          { name: "Mail & Guardian", url: "https://mg.co.za" },
        ],
      },
    ],
  },
  {
    id: 4,
    topic: "Red Sea Shipping Crisis Disrupts Global Supply Chains",
    category: "Security",
    date: "2026-03-03",
    divergenceScore: 81,
    biasSummary:
      "Western and Japanese media focus on economic disruption and freedom of navigation. Middle Eastern coverage emphasizes root causes and Western military escalation as counterproductive. South Korean press worries about semiconductor supply chain impacts.",
    perspectives: [
      {
        country: "USA",
        lat: 38.9072,
        lng: -77.0369,
        region: "Western Axis",
        headline: "Pentagon Deploys Additional Carrier Group as Red Sea Attacks Threaten Global Commerce",
        summary:
          "The US Navy announces expanded operations to protect international shipping lanes. Defense Secretary warns that attacks on merchant vessels will be met with 'overwhelming force.'",
        bias: "center-right",
        biasScore: 65,
        sources: [
          { name: "AP News", url: "https://apnews.com" },
          { name: "CNN", url: "https://www.cnn.com" },
        ],
      },
      {
        country: "Qatar",
        lat: 25.2854,
        lng: 51.531,
        region: "Middle East",
        headline: "Red Sea Escalation: Western Military Buildup Risks Wider Regional War, Analysts Warn",
        summary:
          "Al Jazeera analysis argues that the US naval response addresses symptoms, not causes. Regional experts warn that military escalation could trigger a chain reaction across multiple conflict zones.",
        bias: "center-left",
        biasScore: 32,
        sources: [
          { name: "Al Jazeera", url: "https://www.aljazeera.com" },
          { name: "Al Arabiya", url: "https://english.alarabiya.net" },
        ],
      },
      {
        country: "Japan",
        lat: 35.6762,
        lng: 139.6503,
        region: "Wildcard",
        headline: "Tokyo Activates Emergency Supply Chain Protocols as Red Sea Detour Adds 3 Weeks to Shipping",
        summary:
          "Japanese manufacturers scramble to reroute critical component shipments via the Cape of Good Hope. Toyota and Sony warn of Q2 production delays. Government stockpile release authorized.",
        bias: "center",
        biasScore: 50,
        sources: [
          { name: "NHK World", url: "https://www3.nhk.or.jp/nhkworld" },
          { name: "Nikkei Asia", url: "https://asia.nikkei.com" },
        ],
      },
      {
        country: "South Korea",
        lat: 37.5665,
        lng: 126.978,
        region: "Wildcard",
        headline: "Semiconductor Exports at Risk: Samsung and SK Hynix Face Critical Shipping Delays",
        summary:
          "South Korean chipmakers warn that Red Sea disruptions threaten to delay $18B in semiconductor shipments to European data centers. Government considers emergency air freight subsidies.",
        bias: "center",
        biasScore: 48,
        sources: [
          { name: "Korea Herald", url: "https://www.koreaherald.com" },
          { name: "Yonhap News", url: "https://en.yna.co.kr" },
        ],
      },
    ],
  },
  {
    id: 5,
    topic: "Sudan Civil War: The World's Forgotten Humanitarian Catastrophe",
    category: "Humanitarian",
    date: "2026-03-02",
    divergenceScore: 43,
    biasSummary:
      "The lowest divergence score reflects not disagreement, but absence. Most Western outlets barely cover the crisis. When they do, framing aligns with UN/humanitarian narratives. African media provides the most detailed and critical coverage. This story tests whether TWRN can surface what the mainstream ignores.",
    perspectives: [
      {
        country: "South Africa",
        lat: -33.9249,
        lng: 18.4241,
        region: "Global South",
        headline: "8 Million Displaced, Near-Total Media Blackout: Sudan's War is the World's Shame",
        summary:
          "African Union envoy calls for emergency intervention as famine conditions are confirmed in five states. South African journalists document atrocities that international media has largely ignored for months.",
        bias: "center-left",
        biasScore: 35,
        sources: [
          { name: "Daily Maverick", url: "https://www.dailymaverick.co.za" },
          { name: "Mail & Guardian", url: "https://mg.co.za" },
        ],
      },
      {
        country: "Qatar",
        lat: 25.2854,
        lng: 51.531,
        region: "Middle East",
        headline: "Al Jazeera Investigation: Foreign Arms Fueling Both Sides of Sudan's Devastating War",
        summary:
          "Investigative report traces weapons shipments from multiple international actors to both the SAF and RSF, revealing how geopolitical interests are prolonging a conflict at the cost of civilian lives.",
        bias: "center",
        biasScore: 42,
        sources: [
          { name: "Al Jazeera", url: "https://www.aljazeera.com" },
          { name: "Middle East Eye", url: "https://www.middleeasteye.net" },
        ],
      },
      {
        country: "UK",
        lat: 51.5074,
        lng: -0.1278,
        region: "Western Axis",
        headline: "UN Warns of 'Catastrophic' Famine in Sudan as International Attention Remains Elsewhere",
        summary:
          "A brief 400-word article buried on page 12 reports UN warnings about Sudan's humanitarian crisis, noting that international donor pledges remain at just 15% of the requested $4.1 billion.",
        bias: "center",
        biasScore: 45,
        sources: [
          { name: "BBC News", url: "https://www.bbc.com/news" },
          { name: "The Guardian", url: "https://www.theguardian.com" },
        ],
      },
    ],
  },
  {
    id: 6,
    topic: "AI Regulation Race: Who Controls the Future of Intelligence?",
    category: "Technology",
    date: "2026-03-03",
    divergenceScore: 68,
    biasSummary:
      "The US frames AI regulation as a threat to innovation. The EU positions itself as the global standard-setter. China quietly builds state-controlled AI while publicly agreeing to safety norms. Japan and South Korea focus on competitiveness anxieties.",
    perspectives: [
      {
        country: "USA",
        lat: 38.9072,
        lng: -77.0369,
        region: "Western Axis",
        headline: "Silicon Valley Pushes Back Against 'Innovation-Killing' AI Safety Regulations",
        summary:
          "Tech industry lobbying intensifies as Congress debates the AI Accountability Act. OpenAI, Google, and Meta argue that over-regulation will hand AI leadership to China. Consumer advocates counter that safeguards are essential.",
        bias: "center-right",
        biasScore: 60,
        sources: [
          { name: "Bloomberg", url: "https://www.bloomberg.com" },
          { name: "The Verge", url: "https://www.theverge.com" },
        ],
      },
      {
        country: "China",
        lat: 39.9042,
        lng: 116.4074,
        region: "Eastern Axis",
        headline: "China Announces 'AI for National Rejuvenation' Framework with Strict Content Controls",
        summary:
          "Beijing releases comprehensive AI governance rules requiring all models to align with 'socialist core values.' International observers note the framework prioritizes state control over safety.",
        bias: "state-controlled",
        biasScore: 85,
        sources: [
          { name: "Xinhua", url: "https://english.news.cn" },
          { name: "SCMP", url: "https://www.scmp.com" },
        ],
      },
      {
        country: "Japan",
        lat: 35.6762,
        lng: 139.6503,
        region: "Wildcard",
        headline: "Japan Falls Behind in AI Race, Launches Emergency ¥5 Trillion Research Fund",
        summary:
          "METI warns that Japan risks permanent AI irrelevance without massive investment. New fund targets foundational model development and aims to create 'AI Special Economic Zones' with relaxed data restrictions.",
        bias: "center",
        biasScore: 50,
        sources: [
          { name: "Japan Times", url: "https://www.japantimes.co.jp" },
          { name: "Nikkei Asia", url: "https://asia.nikkei.com" },
        ],
      },
      {
        country: "UK",
        lat: 51.5074,
        lng: -0.1278,
        region: "Western Axis",
        headline: "UK Positions as 'AI Safety Capital' with New Bletchley Park Research Institute",
        summary:
          "Britain bets on becoming the global hub for AI safety research, launching a permanent institute at the historic Bletchley Park. PM argues Britain can be both pro-innovation and pro-safety.",
        bias: "center",
        biasScore: 48,
        sources: [
          { name: "Financial Times", url: "https://www.ft.com" },
          { name: "BBC News", url: "https://www.bbc.com/news" },
        ],
      },
    ],
  },
];

// ─── Helper: flatten all perspectives into globe markers ───
export function getAllMarkers(topics) {
  const markers = [];
  topics.forEach((topic) => {
    topic.perspectives.forEach((p) => {
      markers.push({
        id: `${topic.id}-${p.country}`,
        topicId: topic.id,
        lat: p.lat,
        lng: p.lng,
        country: p.country,
        topic: topic.topic,
      });
    });
  });
  return markers;
}

// ─── Helper: get yesterday's topics ───
export function getYesterdayTopics(topics) {
  return topics.filter((t) => t.date === "2026-03-02");
}
