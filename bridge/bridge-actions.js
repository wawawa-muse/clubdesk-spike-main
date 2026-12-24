import { App } from "../script.js";
class BridgeActions {
  static registerActions(actions){
    actions.register({name:"get_schedule",effect:"read",availability:"bridge",callerOrigins:["*"],
      description:"Read fictional public club sessions, optionally filtered by day, level, ageBand, location and maxPrice. Demo data, not live availability.",
      inputSchema:{type:"object",additionalProperties:false,properties:{
        day:{type:"string",enum:["Friday","Saturday","Sunday"]},
        level:{type:"string",enum:["beginner","intermediate","all"]},
        ageBand:{type:"string",enum:["child","teen","adult"]},
        location:{type:"string",enum:["harbour","northside","riverside","eastfield","westgate"]},
        maxPrice:{type:"number",minimum:0}}},
      execute:(args)=>App.page.getSchedule(args)});
  }
}
export const registerActions = BridgeActions.registerActions;
