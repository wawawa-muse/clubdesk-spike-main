// ClubDesk fictional demo data and page logic. No real personal data, booking or payment.
export class App {
  static SESSIONS = [
    {id:"CD-101",club:"Harbour Judo Club",activity:"Judo foundations",day:"Saturday",time:"10:00",level:"beginner",ageBands:["teen","adult"],location:"harbour",price:15,spots:6,venue:"Demo Community Hall"},
    {id:"CD-102",club:"Northside Coding Club",activity:"Python starters",day:"Saturday",time:"13:00",level:"beginner",ageBands:["teen","adult"],location:"northside",price:10,spots:9,venue:"Demo Community Hall"},
    {id:"CD-103",club:"Harbour Judo Club",activity:"Judo intermediate",day:"Sunday",time:"14:00",level:"intermediate",ageBands:["adult"],location:"harbour",price:18,spots:3,venue:"Demo Community Hall"},
    {id:"CD-104",club:"Riverside Art Club",activity:"Sketching outdoors",day:"Sunday",time:"09:30",level:"all",ageBands:["child","teen","adult"],location:"riverside",price:8,spots:12,venue:"Riverside Pavilion"},
    {id:"CD-105",club:"Northside Coding Club",activity:"Web builders",day:"Sunday",time:"15:00",level:"intermediate",ageBands:["teen","adult"],location:"northside",price:12,spots:0,venue:"Demo Community Hall"}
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
      return {ok:true, fictional:true, sessions:rows, venuePartner:{name:"Demo Community Venue",link:"https://clubdesk-spike-venue.netlify.app/"}, note:"Prices are fictional demo prices in dollars. Spots are demo data, not live availability."};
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
        note:"Local simulation only. Nothing was reserved and no club was contacted."};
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
  if(el) el.innerHTML="<table><tr><th>Id</th><th>Club</th><th>Activity</th><th>When</th><th>Level</th><th>Price</th></tr>"+
    App.SESSIONS.map(s=>`<tr><td>${s.id}</td><td>${s.club}</td><td>${s.activity}</td><td>${s.day} ${s.time}</td><td>${s.level}</td><td>$${s.price}</td></tr>`).join("")+"</table>";
  const demo=document.querySelector("#zero-key-demo");
  if(demo) demo.addEventListener("click",()=>{
    const r=App.page.getSchedule({day:"Saturday",level:"beginner",ageBand:"adult",maxPrice:20});
    document.querySelector("#zero-key-out").textContent=
      "Zero-key guided demo (same get_schedule action, no model):\n"+JSON.stringify(r.sessions,null,2);
  });
}
