export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Professional {
  id: string;
  name: string;
  role: string;
  location: string;
  phone: string;
  rating: number;
  reviewsCount: number;
  bio: string;
  reviews: Review[];
}

export const PROFESSIONALS: Professional[] = [
  {
    id: '1',
    name: 'Adebayo Ogunlesi',
    role: 'Electrical Engineer',
    location: 'Ijebu Ode',
    phone: '+2348012345678',
    rating: 4.9,
    reviewsCount: 2,
    bio: 'Residential and commercial wiring, solar inverter installations, and fault diagnostics.',
    reviews: [
      {
        id: 'r1',
        author: 'Sola K.',
        rating: 5,
        comment: 'Installed my 5kVA solar inverter neatly and arrived right on time.',
        date: '2 days ago',
      },
      {
        id: 'r2',
        author: 'Ngozi M.',
        rating: 5,
        comment: 'Quickly traced a wiring fault two other technicians missed.',
        date: '1 week ago',
      },
    ],
  },
  {
    id: '2',
    name: 'Chidinma Okafor',
    role: 'UI/UX & Web Designer',
    location: 'Lagos',
    phone: '+2348023456789',
    rating: 4.8,
    reviewsCount: 1,
    bio: 'Clean, fast websites and mobile app interfaces for growing businesses.',
    reviews: [
      {
        id: 'r3',
        author: 'David E.',
        rating: 5,
        comment: 'Delivered our landing page ahead of schedule and very responsive.',
        date: '3 days ago',
      },
    ],
  },
  {
    id: '3',
    name: 'Tunde Bakare',
    role: 'Plumbing & Water Systems',
    location: 'Ibadan',
    phone: '+2348034567890',
    rating: 4.7,
    reviewsCount: 1,
    bio: 'Borehole maintenance, pipe fitting, and emergency leak repairs.',
    reviews: [
      {
        id: 'r4',
        author: 'Mrs. Adeyemi',
        rating: 5,
        comment: 'Fixed our overhead tank pump cleanly without overcharging.',
        date: '5 days ago',
      },
    ],
  },
];
