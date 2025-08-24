import phoneSlice from "./slices/phoneSlice";
import authSlice from "./slices/authSlice";
import settingsSlice from "./slices/settingsSlice";
import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { combineReducers } from "@reduxjs/toolkit";

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["auth", "settings"],
};
const reducers = {
  phone: phoneSlice.reducer,
  auth: authSlice.reducer,
  settings: settingsSlice.reducer,
};
const persistedReducer = persistReducer(
  persistConfig,
  combineReducers(reducers)
);

export const { update, updateCode, updateCountry } = phoneSlice.actions;
export const { login, logout } = authSlice.actions;
export const { updateBiometrics, controlVerify } = settingsSlice.actions;
export interface StateTypes {
  phone: { no: string; country: { name: string }; code: string };
  auth: { token: string; isAuth: boolean };
  settings: { biometrics: boolean; verified: boolean };
}
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});
export const persistor = persistStore(store);
export default store;
