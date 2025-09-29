import React from "react";
import { Provider } from "react-redux";
import { store } from "./storeRedux";
import ChildrenForRedux from "./ChildrenForRedux";
function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <ChildrenForRedux />
      </div>
    </Provider>
  );
}
export default App;
