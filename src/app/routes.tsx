import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Dashboard } from "./pages/Dashboard";
import { PresenzeRagazzi } from "./pages/PresenzeRagazzi";
import { PresenzeStaff } from "./pages/PresenzeStaff";
import { EntrataUscita } from "./pages/EntrataUscita";
import { DatiRagazzi } from "./pages/DatiRagazzi";
import { UsciteAnticipate } from "./pages/UsciteAnticipate";
import { NoteAggiuntive } from "./pages/NoteAggiuntive";
import { Resoconto } from "./pages/Resoconto";
import { AppelloSquadre } from "./pages/AppelloSquadre";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
    children: [
      {
        path: "presenze-ragazzi",
        Component: PresenzeRagazzi,
      },
      {
        path: "presenze-staff",
        Component: PresenzeStaff,
      },
      {
        path: "entrata-uscita",
        Component: EntrataUscita,
      },
      {
        path: "dati-ragazzi",
        Component: DatiRagazzi,
      },
      {
        path: "uscite-anticipate",
        Component: UsciteAnticipate,
      },
      {
        path: "note",
        Component: NoteAggiuntive,
      },
      {
        path: "resoconto",
        Component: Resoconto,
      },
      {
        path: "appello-squadre",
        Component: AppelloSquadre,
      },
    ],
  },
]);
