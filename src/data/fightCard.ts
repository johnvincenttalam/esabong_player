import type { Bout, FightCard, Gallo, GalloColor, Pool } from "@/types";

function makeBout(
  id: string,
  number: number,
  rojo: Omit<Gallo, "color">,
  verde: Omit<Gallo, "color">,
): Bout {
  const gallos: Record<GalloColor, Gallo> = {
    rojo: { color: "rojo", ...rojo },
    verde: { color: "verde", ...verde },
  };
  return {
    id,
    number,
    gallos,
    status: number === 1 ? "live" : "scheduled",
    winner: null,
  };
}

export const initialFightCard: FightCard = {
  id: "card-2026-05-04-aguascalientes",
  venue: "Palenque San Marcos",
  city: "Aguascalientes",
  date: "2026-05-04",
  bouts: [
    makeBout(
      "bout-1",
      1,
      {
        name: "El Tornado",
        weightGrams: 1620,
        breeder: "Criadero Los Hermanos González",
        record: { wins: 5, losses: 1 },
      },
      {
        name: "El Volcán",
        weightGrams: 1615,
        breeder: "Rancho La Joya",
        record: { wins: 4, losses: 2 },
      },
    ),
    makeBout(
      "bout-2",
      2,
      {
        name: "El Diablo",
        weightGrams: 1580,
        breeder: "Criadero El Capricho",
        record: { wins: 7, losses: 1 },
      },
      {
        name: "El Maestro",
        weightGrams: 1585,
        breeder: "Criadero Don Ramón",
        record: { wins: 6, losses: 3 },
      },
    ),
    makeBout(
      "bout-3",
      3,
      {
        name: "El Rayo",
        weightGrams: 1700,
        breeder: "Rancho La Esperanza",
        record: { wins: 3, losses: 0 },
      },
      {
        name: "El Dorado",
        weightGrams: 1695,
        breeder: "Criadero San Felipe",
        record: { wins: 4, losses: 1 },
      },
    ),
    makeBout(
      "bout-4",
      4,
      {
        name: "La Fiera",
        weightGrams: 1540,
        breeder: "Criadero Don Ramón",
        record: { wins: 2, losses: 1 },
      },
      {
        name: "El Sultán",
        weightGrams: 1550,
        breeder: "Criadero Los Hermanos González",
        record: { wins: 5, losses: 2 },
      },
    ),
    makeBout(
      "bout-5",
      5,
      {
        name: "El Centella",
        weightGrams: 1650,
        breeder: "Criadero El Capricho",
        record: { wins: 6, losses: 2 },
      },
      {
        name: "El Charro",
        weightGrams: 1655,
        breeder: "Rancho La Joya",
        record: { wins: 7, losses: 4 },
      },
    ),
    makeBout(
      "bout-6",
      6,
      {
        name: "El Conde",
        weightGrams: 1610,
        breeder: "Criadero San Felipe",
        record: { wins: 8, losses: 1 },
      },
      {
        name: "El Patrón",
        weightGrams: 1605,
        breeder: "Rancho La Esperanza",
        record: { wins: 9, losses: 3 },
      },
    ),
  ],
};

export const initialPools: Record<string, Pool> = {
  "bout-1": { rojo: 4500, verde: 3200 },
  "bout-2": { rojo: 2800, verde: 5400 },
  "bout-3": { rojo: 3900, verde: 4100 },
  "bout-4": { rojo: 6200, verde: 2100 },
  "bout-5": { rojo: 1500, verde: 1800 },
  "bout-6": { rojo: 5000, verde: 5000 },
};
