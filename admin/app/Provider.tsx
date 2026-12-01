"use client";

import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import { store } from "../redux/store";
import { ReactNode } from "react";

interface ProviderProps {
  children: ReactNode;
}

export function Providers({ children }: ProviderProps) {
  return (
    <Provider store={store}>
      {children}
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          // Keep toasts above MUI Modal (z-index ~1300)
          style: { zIndex: 99999 },
          duration: 4000,
          success: {
            style: {
              background: "#0f766e",
              color: "#fff",
            },
          },
          error: {
            style: {
              background: "#be123c",
              color: "#fff",
            },
          },
        }}
        containerStyle={{ zIndex: 99999 }}
      />
    </Provider>
  );
}
