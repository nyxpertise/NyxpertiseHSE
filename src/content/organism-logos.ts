/** Official logos, from each organisation’s own website, by directory number. */
export type OrganismLogo = {
  src: string;
  width: number;
  height: number;
  /** Set when the logo belongs to a parent body. */
  owner?: string;
};

export const organismLogos: Partial<Record<number, OrganismLogo>> = {
  1: { src: '/images/organismes/1.webp', width: 360, height: 147 },
  2: { src: '/images/organismes/2.webp', width: 360, height: 87 },
  3: { src: '/images/organismes/3.webp', width: 360, height: 170 },
  // SEMAC is a service of the ministry (entry 2) and is shown with its logo.
  4: {
    src: '/images/organismes/2.webp',
    width: 360,
    height: 87,
    owner: 'Ministère de l’Industrie et du Commerce',
  },
  5: { src: '/images/organismes/5.webp', width: 360, height: 73 },
  6: { src: '/images/organismes/6.webp', width: 360, height: 64 },
  7: { src: '/images/organismes/7.webp', width: 214, height: 180 },
  8: { src: '/images/organismes/8.webp', width: 216, height: 180 },
  12: { src: '/images/organismes/12.webp', width: 118, height: 180 },
  13: { src: '/images/organismes/13.webp', width: 276, height: 180 },
  14: { src: '/images/organismes/14.webp', width: 360, height: 58 },
  16: { src: '/images/organismes/16.webp', width: 360, height: 157 },
  18: { src: '/images/organismes/18.webp', width: 360, height: 131 },
  19: { src: '/images/organismes/19.webp', width: 171, height: 180 },
  21: { src: '/images/organismes/21.webp', width: 360, height: 179 },
  22: { src: '/images/organismes/22.webp', width: 241, height: 180 },
  24: { src: '/images/organismes/24.webp', width: 360, height: 109 },
  28: { src: '/images/organismes/28.webp', width: 302, height: 180 },
  40: { src: '/images/organismes/40.webp', width: 360, height: 170 },
  41: { src: '/images/organismes/41.webp', width: 145, height: 180 },
  42: { src: '/images/organismes/42.webp', width: 360, height: 111 },
  43: { src: '/images/organismes/43.webp', width: 180, height: 180 },
  44: { src: '/images/organismes/44.webp', width: 228, height: 180 },
  45: { src: '/images/organismes/45.webp', width: 360, height: 175 },
  47: { src: '/images/organismes/1.webp', width: 360, height: 147 },
  69: { src: '/images/organismes/69.webp', width: 170, height: 180 },
  84: { src: '/images/organismes/84.webp', width: 360, height: 130 },
  86: { src: '/images/organismes/86.webp', width: 360, height: 67 },
  87: { src: '/images/organismes/87.webp', width: 360, height: 84 },
  88: { src: '/images/organismes/88.webp', width: 345, height: 180 },
  89: { src: '/images/organismes/89.webp', width: 360, height: 40 },
  90: { src: '/images/organismes/90.webp', width: 360, height: 53 },
  97: { src: '/images/organismes/97.webp', width: 360, height: 95 },
  99: { src: '/images/organismes/99.webp', width: 288, height: 180 },
  101: { src: '/images/organismes/101.webp', width: 180, height: 180 },
  102: { src: '/images/organismes/102.webp', width: 360, height: 69 },
  103: { src: '/images/organismes/103.webp', width: 360, height: 110 },
  104: { src: '/images/organismes/104.webp', width: 360, height: 130 },
  105: { src: '/images/organismes/105.webp', width: 359, height: 180 },
  106: { src: '/images/organismes/106.webp', width: 137, height: 180 },
  107: { src: '/images/organismes/107.webp', width: 360, height: 67 },
  108: { src: '/images/organismes/108.webp', width: 359, height: 180 },
  110: { src: '/images/organismes/110.webp', width: 360, height: 107 },
  111: { src: '/images/organismes/110.webp', width: 360, height: 107 },
  114: { src: '/images/organismes/114.webp', width: 360, height: 97 },
  115: { src: '/images/organismes/115.webp', width: 360, height: 99 },
};
