// ============================================================
// DUMMY DATA — easily replace with real data or a CMS/API call
// ============================================================

export const services = [
  {
    id: "classic-cut",
    name: "Classic Haircut",
    description:
      "A timeless cut tailored to your face shape. Includes a wash, precision cut, and style finish.",
    price: "£25",
    duration: "45 min",
    category: "hair",
    featured: false,
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    description:
      "Seamless graduation from skin to your desired length. Clean, sharp, and modern.",
    price: "£30",
    duration: "50 min",
    category: "hair",
    featured: true,
  },
  {
    id: "scissor-cut",
    name: "Scissor Cut",
    description:
      "Full scissor crop for added texture and natural movement. Ideal for longer styles.",
    price: "£35",
    duration: "60 min",
    category: "hair",
    featured: false,
  },
  {
    id: "boys-cut",
    name: "Junior Cut (U14)",
    description:
      "A quality cut for the young gentleman — same expertise, smaller price.",
    price: "£18",
    duration: "30 min",
    category: "hair",
    featured: false,
  },
  {
    id: "beard-trim",
    name: "Beard Trim & Shape",
    description:
      "Expert shaping and trimming to keep your beard looking clean and defined.",
    price: "£15",
    duration: "20 min",
    category: "beard",
    featured: false,
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    description:
      "Ultimate luxury straight-razor shave with hot towel treatment and premium oils.",
    price: "£30",
    duration: "40 min",
    category: "beard",
    featured: true,
  },
  {
    id: "beard-design",
    name: "Beard Design & Line Up",
    description:
      "Crisp lines and bespoke shaping to sculpt your beard to perfection.",
    price: "£20",
    duration: "25 min",
    category: "beard",
    featured: false,
  },
  {
    id: "cut-and-beard",
    name: "Cut & Beard Combo",
    description:
      "Our most popular combo — haircut plus beard trim for complete grooming.",
    price: "£40",
    duration: "70 min",
    category: "combo",
    featured: true,
  },
  {
    id: "scalp-treatment",
    name: "Scalp Treatment",
    description:
      "Deep conditioning scalp massage with premium products to hydrate and restore.",
    price: "£20",
    duration: "30 min",
    category: "extras",
    featured: false,
  },
  {
    id: "hair-wash",
    name: "Hair Wash & Blow Dry",
    description:
      "Refreshing wash with luxury shampoo and conditioner, finished with a professional blow dry.",
    price: "£12",
    duration: "20 min",
    category: "extras",
    featured: false,
  },
];

export const testimonials = [
  {
    id: 1,
    name: "James Whitfield",
    role: "Regular Client",
    rating: 5,
    text: "Best barbershop in London. Marcus always gets my fade exactly right — every single time. Wouldn't go anywhere else.",
    avatar: "/avatars/avatar1.jpg",
  },
  {
    id: 2,
    name: "David Okonkwo",
    role: "Monthly Member",
    rating: 5,
    text: "The hot towel shave is an experience everyone should try. The attention to detail is incredible. Premium all the way.",
    avatar: "/avatars/avatar2.jpg",
  },
  {
    id: 3,
    name: "Alex Thornton",
    role: "New Client",
    rating: 5,
    text: "Walked in after seeing them on Instagram. The atmosphere alone is worth it — then I got the best cut of my life.",
    avatar: "/avatars/avatar3.jpg",
  },
  {
    id: 4,
    name: "Ryan Chen",
    role: "Bi-weekly Client",
    rating: 5,
    text: "My weekly ritual. The team here genuinely care about the craft. My beard has never looked this sharp.",
    avatar: "/avatars/avatar4.jpg",
  },
];

export const galleryImages = [
  {
    id: 1,
    src: "/haircut_fade.png",
    alt: "Modern fade haircut",
    label: "Skin Fade",
  },
  {
    id: 2,
    src: "/beard_trim.png",
    alt: "Beard trim and shape",
    label: "Beard Sculpt",
  },
  {
    id: 3,
    src: "/classic_cut.png",
    alt: "Classic gentleman haircut",
    label: "Classic Cut",
  },
  {
    id: 4,
    src: "/textured_crop.png",
    alt: "Textured crop haircut",
    label: "Textured Crop",
  },
  {
    id: 5,
    src: "/shop_interior.png",
    alt: "Barbershop interior",
    label: "The Shop",
  },
  {
    id: 6,
    src: "/hero_barber.png",
    alt: "Barbershop atmosphere",
    label: "Atmosphere",
  },
];

export const businessInfo = {
  name: "Kings Cut Barbershop",
  address: "123 Kings Street, London, EC1A 1BB",
  phone: "+44 20 1234 5678",
  whatsapp: "447911234567",
  email: "hello@kingscut.co.uk",
  hours: [
    { day: "Monday – Friday", hours: "9:00 AM – 8:00 PM" },
    { day: "Saturday", hours: "8:00 AM – 7:00 PM" },
    { day: "Sunday", hours: "10:00 AM – 5:00 PM" },
  ],
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.5!2d-0.1!3d51.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDMwJzAwLjAiTiAwwrAwNicwMC4wIlc!5e0!3m2!1sen!2suk!4v0",
};
