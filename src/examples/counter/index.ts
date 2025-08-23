import type {Msg, Init, Update} from "../../indexTypes";

export type MsgCounter = 
      Msg<"increment", null>
    | Msg<"decrement", null>
    | Msg<"reset", null>

export type ModelCounter = {
    counter: number,
}

export type InitCounter = Init<ModelCounter>

export type UpdateCounter = Update<MsgCounter, ModelCounter>






