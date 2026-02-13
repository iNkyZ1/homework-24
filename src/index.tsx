import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { RootStoreProvider } from "./app/providers/RootStoreProvider";
import { AppRouter } from "src/app/routes/AppRouter";
import "./index.scss";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <RootStoreProvider>
        <AppRouter />
      </RootStoreProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
