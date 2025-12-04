import { STRINGS } from 'src/lib/strings'

export type MockGame = {
  title: string;
  subtitle: string;
  durationMinutes: number;
  mentalDifficulty: string;
  gradient: string;
  image: string | null;
};

export const mockGames: MockGame[] = [
  {
    title: STRINGS.games.mockGames[0].title,
    subtitle: STRINGS.games.mockGames[0].subtitle,
    durationMinutes: STRINGS.games.mockGames[0].durationMinutes,
    mentalDifficulty: STRINGS.games.mockGames[0].mentalDifficulty.toString(),
    gradient: 'from-orange-500/20 to-red-500/20',
    image: '/assets/landingPage/prazskeLegendy.png',
  },
  {
    title: STRINGS.games.mockGames[1].title,
    subtitle: STRINGS.games.mockGames[1].subtitle,
    durationMinutes: STRINGS.games.mockGames[1].durationMinutes,
    mentalDifficulty: STRINGS.games.mockGames[1].mentalDifficulty.toString(),
    gradient: 'from-green-500/20 to-emerald-500/20',
    image: '/assets/landingPage/sumavskyPoklad.png',
  },
  {
    title: STRINGS.games.mockGames[2].title,
    subtitle: STRINGS.games.mockGames[2].subtitle,
    durationMinutes: STRINGS.games.mockGames[2].durationMinutes,
    mentalDifficulty: STRINGS.games.mockGames[2].mentalDifficulty.toString(),
    gradient: 'from-blue-500/20 to-cyan-500/20',
    image: '/assets/landingPage/vedaVParku.png',
  },
];
