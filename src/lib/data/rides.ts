export interface Driver {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  ridesCount: number;
  verified: boolean;
  vehicle: string;
  licensePlate: string;
}

export interface Ride {
  id: string;
  driver: Driver;
  from: string;
  to: string;
  date: string;
  time: string;
  duration: string;
  price: number;
  seats: number;
  vehicle: "car" | "bike" | "suv" | "van";
  vehicleModel: string;
  status: "available" | "pending" | "confirmed" | "completed";
  amenities: string[];
}

export const drivers: Driver[] = [
  { id: "u1", name: "Alex Chen", avatar: "", rating: 4.8, ridesCount: 127, verified: true, vehicle: "Toyota Camry", licensePlate: "ABC 1234" },
  { id: "u2", name: "Sarah Miller", avatar: "", rating: 4.9, ridesCount: 89, verified: true, vehicle: "Honda Accord", licensePlate: "XYZ 5678" },
  { id: "u3", name: "James Wilson", avatar: "", rating: 4.7, ridesCount: 45, verified: false, vehicle: "Tesla Model 3", licensePlate: "EV 9012" },
  { id: "u4", name: "Emma Davis", avatar: "", rating: 5.0, ridesCount: 203, verified: true, vehicle: "BMW X3", licensePlate: "DEF 3456" },
  { id: "u5", name: "Michael Brown", avatar: "", rating: 4.6, ridesCount: 32, verified: true, vehicle: "Toyota RAV4", licensePlate: "GHI 7890" },
  { id: "u6", name: "Lisa Anderson", avatar: "", rating: 4.8, ridesCount: 78, verified: true, vehicle: "Mercedes C-Class", licensePlate: "JKL 1234" },
  { id: "u7", name: "David Lee", avatar: "", rating: 4.5, ridesCount: 56, verified: false, vehicle: "Hyundai Sonata", licensePlate: "MNO 5678" },
  { id: "u8", name: "Jennifer Taylor", avatar: "", rating: 4.9, ridesCount: 145, verified: true, vehicle: "Ford Explorer", licensePlate: "PQR 9012" },
];

export const rides: Ride[] = [
  {
    id: "ride_1",
    driver: drivers[0],
    from: "San Francisco",
    to: "Los Angeles",
    date: "2026-04-15",
    time: "08:00",
    duration: "5h 30m",
    price: 25,
    seats: 3,
    vehicle: "car",
    vehicleModel: "Toyota Camry 2023",
    status: "available",
    amenities: ["AC", "Music", "WiFi"],
  },
  {
    id: "ride_2",
    driver: drivers[1],
    from: "San Francisco",
    to: "Los Angeles",
    date: "2026-04-15",
    time: "09:30",
    duration: "5h 45m",
    price: 22,
    seats: 2,
    vehicle: "car",
    vehicleModel: "Honda Accord 2022",
    status: "available",
    amenities: ["AC", "Music"],
  },
  {
    id: "ride_3",
    driver: drivers[2],
    from: "San Jose",
    to: "Los Angeles",
    date: "2026-04-16",
    time: "07:00",
    duration: "6h 00m",
    price: 28,
    seats: 4,
    vehicle: "suv",
    vehicleModel: "Tesla Model 3 2024",
    status: "available",
    amenities: ["AC", "Music", "WiFi", "Charging"],
  },
  {
    id: "ride_4",
    driver: drivers[3],
    from: "Oakland",
    to: "San Diego",
    date: "2026-04-16",
    time: "10:00",
    duration: "7h 30m",
    price: 30,
    seats: 2,
    vehicle: "suv",
    vehicleModel: "BMW X3 2023",
    status: "available",
    amenities: ["AC", "Music", "WiFi", "Leather Seats"],
  },
  {
    id: "ride_5",
    driver: drivers[4],
    from: "Berkeley",
    to: "Fresno",
    date: "2026-04-17",
    time: "06:30",
    duration: "3h 00m",
    price: 18,
    seats: 1,
    vehicle: "car",
    vehicleModel: "Toyota RAV4 2022",
    status: "available",
    amenities: ["AC", "Music"],
  },
  {
    id: "ride_6",
    driver: drivers[5],
    from: "San Francisco",
    to: "Sacramento",
    date: "2026-04-17",
    time: "08:00",
    duration: "1h 30m",
    price: 15,
    seats: 3,
    vehicle: "car",
    vehicleModel: "Mercedes C-Class 2023",
    status: "available",
    amenities: ["AC", "Music", "WiFi", "Leather Seats"],
  },
  {
    id: "ride_7",
    driver: drivers[6],
    from: "Palo Alto",
    to: "Los Angeles",
    date: "2026-04-18",
    time: "11:00",
    duration: "5h 45m",
    price: 26,
    seats: 2,
    vehicle: "car",
    vehicleModel: "Hyundai Sonata 2022",
    status: "available",
    amenities: ["AC", "Music"],
  },
  {
    id: "ride_8",
    driver: drivers[7],
    from: "Mountain View",
    to: "San Diego",
    date: "2026-04-18",
    time: "07:30",
    duration: "7h 00m",
    price: 32,
    seats: 4,
    vehicle: "suv",
    vehicleModel: "Ford Explorer 2023",
    status: "available",
    amenities: ["AC", "Music", "WiFi", "Extra Space"],
  },
  {
    id: "ride_9",
    driver: drivers[0],
    from: "San Francisco",
    to: "Las Vegas",
    date: "2026-04-19",
    time: "06:00",
    duration: "8h 30m",
    price: 45,
    seats: 3,
    vehicle: "car",
    vehicleModel: "Toyota Camry 2023",
    status: "available",
    amenities: ["AC", "Music", "WiFi", "Snacks"],
  },
  {
    id: "ride_10",
    driver: drivers[1],
    from: "Los Angeles",
    to: "Phoenix",
    date: "2026-04-20",
    time: "05:30",
    duration: "6h 00m",
    price: 35,
    seats: 2,
    vehicle: "car",
    vehicleModel: "Honda Accord 2022",
    status: "available",
    amenities: ["AC", "Music", "WiFi"],
  },
];

export const cities = [
  "San Francisco",
  "Los Angeles",
  "San Jose",
  "San Diego",
  "Oakland",
  "Berkeley",
  "Sacramento",
  "Palo Alto",
  "Mountain View",
  "Fresno",
  "Las Vegas",
  "Phoenix",
  "Seattle",
  "Portland",
  "Denver",
];

export const testimonials = [
  {
    id: "t1",
    name: "Rachel Green",
    role: "Freelance Designer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    content: "RideShare+ has been a lifesaver for my commute. I've saved hundreds on gas and made great friends along the way!",
    rating: 5,
  },
  {
    id: "t2",
    name: "Tom Martinez",
    role: "Software Developer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    content: "The verification system gives me peace of mind. Every ride I've taken has been safe and comfortable.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Amy Wong",
    role: "Marketing Manager",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    content: "Love the eco-friendly aspect. Knowing I'm reducing my carbon footprint while saving money is a win-win.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Chris Johnson",
    role: "Student",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    content: "As a student on a budget, RideShare+ makes traveling home for weekends so much more affordable.",
    rating: 5,
  },
  {
    id: "t5",
    name: "Sarah Kim",
    role: "Nurse",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    content: "Working night shifts, having a reliable ride home is crucial. RideShare+ drivers are always professional and punctual.",
    rating: 5,
  },
  {
    id: "t6",
    name: "Marcus Chen",
    role: "Small Business Owner",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    content: "I offer my own rides to offset gas costs. It's helped my business and connected me with amazing people.",
    rating: 5,
  },
  {
    id: "t7",
    name: "Emily Davis",
    role: "Graduate Student",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    content: "The app is so easy to use! Found a ride to campus within minutes. Highly recommend!",
    rating: 5,
  },
  {
    id: "t8",
    name: "David Park",
    role: "Sales Executive",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
    content: "Between the savings and networking, RideShare+ has been invaluable for my travel-heavy job.",
    rating: 5,
  },
];