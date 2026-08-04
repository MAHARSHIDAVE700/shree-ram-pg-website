export interface Room {
  id: string;
  name: string;
  type: 'Single' | 'Double Sharing' | 'Triple Sharing';
  tagline: string;
  description: string;
  price: string;
  period: string;
  availability: string;
  image: string;
  features: string[];
}

export interface Amenity {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  image: string;
}

export interface TimelineSlot {
  time: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  collegeOrCompany: string;
  rating: number;
  comment: string;
  avatar: string;
}

export const PROPERTY_DETAILS = {
  name: "SHREE RAM PG",
  tagline: "Modern Student Residence & Living Suites",
  address: "Nagalpur Road",
  city: "Mehsana, Gujarat, India",
  pinCode: "384002",
  phone: "+91 81401 50700",
  whatsapp: "+91 81401 50700",
  email: "contact@shreerampg.com",
  heroBadge: "NAGARPUR ROAD · MEHSANA",
  heroHeadline: "FIND YOUR PLACE TO GROW.",
  heroSubtext: "A comfortable space to live, study and build your everyday life in Mehsana.",
};

export const ROOMS_DATA: Room[] = [
  {
    id: "single-room",
    name: "Private Single Sanctuary",
    type: "Single",
    tagline: "Personal focus space with total privacy",
    description: "Bright private room featuring an ergonomic study desk, comfortable bed with fresh linen, private wardrobe, attached washroom, and dedicated power sockets.",
    price: "₹8,500",
    period: "per month (Approx. / Contact for current rates)",
    availability: "Available for Admissions",
    image: "/images/room_interior.jpg",
    features: ["Private Study Desk & Chair", "Spacious Personal Closet", "Attached Washroom", "High-Speed Wi-Fi", "Natural Sunlight Window", "Daily Housekeeping"]
  },
  {
    id: "double-room",
    name: "Bright Double Suite",
    type: "Double Sharing",
    tagline: "Shared comfort with individual study zones",
    description: "Well-ventilated dual sharing room equipped with individual study tables, separate clothes storage, ceiling fan / AC options, and daily cleaning service.",
    price: "₹6,000",
    period: "per bed / month (Contact for current rates)",
    availability: "Popular Choice",
    image: "/images/room_interior.jpg",
    features: ["Twin Workstations", "Individual Storage Lockers", "Split AC / Air Cooler", "Regular Linen Service", "24/7 RO Drinking Water", "Secure Room Lock"]
  },
  {
    id: "triple-room",
    name: "Friendly Triple Hub",
    type: "Triple Sharing",
    tagline: "Friendly campus vibes & budget friendly living",
    description: "Spacious triple sharing room built for teamwork and comfortable living. Includes sturdy individual beds, dedicated study corners, and weekly laundry access.",
    price: "₹4,500",
    period: "per bed / month (Contact for current rates)",
    availability: "Few Seats Open",
    image: "/images/study_space.jpg",
    features: ["Individual Reading Lights", "Shared Attached Bathroom", "High-Speed Wi-Fi Access", "Filter RO Water", "Housekeeping Included", "Campus Security"]
  }
];

export const AMENITIES_DATA: Amenity[] = [
  {
    id: "wifi",
    title: "High-Speed Wi-Fi",
    category: "Connectivity",
    description: "Fast fiber Wi-Fi throughout all rooms and study lounges for online classes, assignments, and streaming.",
    icon: "Wifi",
    image: "/images/study_space.jpg"
  },
  {
    id: "ac",
    title: "Air Conditioning",
    category: "Comfort",
    description: "Climate-controlled rooms with modern split ACs and ceiling fans for summer comfort in Mehsana.",
    icon: "Wind",
    image: "/images/room_interior.jpg"
  },
  {
    id: "food",
    title: "Fresh Home-Cooked Meals",
    category: "Dining",
    description: "Nutritious, authentic Gujarati and Indian meals cooked daily with fresh ingredients in a spotless kitchen.",
    icon: "Utensils",
    image: "/images/dining.jpg"
  },
  {
    id: "study",
    title: "Quiet Study Hub",
    category: "Productivity",
    description: "Dedicated quiet zone with comfortable chairs, power docks, and bright natural lighting for late-night exam prep.",
    icon: "BookOpen",
    image: "/images/study_space.jpg"
  },
  {
    id: "laundry",
    title: "Laundry Facilities",
    category: "Convenience",
    description: "Washing machines and dedicated drying areas to handle your weekly laundry hassle-free.",
    icon: "Shirt",
    image: "/images/room_interior.jpg"
  },
  {
    id: "security",
    title: "24/7 CCTV & Security",
    category: "Safety",
    description: "Round-the-clock CCTV camera monitoring, secure entrance gates, and resident warden oversight.",
    icon: "ShieldCheck",
    image: "/images/exterior.jpg"
  },
  {
    id: "water",
    title: "RO Water & Power Backup",
    category: "Essentials",
    description: "Continuous purified drinking water dispensers and inverter power backup during power outages.",
    icon: "Zap",
    image: "/images/common_lounge.jpg"
  },
  {
    id: "lounge",
    title: "Student Common Lounge",
    category: "Community",
    description: "A friendly space with comfortable seating, TV, and board games to relax and connect with housemates.",
    icon: "Tv",
    image: "/images/common_lounge.jpg"
  }
];

export const YOUR_DAY_TIMELINE: TimelineSlot[] = [
  {
    time: "07:00 AM",
    title: "WAKE UP",
    subtitle: "Sunlit Morning Energy",
    description: "Start your day with fresh air, clean hot water showers, and a calm sunlit room environment.",
    image: "/images/room_interior.jpg",
    tag: "MORNING ROUTINE"
  },
  {
    time: "08:30 AM",
    title: "BREAKFAST",
    subtitle: "Fresh & Healthy Start",
    description: "Enjoy hot, home-style breakfast and freshly brewed tea before heading off to college or work.",
    image: "/images/dining.jpg",
    tag: "NUTRITION"
  },
  {
    time: "10:00 AM",
    title: "STUDY / WORK",
    subtitle: "Focused Productivity",
    description: "Head out to nearby Mehsana colleges or settle into our quiet study lounge with high-speed Wi-Fi.",
    image: "/images/study_space.jpg",
    tag: "ACADEMICS & CAREER"
  },
  {
    time: "06:00 PM",
    title: "RELAX",
    subtitle: "Unwind & Socialize",
    description: "Gather in the common lounge with housemates, play games, or relax after a long day.",
    image: "/images/common_lounge.jpg",
    tag: "COMMUNITY"
  },
  {
    time: "08:30 PM",
    title: "DINNER",
    subtitle: "Warm Family Meals",
    description: "Relish a delicious, balanced dinner cooked freshly in our clean kitchen.",
    image: "/images/dining.jpg",
    tag: "DINING"
  },
  {
    time: "11:00 PM",
    title: "REST",
    subtitle: "Peaceful Sleep",
    description: "Retire to your clean, secure room for a peaceful night's rest in a safe environment.",
    image: "/images/room_interior.jpg",
    tag: "RECHARGE"
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: "rev-1",
    name: "Patel Harsh",
    role: "Engineering Student",
    collegeOrCompany: "Ganpat University",
    rating: 5,
    comment: "Shree Ram PG feels just like home. The location on Nagalpur Road is super convenient for daily travel, and the food quality is excellent!",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "rev-2",
    name: "Vikas Chaudhari",
    role: "IT Professional",
    collegeOrCompany: "Mehsana Tech Hub",
    rating: 5,
    comment: "Very clean rooms, constant high-speed Wi-Fi for my laptop work, and peace of mind with 24/7 security. Definitely the best PG in Mehsana.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "rev-3",
    name: "Sanjay Prajapati",
    role: "Medical Student",
    collegeOrCompany: "Mehsana Medical College",
    rating: 5,
    comment: "Quiet study lounge is a lifesaver during exams! Clean environment, friendly owner, and affordable pricing.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  }
];
