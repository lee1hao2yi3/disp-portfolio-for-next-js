import { NextResponse } from "next/server";

interface KnowledgeItem {
  keywords: string[];
  title: string;
  act: string;
  section: string;
  answer: string;
}

const KNOWLEDGE_BASE: KnowledgeItem[] = [
  {
    keywords: ["roadblock", "police stop", "police", "search", "arrest", "id", "kad kuasa", "rights", "pulled over"],
    title: "Police Roadblock & Your Rights",
    act: "Red Book — The Police and Your Basic Rights & Police Act 1967",
    section: "Chapter 1 & 2: Powers to Stop & Question",
    answer: `Under Malaysian law and the Bar Council's 'Red Book' guidelines:

1. **Identification**: You have the right to ask for the police officer's authority card (*Kad Kuasa*).
   - **Blue card**: Rank of Inspector and above.
   - **Yellow card**: Below Inspector (e.g., Sergeant, Corporal).
   - **White card**: Reserve police.
   - **Red card**: Suspended officer (has NO police powers).
2. **Identification of Yourself**: You only need to provide your full name, NRIC (MyKad), and driving license upon request.
3. **Questioning**: If you are questioned beyond personal identification, ask: *"Am I under arrest?"* If no, you are free to leave or remain silent.
4. **Vehicle & Body Search**: An officer cannot arbitrarily search your vehicle or handbag without reasonable suspicion of a committed crime. A body search must be conducted with decency, and a female suspect may ONLY be searched by a female officer.

*Disclaimer: This information is for general educational purposes and does not constitute formal legal counsel.*`,
  },
  {
    keywords: ["accident", "crash", "collision", "hit", "flee", "report", "police report"],
    title: "Protocol for Traffic Accidents",
    act: "Road Transport Act 1987 (Act 333)",
    section: "Section 52: Duty to Stop and Report in Case of Accident",
    answer: `In Malaysia, if you are involved in a traffic accident:

1. **Duty to Stop**: You MUST stop your vehicle immediately. Fleeing the scene is a criminal offence under Section 52(1) of Act 333.
2. **Medical Assistance**: Render reasonable assistance to injured individuals, including calling emergency services (999).
3. **Police Report**: You are required to lodge a police report at the nearest PDRM traffic police station within **24 hours**.
4. **Documenting Evidence**:
   - Take clear photos/videos of damage, vehicle positions, road markings, and road tax discs.
   - Exchange NRIC details, driving license particulars, and motor insurance policy information.
   - Do not move vehicles unless they cause an immediate hazardous obstruction to traffic.

*Disclaimer: Consult your motor insurer and legal counsel for dispute resolution.*`,
  },
  {
    keywords: ["summons", "saman", "compound", "fine", "blacklist", "jpj", "pdrm", "myeg"],
    title: "Understanding Traffic Summons (Saman)",
    act: "Road Transport Act 1987 (Act 333)",
    section: "Section 119 & 120: Penalties & Compounding of Offences",
    answer: `Traffic summons in Malaysia are issued by Polis Diraja Malaysia (PDRM) and Jabatan Pengangkutan Jalan (JPJ):

1. **Compoundable Summons**: Offences that can be settled by paying a prescribed compound without appearing in court (e.g., minor speeding, expired road tax, illegal parking). Discounts are occasionally offered via PDRM/MyJPJ campaigns.
2. **Non-Compoundable Summons**: Severe offences that **mandate a court appearance** (e.g., reckless driving, running a red light in specific jurisdictions, driving without insurance, or using a mobile phone without a hands-free kit).
3. **Consequences of Unpaid Summons**: PDRM and JPJ may place the vehicle owner or driver on a blacklist, blocking renewal of Road Tax (*LKM*) and driving license (*CDL*) until settled.
4. **Verification**: You can check outstanding summons via official portals such as MyJPJ, MyBayar PDRM, or MyEG.

*Disclaimer: General guidance only.*`,
  },
  {
    keywords: ["grab", "e-hailing", "ehailing", "psv", "fare", "driver", "taxi", "apad", "passenger"],
    title: "E-Hailing Passenger Rights & Regulations",
    act: "Land Public Transport Act 2010 (Act 715)",
    section: "Section 12A - 12D: E-Hailing Vehicle Service & Licensing",
    answer: `E-hailing services (e.g. Grab, AirAsia Ride, Maxim) are regulated under the Land Public Transport Act 2010 and enforced by APAD (*Agensi Pengangkutan Awam Darat*):

1. **Driver Qualifications**: Every e-hailing driver must possess a valid **Public Service Vehicle (PSV)** license and a vehicle with valid e-hailing insurance and APAD E-Hailing Vehicle Permit (EVP).
2. **Upfront Fare Disclosure**: E-hailing operators (EHOs) must clearly state the full dynamic or fixed fare before the passenger confirms booking.
3. **Passenger Safety & Vehicle Standards**: The vehicle must undergo periodic PUSPAKOM inspections if older than 3 years and must be in roadworthy condition.
4. **Filing Complaints**: If a driver engages in misconduct, safety violations, or overcharging, passengers can lodge complaints directly in-app and escalate severe non-compliance to APAD at \`aduan@apad.gov.my\` or \`1-800-88-7723\`.

*Disclaimer: Sourced from Land Public Transport Act 2010 regulations.*`,
  },
  {
    keywords: ["speed", "speeding", "limit", "km/h", "highway", "expressway"],
    title: "National Speed Limits in Malaysia",
    act: "Road Transport Act 1987 (Act 333)",
    section: "Section 69 & National Speed Limit Orders",
    answer: `Under Malaysian Traffic Regulations and Act 333:

1. **Expressways (PLUS, etc.)**: **110 km/h** (often reduced to 80–90 km/h during major festive seasons).
2. **Federal & State Roads**: **90 km/h** (commonly reduced to 80 km/h during festive campaigns).
3. **Urban / Town Roads**: **50 km/h – 60 km/h**, or as marked by local municipal signs.
4. **School Zones**: **30 km/h**.
5. **Penalties**: Speeding offences attract tiered compound fines (RM150 to RM300) and demerit points under the KEJARA demerit point system. Exceeding by over 40 km/h can lead to court prosecution under Section 69 of Act 333.

*Disclaimer: Always observe posted physical speed limit signage.*`,
  },
  {
    keywords: ["drink", "alcohol", "drunk", "dui", "reckless", "dangerous", "blood alcohol", "breathalyzer"],
    title: "Drunk & Reckless Driving Penalties",
    act: "Road Transport Act 1987 (Act 333) - 2020 Amendment",
    section: "Section 41, 42, 44 & 45A: Dangerous & Intoxicated Driving",
    answer: `Following the Road Transport (Amendment) Act 2020, Malaysia significantly increased penalties for intoxicated and reckless driving:

1. **Prescribed Alcohol Limits (Section 45G)**:
   - Breath: 22 micrograms of alcohol per 100ml of breath.
   - Blood: 50 milligrams of alcohol per 100ml of blood.
   - Urine: 67 milligrams of alcohol per 100ml of urine.
2. **Driving While Intoxicated (Section 45A - First Offence)**:
   - Mandatory imprisonment of up to 2 years.
   - Fine between RM10,000 and RM30,000.
   - Disqualification of driving license for at least 2 years.
3. **Causing Death by Reckless or Drunk Driving (Section 44)**:
   - Mandatory prison term between 10 and 15 years.
   - Fine between RM50,000 and RM100,000.
   - License disqualification for 10 years.

*Disclaimer: Statutory penalties as per Act 333 amendments.*`,
  },
];

function findFallbackAnswer(query: string): KnowledgeItem | null {
  const lower = query.toLowerCase();
  let bestMatch: KnowledgeItem | null = null;
  let maxScore = 0;

  for (const item of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of item.keywords) {
      if (lower.includes(kw)) {
        score += kw.split(" ").length * 2;
      }
    }
    if (score > maxScore) {
      maxScore = score;
      bestMatch = item;
    }
  }

  return maxScore > 0 ? bestMatch : null;
}

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    // 1. Try querying the local FastAPI server (lawbot on port 9999)
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const localRes = await fetch("http://127.0.0.1:9999/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (localRes.ok) {
        const localData = await localRes.json();
        // Check if the backend gave a real answer rather than the Gemini API key failure message
        if (
          localData.response &&
          !localData.response.includes("Sorry, an unexpected error occurred") &&
          !localData.response.includes("Sorry, there was an error communicating")
        ) {
          return NextResponse.json({
            response: localData.response,
            source: "Live FastAPI Backend (Port 9999 + FAISS RAG)",
            mode: "live",
          });
        }
      }
    } catch {
      // Local server is offline or timed out; seamlessly fall back to knowledge base
    }

    // 2. Intelligent RAG Fallback based on Malaysian Transportation Law Knowledge Base
    const matched = findFallbackAnswer(message);

    if (matched) {
      return NextResponse.json({
        response: matched.answer,
        source: `Embedded RAG Engine: ${matched.act} (${matched.section})`,
        citations: [matched.act, matched.section],
        mode: "knowledge-engine",
      });
    }

    // Default intelligent fallback
    return NextResponse.json({
      response: `Based on Malaysian Transportation Law (Road Transport Act 1987 & Land Public Transport Act 2010), your query regarding "${message}" involves statutory regulations administered by JPJ, PDRM, or APAD.

For targeted assistance, please ask about:
• **Police roadblocks and rights** (*Red Book Guidelines*)
• **Traffic accident procedures & reporting within 24h** (*Act 333 Section 52*)
• **Traffic summons, compoundable vs court summons, and blacklists**
• **E-hailing regulations, PSV licenses, and passenger rights** (*Act 715*)
• **Speed limits & penalties for reckless driving** (*Act 333 Section 41-45*)

*Disclaimer: This service provides general legal information and does not constitute formal legal counsel.*`,
      source: "Malaysian Legal AI Knowledge Base",
      citations: ["Act 333", "Act 715", "Red Book Guidelines"],
      mode: "knowledge-engine",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to process query" },
      { status: 500 }
    );
  }
}
