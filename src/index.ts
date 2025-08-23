
import type { CreateApp } from "./indexTypes";

// export type Identity = <Model>( model:Model) => Model;

// export const identity: Identity = (model) => model;

export const createApp: CreateApp =({ init, update, view }) => {
  let model = init();
  return function () {
    // _reactState is deliberately never used. The useState here is used to trigger a rerender of react any time the dispatch function is fired.  
    // const [_reactState, setReactState] = useState({});
    return view({ 
      attributes: { model }, 
      events: { 
        dispatch:( msg) => {
          model = update(msg, model);
          // setReactState({});
        }
     } 
    });
  };
}


// // /**
// //  * * @template Msg
// //  * * @template Model
// //  * @type {import("./FrameworkType").RenderApp<Msg,Model>}
// //  */
// export function renderApp({ containerDomElement, init, update, view }) {
//   //const App = 
//   createApp({ init: init, update: update, view: view });
//   //ReactDOM.createRoot(containerDomElement).render(React.createElement(App));
// }
