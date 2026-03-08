import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Auth from "./pages/Auth.tsx";
import Chat from "./pages/Chat.tsx";
import { Provider } from "react-redux"
import {store} from "./redux/store.ts"

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        index: true,
        Component:App
      },
      {
        path: "/auth",
        Component:Auth
      },
      {
        path: "/chat",
        Component:Chat
      }
    ]
  }
])

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
