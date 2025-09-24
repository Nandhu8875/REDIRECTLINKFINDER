import { createContext, useReducer, useContext } from 'react';
const AppContext = createContext();
const initialState = { user: null, cart: [], products: [], repairs: [] };
function reducer(state, action) { return state; }
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}
export function useAppContext() { return useContext(AppContext); }
