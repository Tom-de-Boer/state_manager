

export type Dispatch<Msg> = (msg: Msg) => void;
export type Init<Model> = () => Model;
export type Update<Msg, Model> = (msg: Msg, model: Model) => Model;


export interface ViewParms<Msg,Model> {
  attributes: {
    model: Model;
  };
  events: {
    dispatch: Dispatch<Msg>;
  };
}
export type View<Msg,Model, ViewElement> = (parms: ViewParms<Msg,Model>) => ViewElement;

export interface CreateAppParms<Msg, Model, ViewElement> {
  init: Init<Model>;
  update: Update<Msg, Model>;
  view: View<Msg, Model, ViewElement>;
}

export type CreateApp<Msg, Model, ViewElement> = (parms: CreateAppParms<Msg, Model, ViewElement>) => (() => ViewElement);

export interface RenderAppParms<Msg, Model, ViewElement> {
  containerDomElement: HTMLElement;
  init: Init<Model>;
  update: Update<Msg, Model>;
  view: View<Msg, Model, ViewElement>;
}
export type RenderApp<Msg, Model, ViewElement> = (parms: RenderAppParms<Msg, Model, ViewElement>) => void;

type Exact<T> = {[k: string | number | symbol]: never} & T

export type Msg<T extends string, Data> = Expand<Exact<{
  type: T,
  data: Data,
}>>

export type Msg2<T extends string, Data> = {
  type: T,
  data: Data,
}


// expands object types one level deep
type Expand<T> = T extends infer O ? { [K in keyof O]: O[K] } : never;

// expands object types recursively
type ExpandRecursively<T> = T extends object
  ? T extends infer O ? { [K in keyof O]: ExpandRecursively<O[K]> } : never
  : T;

