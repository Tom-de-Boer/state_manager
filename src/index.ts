

// let model;

/**
 * * @template Msg
 * * @template Model
 * @type {import("./FrameworkType").CreateApp<Msg,Model>}
 */
export function createApp({ init, update, view }) {
  let model = init();
  return function () {
    // _reactState is deliberately never used. The useState here is used to trigger a rerender of react any time the dispatch function is fired.  
    // eslint-disable-next-line
    const [_reactState, setReactState] = useState({});
    const dispatch = (/** @type {any} */ msg) => {
      model = update(msg, model);
      setReactState({});
    };
    return view({ attributes: { model }, events: { dispatch } });
  };
}


/**
 * * @template Msg
 * * @template Model
 * @type {import("./FrameworkType").RenderApp<Msg,Model>}
 */
export function renderApp({ containerDomElement, init, update, view }) {
  const App = createApp({ init: init, update: update, view: view });
  ReactDOM.createRoot(containerDomElement).render(React.createElement(App));
}
