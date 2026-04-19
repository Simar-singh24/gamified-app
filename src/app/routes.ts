import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import Home from "./pages/Home";
import { StockMission } from "./pages/StockMission";
import { SIPMission } from "./pages/SIPMission";
import { FundsMission } from "./pages/FundsMission";
import { TradingMission } from "./pages/TradingMission";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "mission/stocks", Component: StockMission },
      { path: "mission/sip", Component: SIPMission },
      { path: "mission/funds", Component: FundsMission },
      { path: "mission/trading", Component: TradingMission },
    ],
  },
]);
