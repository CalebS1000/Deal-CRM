import { useState, useEffect, useReducer, useRef } from "react";
import * as d3 from "d3";

const initialState = {
  contacts: [
    { id: "c1", name: "John Mercer", title: "Managing Director", company: "Piper Sandler", category: "Deal Broker", industry: "Investment Banking", email: "jmercer@pipersandler.com", phone: "612-555-0101", linkedin: "https://linkedin.com/in/johnmercer", location: "Minneapolis, MN", notes: "Strong LMM deal flow in industrials", connectedVia: "Carlson MBA network", followUpDays: 30, lastContact: "2026-03-15", tags: ["banker", "industrials"], interactions: [{ date: "2026-03-15", type: "Meeting", summary: "Discussed MFE deal and pipeline" }] },
    { id: "c2", name: "Sarah Chen", title: "Partner", company: "Fredrikson & Byron", category: "Attorney", industry: "Legal", email: "schen@fredlaw.com", phone: "612-555-0202", linkedin: "https://linkedin.com/in/sarahchen", location: "Minneapolis, MN", notes: "M&A counsel, worked on Klesk deal", connectedVia: "Klesk transaction", followUpDays: 90, lastContact: "2026-02-20", tags: ["legal", "m&a"], interactions: [{ date: "2026-02-20", type: "Call", summary: "LOI review for potential deal" }] },
    { id: "c3", name: "Mike Torres", title: "VP Operations", company: "Apex Manufacturing", category: "Potential Operator", industry: "Manufacturing", email: "mtorres@apexmfg.com", phone: "952-555-0303", linkedin: "https://linkedin.com/in/miketorres", location: "Bloomington, MN", notes: "20yr ops experience, lean manufacturing expert", connectedVia: "CVAN event", followUpDays: 60, lastContact: "2026-01-10", tags: ["operator", "manufacturing", "lean"], interactions: [] },
    { id: "c4", name: "Lisa Park", title: "Senior VP", company: "Twin City Capital", category: "LP / Co-Investor", industry: "Private Equity", email: "lpark@tccap.com", phone: "612-555-0404", linkedin: "https://linkedin.com/in/lisapark", location: "St. Paul, MN", notes: "Interested in co-invest opportunities $5-15M equity checks", connectedVia: "Ryan introduction", followUpDays: 30, lastContact: "2026-03-28", tags: ["lp", "co-invest"], interactions: [{ date: "2026-03-28", type: "Email", summary: "Sent Verilux deal summary" }] },
    { id: "c5", name: "Dave Kowalski", title: "CEO", company: "Midwest Fire Equipment", category: "Management Team", industry: "Fire Apparatus Manufacturing", email: "dkowalski@mwfire.com", phone: "507-555-0505", linkedin: "https://linkedin.com/in/davekowalski", location: "Luverne, MN", notes: "Founder, looking to transition", connectedVia: "Deal sourcing", followUpDays: null, lastContact: "2026-04-01", tags: ["management", "fire-apparatus", "founder"], interactions: [{ date: "2026-04-01", type: "Meeting", summary: "Site visit and management presentation" }] },
    { id: "c6", name: "Rachel Nguyen", title: "Dir. of Engineering", company: "Northern Fab Works", category: "Potential Operator", industry: "Metal Fabrication", email: "rnguyen@northernfab.com", phone: "651-555-0606", linkedin: "https://linkedin.com/in/rachelnguyen", location: "Duluth, MN", notes: "15yr metal fab, automation implementation lead", connectedVia: "CVAN event", followUpDays: 60, lastContact: "2025-12-05", tags: ["operator", "manufacturing", "automation", "fabrication"], interactions: [] },
    { id: "c7", name: "Tom Bradley", title: "Managing Partner", company: "Norwest Mezzanine", category: "Lender", industry: "Private Credit", email: "tbradley@norwestmezz.com", phone: "612-555-0707", linkedin: "https://linkedin.com/in/tombradley", location: "Minneapolis, MN", notes: "Mezz provider, $3-10M tickets", connectedVia: "Paul introduction", followUpDays: 90, lastContact: "2026-02-10", tags: ["lender", "mezzanine"], interactions: [{ date: "2026-02-10", type: "Call", summary: "Discussed MFE capital structure" }] },
  ],
  deals: [
    { id: "d1", name: "Midwest Fire Equipment", stage: "LOI Accepted", industry: "Fire Apparatus Manufacturing", type: "platform", company: { type: "Specialty Manufacturer", entityType: "LLC", location: "Luverne, MN", sqft: "85,000 sf / 12 ac", leasedOwned: "Owned", employees: 145, union: "No", capacity: "75%", certifications: "ISO 9001, NFPA", environmental: "Clean", dateFounded: "1992", ownership: "Founder", fullMgmtTeam: "Yes", mgmtStaying: "Partial", rdEngineering: "In-house", accounting: "Reviewed (unaudited)", salesMarketing: "Direct + dealer", erpSystem: "JobBOSS", website: "midwestfire.com", reasonForSale: "Founder retirement" }, overview: "Specialty fire apparatus manufacturer serving municipal/industrial markets. Custom-built vehicles, strong brand loyalty, recurring replacement cycles.", financials: { sales: [18.2, 20.1, 22.5, 24.8, 26.3, 27.1, 28.5], ebitda: [2.8, 3.2, 3.8, 4.1, 4.3, 4.5, 4.8], years: [2019, 2020, 2021, 2022, 2023, "TTM", "Proj"], capex: [0.8, 0.9, 1.0, 1.1, 1.2, 1.2, 1.3], addbacks: [0.3, 0.4, 0.5, 0.4, 0.3, 0.3, 0.2] }, customerConcentration: { top1: "8%", top3: "18%", top5: "25%", top10: "38%" }, broker: { name: "John Mercer", firm: "Piper Sandler", contactId: "c1" }, packageReceived: "2026-01-15", ioiDueDate: "2026-02-15", purchasePrice: { askingPrice: 42, indicativeEV: 39, evEbitda: 8.1 }, capitalStructure: { seniorDebt: 23.4, mezzDebt: 0, equityRequired: 15.6, debtToEbitda: "4.9x" }, dealTeam: { sellSideAttorney: "TBD", sellSideCPA: "Baker Tilly", buySideAttorney: "c2", qoeProvider: "Grant Thornton", lender: "BMO Harris" }, aiReview: { opportunities: ["Strong brand loyalty — high switching costs in niche market", "Founder transition creates operational improvement runway", "Municipal budgets stable — recession resistant revenue", "Automation opportunity in fab process (Duco thesis fit)", "Dealer network expansion into adjacent states"], risks: ["Upper Midwest geographic concentration", "Key-man risk with founder tribal knowledge", "Unaudited financials — thorough QoE required", "Union-free status may shift with scale", "Steel/aluminum cost volatility"], passKillReasons: [], verdict: "Proceed — Strong Duco thesis fit" }, contacts: ["c1", "c2", "c5", "c7"], createdAt: "2026-01-15" },
    { id: "d2", name: "Cyclonaire Corp", stage: "CIM Reviewed", industry: "Pneumatic Conveying", type: "platform", company: { type: "Industrial Equipment", entityType: "S-Corp", location: "York, NE", employees: 65, dateFounded: "1978", reasonForSale: "Owner retirement" }, overview: "Pneumatic conveying systems for dry bulk materials. Serves ag, chemical, food processing.", financials: { sales: [8.1, 8.5, 9.2, 10.1, 10.8, 11.2, 12.0], ebitda: [1.2, 1.3, 1.5, 1.7, 1.8, 1.9, 2.1], years: [2019, 2020, 2021, 2022, 2023, "TTM", "Proj"], capex: [0.3, 0.3, 0.4, 0.4, 0.4, 0.5, 0.5], addbacks: [0.2, 0.2, 0.3, 0.2, 0.2, 0.2, 0.1] }, customerConcentration: { top1: "12%", top3: "28%", top5: "40%", top10: "55%" }, broker: { name: "TBD", firm: "Generational Equity" }, purchasePrice: { askingPrice: 18, indicativeEV: 15, evEbitda: 7.9 }, capitalStructure: {}, dealTeam: {}, aiReview: { opportunities: ["Niche industrial, limited competition", "Recurring aftermarket parts"], risks: ["Small scale limits financing", "Geographic concentration"], passKillReasons: [], verdict: "Evaluate further" }, contacts: [], createdAt: "2026-03-01" },
    { id: "d3", name: "Precision Aero Components", stage: "CIM Reviewed", industry: "Aerospace CNC Machining", type: "add-on", parentCompany: "Klesk", company: { type: "CNC Machining", location: "Wichita, KS" }, overview: "Adds CNC machining capability to complement Klesk's stamping. Same A&D customer base, cross-sell opportunity.", financials: { sales: [12.5], ebitda: [2.1], years: ["TTM"], capex: [], addbacks: [] }, customerConcentration: {}, broker: {}, purchasePrice: { askingPrice: 16, indicativeEV: null, evEbitda: 7.6 }, capitalStructure: {}, dealTeam: {}, aiReview: { opportunities: ["Cross-sell to Klesk customer base", "CNC + stamping = broader capability set"], risks: ["Geographic distance from Klesk HQ", "Integration complexity"], passKillReasons: [], verdict: "Evaluating" }, contacts: ["c1"], createdAt: "2026-03-15" },
    { id: "d4", name: "Dakota Tool & Die", stage: "Sourced", industry: "Precision Tool & Die", type: "add-on", parentCompany: "Klesk", company: { type: "Tool & Die", location: "Sioux Falls, SD" }, overview: "Owner approaching retirement. Would add tooling capability in-house and reduce lead times for Klesk.", financials: { sales: [5.5], ebitda: [1.0], years: ["TTM"], capex: [], addbacks: [] }, customerConcentration: {}, broker: {}, purchasePrice: { askingPrice: null, indicativeEV: null }, capitalStructure: {}, dealTeam: {}, aiReview: { opportunities: ["In-house tooling reduces lead times", "Founder retirement = motivated seller"], risks: ["Small scale", "Key-man risk"], passKillReasons: [], verdict: "Watching" }, contacts: [], createdAt: "2026-02-01" },
    { id: "d5", name: "BrandWorks Direct", stage: "CIM Reviewed", industry: "Custom Branded Merchandise", type: "add-on", parentCompany: "Top Promotions", company: { type: "Promotional Products", location: "Milwaukee, WI" }, overview: "Geographic expansion into Wisconsin for Top Promotions. Enterprise accounts overlap — immediate cross-sell.", financials: { sales: [6.2], ebitda: [0.9], years: ["TTM"], capex: [], addbacks: [] }, customerConcentration: {}, broker: {}, purchasePrice: { askingPrice: 6.5, indicativeEV: null, evEbitda: 7.2 }, capitalStructure: {}, dealTeam: {}, aiReview: { opportunities: ["Wisconsin market entry", "Enterprise account overlap"], risks: ["Margin compression in commodity items"], passKillReasons: [], verdict: "Evaluating" }, contacts: [], createdAt: "2026-03-20" },
    { id: "d6", name: "Hawkeye Industrial Services", stage: "LOI Submitted", industry: "Industrial Maintenance", type: "add-on", parentCompany: "Shamrock Group", company: { type: "Industrial Services", location: "Des Moines, IA" }, overview: "Iowa market entry for Shamrock. Overlapping service lines, shared fleet infrastructure. $400K synergies identified.", financials: { sales: [9.0], ebitda: [1.5], years: ["TTM"], capex: [], addbacks: [] }, customerConcentration: {}, broker: {}, purchasePrice: { askingPrice: 11, indicativeEV: null, evEbitda: 7.3 }, capitalStructure: {}, dealTeam: {}, aiReview: { opportunities: ["Iowa expansion", "$400K identified synergies", "Shared fleet"], risks: ["Integration execution", "Key employee retention"], passKillReasons: [], verdict: "Proceed" }, contacts: ["c7"], createdAt: "2026-03-10" },
    { id: "d7", name: "Badger Mechanical", stage: "Sourced", industry: "Commercial HVAC & Mechanical", type: "add-on", parentCompany: "Shamrock Group", company: { type: "Mechanical Services", location: "Madison, WI" }, overview: "Wisconsin expansion for Shamrock. Adjacent service offering. Owner is 62, no succession plan.", financials: { sales: [14.0], ebitda: [2.2], years: ["TTM"], capex: [], addbacks: [] }, customerConcentration: {}, broker: {}, purchasePrice: { askingPrice: null, indicativeEV: null }, capitalStructure: {}, dealTeam: {}, aiReview: { opportunities: ["Wisconsin market", "Adjacent services", "Motivated seller"], risks: ["Large relative to Shamrock", "Different trade skillset"], passKillReasons: [], verdict: "Watching" }, contacts: [], createdAt: "2026-02-15" },
    { id: "d8", name: "Midwest Plating & Finishing", stage: "Lost", industry: "Metal Finishing / Plating", type: "add-on", parentCompany: "Klesk", company: { type: "Metal Finishing", location: "Rockford, IL" }, overview: "Vertical integration of plating services for Klesk. Would reduce outsourcing costs 15-20%.", financials: { sales: [8.0], ebitda: [1.4], years: ["TTM"], capex: [], addbacks: [] }, customerConcentration: {}, broker: {}, purchasePrice: { askingPrice: 10, indicativeEV: null, evEbitda: 7.1 }, capitalStructure: {}, dealTeam: {}, aiReview: { opportunities: ["Vertical integration", "Cost reduction 15-20%"], risks: ["Environmental liability", "Legacy PFAS contamination"], passKillReasons: ["Environmental liability — legacy PFAS contamination discovered in Phase I ESA"], verdict: "Pass" }, contacts: [], createdAt: "2026-01-20", passReason: "Environmental liability — legacy PFAS contamination discovered in Phase I ESA", passDate: "2026-03-05", previousStage: "CIM Reviewed" },
    { id: "d9", name: "Northern Coatings Inc", stage: "Lost", industry: "Industrial Powder Coating", type: "platform", company: { type: "Powder Coating", location: "Fargo, ND" }, overview: "Regional powder coating operation. Lost to competing bidder.", financials: { sales: [11.5], ebitda: [2.0], years: ["TTM"], capex: [], addbacks: [] }, customerConcentration: {}, broker: { name: "Prairie Capital", firm: "Prairie Capital Advisors" }, purchasePrice: { askingPrice: 16, indicativeEV: 14, evEbitda: 7.0 }, capitalStructure: {}, dealTeam: {}, aiReview: { opportunities: ["Good margins", "Midwest footprint"], risks: ["Competing bidder"], passKillReasons: ["Lost to competing bidder — strategic buyer paid 9.5x"], verdict: "Lost" }, contacts: [], createdAt: "2025-11-01", passReason: "Lost to competing bidder — strategic buyer paid 9.5x EBITDA", passDate: "2026-01-15", previousStage: "LOI Submitted" },
  ],
  pipelineStages: ["Sourced", "NDA Signed", "CIM Reviewed", "LOI Submitted", "LOI Accepted", "Due Diligence", "Closed", "Lost"],
  contactCategories: ["Deal Broker", "Attorney", "Accountant", "Lender", "LP / Co-Investor", "Operating Advisor", "Board Member", "Management Team", "Potential Operator", "Service Provider", "Other"],
  portfolio: [
    { id: "p1", name: "Klesk", industry: "Aerospace/Defense Precision Metal Stamping", location: "Minneapolis, MN", acquired: "2023-06-15", purchasePrice: 28.5, equityInvested: 12.2, entryMultiple: 7.2, currentDebt: 14.8, currentCash: 2.1, board: ["Caleb Schmidt", "Ryan (Duco)", "Paul (Duco)", "Jim Hartley (Independent)"], mgmt: ["Steve Olsen (CEO)", "Karen Wu (CFO)", "Mark Davis (VP Ops)"], nextBoardMeeting: "2026-04-25", initiatives: ["NADCAP recertification — on track for Q2", "Automation cell #3 install — 60% complete", "New A&D contract pipeline — 3 RFQs pending"], risks: ["Single-site risk", "Key customer DoD contract renewal Q3"],
      capTable: [
        { investor: "Duco Capital GP", type: "GP", commitment: 2.0, ownership: 16.4, prefReturn: 0, contactId: null },
        { investor: "Lisa Park — Twin City Capital", type: "LP", commitment: 3.5, ownership: 28.7, prefReturn: 8, contactId: "c4" },
        { investor: "Northland Family Office", type: "LP", commitment: 2.5, ownership: 20.5, prefReturn: 8, contactId: null },
        { investor: "Jim Hartley", type: "LP", commitment: 1.5, ownership: 12.3, prefReturn: 8, contactId: null },
        { investor: "Management Rollover", type: "Rollover", commitment: 1.2, ownership: 9.8, prefReturn: 8, contactId: null },
        { investor: "Steve Olsen (CEO)", type: "Incentive", commitment: 0, ownership: 7.5, prefReturn: 0, contactId: null },
        { investor: "Karen Wu (CFO)", type: "Incentive", commitment: 0, ownership: 3.0, prefReturn: 0, contactId: null },
        { investor: "Mark Davis (VP Ops)", type: "Incentive", commitment: 0, ownership: 1.8, prefReturn: 0, contactId: null },
      ],
      documents: {
        purchaseAgreement: { name: "Klesk_APA_Executed_2023-06-15.pdf", onedrive: "https://onedrive.live.com/klesk/pa", uploadDate: "2023-06-15", summary: { purchasePrice: "$28.5M total enterprise value. $12.2M equity, $16.3M senior debt via BMO Harris.", adjustments: "Working capital target of $4.2M with collar of +/- $500K. Final true-up within 90 days post-close.", indemCaps: "General indemnity cap at 15% of purchase price ($4.3M). Fundamental reps at 100%. Basket of $285K (1%) with tipping mechanism.", repsSurvival: "General reps survive 18 months. Fundamental reps survive 6 years. Tax reps survive until statute of limitations + 60 days.", nonCompete: "Seller non-compete: 5 years, Upper Midwest region (MN, WI, IA, ND, SD). Scope: precision metal stamping and aerospace manufacturing.", earnout: "None.", mgmtEquity: "Management rollover of $1.2M (9.8% ownership). Vesting: 25% at close, 25% annually over 3 years. Subject to good leaver/bad leaver provisions.", } },
        operatingAgreement: { name: "Klesk_Holdings_LLC_OA_2023-06-15.pdf", onedrive: "https://onedrive.live.com/klesk/oa", uploadDate: "2023-06-15", summary: { distributionWaterfall: "1) Return of contributed capital. 2) 8% preferred return (non-compounding) to all investors. 3) GP catch-up to 20% of total distributions. 4) 80/20 split (investors/GP) thereafter.", governance: "Board of 4: 2 Duco seats, 1 independent, 1 management observer. Supermajority (75%) required for: asset sales >$500K, debt incurrence >$1M, capex >$750K, hiring/firing of C-suite.", consentRights: "LP consent required for: change of control, new debt facilities, related party transactions, amendment to waterfall.", } },
        tsa: null,
        employmentAgreements: [
          { name: "Steve Olsen — CEO", file: "Klesk_Olsen_Employment_2023.pdf", onedrive: "https://onedrive.live.com/klesk/emp1", term: "3 years from close", baseSalary: "$275K", bonus: "Up to 50% of base, tied to EBITDA targets", nonCompete: "3 years post-termination, Upper Midwest", severance: "12 months base + prorated bonus if terminated without cause" },
          { name: "Karen Wu — CFO", file: "Klesk_Wu_Employment_2023.pdf", onedrive: "https://onedrive.live.com/klesk/emp2", term: "2 years from close", baseSalary: "$210K", bonus: "Up to 40% of base", nonCompete: "2 years", severance: "6 months base" },
        ],
      }, addons: [
      { id: "a1", name: "Precision Aero Components", location: "Wichita, KS", industry: "Aerospace CNC Machining", revenue: 12.5, ebitda: 2.1, askingPrice: 16, status: "Evaluating", rationale: "Adds CNC machining capability to complement stamping. Same customer base, cross-sell opportunity.", contacts: ["c1"] },
      { id: "a2", name: "Midwest Plating & Finishing", location: "Rockford, IL", industry: "Metal Finishing / Plating", revenue: 8.0, ebitda: 1.4, askingPrice: 10, status: "Passed", rationale: "Vertical integration of plating services. Would reduce outsourcing costs 15-20%.", passReason: "Environmental liability concerns — legacy PFAS contamination.", contacts: [] },
      { id: "a3", name: "Dakota Tool & Die", location: "Sioux Falls, SD", industry: "Precision Tool & Die", revenue: 5.5, ebitda: 1.0, askingPrice: null, status: "Watching", rationale: "Owner approaching retirement. Would add tooling capability in-house and reduce lead times.", contacts: [] },
    ], financials: { months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], revenue2025: [3.8, 3.6, 4.1, 3.9, 4.2, 4.5, 4.3, 4.6, 4.4, 4.8, 4.7, 5.0], ebitda2025: [0.72, 0.65, 0.82, 0.74, 0.84, 0.92, 0.86, 0.94, 0.88, 0.98, 0.96, 1.05], revenue2026: [4.2, 4.0, 4.5, null, null, null, null, null, null, null, null, null], ebitda2026: [0.88, 0.80, 0.95, null, null, null, null, null, null, null, null, null], annualRev: [38.5, 42.1, 46.2, 51.9], annualEbitda: [5.8, 6.5, 7.4, 8.6], annualYears: [2023, 2024, 2025, "Proj 2026"] } },
    { id: "p2", name: "Top Promotions", industry: "Promotional Products", location: "Eden Prairie, MN", acquired: "2024-01-10", purchasePrice: 15.0, equityInvested: 6.8, entryMultiple: 6.5, currentDebt: 7.5, currentCash: 1.3, board: ["Caleb Schmidt", "Ryan (Duco)", "Lisa Tran (CEO)"], mgmt: ["Lisa Tran (CEO)", "Jeff Morris (VP Sales)", "Amy Park (Controller)"], nextBoardMeeting: "2026-05-10", initiatives: ["E-commerce platform migration — go-live May", "New enterprise sales vertical launch", "Warehouse consolidation — savings target $200K/yr"], risks: ["Amazon competition in commodity promo items", "Key sales rep retention"],
      capTable: [
        { investor: "Duco Capital GP", type: "GP", commitment: 1.2, ownership: 17.6, prefReturn: 0, contactId: null },
        { investor: "Lisa Park — Twin City Capital", type: "LP", commitment: 2.0, ownership: 29.4, prefReturn: 8, contactId: "c4" },
        { investor: "Tom Bradley — Norwest Mezz", type: "LP", commitment: 1.5, ownership: 22.1, prefReturn: 8, contactId: "c7" },
        { investor: "Lisa Tran (CEO Rollover)", type: "Rollover", commitment: 0.8, ownership: 11.8, prefReturn: 8, contactId: null },
        { investor: "Lisa Tran (CEO)", type: "Incentive", commitment: 0, ownership: 12.0, prefReturn: 0, contactId: null },
        { investor: "Jeff Morris (VP Sales)", type: "Incentive", commitment: 0, ownership: 4.5, prefReturn: 0, contactId: null },
        { investor: "Amy Park (Controller)", type: "Incentive", commitment: 0, ownership: 2.6, prefReturn: 0, contactId: null },
      ],
      documents: {
        purchaseAgreement: { name: "TopPromo_SPA_2024-01-10.pdf", onedrive: "https://onedrive.live.com/toppromo/pa", uploadDate: "2024-01-10", summary: { purchasePrice: "$15.0M TEV. $6.8M equity, $7.5M senior debt + $0.7M seller note.", adjustments: "WC target $2.8M, true-up at 60 days.", indemCaps: "General cap 12% ($1.8M). Basket $150K.", repsSurvival: "General 18 months. Fundamental 5 years.", nonCompete: "4 years, MN/WI/IA for promotional products.", earnout: "$1.5M earnout tied to 2024 EBITDA >$3.0M (achieved).", mgmtEquity: "CEO rollover $800K (11.8%). 4-year vest.", } },
        operatingAgreement: { name: "TopPromo_Holdings_OA_2024.pdf", onedrive: "https://onedrive.live.com/toppromo/oa", uploadDate: "2024-01-10", summary: { distributionWaterfall: "1) Return of capital. 2) 8% pref. 3) GP catch-up to 20%. 4) 80/20 split.", governance: "Board of 3: 2 Duco, 1 CEO. Supermajority for major decisions.", consentRights: "LP consent for change of control and new debt.", } },
        tsa: { name: "TopPromo_TSA_2024.pdf", onedrive: "https://onedrive.live.com/toppromo/tsa", uploadDate: "2024-01-10", term: "6 months", expiration: "2024-07-10", milestones: [{ task: "IT systems migration", due: "2024-04-10", status: "Complete" }, { task: "Accounting system cutover", due: "2024-05-10", status: "Complete" }, { task: "Full TSA termination", due: "2024-07-10", status: "Complete" }] },
        employmentAgreements: [
          { name: "Lisa Tran — CEO", file: "TopPromo_Tran_Employment.pdf", onedrive: "https://onedrive.live.com/toppromo/emp1", term: "3 years", baseSalary: "$225K", bonus: "Up to 50%", nonCompete: "3 years", severance: "12 months" },
        ],
      },
      addons: [
      { id: "a4", name: "BrandWorks Direct", location: "Milwaukee, WI", industry: "Custom Branded Merchandise", revenue: 6.2, ebitda: 0.9, askingPrice: 6.5, status: "Evaluating", rationale: "Geographic expansion into Wisconsin. Enterprise accounts overlap — immediate cross-sell.", contacts: [] },
    ], financials: { months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], revenue2025: [1.8, 1.7, 2.0, 2.1, 2.3, 2.5, 2.2, 2.4, 2.6, 2.8, 3.0, 3.2], ebitda2025: [0.25, 0.22, 0.30, 0.32, 0.35, 0.40, 0.34, 0.38, 0.42, 0.46, 0.50, 0.54], revenue2026: [2.1, 2.0, 2.4, null, null, null, null, null, null, null, null, null], ebitda2026: [0.34, 0.30, 0.40, null, null, null, null, null, null, null, null, null], annualRev: [18.5, 22.0, 26.6, 30.0], annualEbitda: [2.2, 2.8, 3.48, 4.2], annualYears: [2023, 2024, 2025, "Proj 2026"] } },
    { id: "p3", name: "Shamrock Group", industry: "Industrial Services", location: "St. Paul, MN", acquired: "2024-08-01", purchasePrice: 20.0, equityInvested: 9.0, entryMultiple: 6.8, currentDebt: 10.2, currentCash: 0.8, board: ["Caleb Schmidt", "Paul (Duco)", "Dan Reeves (CEO)"], mgmt: ["Dan Reeves (CEO)", "Sarah Kim (COO)", "Tom Nguyen (CFO)"], nextBoardMeeting: "2026-04-18", initiatives: ["Geographic expansion into Iowa/Wisconsin", "Fleet replacement program — Phase 2", "CRM implementation for field sales"], risks: ["Labor market tightness for skilled trades", "Fuel cost exposure"],
      capTable: [
        { investor: "Duco Capital GP", type: "GP", commitment: 1.5, ownership: 16.7, prefReturn: 0, contactId: null },
        { investor: "Lisa Park — Twin City Capital", type: "LP", commitment: 2.5, ownership: 27.8, prefReturn: 8, contactId: "c4" },
        { investor: "Northland Family Office", type: "LP", commitment: 2.0, ownership: 22.2, prefReturn: 8, contactId: null },
        { investor: "Dan Reeves (CEO Rollover)", type: "Rollover", commitment: 1.5, ownership: 16.7, prefReturn: 8, contactId: null },
        { investor: "Dan Reeves (CEO)", type: "Incentive", commitment: 0, ownership: 10.0, prefReturn: 0, contactId: null },
        { investor: "Sarah Kim (COO)", type: "Incentive", commitment: 0, ownership: 4.0, prefReturn: 0, contactId: null },
        { investor: "Tom Nguyen (CFO)", type: "Incentive", commitment: 0, ownership: 2.6, prefReturn: 0, contactId: null },
      ],
      documents: {
        purchaseAgreement: { name: "Shamrock_APA_2024-08-01.pdf", onedrive: "https://onedrive.live.com/shamrock/pa", uploadDate: "2024-08-01", summary: { purchasePrice: "$20.0M TEV. $9.0M equity, $10.2M senior debt + $0.8M working capital.", adjustments: "WC target $3.5M. 90-day true-up.", indemCaps: "General cap 15% ($3.0M). Basket $200K.", repsSurvival: "General 18 months. Fundamental 6 years.", nonCompete: "5 years, MN/WI/IA/ND. Industrial services.", earnout: "None.", mgmtEquity: "CEO rollover $1.5M (16.7%). 3-year vest.", } },
        operatingAgreement: { name: "Shamrock_Holdings_OA_2024.pdf", onedrive: "https://onedrive.live.com/shamrock/oa", uploadDate: "2024-08-01", summary: { distributionWaterfall: "1) Return of capital. 2) 8% pref. 3) GP catch-up to 20%. 4) 80/20 split.", governance: "Board of 3: 2 Duco (Caleb + Paul), 1 CEO. Standard consent rights.", consentRights: "LP consent for: change of control, debt >$2M, capex >$500K.", } },
        tsa: { name: "Shamrock_TSA_2024.pdf", onedrive: "https://onedrive.live.com/shamrock/tsa", uploadDate: "2024-08-01", term: "12 months", expiration: "2025-08-01", milestones: [{ task: "Payroll system migration", due: "2024-11-01", status: "Complete" }, { task: "Fleet management software", due: "2025-02-01", status: "Complete" }, { task: "Insurance policy transfer", due: "2025-05-01", status: "Complete" }, { task: "Full TSA termination", due: "2025-08-01", status: "Complete" }] },
        employmentAgreements: [
          { name: "Dan Reeves — CEO", file: "Shamrock_Reeves_Employment.pdf", onedrive: "https://onedrive.live.com/shamrock/emp1", term: "3 years", baseSalary: "$250K", bonus: "Up to 50%", nonCompete: "4 years", severance: "12 months" },
          { name: "Sarah Kim — COO", file: "Shamrock_Kim_Employment.pdf", onedrive: "https://onedrive.live.com/shamrock/emp2", term: "2 years", baseSalary: "$195K", bonus: "Up to 35%", nonCompete: "2 years", severance: "6 months" },
        ],
      },
      addons: [
      { id: "a5", name: "Hawkeye Industrial Services", location: "Des Moines, IA", industry: "Industrial Maintenance", revenue: 9.0, ebitda: 1.5, askingPrice: 11, status: "LOI Submitted", rationale: "Iowa market entry. Overlapping service lines, shared fleet infrastructure. Immediate $400K synergies identified.", contacts: ["c7"] },
      { id: "a6", name: "Badger Mechanical", location: "Madison, WI", industry: "Commercial HVAC & Mechanical", revenue: 14.0, ebitda: 2.2, askingPrice: null, status: "Watching", rationale: "Wisconsin expansion. Adjacent service offering. Owner is 62, no succession plan.", contacts: [] },
    ], financials: { months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], revenue2025: [2.5, 2.3, 2.8, 2.7, 3.0, 3.2, 3.1, 3.3, 3.0, 3.4, 3.5, 3.8], ebitda2025: [0.38, 0.32, 0.45, 0.42, 0.48, 0.52, 0.50, 0.54, 0.48, 0.55, 0.58, 0.62], revenue2026: [2.8, 2.6, 3.2, null, null, null, null, null, null, null, null, null], ebitda2026: [0.45, 0.40, 0.52, null, null, null, null, null, null, null, null, null], annualRev: [28.0, 32.5, 36.6, 41.0], annualEbitda: [3.6, 4.2, 5.04, 5.9], annualYears: [2023, 2024, 2025, "Proj 2026"] } },
  ],
  news: [
    { id: "n1", title: "DoD Awards $2.1B in New Tier 2/3 Manufacturing Contracts", source: "Defense News", date: "2026-04-08", tags: ["aerospace", "defense", "manufacturing"], url: "#", relevance: ["Klesk"] },
    { id: "n2", title: "Municipal Fire Apparatus Spending Up 12% YoY per NFPA Report", source: "Fire Engineering", date: "2026-04-07", tags: ["fire apparatus"], url: "#", relevance: ["Midwest Fire Equipment"] },
    { id: "n3", title: "AI-Powered Quality Inspection Gains Traction in Metal Stamping", source: "Manufacturing Dive", date: "2026-04-06", tags: ["manufacturing", "AI", "automation"], url: "#", relevance: ["Klesk"] },
    { id: "n4", title: "Lower Middle Market M&A Volume Rebounds in Q1 2026", source: "PitchBook", date: "2026-04-05", tags: ["PE", "M&A"], url: "#", relevance: [] },
    { id: "n5", title: "Pneumatic Conveying Systems Market Expected to Grow 6.2% CAGR Through 2030", source: "Markets & Markets", date: "2026-04-04", tags: ["manufacturing", "pneumatic"], url: "#", relevance: ["Cyclonaire Corp"] },
    { id: "n6", title: "Steel Prices Stabilize After Q1 Volatility", source: "American Metal Market", date: "2026-04-03", tags: ["manufacturing", "steel"], url: "#", relevance: ["Klesk", "Midwest Fire Equipment"] },
    { id: "n7", title: "Automation Investment Tax Credits Extended Through 2028", source: "Reuters", date: "2026-04-02", tags: ["automation", "manufacturing", "policy"], url: "#", relevance: ["Klesk"] },
    { id: "n8", title: "SearchFunder: 47 New Manufacturing Deals Listed This Week", source: "SearchFunder", date: "2026-04-01", tags: ["M&A", "manufacturing"], url: "#", relevance: [] },
  ],
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_CONTACT": return { ...state, contacts: [...state.contacts, { ...action.payload, id: "c" + Date.now(), interactions: [], tags: action.payload.tags || [] }] };
    case "ADD_DEAL": return { ...state, deals: [...state.deals, { ...action.payload, id: "d" + Date.now(), createdAt: new Date().toISOString().split("T")[0] }] };
    case "ADD_INTERACTION": return { ...state, contacts: state.contacts.map(c => c.id === action.payload.contactId ? { ...c, interactions: [...(c.interactions || []), action.payload.interaction], lastContact: action.payload.interaction.date } : c) };
    case "MOVE_DEAL_STAGE": return { ...state, deals: state.deals.map(d => d.id === action.payload.id ? { ...d, stage: action.payload.stage } : d) };
    case "PASS_DEAL": return { ...state, deals: state.deals.map(d => d.id === action.payload.id ? { ...d, stage: action.payload.stage, passReason: action.payload.reason, passDate: new Date().toISOString().split("T")[0], previousStage: d.stage } : d) };
    case "REACTIVATE_DEAL": return { ...state, deals: state.deals.map(d => d.id === action.payload.id ? { ...d, stage: d.previousStage || "Sourced", passReason: null, passDate: null, previousStage: null } : d) };
    default: return state;
  }
}

const fm = { usd: v => v == null ? "—" : v < 0 ? `(${Math.abs(v).toFixed(1)})` : v.toFixed(1), pct: v => v == null ? "—" : `${v.toFixed(1)}%`, mult: v => v == null ? "—" : `${v.toFixed(1)}x` };
const T = { bg: "#1a2a35", s1: "#243642", s2: "#2e424f", bdr: "#38505e", acc: "#88BDF2", accDim: "#5a8ec0", grn: "#8fcfb0", warn: "#d4b86a", red: "#cf6b6b", tx: "#BDDDFC", txM: "#6A89A7", txD: "#4e6e82", purple: "#a0b4cc", stages: { Sourced: "#6A89A7", "NDA Signed": "#7a9ab8", "CIM Reviewed": "#88BDF2", "LOI Submitted": "#d4b86a", "LOI Accepted": "#8fcfb0", "Due Diligence": "#7cc4d4", Closed: "#7bc89a", Lost: "#cf6b6b" } };

const S = {
  app: { fontFamily: "'DM Sans',system-ui,sans-serif", background: T.bg, color: T.tx, height: "100vh", width: "100vw", display: "flex", flexDirection: "column", overflow: "hidden", fontSize: 16 },
  hdr: { background: T.s1, borderBottom: `1px solid ${T.bdr}`, padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, flexShrink: 0 },
  nav: { display: "flex", gap: 2, background: T.s2, borderRadius: 8, padding: 3 },
  nb: a => ({ padding: "10px 22px", borderRadius: 6, border: "none", background: a ? T.acc : "transparent", color: a ? "#fff" : T.txM, cursor: "pointer", fontSize: 16, fontWeight: 600 }),
  main: { flex: 1, padding: "24px 32px", overflowY: "auto", overflowX: "hidden", width: "100%", zoom: 1.2 },
  card: { background: T.s1, border: `1px solid ${T.bdr}`, borderRadius: 10, padding: 20, marginBottom: 16 },
  inp: { background: T.bg, border: `1px solid ${T.bdr}`, borderRadius: 6, padding: "10px 14px", color: T.tx, fontSize: 16, width: "100%", outline: "none", boxSizing: "border-box" },
  sel: { background: T.bg, border: `1px solid ${T.bdr}`, borderRadius: 6, padding: "10px 14px", color: T.tx, fontSize: 16, width: "100%", outline: "none", boxSizing: "border-box" },
  btn: v => ({ padding: "10px 20px", borderRadius: 6, border: v === "g" ? `1px solid ${T.bdr}` : "none", background: v === "g" ? "transparent" : T.acc, color: "#fff", cursor: "pointer", fontSize: 18, fontWeight: 600 }),
  badge: c => ({ display: "inline-block", padding: "3px 11px", borderRadius: 12, fontSize: 18, fontWeight: 700, background: c + "20", color: c }),
  g2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  g3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 },
  g4: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 },
  lbl: { fontSize: 24, fontWeight: 700, color: T.txM, textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 5, display: "block" },
  h1: { fontSize: 28, fontWeight: 700, letterSpacing: "-.02em", margin: 0 },
  h3: { fontSize: 18, fontWeight: 700, margin: "0 0 12px" },
  tbl: { width: "100%", borderCollapse: "collapse", fontSize: 18 },
  th: { textAlign: "left", padding: "9px 12px", borderBottom: `1px solid ${T.bdr}`, color: T.txM, fontSize: 24, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", whiteSpace: "nowrap" },
  thR: { textAlign: "right", padding: "9px 12px", borderBottom: `1px solid ${T.bdr}`, color: T.txM, fontSize: 24, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", whiteSpace: "nowrap" },
  td: { padding: "8px 12px", borderBottom: `1px solid ${T.bdr}08`, whiteSpace: "nowrap", fontSize: 18 },
  tdR: { padding: "8px 12px", borderBottom: `1px solid ${T.bdr}08`, textAlign: "right", fontFamily: "'DM Mono',monospace", whiteSpace: "nowrap", fontSize: 18 },
  modal: { position: "fixed", inset: 0, background: "rgba(0,0,0,.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 300 },
  mC: { background: T.s1, border: `1px solid ${T.bdr}`, borderRadius: 12, padding: 28, width: "94%", maxWidth: 760, maxHeight: "85vh", overflowY: "auto" },
  ta: { background: T.bg, border: `1px solid ${T.bdr}`, borderRadius: 6, padding: "10px 14px", color: T.tx, fontSize: 16, width: "100%", outline: "none", boxSizing: "border-box", minHeight: 80, resize: "vertical", fontFamily: "inherit" },
};

function Modal({ open, onClose, title, children }) { if (!open) return null; return (<div style={S.modal} onClick={onClose}><div style={S.mC} onClick={e => e.stopPropagation()}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}><span style={{ fontSize: 22, fontWeight: 700 }}>{title}</span><button onClick={onClose} style={{ ...S.btn("g"), padding: "6px 14px" }}>✕</button></div>{children}</div></div>); }
function Fld({ label, children }) { return <div style={{ marginBottom: 14 }}><label style={S.lbl}>{label}</label>{children}</div>; }
function Stat({ value, label, color }) { return (<div style={{ ...S.card, textAlign: "center", padding: "18px 10px", borderTop: `3px solid ${color}` }}><div style={{ fontSize: 32, fontWeight: 700, color, letterSpacing: "-.02em" }}>{value}</div><div style={{ fontSize: 24, color: T.txM, textTransform: "uppercase", letterSpacing: ".07em", marginTop: 4 }}>{label}</div></div>); }
function Badge({ stage }) { return <span style={S.badge(T.stages[stage] || T.acc)}>{stage}</span>; }
function DA({ date }) { if (!date) return <span style={{ color: T.txD, fontSize: 18 }}>—</span>; const d = Math.floor((Date.now() - new Date(date)) / 864e5); return <span style={{ color: d > 90 ? T.red : d > 60 ? T.warn : d > 30 ? T.warn : T.grn, fontWeight: 600, fontSize: 18 }}>{d}d</span>; }

// ─── SHARED CONTACT PROFILE MODAL ────────────────────────────────────────
function ContactProfile({ contact, onClose }) {
  if (!contact) return null;
  const c = contact;
  return (<Modal open={true} onClose={onClose} title={c.name}>
    <div style={S.g2}>
      {[["Title", c.title], ["Company", c.company], ["Category", c.category], ["Industry", c.industry]].map(([l, v]) => (
        <div key={l} style={{ marginBottom: 10 }}><span style={S.lbl}>{l}</span><p style={{ margin: 0, fontSize: 18 }}>{v || "—"}</p></div>
      ))}
      <div style={{ marginBottom: 10 }}><span style={S.lbl}>Email</span><p style={{ margin: 0, fontSize: 18 }}>{c.email ? <a href={`mailto:${c.email}`} style={{ color: T.acc, textDecoration: "none" }}>{c.email}</a> : "—"}</p></div>
      <div style={{ marginBottom: 10 }}><span style={S.lbl}>Phone</span><p style={{ margin: 0, fontSize: 18 }}>{c.phone ? <a href={`tel:${c.phone}`} style={{ color: T.acc, textDecoration: "none" }}>{c.phone}</a> : "—"}</p></div>
      <div style={{ marginBottom: 10 }}><span style={S.lbl}>Location</span><p style={{ margin: 0, fontSize: 18 }}>{c.location || "—"}</p></div>
      <div style={{ marginBottom: 10 }}><span style={S.lbl}>Connected Via</span><p style={{ margin: 0, fontSize: 18 }}>{c.connectedVia || "—"}</p></div>
      <div style={{ marginBottom: 10 }}><span style={S.lbl}>Follow-up</span><p style={{ margin: 0, fontSize: 18 }}>{c.followUpDays ? `Every ${c.followUpDays} days` : "—"}</p></div>
      <div style={{ marginBottom: 10 }}><span style={S.lbl}>LinkedIn</span><p style={{ margin: 0, fontSize: 18 }}>{c.linkedin ? <a href={c.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "#0a66c2", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>View Profile ↗</a> : "—"}</p></div>
    </div>
    {c.notes && <div style={{ marginTop: 8 }}><span style={S.lbl}>Notes</span><p style={{ margin: 0, fontSize: 18, color: T.txM, lineHeight: 1.5 }}>{c.notes}</p></div>}
    {c.tags?.length > 0 && <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 8 }}>{c.tags.map(t => <span key={t} style={S.badge(T.purple)}>{t}</span>)}</div>}
    <div style={{ marginTop: 12, borderTop: `1px solid ${T.bdr}`, paddingTop: 10 }}>
      <h3 style={S.h3}>Interactions ({(c.interactions || []).length})</h3>
      {(c.interactions || []).map((int, i) => (
        <div key={i} style={{ padding: "8px 12px", background: T.bg, borderRadius: 6, marginBottom: 4 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><span style={S.badge(T.acc)}>{int.type}</span><span style={{ color: T.txM, fontSize: 16 }}>{int.date}</span></div>
          <p style={{ margin: "4px 0 0", fontSize: 16, color: T.txM }}>{int.summary}</p>
        </div>
      ))}
      {!(c.interactions || []).length && <p style={{ color: T.txM, fontSize: 16, margin: 0 }}>No interactions logged.</p>}
    </div>
  </Modal>);
}

// Clickable contact link — use anywhere a contact name appears
function CLink({ contact, children, style: extraStyle }) {
  const [show, setShow] = useState(false);
  if (!contact) return <span style={extraStyle}>{children}</span>;
  return (<>
    <span onClick={(e) => { e.stopPropagation(); setShow(true); }} style={{ color: T.acc, cursor: "pointer", textDecoration: "underline", textDecorationColor: T.acc + "40", textUnderlineOffset: 2, ...extraStyle }}>{children || contact.name}</span>
    {show && <ContactProfile contact={contact} onClose={() => setShow(false)} />}
  </>);
}

function Chart({ d1, d2, labels }) { if (!d1?.length) return null; const mx = Math.max(...d1) * 1.12; return (<svg viewBox={`0 0 ${d1.length * 52} 120`} style={{ width: "100%", height: 110 }}>{d1.map((v, i) => { const h1 = (v / mx) * 95, h2 = d2?.[i] ? (d2[i] / mx) * 95 : 0; return (<g key={i}><rect x={i * 52 + 6} y={100 - h1} width={16} height={h1} rx={2} fill={T.acc} opacity={.8} />{h2 > 0 && <rect x={i * 52 + 24} y={100 - h2} width={16} height={h2} rx={2} fill={T.grn} opacity={.8} />}<text x={i * 52 + 22} y={115} textAnchor="middle" fill={T.txM} fontSize={8}>{labels?.[i]}</text></g>); })}</svg>); }

function Dashboard({ state }) {
  const act = state.deals.filter(d => !["Closed", "Lost"].includes(d.stage));
  const pv = act.reduce((s, d) => s + (d.purchasePrice?.indicativeEV || 0), 0);
  const fu = state.contacts.filter(c => c.followUpDays && c.lastContact && Math.floor((Date.now() - new Date(c.lastContact)) / 864e5) >= c.followUpDays);
  const totalPortRev = state.portfolio.reduce((s, p) => { const r = p.financials.annualRev; return s + (r[r.length - 2] || 0); }, 0);
  const totalPortEbitda = state.portfolio.reduce((s, p) => { const e = p.financials.annualEbitda; return s + (e[e.length - 2] || 0); }, 0);
  const totalEquity = state.portfolio.reduce((s, p) => s + p.equityInvested, 0);
  return (<div>
    <div style={{ marginBottom: 14 }}><h1 style={S.h1}>Dashboard</h1><span style={{ fontSize: 16, color: T.txM }}>Command Center — Duco Capital</span></div>
    <div style={S.g4}>
      <Stat value={act.length} label="Active Deals" color={T.acc} />
      <Stat value={`$${pv}M`} label="Pipeline" color={T.grn} />
      <Stat value={state.portfolio.length} label="Portfolio Cos" color={T.purple} />
      <Stat value={`$${totalPortRev.toFixed(0)}M`} label="Portfolio Rev" color={"#06b6d4"} />
    </div>
    <div style={S.g2}>
      <div style={S.card}><h3 style={S.h3}>Pipeline</h3>{state.pipelineStages.map(stg => { const ds = state.deals.filter(d => d.stage === stg); if (!ds.length) return null; return (<div key={stg} style={{ marginBottom: 12 }}><div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><Badge stage={stg} /><span style={{ fontSize: 18, color: T.txM }}>{ds.length}</span></div>{ds.map(d => (<div key={d.id} style={{ padding: "8px 14px", background: T.bg, borderRadius: 6, marginBottom: 5, fontSize: 16, display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: d.type === "add-on" ? `3px solid ${T.warn}` : "none" }}><div><span style={{ fontWeight: 600 }}>{d.name}</span>{d.type === "add-on" && <span style={{ ...S.badge(T.warn), marginLeft: 8 }}>→ {d.parentCompany}</span>}</div><span style={{ color: T.grn, fontWeight: 600 }}>{d.purchasePrice?.indicativeEV ? `$${d.purchasePrice.indicativeEV}M` : d.purchasePrice?.askingPrice ? `$${d.purchasePrice.askingPrice}M` : ""}</span></div>))}</div>); })}</div>
      <div style={S.card}><h3 style={S.h3}>Follow-ups Due</h3>{!fu.length && <p style={{ color: T.txM, fontSize: 16, margin: 0 }}>All caught up.</p>}{fu.map(c => (<div key={c.id} style={{ padding: "8px 14px", background: T.bg, borderRadius: 6, marginBottom: 5, display: "flex", justifyContent: "space-between", alignItems: "center" }}><div><div style={{ fontWeight: 600, fontSize: 16 }}><CLink contact={c} /></div><div style={{ fontSize: 18, color: T.txM }}>{c.company} · {c.category}</div></div><DA date={c.lastContact} /></div>))}</div>
    </div>
  </div>);
}

function Contacts({ state, dispatch }) {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All"); const [sel, setSel] = useState(null); const [add, setAdd] = useState(false); const [log, setLog] = useState(null);
  const list = state.contacts.filter(c => { const m = !q || [c.name, c.company, ...(c.tags || [])].some(s => s.toLowerCase().includes(q.toLowerCase())); return m && (cat === "All" || c.category === cat); });
  return (<div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}><div><h1 style={S.h1}>Contacts</h1><span style={{ fontSize: 16, color: T.txM }}>{state.contacts.length} in network</span></div><button style={S.btn()} onClick={() => setAdd(true)}>+ Add</button></div>
    <div style={{ display: "flex", gap: 6, marginBottom: 10 }}><input style={{ ...S.inp, maxWidth: 220 }} placeholder="Search..." value={q} onChange={e => setQ(e.target.value)} /><select style={{ ...S.sel, maxWidth: 150 }} value={cat} onChange={e => setCat(e.target.value)}><option value="All">All</option>{state.contactCategories.map(c => <option key={c}>{c}</option>)}</select></div>
    <div style={{ ...S.card, padding: 0, overflow: "auto" }}><table style={S.tbl}><thead><tr><th style={S.th}>Name</th><th style={S.th}>Company</th><th style={S.th}>Category</th><th style={S.th}>Industry</th><th style={{ ...S.thR }}>Last Contact</th><th style={{ ...S.th, textAlign: "center" }}>Action</th></tr></thead><tbody>{list.map(c => (<tr key={c.id} onClick={() => setSel(c)} style={{ cursor: "pointer" }}><td style={S.td}><div style={{ fontWeight: 600, color: T.acc }}>{c.name}</div><div style={{ fontSize: 18, color: T.txM }}>{c.title}</div></td><td style={S.td}>{c.company}</td><td style={S.td}><span style={S.badge(T.acc)}>{c.category}</span></td><td style={{ ...S.td, color: T.txM }}>{c.industry}</td><td style={S.tdR}><DA date={c.lastContact} /></td><td style={{ ...S.td, textAlign: "center" }}><button style={{ ...S.btn("g"), padding: "4px 10px", fontSize: 18 }} onClick={e => { e.stopPropagation(); setLog(c.id); }}>+ Log</button></td></tr>))}</tbody></table></div>
    {sel && <ContactProfile contact={sel} onClose={() => setSel(null)} />}
    <Modal open={add} onClose={() => setAdd(false)} title="Add Contact"><AddForm dispatch={dispatch} cats={state.contactCategories} onClose={() => setAdd(false)} /></Modal>
    <Modal open={!!log} onClose={() => setLog(null)} title="Log Interaction"><LogForm dispatch={dispatch} cid={log} onClose={() => setLog(null)} /></Modal>
  </div>);
}
function AddForm({ dispatch, cats, onClose }) { const [f, sf] = useState({ name: "", title: "", company: "", category: "Other", industry: "", email: "", phone: "", location: "", connectedVia: "", followUpDays: "", tags: "", notes: "" }); const u = (k, v) => sf(p => ({ ...p, [k]: v })); const save = () => { if (!f.name) return; dispatch({ type: "ADD_CONTACT", payload: { ...f, followUpDays: f.followUpDays ? parseInt(f.followUpDays) : null, tags: f.tags ? f.tags.split(",").map(t => t.trim().toLowerCase()) : [], lastContact: new Date().toISOString().split("T")[0] } }); onClose(); }; return (<div><div style={S.g2}>{[["Name*", "name"], ["Title", "title"], ["Company", "company"]].map(([l, k]) => <Fld key={k} label={l}><input style={S.inp} value={f[k]} onChange={e => u(k, e.target.value)} /></Fld>)}<Fld label="Category"><select style={S.sel} value={f.category} onChange={e => u("category", e.target.value)}>{cats.map(c => <option key={c}>{c}</option>)}</select></Fld>{[["Industry", "industry"], ["Email", "email"], ["Phone", "phone"], ["Location", "location"], ["Connected Via", "connectedVia"], ["Follow-up (days)", "followUpDays"], ["Tags (comma)", "tags"]].map(([l, k]) => <Fld key={k} label={l}><input style={S.inp} value={f[k]} onChange={e => u(k, e.target.value)} /></Fld>)}</div><Fld label="Notes"><textarea style={S.ta} value={f.notes} onChange={e => u("notes", e.target.value)} /></Fld><div style={{ display: "flex", gap: 6, justifyContent: "flex-end", marginTop: 8 }}><button style={S.btn("g")} onClick={onClose}>Cancel</button><button style={S.btn()} onClick={save}>Save</button></div></div>); }
function LogForm({ dispatch, cid, onClose }) { const [f, sf] = useState({ type: "Email", summary: "", date: new Date().toISOString().split("T")[0] }); const save = () => { if (!f.summary || !cid) return; dispatch({ type: "ADD_INTERACTION", payload: { contactId: cid, interaction: f } }); onClose(); }; return (<div><div style={S.g2}><Fld label="Type"><select style={S.sel} value={f.type} onChange={e => sf(p => ({ ...p, type: e.target.value }))}>{["Email", "Call", "Meeting", "Text", "In-Person", "Plaud"].map(t => <option key={t}>{t}</option>)}</select></Fld><Fld label="Date"><input style={S.inp} type="date" value={f.date} onChange={e => sf(p => ({ ...p, date: e.target.value }))} /></Fld></div><Fld label="Summary"><textarea style={S.ta} value={f.summary} onChange={e => sf(p => ({ ...p, summary: e.target.value }))} /></Fld><div style={{ display: "flex", gap: 6, justifyContent: "flex-end", marginTop: 8 }}><button style={S.btn("g")} onClick={onClose}>Cancel</button><button style={S.btn()} onClick={save}>Save</button></div></div>); }

function Deals({ state, dispatch }) {
  const [selId, setSelId] = useState(null); const [tab, setTab] = useState("overview"); const [add, setAdd] = useState(false); const [showGraveyard, setShowGraveyard] = useState(false);
  const [gySearch, setGySearch] = useState(""); const [gyTag, setGyTag] = useState("All");
  const deal = selId ? state.deals.find(d => d.id === selId) : null;
  if (deal) return <DD deal={deal} state={state} dispatch={dispatch} onBack={() => { setSelId(null); setTab("overview"); }} tab={tab} setTab={setTab} />;

  const activeStages = state.pipelineStages.filter(s => s !== "Closed" && s !== "Lost");
  const activeDeals = state.deals.filter(d => !["Closed", "Lost"].includes(d.stage));
  const deadDeals = state.deals.filter(d => ["Closed", "Lost"].includes(d.stage));

  // Build graveyard tags: parent companies + "Platform" for non-add-ons
  const gyTags = [...new Set(deadDeals.map(d => d.type === "add-on" ? d.parentCompany : "Platform"))].sort();

  // Filter graveyard
  const filteredDead = deadDeals.filter(d => {
    const matchSearch = !gySearch || [d.name, d.industry, d.passReason || "", d.parentCompany || ""].some(s => s.toLowerCase().includes(gySearch.toLowerCase()));
    const matchTag = gyTag === "All" || (gyTag === "Platform" && d.type !== "add-on") || (d.type === "add-on" && d.parentCompany === gyTag);
    return matchSearch && matchTag;
  });

  return (<div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
      <div><h1 style={S.h1}>Deals</h1><span style={{ fontSize: 16, color: T.txM }}>{activeDeals.length} active · {deadDeals.length} passed/lost</span></div>
      <div style={{ display: "flex", gap: 8 }}>
        <button style={S.btn("g")} onClick={() => setShowGraveyard(!showGraveyard)}>{showGraveyard ? "Hide" : "Show"} Graveyard ({deadDeals.length})</button>
        <button style={S.btn()} onClick={() => setAdd(true)}>+ New</button>
      </div>
    </div>
    <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8 }}>{activeStages.map(stg => { const sd = state.deals.filter(d => d.stage === stg); return (<div key={stg} style={{ minWidth: 210, flex: "0 0 210px" }}><div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span style={{ fontSize: 24, fontWeight: 700, color: T.stages[stg], textTransform: "uppercase", letterSpacing: ".06em" }}>{stg}</span><span style={{ fontSize: 18, color: T.txM }}>{sd.length}</span></div><div style={{ background: T.bg, borderRadius: 8, padding: 6, minHeight: 80, border: `1px solid ${T.bdr}` }}>{sd.map(d => (<div key={d.id} onClick={() => setSelId(d.id)} style={{ background: T.s1, borderRadius: 6, padding: "10px 12px", marginBottom: 6, cursor: "pointer", borderLeft: `3px solid ${d.type === "add-on" ? T.warn : T.stages[stg]}` }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div style={{ fontWeight: 600, fontSize: 18 }}>{d.name}</div>{d.type === "add-on" && <span style={S.badge(T.warn)}>Add-on</span>}</div><div style={{ fontSize: 16, color: T.txM }}>{d.type === "add-on" ? `→ ${d.parentCompany}` : d.industry}</div>{d.purchasePrice?.askingPrice && <div style={{ fontSize: 16, fontWeight: 700, color: T.grn, marginTop: 3 }}>${d.purchasePrice.askingPrice}M ask</div>}{d.purchasePrice?.indicativeEV && !d.purchasePrice?.askingPrice && <div style={{ fontSize: 16, fontWeight: 700, color: T.grn, marginTop: 3 }}>${d.purchasePrice.indicativeEV}M EV</div>}</div>))}</div></div>); })}</div>

    {showGraveyard && (<div style={{ marginTop: 16 }}>
      <h3 style={{ ...S.h3, color: T.red }}>Deal Graveyard — Passed & Lost</h3>

      <div style={{ display: "flex", gap: 8, marginBottom: 14, alignItems: "center", flexWrap: "wrap" }}>
        <input style={{ ...S.inp, maxWidth: 280 }} placeholder="Search graveyard..." value={gySearch} onChange={e => setGySearch(e.target.value)} />
        <button style={S.nb(gyTag === "All")} onClick={() => setGyTag("All")}>All ({deadDeals.length})</button>
        {gyTags.map(tag => {
          const count = deadDeals.filter(d => (tag === "Platform" && d.type !== "add-on") || (d.type === "add-on" && d.parentCompany === tag)).length;
          return <button key={tag} style={S.nb(gyTag === tag)} onClick={() => setGyTag(tag)}>{tag} ({count})</button>;
        })}
      </div>

      {filteredDead.length === 0 && <div style={S.card}><p style={{ color: T.txM, fontSize: 18, margin: 0 }}>{gySearch || gyTag !== "All" ? "No deals match your filters." : "No passed or lost deals."}</p></div>}
      {filteredDead.map(d => (
        <div key={d.id} style={{ ...S.card, borderLeft: `3px solid ${d.type === "add-on" ? T.warn : T.red}`, opacity: 0.9 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ flex: 1, cursor: "pointer" }} onClick={() => setSelId(d.id)}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 20, fontWeight: 700 }}>{d.name}</span>
                <Badge stage={d.stage} />
                {d.type === "add-on" && <span style={S.badge(T.warn)}>Add-on → {d.parentCompany}</span>}
                {d.type !== "add-on" && <span style={S.badge(T.purple)}>Platform</span>}
                <span style={S.badge(T.txM)}>{d.industry}</span>
              </div>
              <div style={{ fontSize: 16, color: T.txM, marginBottom: 4 }}>{d.company?.location || ""}</div>
              {d.passReason && <div style={{ fontSize: 16, color: T.red, marginBottom: 6, lineHeight: 1.5 }}>Reason: {d.passReason}</div>}
              <div style={{ display: "flex", gap: 16, fontSize: 16, color: T.txM }}>
                {d.passDate && <span>Passed: {d.passDate}</span>}
                {d.previousStage && <span>Was in: {d.previousStage}</span>}
                {d.purchasePrice?.askingPrice && <span>Ask: ${d.purchasePrice.askingPrice}M</span>}
                {d.purchasePrice?.evEbitda && <span>{fm.mult(d.purchasePrice.evEbitda)} EV/EBITDA</span>}
              </div>
            </div>
            <button style={{ ...S.btn(), padding: "6px 14px", fontSize: 16, background: T.grn, flexShrink: 0 }} onClick={() => dispatch({ type: "REACTIVATE_DEAL", payload: { id: d.id } })}>Reactivate</button>
          </div>
        </div>
      ))}
    </div>)}

    <Modal open={add} onClose={() => setAdd(false)} title="New Deal"><DealForm dispatch={dispatch} stages={state.pipelineStages} onClose={() => setAdd(false)} /></Modal>
  </div>);
}
function DealForm({ dispatch, stages, onClose }) { const [f, sf] = useState({ name: "", stage: "Sourced", industry: "", overview: "", ask: "" }); const save = () => { if (!f.name) return; dispatch({ type: "ADD_DEAL", payload: { name: f.name, stage: f.stage, industry: f.industry, overview: f.overview, company: {}, financials: { sales: [], ebitda: [], years: [], capex: [], addbacks: [] }, customerConcentration: {}, broker: {}, dealTeam: {}, purchasePrice: { askingPrice: parseFloat(f.ask) || null }, aiReview: { opportunities: [], risks: [], passKillReasons: [], verdict: "" }, contacts: [] } }); onClose(); }; return (<div><div style={S.g2}><Fld label="Name*"><input style={S.inp} value={f.name} onChange={e => sf(p => ({ ...p, name: e.target.value }))} /></Fld><Fld label="Stage"><select style={S.sel} value={f.stage} onChange={e => sf(p => ({ ...p, stage: e.target.value }))}>{stages.map(s => <option key={s}>{s}</option>)}</select></Fld><Fld label="Industry"><input style={S.inp} value={f.industry} onChange={e => sf(p => ({ ...p, industry: e.target.value }))} /></Fld><Fld label="Ask ($M)"><input style={S.inp} type="number" value={f.ask} onChange={e => sf(p => ({ ...p, ask: e.target.value }))} /></Fld></div><Fld label="Overview"><textarea style={S.ta} value={f.overview} onChange={e => sf(p => ({ ...p, overview: e.target.value }))} /></Fld><div style={{ display: "flex", gap: 6, justifyContent: "flex-end", marginTop: 8 }}><button style={S.btn("g")} onClick={onClose}>Cancel</button><button style={S.btn()} onClick={save}>Create</button></div></div>); }

function DD({ deal, state, dispatch, onBack, tab, setTab }) {
  const tabs = ["overview", "financials", "lbo", "review", "team", "experts"];
  const [showPass, setShowPass] = useState(false);
  const [passType, setPassType] = useState("Lost");
  const [passReason, setPassReason] = useState("");
  const isActive = !["Closed", "Lost"].includes(deal.stage);

  const handlePass = () => {
    if (!passReason.trim()) return;
    dispatch({ type: "PASS_DEAL", payload: { id: deal.id, stage: passType, reason: passReason.trim() } });
    setShowPass(false);
    setPassReason("");
    onBack();
  };

  return (<div>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
      <button style={{ ...S.btn("g"), padding: "4px 8px" }} onClick={onBack}>←</button>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h1 style={{ ...S.h1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{deal.name}</h1>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          <Badge stage={deal.stage} />
          {deal.type === "add-on" && <span style={S.badge(T.warn)}>Add-on → {deal.parentCompany}</span>}
          <span style={{ fontSize: 20, color: T.txM }}>{deal.industry}</span>
          {deal.purchasePrice?.indicativeEV && <span style={{ fontSize: 20, fontWeight: 700, color: T.grn }}>${deal.purchasePrice.indicativeEV}M</span>}
          {deal.purchasePrice?.askingPrice && !deal.purchasePrice?.indicativeEV && <span style={{ fontSize: 20, fontWeight: 700, color: T.warn }}>${deal.purchasePrice.askingPrice}M ask</span>}
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {isActive && <button style={{ ...S.btn(), padding: "6px 14px", background: T.red }} onClick={() => setShowPass(true)}>Pass / Kill</button>}
        {!isActive && <button style={{ ...S.btn(), padding: "6px 14px", background: T.grn }} onClick={() => { dispatch({ type: "REACTIVATE_DEAL", payload: { id: deal.id } }); }}>Reactivate</button>}
        <select style={{ ...S.sel, width: "auto", maxWidth: 140, fontSize: 22 }} value={deal.stage} onChange={e => dispatch({ type: "MOVE_DEAL_STAGE", payload: { id: deal.id, stage: e.target.value } })}>{state.pipelineStages.map(s => <option key={s}>{s}</option>)}</select>
      </div>
    </div>

    {deal.passReason && <div style={{ ...S.card, borderLeft: `3px solid ${T.red}`, marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div><span style={{ fontSize: 18, fontWeight: 700, color: T.red }}>Deal {deal.stage}</span>{deal.passDate && <span style={{ fontSize: 16, color: T.txM, marginLeft: 8 }}>on {deal.passDate}</span>}{deal.previousStage && <span style={{ fontSize: 16, color: T.txM, marginLeft: 8 }}>· was in {deal.previousStage}</span>}</div>
      </div>
      <p style={{ margin: "6px 0 0", fontSize: 18, color: T.red }}>{deal.passReason}</p>
    </div>}

    <div style={{ ...S.nav, marginBottom: 10 }}>{tabs.map(t => <button key={t} style={S.nb(tab === t)} onClick={() => setTab(t)}>{t[0].toUpperCase() + t.slice(1)}</button>)}</div>
    {tab === "overview" && <Ov deal={deal} />}{tab === "financials" && <Fin deal={deal} />}{tab === "lbo" && <LBO deal={deal} />}{tab === "review" && <Rev deal={deal} />}{tab === "team" && <Tm deal={deal} state={state} />}{tab === "experts" && <Ex deal={deal} state={state} />}

    <Modal open={showPass} onClose={() => setShowPass(false)} title="Pass / Kill Deal">
      <p style={{ fontSize: 18, color: T.txM, marginBottom: 12 }}>Move <strong>{deal.name}</strong> to the graveyard. This can be reversed later.</p>
      <Fld label="Type">
        <div style={{ display: "flex", gap: 8 }}>
          {["Lost", "Closed"].map(t => (
            <button key={t} style={{ ...S.btn(passType === t ? undefined : "g"), padding: "8px 20px" }} onClick={() => setPassType(t)}>{t === "Lost" ? "Passed / Lost" : "Closed (Won)"}</button>
          ))}
        </div>
      </Fld>
      <Fld label="Reason *">
        <select style={{ ...S.sel, marginBottom: 8 }} onChange={e => { if (e.target.value) setPassReason(e.target.value); }} value="">
          <option value="">Quick select a reason...</option>
          <option value="Valuation too high — seller expectations above our range">Valuation too high</option>
          <option value="Customer concentration risk">Customer concentration</option>
          <option value="Lost to competing bidder">Lost to competing bidder</option>
          <option value="Management quality concerns">Management quality</option>
          <option value="Industry/market concerns">Industry/market concerns</option>
          <option value="Due diligence findings — deal breaker identified">DD findings</option>
          <option value="Financing not available at acceptable terms">Financing issues</option>
          <option value="Environmental or legal liability">Environmental/legal</option>
          <option value="Seller pulled deal off market">Seller pulled deal</option>
          <option value="Doesn't fit Duco thesis">Doesn't fit thesis</option>
        </select>
        <textarea style={S.ta} value={passReason} onChange={e => setPassReason(e.target.value)} placeholder="Describe why this deal is being passed or lost..." />
      </Fld>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 10 }}>
        <button style={S.btn("g")} onClick={() => setShowPass(false)}>Cancel</button>
        <button style={{ ...S.btn(), background: T.red, opacity: passReason.trim() ? 1 : 0.5 }} onClick={handlePass}>{passType === "Lost" ? "Mark as Passed/Lost" : "Mark as Closed"}</button>
      </div>
    </Modal>
  </div>);
}

function Ov({ deal }) { const co = deal.company || {}; return (<div><div style={S.card}><h3 style={S.h3}>Company</h3><div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "4px 10px" }}>{[["Type", co.type], ["Entity", co.entityType], ["Location", co.location], ["Sq Ft", co.sqft], ["Own/Lease", co.leasedOwned], ["Employees", co.employees], ["Union", co.union], ["Capacity", co.capacity], ["Certs", co.certifications], ["Environ.", co.environmental], ["Founded", co.dateFounded], ["Ownership", co.ownership], ["Mgmt Team", co.fullMgmtTeam], ["Mgmt Stay", co.mgmtStaying], ["R&D", co.rdEngineering], ["Accounting", co.accounting], ["Sales", co.salesMarketing], ["ERP", co.erpSystem], ["Website", co.website], ["Sale Reason", co.reasonForSale]].map(([l, v]) => (<div key={l}><span style={{ fontSize: 16, fontWeight: 700, color: T.txM, textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 3, display: "block" }}>{l}</span><p style={{ margin: 0, fontSize: 16, color: v ? T.tx : T.txD }}>{v || "—"}</p></div>))}</div></div>{deal.overview && <div style={S.card}><h3 style={S.h3}>Overview</h3><p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: T.txM }}>{deal.overview}</p></div>}<div style={S.g2}>{deal.customerConcentration && <div style={S.card}><h3 style={S.h3}>Concentration</h3><div style={S.g4}>{[["Top 1", deal.customerConcentration.top1], ["Top 3", deal.customerConcentration.top3], ["Top 5", deal.customerConcentration.top5], ["Top 10", deal.customerConcentration.top10]].map(([l, v]) => (<div key={l} style={{ textAlign: "center" }}><div style={{ fontSize: 22, fontWeight: 700, color: T.acc }}>{v || "—"}</div><div style={{ fontSize: 16, color: T.txM, textTransform: "uppercase" }}>{l}</div></div>))}</div></div>}<div style={S.card}><h3 style={S.h3}>Deal Info</h3>{[["Broker", `${deal.broker?.name || "—"} — ${deal.broker?.firm || ""}`], ["Pkg Recv'd", deal.packageReceived], ["IOI Due", deal.ioiDueDate]].map(([l, v]) => (<div key={l} style={{ marginBottom: 4 }}><span style={S.lbl}>{l}</span><p style={{ margin: 0, fontSize: 16 }}>{v || "—"}</p></div>))}</div></div></div>); }

function Fin({ deal }) { const fin = deal.financials || {}, pp = deal.purchasePrice || {}, yrs = fin.years || []; return (<div><div style={S.g3}><Stat value={pp.askingPrice ? `$${pp.askingPrice}M` : "—"} label="Ask" color={T.warn} /><Stat value={pp.indicativeEV ? `$${pp.indicativeEV}M` : "—"} label="EV" color={T.acc} /><Stat value={pp.evEbitda ? fm.mult(pp.evEbitda) : "—"} label="EV/EBITDA" color={T.purple} /></div><div style={{ ...S.card, overflow: "auto" }}><h3 style={S.h3}>Financials ($M)</h3><table style={S.tbl}><thead><tr><th style={S.th}>($M)</th>{yrs.map((y, i) => <th key={i} style={S.thR}>{y}</th>)}</tr></thead><tbody><tr style={{ background: T.bg }}><td style={{ ...S.td, fontWeight: 700 }}>Revenue</td>{(fin.sales || []).map((v, i) => <td key={i} style={{ ...S.tdR, fontWeight: 600 }}>{fm.usd(v)}</td>)}</tr><tr><td style={{ ...S.td, color: T.txM, paddingLeft: 16 }}>YoY</td>{(fin.sales || []).map((v, i) => <td key={i} style={{ ...S.tdR, color: T.txM }}>{i === 0 ? "—" : fm.pct(((v / fin.sales[i - 1]) - 1) * 100)}</td>)}</tr><tr style={{ background: T.bg }}><td style={{ ...S.td, fontWeight: 700 }}>EBITDA</td>{(fin.ebitda || []).map((v, i) => <td key={i} style={{ ...S.tdR, fontWeight: 600 }}>{fm.usd(v)}</td>)}</tr><tr><td style={{ ...S.td, color: T.txM, paddingLeft: 16 }}>Margin</td>{(fin.sales || []).map((v, i) => <td key={i} style={{ ...S.tdR, color: T.txM }}>{fin.ebitda?.[i] ? fm.pct((fin.ebitda[i] / v) * 100) : "—"}</td>)}</tr><tr><td style={S.td}>CapEx</td>{(fin.capex || []).map((v, i) => <td key={i} style={S.tdR}>{fm.usd(v)}</td>)}</tr><tr><td style={{ ...S.td, color: T.txM }}>Addbacks</td>{(fin.addbacks || []).map((v, i) => <td key={i} style={{ ...S.tdR, color: T.txM }}>{fm.usd(v)}</td>)}</tr><tr style={{ borderTop: `2px solid ${T.bdr}` }}><td style={{ ...S.td, fontWeight: 700 }}>FCF</td>{(fin.sales || []).map((v, i) => { const f = (fin.ebitda?.[i] || 0) - (fin.capex?.[i] || 0); return <td key={i} style={{ ...S.tdR, fontWeight: 600, color: f >= 0 ? T.grn : T.red }}>{fm.usd(f)}</td>; })}</tr></tbody></table></div><div style={S.g2}><div style={S.card}><h3 style={S.h3}>Trend</h3><Chart d1={fin.sales} d2={fin.ebitda} labels={yrs} /><div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 4 }}><span style={{ fontSize: 18, color: T.acc }}>■ Rev</span><span style={{ fontSize: 18, color: T.grn }}>■ EBITDA</span></div></div><div style={S.card}><h3 style={S.h3}>Cap Structure</h3><table style={S.tbl}><tbody>{[["Senior Debt", deal.capitalStructure?.seniorDebt, T.acc], ["Mezz", deal.capitalStructure?.mezzDebt, T.purple], ["Equity Req'd", deal.capitalStructure?.equityRequired, T.grn]].map(([l, v, c]) => (<tr key={l}><td style={S.td}>{l}</td><td style={{ ...S.tdR, fontWeight: 600, color: c }}>{v != null ? `$${v}M` : "—"}</td></tr>))}<tr><td style={S.td}>Debt/EBITDA</td><td style={{ ...S.tdR, fontWeight: 600, color: T.warn }}>{deal.capitalStructure?.debtToEbitda || "—"}</td></tr></tbody></table></div></div></div>); }

function LBO({ deal }) {
  const fin = deal.financials || {}, lr = fin.sales?.[Math.max(0, (fin.sales?.length || 1) - 2)] || 27.1, le = fin.ebitda?.[Math.max(0, (fin.ebitda?.length || 1) - 2)] || 4.5;
  const [inp, si] = useState({ pp: deal.purchasePrice?.indicativeEV || 39, rg: 5, em: +((le / lr) * 100).toFixed(1), sd: 3.5, ir: 6.5, tr: 24.2, cx: 4.5, nw: 15, ex: 8.0, hp: 5, dp: 3.0, dc: 0.5 });
  const s = (k, v) => si(p => ({ ...p, [k]: parseFloat(v) || 0 }));
  const debt0 = le * inp.sd, eq = inp.pp - debt0 + inp.dc;
  let rev = lr, db = debt0;
  const proj = Array.from({ length: inp.hp }, (_, i) => { rev *= (1 + inp.rg / 100); const eb = rev * (inp.em / 100), dp = rev * (inp.dp / 100), it = db * (inp.ir / 100), ebt = eb - dp - it, tx = Math.max(0, ebt * (inp.tr / 100)), ni = ebt - tx, cx = rev * (inp.cx / 100), nw = rev * (inp.nw / 100) * (inp.rg / 100), fcf = ni + dp - cx - nw, pd = Math.min(fcf * .75, db); db = Math.max(0, db - pd); return { yr: i + 1, rev, eb, dp, ebit: eb - dp, it, ebt, tx, ni, cx, nw, fcf, pd, db }; });
  const last = proj[proj.length - 1], exEV = last.eb * inp.ex, exEq = exEV - last.db, moic = exEq / eq, irr = (Math.pow(Math.max(moic, .01), 1 / inp.hp) - 1) * 100;
  const ci = (em, gr) => { let r = lr, b = debt0; for (let y = 0; y < inp.hp; y++) { r *= (1 + gr / 100); const e = r * (inp.em / 100), d = r * (inp.dp / 100), i = b * (inp.ir / 100), t = Math.max(0, (e - d - i) * (inp.tr / 100)), f = (e - d - i - t) + d - r * (inp.cx / 100) - r * (inp.nw / 100) * (gr / 100); b = Math.max(0, b - Math.min(f * .75, b)); } return (Math.pow(Math.max((r * (inp.em / 100) * em - b) / eq, .01), 1 / inp.hp) - 1) * 100; };
  return (<div>
    <div style={S.card}><h3 style={S.h3}>Assumptions</h3><div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 6 }}>{[["PP $M", "pp"], ["Rev Gr%", "rg"], ["Margin%", "em"], ["Debt(x)", "sd"], ["Int%", "ir"], ["Tax%", "tr"], ["CapEx%", "cx"], ["NWC%", "nw"], ["Exit(x)", "ex"], ["Hold", "hp"], ["D&A%", "dp"], ["Costs$M", "dc"]].map(([l, k]) => (<Fld key={k} label={l}><input style={{ ...S.inp, color: "#5b9cf5", fontWeight: 600, textAlign: "right" }} type="number" step="0.1" value={inp[k]} onChange={e => s(k, e.target.value)} /></Fld>))}</div></div>
    <div style={S.g4}><Stat value={fm.pct(irr)} label="IRR" color={irr > 20 ? T.grn : irr > 15 ? T.warn : T.red} /><Stat value={fm.mult(moic)} label="MOIC" color={moic > 3 ? T.grn : moic > 2 ? T.warn : T.red} /><Stat value={`$${exEV.toFixed(1)}M`} label="Exit EV" color={T.acc} /><Stat value={`$${eq.toFixed(1)}M`} label="Equity" color={T.purple} /></div>
    <div style={S.g2}><div style={S.card}><h3 style={S.h3}>Sources & Uses</h3><table style={S.tbl}><tbody><tr><td style={S.td}>Sr Debt</td><td style={S.tdR}>{fm.usd(debt0)}</td><td style={S.td}>PP</td><td style={S.tdR}>{fm.usd(inp.pp)}</td></tr><tr><td style={S.td}>Equity</td><td style={S.tdR}>{fm.usd(eq)}</td><td style={S.td}>Costs</td><td style={S.tdR}>{fm.usd(inp.dc)}</td></tr><tr style={{ borderTop: `2px solid ${T.bdr}` }}><td style={{ ...S.td, fontWeight: 700 }}>Total</td><td style={{ ...S.tdR, fontWeight: 700 }}>{fm.usd(debt0 + eq)}</td><td style={{ ...S.td, fontWeight: 700 }}>Total</td><td style={{ ...S.tdR, fontWeight: 700 }}>{fm.usd(inp.pp + inp.dc)}</td></tr></tbody></table></div><div style={S.card}><h3 style={S.h3}>Returns</h3><table style={S.tbl}><tbody>{[["Entry EV/EB", fm.mult(inp.pp / le)], ["Exit EV/EB", fm.mult(inp.ex)], ["Entry Eq", `$${eq.toFixed(1)}M`], ["Exit Eq", `$${exEq.toFixed(1)}M`], ["Exit Debt", `$${last.db.toFixed(1)}M`], ["Paydown", `$${(debt0 - last.db).toFixed(1)}M`]].map(([l, v]) => <tr key={l}><td style={S.td}>{l}</td><td style={{ ...S.tdR, fontWeight: 600 }}>{v}</td></tr>)}</tbody></table></div></div>
    <div style={{ ...S.card, overflow: "auto" }}><h3 style={S.h3}>Projections ($M)</h3><table style={S.tbl}><thead><tr><th style={S.th}>Yr</th>{proj.map(p => <th key={p.yr} style={S.thR}>{p.yr}</th>)}</tr></thead><tbody>{[["Revenue", "rev", 1], ["EBITDA", "eb", 1], ["D&A", "dp"], ["EBIT", "ebit"], ["Interest", "it"], ["EBT", "ebt"], ["Tax", "tx"], ["Net Inc", "ni"], ["CapEx", "cx"], ["FCF", "fcf", 1], ["Paydown", "pd"], ["Debt", "db", 1]].map(([l, k, b]) => (<tr key={k} style={b ? { background: T.bg } : {}}><td style={{ ...S.td, fontWeight: b ? 700 : 400, fontSize: 20 }}>{l}</td>{proj.map(p => <td key={p.yr} style={{ ...S.tdR, fontSize: 20, color: p[k] < 0 ? T.red : T.tx, fontWeight: b ? 600 : 400 }}>{p[k] < 0 ? `(${Math.abs(p[k]).toFixed(1)})` : p[k].toFixed(1)}</td>)}</tr>))}</tbody></table></div>
    <div style={{ ...S.card, overflow: "auto" }}><h3 style={S.h3}>IRR Sensitivity</h3><table style={S.tbl}><thead><tr><th style={S.th}>Gr\Exit</th>{[6, 7, 8, 9, 10].map(m => <th key={m} style={S.thR}>{m}x</th>)}</tr></thead><tbody>{[3, 4, 5, 6, 7].map(g => (<tr key={g}><td style={{ ...S.td, fontWeight: 600 }}>{g}%</td>{[6, 7, 8, 9, 10].map(m => { const v = ci(m, g), c = v > 25 ? "#22c55e" : v > 20 ? T.grn : v > 15 ? T.warn : v > 10 ? "#f97316" : T.red, base = m === inp.ex && g === inp.rg; return <td key={m} style={{ ...S.tdR, fontWeight: base ? 800 : 600, color: c, background: base ? c + "18" : "transparent" }}>{v.toFixed(1)}%</td>; })}</tr>))}</tbody></table></div>
  </div>);
}

function Rev({ deal }) { const r = deal.aiReview || {}; return (<div>{r.verdict && <div style={{ ...S.card, borderLeft: `3px solid ${r.verdict.includes("Proceed") ? T.grn : T.warn}` }}><h3 style={S.h3}>Verdict</h3><p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: r.verdict.includes("Proceed") ? T.grn : T.warn }}>{r.verdict}</p></div>}<div style={S.g2}><div style={S.card}><h3 style={{ ...S.h3, color: T.grn }}>Opportunities</h3>{(r.opportunities || []).map((o, i) => <div key={i} style={{ padding: "5px 8px", background: T.grn + "08", border: `1px solid ${T.grn}15`, borderRadius: 5, marginBottom: 4, fontSize: 22, lineHeight: 1.4 }}>{o}</div>)}{!(r.opportunities || []).length && <p style={{ color: T.txM, fontSize: 20, margin: 0 }}>Upload CIM.</p>}</div><div style={S.card}><h3 style={{ ...S.h3, color: T.red }}>Risks</h3>{(r.risks || []).map((o, i) => <div key={i} style={{ padding: "5px 8px", background: T.red + "08", border: `1px solid ${T.red}15`, borderRadius: 5, marginBottom: 4, fontSize: 22, lineHeight: 1.4 }}>{o}</div>)}</div></div><div style={S.card}><h3 style={S.h3}>Pass/Kill</h3>{!(r.passKillReasons || []).length ? <p style={{ color: T.txM, fontSize: 20, margin: 0 }}>Active — none logged.</p> : r.passKillReasons.map((p, i) => <div key={i} style={{ padding: "4px 8px", background: T.bg, borderRadius: 5, marginBottom: 3, fontSize: 22 }}>{p}</div>)}</div><div style={S.card}><h3 style={S.h3}>Upload CIM</h3><div style={{ border: `2px dashed ${T.bdr}`, borderRadius: 8, padding: 20, textAlign: "center" }}><div style={{ fontSize: 24 }}>📄</div><p style={{ fontSize: 22, color: T.txM, margin: "4px 0 0" }}>Drop CIM PDF — auto-extract & analyze</p></div></div></div>); }

function Tm({ deal, state }) {
  const gc = id => state.contacts.find(c => c.id === id);
  const dt = deal.dealTeam || {};
  const brokerContact = deal.broker?.contactId ? gc(deal.broker.contactId) : null;
  const buyAttorney = dt.buySideAttorney ? gc(dt.buySideAttorney) : null;

  const PersonRow = ({ label, name, contact }) => (
    <div style={{ padding: "10px 14px", background: T.bg, borderRadius: 6, marginBottom: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 16, fontWeight: 700, color: T.txM, textTransform: "uppercase", letterSpacing: ".05em" }}>{label}</span>
      {contact ? <CLink contact={contact} style={{ fontSize: 18 }}>{contact.name} — {contact.company}</CLink> : <span style={{ fontSize: 18 }}>{name || "TBD"}</span>}
    </div>
  );

  return (<div>
    <div style={S.g2}>
      <div style={S.card}>
        <h3 style={S.h3}>Sell-Side</h3>
        <PersonRow label="Broker" name={`${deal.broker?.name || "TBD"} — ${deal.broker?.firm || ""}`} contact={brokerContact} />
        <PersonRow label="Attorney" name={dt.sellSideAttorney} />
        <PersonRow label="CPA" name={dt.sellSideCPA} />
      </div>
      <div style={S.card}>
        <h3 style={S.h3}>Buy-Side (Duco)</h3>
        <PersonRow label="Attorney" contact={buyAttorney} name={dt.buySideAttorney} />
        <PersonRow label="QoE Provider" name={dt.qoeProvider} />
        <PersonRow label="Lender" name={dt.lender} />
      </div>
    </div>
    <div style={S.card}>
      <h3 style={S.h3}>Linked Contacts ({(deal.contacts || []).length})</h3>
      {(deal.contacts || []).map(cid => { const c = gc(cid); if (!c) return null; return (
        <div key={cid} style={{ padding: "10px 14px", background: T.bg, borderRadius: 6, marginBottom: 5, display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: `3px solid ${T.acc}` }}>
          <div><CLink contact={c} style={{ fontSize: 18, fontWeight: 600 }} /><span style={{ fontSize: 16, color: T.txM, marginLeft: 8 }}>{c.title} — {c.company}</span></div>
          <span style={S.badge(T.acc)}>{c.category}</span>
        </div>); })}
    </div>
  </div>);
}

function Ex({ deal, state }) {
  const kws = [...(deal.industry || "").toLowerCase().split(/\s+/), ...(deal.name || "").toLowerCase().split(/\s+/)].filter(w => w.length > 3);
  const scored = state.contacts.map(c => { let sc = 0; const txt = [c.industry, c.notes, c.company, ...(c.tags || [])].join(" ").toLowerCase(); kws.forEach(k => { if (txt.includes(k)) sc += 2; }); if (c.category === "Potential Operator") sc += 5; if (c.category === "Operating Advisor") sc += 4; if (c.category === "Board Member") sc += 3; if ((c.tags || []).some(t => ["operator", "ceo", "executive", "manufacturing", "operations", "automation", "fabrication"].includes(t))) sc += 3; return { ...c, sc }; }).filter(c => c.sc > 0).sort((a, b) => b.sc - a.sc);
  const ops = scored.filter(c => ["Potential Operator", "Operating Advisor", "Board Member"].includes(c.category) || (c.tags || []).some(t => ["operator", "ceo", "executive"].includes(t)));
  const rest = scored.filter(c => !ops.find(o => o.id === c.id));
  const R = ({ c, a }) => (<div style={{ padding: "6px 8px", background: T.bg, borderRadius: 5, marginBottom: 4, borderLeft: `2px solid ${a}` }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 22 }}><CLink contact={c} style={{ fontWeight: 700 }} /> <span style={{ color: T.txM }}>{c.title} — {c.company}</span></span><div style={{ display: "flex", gap: 3 }}><span style={S.badge(a)}>{c.category}</span><span style={S.badge(T.warn)}>+{c.sc}</span></div></div>{c.notes && <p style={{ margin: "2px 0 0", fontSize: 18, color: T.txM }}>{c.notes}</p>}{c.tags?.length > 0 && <div style={{ display: "flex", gap: 2, marginTop: 2 }}>{c.tags.map(t => <span key={t} style={S.badge(T.purple)}>{t}</span>)}</div>}</div>);
  return (<div><div style={S.card}><h3 style={{ ...S.h3, color: T.grn }}>Operators & Talent</h3>{!ops.length && <p style={{ color: T.txM, fontSize: 20, margin: 0 }}>No matches.</p>}{ops.map(c => <R key={c.id} c={c} a={T.grn} />)}</div><div style={S.card}><h3 style={{ ...S.h3, color: T.acc }}>Industry Network</h3>{!rest.length && <p style={{ color: T.txM, fontSize: 20, margin: 0 }}>No matches.</p>}{rest.map(c => <R key={c.id} c={c} a={T.acc} />)}</div></div>);
}

// ─── PORTFOLIO ────────────────────────────────────────────────────────────
function Portfolio({ state }) {
  const [selId, setSelId] = useState(null);
  const [tab, setTab] = useState("summary");
  const sel = selId ? state.portfolio.find(p => p.id === selId) : null;

  const totalRev = state.portfolio.reduce((s, p) => { const r = p.financials.annualRev; return s + (r[r.length - 2] || 0); }, 0);
  const totalEbitda = state.portfolio.reduce((s, p) => { const e = p.financials.annualEbitda; return s + (e[e.length - 2] || 0); }, 0);
  const totalEquity = state.portfolio.reduce((s, p) => s + p.equityInvested, 0);
  const totalEV = state.portfolio.reduce((s, p) => { const e = p.financials.annualEbitda; return s + (e[e.length - 2] || 0) * (p.entryMultiple + 1); }, 0);

  if (sel) {
    const fin = sel.financials;
    const latestRev = fin.annualRev[fin.annualRev.length - 2] || 0;
    const latestEbitda = fin.annualEbitda[fin.annualEbitda.length - 2] || 0;
    const impliedEV = latestEbitda * (sel.entryMultiple + 1);
    const equityValue = impliedEV - sel.currentDebt + sel.currentCash;
    const moic = equityValue / sel.equityInvested;
    const margin = latestRev > 0 ? (latestEbitda / latestRev * 100) : 0;
    const revGrowth = fin.annualRev.length >= 2 && fin.annualRev[fin.annualRev.length - 3] > 0 ? ((latestRev / fin.annualRev[fin.annualRev.length - 3]) - 1) * 100 : 0;

    const tabs = ["summary", "financials", "board", "initiatives", "add-ons", "docs", "cap table"];
    return (<div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <button style={{ ...S.btn("g"), padding: "6px 12px" }} onClick={() => { setSelId(null); setTab("summary"); }}>←</button>
        <div style={{ flex: 1 }}><h1 style={S.h1}>{sel.name}</h1><span style={{ fontSize: 18, color: T.txM }}>{sel.industry} · {sel.location}</span></div>
        <span style={S.badge(T.grn)}>Acquired {sel.acquired}</span>
      </div>
      <div style={{ ...S.nav, marginBottom: 14 }}>{tabs.map(t => <button key={t} style={S.nb(tab === t)} onClick={() => setTab(t)}>{t === "add-ons" ? "Add-ons" : t === "cap table" ? "Cap Table" : t === "docs" ? "Documents" : t[0].toUpperCase() + t.slice(1)}</button>)}</div>

      {tab === "summary" && (<div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 12 }}>
          <Stat value={`$${latestRev.toFixed(1)}M`} label="Revenue" color={T.acc} />
          <Stat value={`$${latestEbitda.toFixed(1)}M`} label="EBITDA" color={T.grn} />
          <Stat value={fm.pct(margin)} label="Margin" color={T.purple} />
          <Stat value={fm.pct(revGrowth)} label="Rev Growth" color={"#06b6d4"} />
          <Stat value={`$${equityValue.toFixed(1)}M`} label="Equity Value" color={T.warn} />
          <Stat value={fm.mult(moic)} label="MOIC" color={moic > 2 ? T.grn : moic > 1.5 ? T.warn : T.red} />
        </div>
        <div style={S.g2}>
          <div style={S.card}><h3 style={S.h3}>Investment Summary</h3><table style={S.tbl}><tbody>
            {[["Purchase Price", `$${sel.purchasePrice}M`], ["Equity Invested", `$${sel.equityInvested}M`], ["Entry Multiple", fm.mult(sel.entryMultiple)], ["Current Debt", `$${sel.currentDebt}M`], ["Cash Position", `$${sel.currentCash}M`], ["Implied EV", `$${impliedEV.toFixed(1)}M`], ["Current Equity Value", `$${equityValue.toFixed(1)}M`], ["MOIC", fm.mult(moic)]].map(([l, v]) => <tr key={l}><td style={S.td}>{l}</td><td style={{ ...S.tdR, fontWeight: 600 }}>{v}</td></tr>)}
          </tbody></table></div>
          <div style={S.card}><h3 style={S.h3}>Annual Performance</h3><Chart d1={fin.annualRev} d2={fin.annualEbitda} labels={fin.annualYears} /><div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 6 }}><span style={{ fontSize: 24, color: T.acc }}>■ Revenue</span><span style={{ fontSize: 24, color: T.grn }}>■ EBITDA</span></div></div>
        </div>
        <div style={{ ...S.card, overflow: "auto" }}><h3 style={S.h3}>Annual Financials ($M)</h3><table style={S.tbl}><thead><tr><th style={S.th}>Year</th>{fin.annualYears.map((y, i) => <th key={i} style={S.thR}>{y}</th>)}</tr></thead><tbody>
          <tr style={{ background: T.bg }}><td style={{ ...S.td, fontWeight: 700 }}>Revenue</td>{fin.annualRev.map((v, i) => <td key={i} style={{ ...S.tdR, fontWeight: 600 }}>{fm.usd(v)}</td>)}</tr>
          <tr><td style={{ ...S.td, color: T.txM }}>YoY Growth</td>{fin.annualRev.map((v, i) => <td key={i} style={{ ...S.tdR, color: T.txM }}>{i === 0 ? "—" : fm.pct(((v / fin.annualRev[i - 1]) - 1) * 100)}</td>)}</tr>
          <tr style={{ background: T.bg }}><td style={{ ...S.td, fontWeight: 700 }}>EBITDA</td>{fin.annualEbitda.map((v, i) => <td key={i} style={{ ...S.tdR, fontWeight: 600 }}>{fm.usd(v)}</td>)}</tr>
          <tr><td style={{ ...S.td, color: T.txM }}>Margin</td>{fin.annualRev.map((v, i) => <td key={i} style={{ ...S.tdR, color: T.txM }}>{fin.annualEbitda[i] ? fm.pct((fin.annualEbitda[i] / v) * 100) : "—"}</td>)}</tr>
        </tbody></table></div>
      </div>)}

      {tab === "financials" && (<div>
        <div style={{ ...S.card, overflow: "auto" }}><h3 style={S.h3}>Monthly Revenue ($M) — 2026</h3><table style={S.tbl}><thead><tr><th style={S.th}>Month</th>{fin.months.map(m => <th key={m} style={S.thR}>{m}</th>)}</tr></thead><tbody>
          <tr><td style={{ ...S.td, fontWeight: 600 }}>2026 Actual</td>{fin.revenue2026.map((v, i) => <td key={i} style={{ ...S.tdR, color: v != null ? T.tx : T.txD }}>{v != null ? fm.usd(v) : "—"}</td>)}</tr>
          <tr><td style={{ ...S.td, color: T.txM }}>2025 Actual</td>{fin.revenue2025.map((v, i) => <td key={i} style={{ ...S.tdR, color: T.txM }}>{fm.usd(v)}</td>)}</tr>
          <tr><td style={{ ...S.td, color: T.txM }}>YoY</td>{fin.revenue2026.map((v, i) => <td key={i} style={{ ...S.tdR, color: v != null && fin.revenue2025[i] ? (v > fin.revenue2025[i] ? T.grn : T.red) : T.txD }}>{v != null && fin.revenue2025[i] ? fm.pct(((v / fin.revenue2025[i]) - 1) * 100) : "—"}</td>)}</tr>
        </tbody></table></div>
        <div style={{ ...S.card, overflow: "auto" }}><h3 style={S.h3}>Monthly EBITDA ($M) — 2026</h3><table style={S.tbl}><thead><tr><th style={S.th}>Month</th>{fin.months.map(m => <th key={m} style={S.thR}>{m}</th>)}</tr></thead><tbody>
          <tr><td style={{ ...S.td, fontWeight: 600 }}>2026 Actual</td>{fin.ebitda2026.map((v, i) => <td key={i} style={{ ...S.tdR, color: v != null ? T.tx : T.txD }}>{v != null ? fm.usd(v) : "—"}</td>)}</tr>
          <tr><td style={{ ...S.td, color: T.txM }}>2025 Actual</td>{fin.ebitda2025.map((v, i) => <td key={i} style={{ ...S.tdR, color: T.txM }}>{fm.usd(v)}</td>)}</tr>
          <tr><td style={{ ...S.td, color: T.txM }}>Margin 2026</td>{fin.revenue2026.map((v, i) => <td key={i} style={{ ...S.tdR, color: T.txM }}>{v != null && fin.ebitda2026[i] != null ? fm.pct((fin.ebitda2026[i] / v) * 100) : "—"}</td>)}</tr>
        </tbody></table></div>
        <div style={S.card}><h3 style={S.h3}>Upload Monitoring Report</h3><div style={{ border: `2px dashed ${T.bdr}`, borderRadius: 8, padding: 24, textAlign: "center" }}><div style={{ fontSize: 28 }}>📊</div><p style={{ fontSize: 18, color: T.txM, margin: "6px 0 0" }}>Drop monthly monitoring Excel here — auto-imports to financials</p></div></div>
      </div>)}

      {tab === "board" && (<div>
        <div style={S.g2}>
          <div style={S.card}><h3 style={S.h3}>Board Members</h3>{sel.board.map((b, i) => { const firstName = b.split(" ")[0].toLowerCase(); const match = state.contacts.find(c => c.name.toLowerCase().includes(firstName) && b.toLowerCase().includes(c.name.split(" ")[0].toLowerCase())); return <div key={i} style={{ padding: "8px 12px", background: T.bg, borderRadius: 6, marginBottom: 5, fontSize: 18 }}>{match ? <CLink contact={match}>{b}</CLink> : b}</div>; })}</div>
          <div style={S.card}><h3 style={S.h3}>Management Team</h3>{sel.mgmt.map((m, i) => { const firstName = m.split(" ")[0].toLowerCase(); const match = state.contacts.find(c => c.name.toLowerCase().includes(firstName) && m.toLowerCase().includes(c.name.split(" ")[0].toLowerCase())); return <div key={i} style={{ padding: "8px 12px", background: T.bg, borderRadius: 6, marginBottom: 5, fontSize: 18 }}>{match ? <CLink contact={match}>{m}</CLink> : m}</div>; })}</div>
        </div>
        <div style={S.card}><h3 style={S.h3}>Next Board Meeting</h3><div style={{ padding: "12px 16px", background: T.acc + "15", borderRadius: 8, border: `1px solid ${T.acc}30`, fontSize: 18, fontWeight: 700, color: T.acc }}>{sel.nextBoardMeeting}</div></div>
      </div>)}

      {tab === "initiatives" && (<div>
        <div style={S.card}><h3 style={{ ...S.h3, color: T.grn }}>Key Initiatives</h3>{sel.initiatives.map((init, i) => <div key={i} style={{ padding: "10px 14px", background: T.grn + "08", border: `1px solid ${T.grn}15`, borderRadius: 6, marginBottom: 6, fontSize: 18, lineHeight: 1.5 }}>{init}</div>)}</div>
        <div style={S.card}><h3 style={{ ...S.h3, color: T.red }}>Risk Flags</h3>{sel.risks.map((r, i) => <div key={i} style={{ padding: "10px 14px", background: T.red + "08", border: `1px solid ${T.red}15`, borderRadius: 6, marginBottom: 6, fontSize: 18, lineHeight: 1.5 }}>{r}</div>)}</div>
      </div>)}

      {tab === "add-ons" && (<div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ ...S.h3, margin: 0 }}>Prospective Add-on Acquisitions ({(sel.addons || []).length})</h3>
        </div>
        {(sel.addons || []).length === 0 && <div style={S.card}><p style={{ color: T.txM, fontSize: 18, margin: 0 }}>No add-on prospects tracked yet.</p></div>}
        {(sel.addons || []).map(a => {
          const statusColor = a.status === "LOI Submitted" ? T.warn : a.status === "Evaluating" ? T.acc : a.status === "Watching" ? T.txM : a.status === "Passed" ? T.red : T.grn;
          return (<div key={a.id} style={{ ...S.card, borderLeft: `3px solid ${statusColor}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 2 }}>{a.name}</div>
                <div style={{ fontSize: 16, color: T.txM }}>{a.industry} · {a.location}</div>
              </div>
              <span style={S.badge(statusColor)}>{a.status}</span>
            </div>
            <div style={S.g4}>
              <div><span style={S.lbl}>Revenue</span><div style={{ fontSize: 20, fontWeight: 700, color: T.acc }}>{a.revenue ? `$${a.revenue}M` : "—"}</div></div>
              <div><span style={S.lbl}>EBITDA</span><div style={{ fontSize: 20, fontWeight: 700, color: T.grn }}>{a.ebitda ? `$${a.ebitda}M` : "—"}</div></div>
              <div><span style={S.lbl}>Asking Price</span><div style={{ fontSize: 20, fontWeight: 700, color: T.warn }}>{a.askingPrice ? `$${a.askingPrice}M` : "TBD"}</div></div>
              <div><span style={S.lbl}>EV / EBITDA</span><div style={{ fontSize: 20, fontWeight: 700, color: T.purple }}>{a.askingPrice && a.ebitda ? fm.mult(a.askingPrice / a.ebitda) : "—"}</div></div>
            </div>
            <div style={{ marginTop: 10 }}><span style={S.lbl}>Strategic Rationale</span><p style={{ margin: 0, fontSize: 16, color: T.txM, lineHeight: 1.5 }}>{a.rationale}</p></div>
            {a.passReason && <div style={{ marginTop: 8 }}><span style={S.lbl}>Pass Reason</span><p style={{ margin: 0, fontSize: 16, color: T.red, lineHeight: 1.5 }}>{a.passReason}</p></div>}
            {a.contacts?.length > 0 && <div style={{ marginTop: 8 }}><span style={S.lbl}>Related Contacts</span><div style={{ display: "flex", gap: 6, marginTop: 4 }}>{a.contacts.map(cid => { const c = state.contacts.find(ct => ct.id === cid); return c ? <CLink key={cid} contact={c} style={{ fontSize: 16 }} /> : null; })}</div></div>}
          </div>);
        })}
        <div style={S.card}>
          <h3 style={S.h3}>Pro Forma with Add-ons</h3>
          <p style={{ fontSize: 16, color: T.txM, marginBottom: 12 }}>If all active add-on prospects closed:</p>
          {(() => {
            const activeAddons = (sel.addons || []).filter(a => !["Passed"].includes(a.status));
            const addRev = activeAddons.reduce((s, a) => s + (a.revenue || 0), 0);
            const addEbitda = activeAddons.reduce((s, a) => s + (a.ebitda || 0), 0);
            const addCost = activeAddons.reduce((s, a) => s + (a.askingPrice || 0), 0);
            const baseRev = sel.financials.annualRev[sel.financials.annualRev.length - 2] || 0;
            const baseEbitda = sel.financials.annualEbitda[sel.financials.annualEbitda.length - 2] || 0;
            return (<table style={S.tbl}><thead><tr><th style={S.th}>Metric</th><th style={S.thR}>Platform</th><th style={S.thR}>Add-ons</th><th style={S.thR}>Pro Forma</th></tr></thead><tbody>
              <tr style={{ background: T.bg }}><td style={{ ...S.td, fontWeight: 700 }}>Revenue</td><td style={S.tdR}>${baseRev.toFixed(1)}M</td><td style={S.tdR}>${addRev.toFixed(1)}M</td><td style={{ ...S.tdR, fontWeight: 700, color: T.acc }}>${(baseRev + addRev).toFixed(1)}M</td></tr>
              <tr><td style={{ ...S.td, fontWeight: 700 }}>EBITDA</td><td style={S.tdR}>${baseEbitda.toFixed(1)}M</td><td style={S.tdR}>${addEbitda.toFixed(1)}M</td><td style={{ ...S.tdR, fontWeight: 700, color: T.grn }}>${(baseEbitda + addEbitda).toFixed(1)}M</td></tr>
              <tr><td style={S.td}>Acquisition Cost</td><td style={S.tdR}>—</td><td style={S.tdR}>${addCost.toFixed(1)}M</td><td style={{ ...S.tdR, fontWeight: 600 }}>${addCost.toFixed(1)}M</td></tr>
              <tr><td style={S.td}>Blended EV/EBITDA</td><td style={S.tdR}>{fm.mult(sel.entryMultiple)}</td><td style={S.tdR}>{addEbitda > 0 ? fm.mult(addCost / addEbitda) : "—"}</td><td style={{ ...S.tdR, fontWeight: 600 }}>{(baseEbitda + addEbitda) > 0 ? fm.mult((sel.purchasePrice + addCost) / (baseEbitda + addEbitda)) : "—"}</td></tr>
            </tbody></table>);
          })()}
        </div>
      </div>)}

      {tab === "docs" && (<div>
        {(() => { const docs = sel.documents || {}; const pa = docs.purchaseAgreement; const oa = docs.operatingAgreement; const tsa = docs.tsa; return (<div>
          {pa && <div style={S.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <h3 style={{ ...S.h3, margin: 0 }}>Purchase Agreement</h3>
              <a href={pa.onedrive} target="_blank" rel="noopener noreferrer" style={{ ...S.btn(), textDecoration: "none", display: "inline-block" }}>Open in OneDrive ↗</a>
            </div>
            <div style={{ fontSize: 16, color: T.txM, marginBottom: 12 }}>{pa.name} · Uploaded {pa.uploadDate}</div>
            <h3 style={{ ...S.h3, fontSize: 16 }}>Key Provisions</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[["Purchase Price", pa.summary?.purchasePrice], ["Adjustments", pa.summary?.adjustments], ["Indemnity Caps & Baskets", pa.summary?.indemCaps], ["Reps & Warranties Survival", pa.summary?.repsSurvival], ["Non-Compete", pa.summary?.nonCompete], ["Earnout", pa.summary?.earnout], ["Mgmt Equity / Rollover", pa.summary?.mgmtEquity]].map(([l, v]) => v && (
                <div key={l} style={{ padding: "10px 14px", background: T.bg, borderRadius: 6 }}>
                  <span style={S.lbl}>{l}</span>
                  <p style={{ margin: "4px 0 0", fontSize: 16, color: T.tx, lineHeight: 1.5 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>}

          {oa && <div style={S.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <h3 style={{ ...S.h3, margin: 0 }}>Operating Agreement</h3>
              <a href={oa.onedrive} target="_blank" rel="noopener noreferrer" style={{ ...S.btn(), textDecoration: "none", display: "inline-block" }}>Open in OneDrive ↗</a>
            </div>
            <div style={{ fontSize: 16, color: T.txM, marginBottom: 12 }}>{oa.name} · Uploaded {oa.uploadDate}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[["Distribution Waterfall", oa.summary?.distributionWaterfall], ["Governance", oa.summary?.governance], ["Consent Rights", oa.summary?.consentRights]].map(([l, v]) => v && (
                <div key={l} style={{ padding: "10px 14px", background: T.bg, borderRadius: 6 }}>
                  <span style={S.lbl}>{l}</span>
                  <p style={{ margin: "4px 0 0", fontSize: 16, color: T.tx, lineHeight: 1.5 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>}

          {tsa && <div style={S.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <h3 style={{ ...S.h3, margin: 0 }}>Transition Services Agreement</h3>
              <a href={tsa.onedrive} target="_blank" rel="noopener noreferrer" style={{ ...S.btn(), textDecoration: "none", display: "inline-block" }}>Open in OneDrive ↗</a>
            </div>
            <div style={{ fontSize: 16, color: T.txM, marginBottom: 12 }}>Term: {tsa.term} · Expires: {tsa.expiration}</div>
            <h3 style={{ ...S.h3, fontSize: 16 }}>Milestones</h3>
            {(tsa.milestones || []).map((m, i) => (
              <div key={i} style={{ padding: "8px 14px", background: T.bg, borderRadius: 6, marginBottom: 5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div><span style={{ fontWeight: 600, fontSize: 16 }}>{m.task}</span><span style={{ fontSize: 16, color: T.txM, marginLeft: 10 }}>Due: {m.due}</span></div>
                <span style={S.badge(m.status === "Complete" ? T.grn : m.status === "In Progress" ? T.warn : T.red)}>{m.status}</span>
              </div>
            ))}
          </div>}
          {!tsa && <div style={S.card}><h3 style={S.h3}>Transition Services Agreement</h3><p style={{ fontSize: 16, color: T.txM, margin: 0 }}>No TSA for this deal.</p></div>}

          <div style={S.card}>
            <h3 style={S.h3}>Employment Agreements</h3>
            {(docs.employmentAgreements || []).map((ea, i) => (
              <div key={i} style={{ padding: "12px 14px", background: T.bg, borderRadius: 6, marginBottom: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 18 }}>{ea.name}</span>
                  <a href={ea.onedrive} target="_blank" rel="noopener noreferrer" style={{ color: T.acc, fontSize: 16, textDecoration: "none" }}>Open ↗</a>
                </div>
                <div style={S.g3}>
                  {[["Term", ea.term], ["Base Salary", ea.baseSalary], ["Bonus", ea.bonus], ["Non-Compete", ea.nonCompete], ["Severance", ea.severance]].map(([l, v]) => (
                    <div key={l}><span style={S.lbl}>{l}</span><p style={{ margin: 0, fontSize: 16 }}>{v || "—"}</p></div>
                  ))}
                </div>
              </div>
            ))}
            {!(docs.employmentAgreements || []).length && <p style={{ fontSize: 16, color: T.txM, margin: 0 }}>No employment agreements uploaded.</p>}
          </div>

          <div style={S.card}><h3 style={S.h3}>Upload Document</h3><div style={{ border: `2px dashed ${T.bdr}`, borderRadius: 8, padding: 24, textAlign: "center" }}><div style={{ fontSize: 28 }}>📎</div><p style={{ fontSize: 16, color: T.txM, margin: "6px 0 0" }}>Drop PA, OA, TSA, or Employment Agreement — auto-generates key provision summaries</p></div></div>
        </div>); })()}
      </div>)}

      {tab === "cap table" && (<div>
        {(() => {
          const cap = sel.capTable || [];
          const totalCommit = cap.reduce((s, c) => s + c.commitment, 0);
          const latestEbitda = sel.financials.annualEbitda[sel.financials.annualEbitda.length - 2] || 0;
          const impliedEV = latestEbitda * (sel.entryMultiple + 1);
          const totalEquityValue = impliedEV - sel.currentDebt + sel.currentCash;
          return (<div>
            <div style={S.g3}>
              <Stat value={`$${totalCommit.toFixed(1)}M`} label="Total Committed" color={T.acc} />
              <Stat value={`$${totalEquityValue.toFixed(1)}M`} label="Equity Value" color={T.grn} />
              <Stat value={fm.mult(totalEquityValue / totalCommit)} label="Blended MOIC" color={T.warn} />
            </div>
            <div style={{ ...S.card, overflow: "auto" }}>
              <h3 style={S.h3}>Cap Table</h3>
              <table style={S.tbl}>
                <thead><tr><th style={S.th}>Investor</th><th style={S.th}>Type</th><th style={S.thR}>Committed</th><th style={S.thR}>Ownership</th><th style={S.thR}>Pref Return</th><th style={S.thR}>Implied Value</th><th style={S.thR}>MOIC</th></tr></thead>
                <tbody>
                  {cap.map((c, i) => {
                    const implVal = totalEquityValue * (c.ownership / 100);
                    const moic = c.commitment > 0 ? implVal / c.commitment : null;
                    const contact = c.contactId ? state.contacts.find(ct => ct.id === c.contactId) : null;
                    const typeColor = c.type === "GP" ? T.acc : c.type === "LP" ? T.grn : c.type === "Rollover" ? T.warn : T.purple;
                    return (<tr key={i} style={c.type === "GP" ? { background: T.bg } : {}}>
                      <td style={S.td}>{contact ? <CLink contact={contact} style={{ fontWeight: 600 }} /> : <span style={{ fontWeight: 600 }}>{c.investor}</span>}</td>
                      <td style={S.td}><span style={S.badge(typeColor)}>{c.type}</span></td>
                      <td style={S.tdR}>{c.commitment > 0 ? `$${c.commitment.toFixed(1)}M` : "—"}</td>
                      <td style={{ ...S.tdR, fontWeight: 600 }}>{c.ownership.toFixed(1)}%</td>
                      <td style={S.tdR}>{c.prefReturn > 0 ? `${c.prefReturn}%` : "—"}</td>
                      <td style={{ ...S.tdR, fontWeight: 600, color: T.grn }}>${implVal.toFixed(2)}M</td>
                      <td style={{ ...S.tdR, fontWeight: 600, color: moic && moic > 2 ? T.grn : moic && moic > 1 ? T.warn : T.txM }}>{moic ? fm.mult(moic) : "—"}</td>
                    </tr>);
                  })}
                  <tr style={{ borderTop: `2px solid ${T.bdr}` }}>
                    <td style={{ ...S.td, fontWeight: 700 }}>Total</td><td style={S.td}></td>
                    <td style={{ ...S.tdR, fontWeight: 700 }}>${totalCommit.toFixed(1)}M</td>
                    <td style={{ ...S.tdR, fontWeight: 700 }}>{cap.reduce((s, c) => s + c.ownership, 0).toFixed(1)}%</td>
                    <td style={S.tdR}></td>
                    <td style={{ ...S.tdR, fontWeight: 700, color: T.grn }}>${totalEquityValue.toFixed(1)}M</td>
                    <td style={S.tdR}></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={S.card}>
              <h3 style={S.h3}>Distribution Waterfall</h3>
              {sel.documents?.operatingAgreement?.summary?.distributionWaterfall ? (
                <div style={{ padding: "12px 16px", background: T.bg, borderRadius: 8, fontSize: 16, lineHeight: 1.6 }}>{sel.documents.operatingAgreement.summary.distributionWaterfall}</div>
              ) : <p style={{ fontSize: 16, color: T.txM, margin: 0 }}>No waterfall defined.</p>}
            </div>

            <div style={S.card}><h3 style={S.h3}>Upload Updated Cap Table</h3><div style={{ border: `2px dashed ${T.bdr}`, borderRadius: 8, padding: 24, textAlign: "center" }}><div style={{ fontSize: 28 }}>📊</div><p style={{ fontSize: 16, color: T.txM, margin: "6px 0 0" }}>Upload Excel cap table to update investor positions</p></div></div>
          </div>);
        })()}
      </div>)}
    </div>);
  }

  // Consolidated portfolio view
  return (<div>
    <div style={{ marginBottom: 14 }}><h1 style={S.h1}>Portfolio</h1><span style={{ fontSize: 16, color: T.txM }}>{state.portfolio.length} companies · Consolidated view</span></div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12 }}>
      <Stat value={`$${totalRev.toFixed(0)}M`} label="Agg. Revenue" color={T.acc} />
      <Stat value={`$${totalEbitda.toFixed(1)}M`} label="Agg. EBITDA" color={T.grn} />
      <Stat value={`$${totalEquity.toFixed(1)}M`} label="Total Invested" color={T.purple} />
      <Stat value={`$${totalEV.toFixed(0)}M`} label="Est. Portfolio EV" color={"#06b6d4"} />
      <Stat value={fm.mult(totalEV / totalEquity)} label="Blended MOIC" color={T.warn} />
    </div>
    <div style={{ ...S.card, overflow: "auto" }}><h3 style={S.h3}>Side-by-Side Comparison ($M)</h3>
      <table style={S.tbl}><thead><tr><th style={S.th}>Metric</th>{state.portfolio.map(p => <th key={p.id} style={S.thR}>{p.name}</th>)}<th style={S.thR}>Total</th></tr></thead><tbody>
        {[["Revenue (LY)", p => { const r = p.financials.annualRev; return r[r.length - 2] || 0; }], ["EBITDA (LY)", p => { const e = p.financials.annualEbitda; return e[e.length - 2] || 0; }], ["Margin", p => { const r = p.financials.annualRev, e = p.financials.annualEbitda; return r[r.length - 2] > 0 ? (e[e.length - 2] / r[r.length - 2] * 100) : 0; }, true], ["Purchase Price", p => p.purchasePrice], ["Equity Invested", p => p.equityInvested], ["Current Debt", p => p.currentDebt], ["Entry Multiple", p => p.entryMultiple, false, true], ["Implied EV", p => { const e = p.financials.annualEbitda; return (e[e.length - 2] || 0) * (p.entryMultiple + 1); }], ["Equity Value", p => { const e = p.financials.annualEbitda; return (e[e.length - 2] || 0) * (p.entryMultiple + 1) - p.currentDebt + p.currentCash; }], ["MOIC", p => { const e = p.financials.annualEbitda; const ev = (e[e.length - 2] || 0) * (p.entryMultiple + 1); return (ev - p.currentDebt + p.currentCash) / p.equityInvested; }, false, true]].map(([label, fn, isPct, isMult]) => (
          <tr key={label} style={["Revenue (LY)", "EBITDA (LY)", "Implied EV", "MOIC"].includes(label) ? { background: T.bg } : {}}>
            <td style={{ ...S.td, fontWeight: ["Revenue (LY)", "EBITDA (LY)", "Implied EV", "MOIC"].includes(label) ? 700 : 400 }}>{label}</td>
            {state.portfolio.map(p => { const v = fn(p); return <td key={p.id} style={{ ...S.tdR, fontWeight: 600 }}>{isPct ? fm.pct(v) : isMult ? fm.mult(v) : `$${v.toFixed(1)}`}</td>; })}
            <td style={{ ...S.tdR, fontWeight: 700 }}>{isPct ? "—" : isMult ? "—" : `$${state.portfolio.reduce((s, p) => s + fn(p), 0).toFixed(1)}`}</td>
          </tr>
        ))}
      </tbody></table>
    </div>
    <div style={S.g3}>{state.portfolio.map(p => {
      const fin = p.financials, rev = fin.annualRev[fin.annualRev.length - 2] || 0, eb = fin.annualEbitda[fin.annualEbitda.length - 2] || 0;
      const ev = eb * (p.entryMultiple + 1), eqVal = ev - p.currentDebt + p.currentCash;
      return (<div key={p.id} onClick={() => setSelId(p.id)} style={{ ...S.card, cursor: "pointer", borderLeft: `3px solid ${T.acc}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <h3 style={{ ...S.h3, margin: 0 }}>{p.name}</h3><span style={S.badge(T.grn)}>Active</span>
        </div>
        <div style={{ fontSize: 18, color: T.txM, marginBottom: 10 }}>{p.industry}</div>
        <div style={S.g2}>
          <div><span style={S.lbl}>Revenue</span><div style={{ fontSize: 18, fontWeight: 700, color: T.acc }}>${rev.toFixed(1)}M</div></div>
          <div><span style={S.lbl}>EBITDA</span><div style={{ fontSize: 18, fontWeight: 700, color: T.grn }}>${eb.toFixed(1)}M</div></div>
          <div><span style={S.lbl}>Equity Value</span><div style={{ fontSize: 18, fontWeight: 700, color: T.warn }}>${eqVal.toFixed(1)}M</div></div>
          <div><span style={S.lbl}>MOIC</span><div style={{ fontSize: 18, fontWeight: 700, color: T.purple }}>{fm.mult(eqVal / p.equityInvested)}</div></div>
        </div>
        <div style={{ marginTop: 8, fontSize: 24, color: T.txM }}>Next board: {p.nextBoardMeeting}</div>
      </div>);
    })}</div>

    <div style={S.card}>
      <h3 style={S.h3}>LP Exposure Across Portfolio</h3>
      {(() => {
        const lpMap = {};
        state.portfolio.forEach(p => {
          const latestEbitda = p.financials.annualEbitda[p.financials.annualEbitda.length - 2] || 0;
          const impliedEV = latestEbitda * (p.entryMultiple + 1);
          const eqVal = impliedEV - p.currentDebt + p.currentCash;
          (p.capTable || []).forEach(c => {
            if (c.type === "GP" || c.type === "Incentive") return;
            const key = c.investor;
            if (!lpMap[key]) lpMap[key] = { investor: c.investor, type: c.type, contactId: c.contactId, deals: [], totalCommit: 0, totalImplied: 0 };
            const implVal = eqVal * (c.ownership / 100);
            lpMap[key].deals.push({ company: p.name, commitment: c.commitment, ownership: c.ownership, impliedValue: implVal });
            lpMap[key].totalCommit += c.commitment;
            lpMap[key].totalImplied += implVal;
          });
        });
        const lps = Object.values(lpMap).sort((a, b) => b.totalCommit - a.totalCommit);
        return (<table style={S.tbl}>
          <thead><tr><th style={S.th}>Investor</th><th style={S.th}>Type</th>{state.portfolio.map(p => <th key={p.id} style={S.thR}>{p.name}</th>)}<th style={S.thR}>Total Committed</th><th style={S.thR}>Total Implied</th><th style={S.thR}>Blended MOIC</th></tr></thead>
          <tbody>
            {lps.map((lp, i) => {
              const contact = lp.contactId ? state.contacts.find(c => c.id === lp.contactId) : null;
              return (<tr key={i}>
                <td style={S.td}>{contact ? <CLink contact={contact} style={{ fontWeight: 600 }} /> : <span style={{ fontWeight: 600 }}>{lp.investor}</span>}</td>
                <td style={S.td}><span style={S.badge(lp.type === "LP" ? T.grn : T.warn)}>{lp.type}</span></td>
                {state.portfolio.map(p => { const d = lp.deals.find(dl => dl.company === p.name); return <td key={p.id} style={S.tdR}>{d ? `$${d.commitment.toFixed(1)}M` : "—"}</td>; })}
                <td style={{ ...S.tdR, fontWeight: 700 }}>${lp.totalCommit.toFixed(1)}M</td>
                <td style={{ ...S.tdR, fontWeight: 700, color: T.grn }}>${lp.totalImplied.toFixed(1)}M</td>
                <td style={{ ...S.tdR, fontWeight: 700, color: lp.totalImplied / lp.totalCommit > 2 ? T.grn : T.warn }}>{lp.totalCommit > 0 ? fm.mult(lp.totalImplied / lp.totalCommit) : "—"}</td>
              </tr>);
            })}
          </tbody>
        </table>);
      })()}
    </div>
  </div>);
}

// ─── NEWS ─────────────────────────────────────────────────────────────────
function News({ state }) {
  const [filter, setFilter] = useState("All");
  const allTags = [...new Set(state.news.flatMap(n => n.tags))].sort();
  const filtered = filter === "All" ? state.news : state.news.filter(n => n.tags.includes(filter));
  const alertKeywords = ["aerospace", "defense", "fire apparatus", "manufacturing", "automation", "AI"];
  const alerts = state.news.filter(n => n.relevance.length > 0);

  return (<div>
    <div style={{ marginBottom: 14 }}><h1 style={S.h1}>News & Intel</h1><span style={{ fontSize: 16, color: T.txM }}>Industry news auto-tagged to deals & portfolio</span></div>

    {alerts.length > 0 && <div style={{ ...S.card, borderLeft: `3px solid ${T.warn}` }}>
      <h3 style={{ ...S.h3, color: T.warn }}>Alerts — Relevant to Your Portfolio & Pipeline</h3>
      {alerts.map(n => (<div key={n.id} style={{ padding: "10px 14px", background: T.warn + "08", borderRadius: 6, marginBottom: 6, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 3 }}>{n.title}</div>
          <div style={{ fontSize: 18, color: T.txM }}>{n.source} · {n.date}</div>
          <div style={{ display: "flex", gap: 4, marginTop: 4 }}>{n.relevance.map(r => <span key={r} style={S.badge(T.warn)}>{r}</span>)}</div>
        </div>
      </div>))}
    </div>}

    <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
      <button style={S.nb(filter === "All")} onClick={() => setFilter("All")}>All</button>
      {allTags.map(t => <button key={t} style={S.nb(filter === t)} onClick={() => setFilter(t)}>{t}</button>)}
    </div>

    <div style={S.card}>
      <h3 style={S.h3}>Feed ({filtered.length} articles)</h3>
      {filtered.map(n => (<div key={n.id} style={{ padding: "12px 16px", background: T.bg, borderRadius: 8, marginBottom: 8, borderLeft: n.relevance.length > 0 ? `3px solid ${T.warn}` : `3px solid ${T.bdr}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 3 }}>{n.title}</div>
            <div style={{ fontSize: 18, color: T.txM }}>{n.source} · {n.date}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4, marginTop: 6, flexWrap: "wrap" }}>
          {n.tags.map(t => <span key={t} style={S.badge(T.acc)}>{t}</span>)}
          {n.relevance.map(r => <span key={r} style={S.badge(T.warn)}>{r}</span>)}
        </div>
      </div>))}
    </div>

    <div style={S.card}>
      <h3 style={S.h3}>RSS Feed Configuration</h3>
      <div style={S.g2}>
        {[["Defense News", "defensenews.com/rss"], ["Manufacturing Dive", "manufacturingdive.com/rss"], ["Fire Engineering", "fireengineering.com/rss"], ["PitchBook News", "pitchbook.com/rss"], ["American Metal Market", "amm.com/rss"], ["Reuters Manufacturing", "reuters.com/manufacturing/rss"]].map(([name, url]) => (
          <div key={name} style={{ padding: "8px 12px", background: T.bg, borderRadius: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><div style={{ fontWeight: 600, fontSize: 18 }}>{name}</div><div style={{ fontSize: 24, color: T.txM }}>{url}</div></div>
            <span style={S.badge(T.grn)}>Active</span>
          </div>
        ))}
      </div>
    </div>
  </div>);
}

function Network({ state }) {
  const ref = useRef(null), cRef = useRef(null);
  useEffect(() => {
    if (!ref.current || !cRef.current) return;
    const svg = d3.select(ref.current); svg.selectAll("*").remove();
    const w = cRef.current.clientWidth, h = Math.max(400, window.innerHeight - 140);
    svg.attr("width", w).attr("height", h);
    const nodes = [{ id: "you", name: "Caleb", cat: "You", r: 14 }, ...state.contacts.map(c => ({ id: c.id, name: c.name, cat: c.category, r: 5 + (c.interactions?.length || 0) * 1.5 }))];
    const links = state.contacts.map(c => ({ source: "you", target: c.id, str: .3 }));
    state.deals.forEach(d => { const dc = d.contacts || []; for (let i = 0; i < dc.length; i++) for (let j = i + 1; j < dc.length; j++) links.push({ source: dc[i], target: dc[j], str: .6 }); });
    const cc = { You: T.acc, "Deal Broker": T.warn, Attorney: T.purple, "LP / Co-Investor": T.grn, "Management Team": T.red, "Potential Operator": "#06b6d4", Lender: "#14b8a6", "Operating Advisor": "#ec4899" };
    const sim = d3.forceSimulation(nodes).force("link", d3.forceLink(links).id(d => d.id).distance(60).strength(d => d.str)).force("charge", d3.forceManyBody().strength(-160)).force("center", d3.forceCenter(w / 2, h / 2)).force("collision", d3.forceCollide().radius(d => d.r + 6));
    const g = svg.append("g");
    svg.call(d3.zoom().scaleExtent([.3, 3]).on("zoom", e => g.attr("transform", e.transform)));
    g.append("g").selectAll("line").data(links).join("line").attr("stroke", T.bdr).attr("stroke-opacity", .4).attr("stroke-width", d => d.str > .5 ? 1.5 : .7);
    const node = g.append("g").selectAll("g").data(nodes).join("g").call(d3.drag().on("start", (e, d) => { if (!e.active) sim.alphaTarget(.3).restart(); d.fx = d.x; d.fy = d.y; }).on("drag", (e, d) => { d.fx = e.x; d.fy = e.y; }).on("end", (e, d) => { if (!e.active) sim.alphaTarget(0); d.fx = null; d.fy = null; }));
    node.append("circle").attr("r", d => d.r).attr("fill", d => cc[d.cat] || T.txD).attr("stroke", d => d.id === "you" ? "#fff" : "none").attr("stroke-width", 1.5).style("cursor", "pointer");
    node.append("text").text(d => d.name.split(" ")[0]).attr("dy", d => d.r + 10).attr("text-anchor", "middle").attr("fill", T.txM).attr("font-size", 8).attr("font-weight", 600);
    sim.on("tick", () => { g.selectAll("line").attr("x1", d => d.source.x).attr("y1", d => d.source.y).attr("x2", d => d.target.x).attr("y2", d => d.target.y); node.attr("transform", d => `translate(${d.x},${d.y})`); });
    return () => sim.stop();
  }, [state.contacts, state.deals]);
  return (<div><div style={{ marginBottom: 12 }}><h1 style={S.h1}>Network</h1><span style={{ fontSize: 16, color: T.txM }}>Drag nodes · Scroll to zoom</span></div><div ref={cRef} style={{ ...S.card, padding: 0, overflow: "hidden" }}><svg ref={ref} style={{ display: "block", background: T.bg }} /></div><div style={{ display: "flex", gap: 16, flexWrap: "wrap", padding: "8px 0" }}>{[["You", T.acc], ["Broker", T.warn], ["Attorney", T.purple], ["LP", T.grn], ["Mgmt", T.red], ["Operator", "#06b6d4"], ["Lender", "#14b8a6"]].map(([l, c]) => <span key={l} style={{ fontSize: 18, color: c, fontWeight: 600 }}>● {l}</span>)}</div></div>);
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [page, setPage] = useState("dashboard");
  return (<div style={S.app}>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
    <style>{`*{margin:0;padding:0;box-sizing:border-box}html{font-size:120%}body,#root{height:100%;width:100%;overflow:hidden;margin:0;padding:0}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:${T.bg}}::-webkit-scrollbar-thumb{background:${T.bdr};border-radius:3px}::-webkit-scrollbar-thumb:hover{background:${T.txD}}input[type=number]::-webkit-inner-spin-button{opacity:1}`}</style>
    <header style={S.hdr}>
      <div style={{ fontSize: 24, fontWeight: 700, display: "flex", alignItems: "center", gap: 10 }}><div style={{ width: 38, height: 38, borderRadius: 8, background: `linear-gradient(135deg,${T.acc},#6A89A7)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 17, color: "#1a2a35" }}>C</div>Command <span style={{ fontWeight: 400, color: T.txM }}>Center</span></div>
      <nav style={S.nav}>{[["dashboard", "Dashboard"], ["contacts", "Contacts"], ["deals", "Deals"], ["portfolio", "Portfolio"], ["news", "News"]].map(([k, l]) => <button key={k} style={S.nb(page === k)} onClick={() => setPage(k)}>{l}</button>)}</nav>
      <span style={{ fontSize: 18, color: T.txD }}>v2.0</span>
    </header>
    <main style={S.main}>
      {page === "dashboard" && <Dashboard state={state} />}
      {page === "contacts" && <Contacts state={state} dispatch={dispatch} />}
      {page === "deals" && <Deals state={state} dispatch={dispatch} />}
      {page === "portfolio" && <Portfolio state={state} />}
      {page === "news" && <News state={state} />}
    </main>
  </div>);
}
