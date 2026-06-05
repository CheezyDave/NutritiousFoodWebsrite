import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { GoFoods } from "./components/GoFoods";
import { GrowFoods } from "./components/GrowFoods";
import { GlowFoods } from "./components/GlowFoods";
import { Contact } from "./components/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "go", Component: GoFoods },
      { path: "grow", Component: GrowFoods },
      { path: "glow", Component: GlowFoods },
      { path: "contact", Component: Contact },
    ],
  },
]);
