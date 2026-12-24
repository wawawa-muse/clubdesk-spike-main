import { App } from "./script.js";
class SiteActions {
  static registerActions(actions){
    actions.register({name:"get_schedule",effect:"read",
      description:"Read fictional club sessions, optionally filtered by day, level, ageBand, location and maxPrice. Call before answering about sessions, prices, spots or tradeoffs. Returns demo data, not live availability.",
      inputSchema:{type:"object",additionalProperties:false,properties:{
        day:{type:"string",enum:["Friday","Saturday","Sunday"]},
        level:{type:"string",enum:["beginner","intermediate","all"]},
        ageBand:{type:"string",enum:["child","teen","adult"],description:"Age band only, never date of birth."},
        location:{type:"string",enum:["harbour","northside","riverside","eastfield","westgate"]},
        maxPrice:{type:"number",minimum:0}}},
      execute:(args)=>App.page.getSchedule(args)});
    actions.register({name:"check_eligibility",effect:"read",
      description:"Check locally whether an age band and level match a session id from website_get_schedule. Age band only; no personal data is stored or sent.",
      inputSchema:{type:"object",additionalProperties:false,required:["sessionId","ageBand","level"],properties:{
        sessionId:{type:"string",enum:App.page.catalogIds()},
        ageBand:{type:"string",enum:["child","teen","adult"]},
        level:{type:"string",enum:["beginner","intermediate"]}}},
      execute:(args)=>App.page.checkEligibility(args)});
    actions.register({name:"simulate_hold",effect:"write",
      description:"Simulate holding a place locally after the visitor confirms the session id shown to them. for a session id from website_get_schedule. This reserves nothing, contacts nobody, and can be undone by ignoring it. Never describe it as a real reservation.",
      inputSchema:{type:"object",additionalProperties:false,required:["sessionId"],properties:{
        sessionId:{type:"string",enum:App.page.catalogIds()}}},
      execute:(args)=>App.page.simulateHold(args)});
    actions.register({name:"export_enquiry",effect:"read",
      description:"Draft an enquiry message for a session id from website_get_schedule. Draft only; it is not sent.",
      inputSchema:{type:"object",additionalProperties:false,required:["sessionId"],properties:{
        sessionId:{type:"string",enum:App.page.catalogIds()}}},
      execute:(args)=>App.page.exportEnquiry(args)});
  }
}
export const registerActions = SiteActions.registerActions;
