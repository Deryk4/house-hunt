export const initialProperties = [
  {
    id: 1,
    title: 'Modern Bedsitter',
    location: 'Milimani',
    price: 5000,
    roomType: 'Bedsitter',
    availableRooms: 3,
    image: '/images/bedsitter-exterior.webp',
    description: 'A comfortable and affordable bedsitter suitable for students.',
    landlordName: 'John Kamau',
    landlordPhone: '+254700000001'
  },
  {
    id: 2,
    title: 'Affordable Single Room',
    location: 'Kanyakwar',
    price: 3500,
    roomType: 'Single Room',
    availableRooms: 5,
    image: '/images/student-bedroom.webp',
    description: 'An affordable single room with essential student amenities.',
    landlordName: 'Mary Atieno',
    landlordPhone: '+254700000002'
  },
  {
    id: 3,
    title: 'Spacious One Bedroom',
    location: 'Kisumu CBD',
    price: 8500,
    roomType: 'One Bedroom',
    availableRooms: 2,
    image: '/images/apartment-exterior.webp',
    description: 'A spacious one-bedroom apartment with a comfortable living area.',
    landlordName: 'Peter Otieno',
    landlordPhone: '+254700000003'
  }
];
export function getProperties() {
  const savedProperties = localStorage.getItem('properties');

  if (savedProperties) {
    return JSON.parse(savedProperties);
  }

  localStorage.setItem(
    'properties',
    JSON.stringify(initialProperties)
  );

  return initialProperties;
}