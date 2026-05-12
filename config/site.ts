export const siteConfig = {
  name: 'Medrado Café',
  tagline: 'Tomate tu tiempo.',
  subtagline: 'Specialty coffee · Pastelería · Buenos Aires',
  description: 'Tu próximo favorito está en Medrado.',
  hashtag: '#medradocafe',
  motto: 'Quem parte e reparte, fica com a melhor parte.',
  petFriendly: true,

  locations: [
    {
      id: 'caballito',
      label: 'Caballito',
      name: 'Medrado Caballito',
      address: 'Formosa 791',
      neighborhood: 'Caballito, Buenos Aires',
      hours: [
        { days: 'Lunes a viernes', time: '8:30 — 20:30 hs' },
        { days: 'Sábados, domingos y feriados', time: '9:00 — 20:30 hs' },
      ],
      mapSrc:
        'https://maps.google.com/maps?q=-34.6228405,-58.4387371&z=16&output=embed',
      mapsUrl:
        'https://www.google.com/maps/place/Medrado+Café/@-34.6228405,-58.4387371,17z',
    },
    {
      id: 'canitas',
      label: 'Cañitas',
      name: 'Medrado Cañitas',
      address: 'Báez 795',
      neighborhood: 'Cañitas, Buenos Aires',
      hours: [
        { days: 'Lunes a viernes', time: '8:30 — 20:30 hs' },
        { days: 'Sábados, domingos y feriados', time: '9:00 — 20:30 hs' },
      ],
      mapSrc:
        'https://maps.google.com/maps?q=Báez+795,Palermo,Buenos+Aires,Argentina&z=16&output=embed',
      mapsUrl:
        'https://maps.google.com/maps?q=Báez+795,Palermo,Buenos+Aires,Argentina',
    },
  ],

  social: {
    instagram: 'https://www.instagram.com/medradocafe',
    linktree: 'https://linktr.ee/medradocafe',
  },
}
