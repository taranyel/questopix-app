export type MockGame = {
  title: string;
  subtitle: string;
  durationMinutes: number;
  gradient: string;
};

export const mockGames: MockGame[] = [
  {
    title: "Pra��sk�c legendy",
    subtitle: "1234 hran��",
    durationMinutes: 45,
    gradient: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "��umavsk�� poklad",
    subtitle: "892 hran��",
    durationMinutes: 60,
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "Vzd�>l��vac��",
    subtitle: "567 hran��",
    durationMinutes: 30,
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
];
