import type {Msg, Init} from "../../indexTypes";

export type MsgCounter = 
      Msg<"increment", null>
    | Msg<"decrement", null>
    | Msg<"reset", null>

export type Model = {
    counter: number,
}

export type InitCounter = Init<Model>




