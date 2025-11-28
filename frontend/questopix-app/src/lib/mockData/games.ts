export type MockGame = {
  category: string;
  title: string;
  plays: string;
  rating: string;
  gradient: string;
};

export const mockGames: MockGame[] = [
  {
    category: 'Historický',
    title: 'Pražské legendy',
    plays: '1234 hraní',
    rating: '4.8',
    gradient: 'from-orange-500/20 to-red-500/20',
  },
  {
    category: 'Dobrodružství',
    title: 'Šumavský poklad',
    plays: '892 hraní',
    rating: '4.9',
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
  {
    category: 'Vzdělávací',
    title: 'Věda v parku',
    plays: '567 hraní',
    rating: '4.7',
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
]
