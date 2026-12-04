import type { SiteConfig } from "./schema";
import { DEFAULT_CONFIG } from "./default";

/**
 * The /demo site: the same Léo & Ana story as DEFAULT_CONFIG, but with real
 * photos and a real song, so the example looks like a finished gift.
 *
 * Kept apart from DEFAULT_CONFIG on purpose. Every new draft is cloned from
 * the default, so the default has to stay on assets anyone may publish (the
 * drawn scenes and the synthesized tracks). This config points at
 * /photos/demo, /audio/demo and /covers/demo, which only the example uses:
 *
 * - photos are CC0, credited in docs/demo-assets.md
 * - the song is "Velha Infância" by Tribalistas, a commercial recording used
 *   only here and credited on screen. It never enters the wizard's catalog.
 */
const P = "/photos/demo";

export const DEMO_CONFIG: SiteConfig = {
  ...DEFAULT_CONFIG,

  player: {
    audioSrc: "/audio/demo/velha-infancia.mp3",
    trackTitle: "Velha Infância",
    trackArtist: "Tribalistas",
    covers: Array.from({ length: 9 }, (_, i) => `${P}/player-covers/capa-${i + 1}.jpeg`),
  },

  about: {
    ...DEFAULT_CONFIG.about,
    photo: `${P}/about-us.jpeg`,
  },

  letter: {
    ...DEFAULT_CONFIG.letter,
    body: `{recipient},

Lembra daquele café que era pra durar meia hora? Virou almoço, o almoço virou jantar, e eu voltei pra casa sabendo que tinha alguma coisa diferente em você.

De lá pra cá foram cafés demais, filmes ruins que a gente jurou que iam ser bons, uma semana em Boipeba com o celular sem sinal e o pé na areia, e um monte de domingo à toa que eu não trocaria por nada.

Toda vez que toca Velha Infância eu volto pro carro, nós dois cantando errado e rindo do próprio desafino. "Eu gosto de você, e gosto de ficar com você" — nunca uma letra falou tanto por mim.

Esse site é pequeno perto de tudo que você me dá só por estar do meu lado. Mas ele foi feito com o mesmo cuidado com que eu te amo.

Feliz 1 ano. Daqui a 10 anos a gente volta aqui e vê que já valia a pena desde o primeiro café.`,
  },

  galleries: [
    {
      id: "dates",
      title: "Nossos dates",
      thumbnail: `${P}/dates/thumb.jpeg`,
      photos: Array.from({ length: 10 }, (_, i) => `${P}/dates/photo-${i + 1}.jpeg`),
    },
    {
      id: "random",
      title: "Fotos aleatórias",
      thumbnail: `${P}/random/thumb.jpeg`,
      photos: Array.from({ length: 9 }, (_, i) => `${P}/random/photo-${i + 1}.jpeg`),
    },
    {
      id: "first-trip",
      title: "Primeira viagem",
      thumbnail: `${P}/first-trip/thumb.jpeg`,
      photos: Array.from({ length: 6 }, (_, i) => `${P}/first-trip/photo-${i + 1}.jpeg`),
    },
  ],

  retro: {
    ...DEFAULT_CONFIG.retro,
    // Same song, cut at the chorus, so opening the retrospective lands on
    // the part everyone knows instead of restarting the intro.
    audioSrc: "/audio/demo/velha-infancia-refrao.mp3",

    slides: {
      ...DEFAULT_CONFIG.retro.slides,
      whereStarted: {
        ...DEFAULT_CONFIG.retro.slides.whereStarted,
        context: "um café que era pra durar meia hora e durou o dia inteiro",
      },
      trips: {
        ...DEFAULT_CONFIG.retro.slides.trips,
        label: "LITORAL BAIANO",
        destinations: [
          { name: "Boipeba, BA", color: "#FF7A5A" },
          { name: "Caraíva, BA", color: "#FFE07A" },
        ],
      },
      song: {
        ...DEFAULT_CONFIG.retro.slides.song,
        title: "Velha Infância",
        artist: "Tribalistas",
        coverSrc: "/covers/demo/velha-infancia.jpg",
        verse: "eu gosto de você, e gosto de ficar com você",
      },
      photos: {
        ...DEFAULT_CONFIG.retro.slides.photos,
        collage: [
          `${P}/dates/photo-1.jpeg`,
          `${P}/random/photo-1.jpeg`,
          `${P}/first-trip/photo-2.jpeg`,
          `${P}/dates/photo-3.jpeg`,
          `${P}/random/photo-6.jpeg`,
          `${P}/first-trip/photo-1.jpeg`,
          `${P}/dates/photo-7.jpeg`,
          `${P}/random/photo-4.jpeg`,
          `${P}/dates/photo-10.jpeg`,
          `${P}/random/photo-5.jpeg`,
          `${P}/first-trip/photo-4.jpeg`,
          `${P}/dates/photo-2.jpeg`,
        ],
      },
      favPhoto: {
        ...DEFAULT_CONFIG.retro.slides.favPhoto,
        src: `${P}/fav-photo.jpeg`,
        caption: "a foto que eu abro toda vez que bate saudade",
      },
    },
  },
};
