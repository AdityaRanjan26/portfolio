/**
 * TODO placeholders. Nothing in this file is rendered on the site.
 * Fill these in, then move each entry into projects.ts / awards.ts.
 * Do not publish guessed details.
 */
export const todo = {
  dellFutureMinds: {
    // TODO(Aditya): Dell FutureMinds hackathon, Team 8, Project "Continuum".
    event: "Dell FutureMinds",
    team: "Team 8",
    project: "Continuum",
    date: "TODO",
    problem: "TODO",
    approach: "TODO",
    result: "TODO",
    role: "TODO",
    links: { github: "", live: "", writeup: "" },
  },
  mlWorkshop: {
    // TODO(Aditya): University ML Workshop presentation.
    title: "TODO",
    date: "TODO",
    topic: "TODO",
    audience: "TODO",
    slidesUrl: "",
  },
  projectLinks: {
    // TODO(Aditya): add real URLs in projects.ts -> links. Empty links render no button.
    "temporal-risk-radar": { github: "", live: "", writeup: "" },
    avaran: { github: "", live: "", writeup: "" },
    "lnn-stock-prediction": { github: "", live: "", writeup: "" },
    juvo: { github: "", live: "", writeup: "" },
  },
  juvoMetrics:
    "TODO(Aditya): the old site claimed '-70% dev cycle time' and '<1s latency'. Removed until confirmed.",
  hackOdisha:
    "TODO(Aditya): HackOdisha 5.0 shows only 'State level'. Add the project and any result if you want it shown.",
} as const;
