import { createStore } from "redux";
import Reducerredux, { initialState } from "./Reduceredux";
export const store = createStore(Reducerredux, initialState);
