// Datos de ejemplo

import type { Activity } from "../types/activity.js";

export const mockActivities: Activity[] = [
  {
    id: 1,
    title: "Ruta por las Fragas do Eume",
    summary: "Una jornada de senderismo entre bosques y naturaleza.",
    description:
      "Recorrido por diferentes caminos del entorno de las Fragas do Eume.",

    date: "2027-01-17T09:00:00+01:00",
    location: "Pontedeume, A Coruña",
    trailDescription:
      "Recorrido circular por caminos forestales.",

    distanceKm: 12,
    difficulty: "Media",
    trailType: "lineal",

    capacity: 20,

    imageUrls: [
      "/images/fragas-eume.jpg"
    ],

    externalLinks: []
  },

  {
    id: 2,
    title: "Ruta por la Costa Ártabra",
    summary: "Senderismo por los paisajes de la costa gallega.",
    description:
      "Actividad de senderismo por diferentes caminos costeros.",

    date: "2027-02-07T09:30:00+01:00",
    location: "Valdoviño, A Coruña",
    trailDescription:
      "Recorrido lineal por caminos próximos a la costa.",

    distanceKm: 15,
    difficulty: "Media",
    trailType: "lineal",

    capacity: 15,

    imageUrls: [
      "/images/costa-artabra.jpg"
    ],

    externalLinks: []
  },

  {
    id: 3,
    title: "Ruta por las Illas Cíes",
    summary: "Senderismo entre playas, bosques y paisajes atlánticos.",
    description:
        "Ruta de senderismo por las Illas Cíes, recorriendo senderos con vistas al océano Atlántico y al entorno natural del archipiélago.",

    date: "2026-10-18T09:00:00+02:00",
    location: "Illas Cíes, Vigo, Pontevedra",
    trailDescription:
        "Recorrido de ida y vuelta por senderos de las islas.",

    distanceKm: 10,
    difficulty: "Media",
    trailType: "circular",

    capacity: 12,

    imageUrls: [
        "/images/illas-cies.jpg"
    ],

    externalLinks: []
  },

  {
    id: 4,
    title: "Ruta por el entorno de San Andrés de Teixido",
    summary: "Senderismo por uno de los paisajes más conocidos de Galicia.",
    description:
      "Actividad de senderismo por caminos del entorno de San Andrés de Teixido.",

    date: "2026-11-15T09:00:00+01:00",
    location: "Cedeira, A Coruña",
    trailDescription:
      "Recorrido lineal por caminos y senderos costeros.",

    distanceKm: 8,
    difficulty: "Fácil",
    trailType: "lineal",

    capacity: 20,

    imageUrls: [
      "/images/san-andres.jpg"
    ],

    externalLinks: []
  }
];