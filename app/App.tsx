import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import Main from "./app/index";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { persistor } from "./app/store/index";
import { ToastProvider } from "react-native-toast-notifications";
import { enableScreens } from "react-native-screens";
import { SheetProvider } from "react-native-actions-sheet";
import "./app/components/ui/Actionsheets";
const queryClient = new QueryClient();

enableScreens();
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <ToastProvider duration={2000} animationType={"zoom-in"}>
          <PersistGate loading={null} persistor={persistor}>
            <SheetProvider>
              <Main />
            </SheetProvider>
          </PersistGate>
        </ToastProvider>
      </Provider>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
