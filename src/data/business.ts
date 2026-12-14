export type PageId = 'home' | 'services' | 'about' | 'contact';

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  shortDescription: string;
  priceLabel: string;
  image: string;
  imageAlt: string;
}

export const BUSINESS_INFO = {
  name: 'M M Enterprise',
  tagline: 'Housekeeping & cleaning in Ahmedabad',
  category: 'Housekeeping Services',
  secondaryCategory: 'Housekeeping Services For Commercial',
  speciality: 'Eco-Friendly Housekeeping',
  establishedYear: 2017,
  yearsInBusiness: 9,
  legalName: 'Vaghela Nomitkunar',
  employees: '10–100',
  rating: '4.8',
  totalRatings: 51,
  phone: '07947355096',
  phoneHref: 'tel:07947355096',
  closingTime: '11:00 PM',
  shortLocation: 'Nana Chiloda, Ahmedabad',
  cityStateCountry: 'Ahmedabad, Gujarat, India',
  postalCode: '382330',
  fullAddress:
    'House No. 2, Parth Banglows, behind Rohini Banglow, opposite Tulsi Park Society, Nana Chiloda, Ahmedabad 382330, Gujarat',
  justdialSummary:
    'Housekeeping service providing comprehensive solutions for maintaining cleanliness and ensuring security at residential and commercial properties.',
  justdialUrl:
    'https://www.justdial.com/Ahmedabad/M-M-Enterprise/079PXX79-XX79-200831122504-H9Y9_BZDET?via=old',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Parth+Banglows+Opposite+Tulsi+Park+Society+Nana+Chiloda+Ahmedabad+382330+Gujarat',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'hotel-housekeeping',
    category: 'HOSPITALITY',
    title: 'Hotel Housekeeping Services',
    shortDescription: 'Housekeeping for guest rooms and shared spaces.',
    priceLabel: 'Request a quote',
    image: '/images/service-hotel.jpg',
    imageAlt: 'Sunlit hotel guest room with freshly folded white towels and olive accents',
  },
  {
    id: 'college-campus-cleaning',
    category: 'EDUCATION',
    title: 'College Campus Cleaning Services',
    shortDescription: 'Cleaning for classrooms, corridors and common areas.',
    priceLabel: 'Request a quote',
    image: '/images/service-campus.jpg',
    imageAlt: 'Bright college campus corridor with polished floors and housekeeping cart',
  },
  {
    id: 'monthly-housekeeping',
    category: 'RECURRING CARE',
    title: 'Monthly Housekeeping Services',
    shortDescription: 'Scheduled housekeeping for homes and commercial properties.',
    priceLabel: '₹16,000 / session',
    image: '/images/service-monthly-housekeeping.jpg',
    imageAlt: 'Housekeeper wiping sunlit countertop with eco-friendly spray and cloth',
  },
  {
    id: 'monthly-cleaning',
    category: 'RECURRING CARE',
    title: 'Monthly Cleaning Services',
    shortDescription: 'Regular cleaning to keep busy spaces ready for everyday use.',
    priceLabel: '₹18,000 / session',
    image: '/images/service-monthly-cleaning.jpg',
    imageAlt: 'Clean sunlit commercial meeting room with oak table and olive chairs',
  },
];
