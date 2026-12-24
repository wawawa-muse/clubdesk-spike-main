// ClubDesk fictional demo data and page logic. No real personal data, booking or payment.
export class App {
  static SESSIONS = [
    {"id": "CD-101", "club": "Harbour Judo Club", "activity": "Judo foundations", "day": "Saturday", "time": "10:00", "durationMin": 90, "level": "beginner", "ageBands": ["teen", "adult"], "location": "harbour", "price": 15, "spots": 6, "venue": "Demo Community Hall", "travelMinutes": 12, "facilities": ["mats", "changing room", "step-free"]},
    {"id": "CD-102", "club": "Northside Coding Club", "activity": "Python starters", "day": "Saturday", "time": "13:00", "durationMin": 120, "level": "beginner", "ageBands": ["teen", "adult"], "location": "northside", "price": 10, "spots": 9, "venue": "Demo Community Hall", "travelMinutes": 25, "facilities": ["tables", "projector", "step-free"]},
    {"id": "CD-103", "club": "Harbour Judo Club", "activity": "Judo intermediate", "day": "Sunday", "time": "14:00", "durationMin": 90, "level": "intermediate", "ageBands": ["adult"], "location": "harbour", "price": 18, "spots": 3, "venue": "Demo Community Hall", "travelMinutes": 12, "facilities": ["mats", "changing room", "step-free"]},
    {"id": "CD-104", "club": "Riverside Art Club", "activity": "Sketching outdoors", "day": "Sunday", "time": "09:30", "durationMin": 120, "level": "all", "ageBands": ["child", "teen", "adult"], "location": "riverside", "price": 8, "spots": 12, "venue": "Riverside Pavilion", "travelMinutes": 30, "facilities": ["outdoor shelter", "tables"]},
    {"id": "CD-105", "club": "Northside Coding Club", "activity": "Web builders", "day": "Sunday", "time": "15:00", "durationMin": 120, "level": "intermediate", "ageBands": ["teen", "adult"], "location": "northside", "price": 12, "spots": 0, "venue": "Demo Community Hall", "travelMinutes": 25, "facilities": ["tables", "projector", "step-free"]},
    {"id": "CD-106", "club": "Eastfield Dance Studio", "activity": "Contemporary dance intro", "day": "Saturday", "time": "11:30", "durationMin": 60, "level": "beginner", "ageBands": ["child", "teen"], "location": "eastfield", "price": 9, "spots": 8, "venue": "Eastfield Studio", "travelMinutes": 18, "facilities": ["mirrors", "changing room", "step-free"]},
    {"id": "CD-107", "club": "Westgate Chess Club", "activity": "Chess tactics", "day": "Friday", "time": "19:00", "durationMin": 90, "level": "intermediate", "ageBands": ["teen", "adult"], "location": "westgate", "price": 6, "spots": 14, "venue": "Westgate Hall", "travelMinutes": 20, "facilities": ["tables", "quiet room", "step-free"]},
    {"id": "CD-108", "club": "Harbour Swimming Circle", "activity": "Technique drills", "day": "Saturday", "time": "08:00", "durationMin": 60, "level": "intermediate", "ageBands": ["adult"], "location": "harbour", "price": 16, "spots": 5, "venue": "Harbour Pool Annex", "travelMinutes": 10, "facilities": ["pool", "lockers", "step-free"]},
    {"id": "CD-109", "club": "Riverside Art Club", "activity": "Watercolour basics", "day": "Saturday", "time": "15:30", "durationMin": 90, "level": "beginner", "ageBands": ["adult"], "location": "riverside", "price": 11, "spots": 7, "venue": "Riverside Pavilion", "travelMinutes": 30, "facilities": ["tables", "outdoor shelter"]},
    {"id": "CD-110", "club": "Eastfield Robotics Club", "activity": "Robotics taster", "day": "Sunday", "time": "10:30", "durationMin": 120, "level": "beginner", "ageBands": ["child", "teen"], "location": "eastfield", "price": 14, "spots": 4, "venue": "Eastfield Studio", "travelMinutes": 18, "facilities": ["workbenches", "projector", "step-free"]},
    {"id": "CD-111", "club": "Westgate Language Circle", "activity": "Conversation practice", "day": "Sunday", "time": "16:00", "durationMin": 60, "level": "all", "ageBands": ["adult"], "location": "westgate", "price": 5, "spots": 16, "venue": "Westgate Hall", "travelMinutes": 20, "facilities": ["quiet room", "tables", "step-free"]},
    {"id": "CD-112", "club": "Northside Coding Club", "activity": "Game design studio", "day": "Friday", "time": "18:30", "durationMin": 120, "level": "intermediate", "ageBands": ["teen"], "location": "northside", "price": 13, "spots": 6, "venue": "Demo Community Hall", "travelMinutes": 25, "facilities": ["tables", "projector", "step-free"]},
    {"id": "CD-113", "club": "Harbour Judo Club", "activity": "Junior judo", "day": "Saturday", "time": "09:00", "durationMin": 60, "level": "beginner", "ageBands": ["child"], "location": "harbour", "price": 9, "spots": 10, "venue": "Demo Community Hall", "travelMinutes": 12, "facilities": ["mats", "changing room", "step-free"]},
    {"id": "CD-114", "club": "Eastfield Dance Studio", "activity": "Adult ballet barre", "day": "Sunday", "time": "12:00", "durationMin": 60, "level": "all", "ageBands": ["adult"], "location": "eastfield", "price": 12, "spots": 9, "venue": "Eastfield Studio", "travelMinutes": 18, "facilities": ["mirrors", "changing room", "step-free"]}
  ];
  static state = {version:0, simulatedHolds:[]};
  static page = {
    catalogIds(){ return App.SESSIONS.map(s=>s.id); },
    getSchedule(args={}){
      let rows=App.SESSIONS.filter(s=>
        (!args.day || s.day===args.day) &&
        (!args.level || s.level===args.level || s.level==="all") &&
        (!args.ageBand || s.ageBands.includes(args.ageBand)) &&
        (!args.location || s.location===args.location) &&
        (args.maxPrice===undefined || s.price<=args.maxPrice));
      const tradeoffs = rows.length ? {
        cheapest: rows.reduce((a,b)=>b.price<a.price?b:a).id,
        mostDemoSpots: rows.reduce((a,b)=>b.spots>a.spots?b:a).id,
        shortestTravel: rows.reduce((a,b)=>b.travelMinutes<a.travelMinutes?b:a).id,
        note: "Compare price, demo spots, travelMinutes, durationMin and facilities; no single session wins on every field."
      } : null;
      return {ok:true, fictional:true, count:rows.length, sessions:rows, tradeoffs, venuePartner:{name:"Demo Community Venue",link:"https://clubdesk-spike-venue.netlify.app/"}, note:"Prices are fictional demo prices in dollars. Spots are demo data, not live availability."};
    },
    checkEligibility(args){
      const s=App.SESSIONS.find(x=>x.id===args.sessionId);
      if(!s) return {ok:false,reason:"Unknown session id. Call website_get_schedule first.",field:"sessionId"};
      const ageOk=s.ageBands.includes(args.ageBand);
      const levelOk=s.level==="all"||s.level===args.level||(s.level==="beginner"&&args.level==="intermediate");
      return {ok:true,sessionId:s.id,eligible:ageOk&&levelOk,ageBandOk:ageOk,levelOk,spots:s.spots,
        reason: ageOk&&levelOk ? "Matches the published age band and level." : "Does not match the published age band or level.",
        privacy:"Checked locally from age band and level only. No date of birth was requested or stored."};
    },
    simulateHold(args){
      const s=App.SESSIONS.find(x=>x.id===args.sessionId);
      if(!s) return {ok:false,reason:"Unknown session id. Call website_get_schedule first.",field:"sessionId"};
      if(s.spots<=0) return {ok:false,reason:"This fictional session shows no demo spots.",field:"sessionId"};
      if(!App.state.simulatedHolds.includes(s.id)) App.state.simulatedHolds.push(s.id);
      App.state.version++;
      return {ok:true,simulatedHold:s.id,version:App.state.version,cancellable:true,
        confirmation:"Local demo only: this simulated hold was recorded in this page, can be ignored or cancelled, reserves nothing, and no club was contacted."};
    },
    exportEnquiry(args){
      const s=App.SESSIONS.find(x=>x.id===args.sessionId);
      if(!s) return {ok:false,reason:"Unknown session id. Call website_get_schedule first.",field:"sessionId"};
      return {ok:true,enquiryDraft:`Hello ${s.club}, I am interested in ${s.activity} (${s.id}) on ${s.day} at ${s.time} at ${s.venue}. Please tell me how to join.`,
        note:"Draft only. ClubDesk did not send it."};
    }
  };
}
if (typeof document!=="undefined") {
  const el=document.querySelector("#sessions");
  if(el) el.innerHTML="<table><thead><tr><th>Id</th><th>Club</th><th>Activity</th><th>When</th><th>Level</th><th>Ages</th><th>Price</th><th>Demo spots</th><th>Travel</th></tr></thead><tbody>"+
    App.SESSIONS.map(s=>`<tr><td>${s.id}</td><td>${s.club}</td><td>${s.activity}</td><td>${s.day} ${s.time}</td><td>${s.level}</td><td>${s.ageBands.join(", ")}</td><td>$${s.price}</td><td>${s.spots}</td><td>${s.travelMinutes} min</td></tr>`).join("")+"</tbody></table>";
  const demo=document.querySelector("#zero-key-demo");
  if(demo) demo.addEventListener("click",()=>{
    const r=App.page.getSchedule({day:"Saturday",level:"beginner",ageBand:"adult",maxPrice:20});
    document.querySelector("#zero-key-out").textContent=
      "Zero-key guided demo (same get_schedule action, no model): "+r.count+" matches. Cheapest "+r.tradeoffs.cheapest+", most demo spots "+r.tradeoffs.mostDemoSpots+", shortest travel "+r.tradeoffs.shortestTravel+".\n"+
      r.sessions.map(s=>`${s.id} ${s.activity} — ${s.day} ${s.time}, $${s.price}, ${s.spots} demo spots, ${s.travelMinutes} min travel`).join("\n");
  });
}
