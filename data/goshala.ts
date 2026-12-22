export const TRUST_INFO = {
  name: "Sri Vijaya Lakshmi Gow Samrakshana Trust",
  regNo: "19/2022",
  email: "gowsamraksh@gmail.com",
  phones: "9047215474 / 8778993820",
  address: "Thiruthani Road, Podaturpet – 631208",
  monthlyTarget: "₹2 lakhs",
  upiId: "svgst@indianbk",
  upiQrUrl:
    "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101992/UPI_Payment_uoimnr.jpg",
};

export const FEATURED_IMAGES = {
  // Marked "This photo is must" by client
  ceremonyMustInclude:
    "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915121/WhatsApp_Image_2026-12-20_at_4.45.42_PM_td04be.jpg",
  // Marked "Main ayyagaru" by client
  mainAyyagaru:
    "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915118/WhatsApp_Image_2026-12-20_at_4.46.49_PM_1_iy8ftz.jpg",
  ayyagaruWithCows:
    "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915110/WhatsApp_Image_2026-12-20_at_4.46.52_PM_2_lhyk0e.jpg",
  dryGrassShed:
    "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915111/WhatsApp_Image_2026-12-20_at_4.46.53_PM_mtgman.jpg",
  shedWideOverview:
    "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915119/WhatsApp_Image_2026-12-20_at_4.46.49_PM_vhalqn.jpg",
};

export interface Donor {
  name: string;
  organization?: string;
  location: string;
  amount: string;
  contribution: string;
  description: string;
}

export const PATRON_DONORS: Donor[] = [
  {
    name: "Mr. P. Sathyanarayana",
    organization: "Swan Turbine Services",
    location: "Hyderabad",
    amount: "₹9 Lakhs",
    contribution: "Dry Grass Storage Shed Construction",
    description:
      "Generously funded the construction of a dedicated shelter to safely store and protect dry grass and fodder for our Gow Matas year-round.",
  },
  {
    name: "Mrs. Lalitha Gamla",
    location: "Hyderabad",
    amount: "₹5 Lakhs",
    contribution: "Shed Extension, Fencing & Maintenance",
    description:
      "Graciously supported the extension of the cow shed, protective fencing around the goshala premises, and ongoing maintenance.",
  },
  {
    name: "Mr. Pavuluri Subba Rao",
    organization: "Ananth Technologies",
    location: "Hyderabad",
    amount: "₹4 Lakhs",
    contribution: "Flooring Work & Maintenance",
    description:
      "Kindly contributed toward essential flooring improvements and routine maintenance, ensuring a clean and comfortable shelter for the herd.",
  },
];

export const SEVA_TIERS = [
  {
    amount: "₹1,116",
    title: "Gow Pooja",
    desc: "Sponsor a special cow worship ceremony at our goshala.",
  },
  {
    amount: "₹2,000",
    title: "Medical Care",
    desc: "Support veterinary checkups, medicines, and urgent treatments for rescued cows.",
  },
  {
    amount: "₹2,800",
    title: "Adopting a Gow Mata",
    desc: "Covers one month of food, shelter, and care expenses for one Gow Mata.",
  },
  {
    amount: "₹9,000",
    title: "One Day Expenditure",
    desc: "Covers one full day's expenditure for all the Gow Matas in our goshala.",
  },
  {
    amount: "₹12,000",
    title: "One Truck of Grass",
    desc: "Sponsor one full truckload of fresh green grass and fodder for our cows.",
  },
  {
    amount: "₹27,000",
    title: "One Lorry of Grass",
    desc: "Sponsor a full lorry load of nourishing grass to sustain the goshala.",
  },
  {
    amount: "₹65,000 to ₹75,000",
    title: "Gow Dhanam",
    desc: "Donate a cow and calf directly to the Gowshala or sponsor their complete care.",
  },
];

export interface GalleryItem {
  url: string;
  alt: string;
  caption: string;
  category: "Ceremony" | "Ayyagaru" | "Shed" | "Gow Matas";
}

export const GALLERY_PHOTOS: GalleryItem[] = [
  {
    url: FEATURED_IMAGES.ceremonyMustInclude,
    alt: "Inauguration and Bhoomi Pooja Ceremony",
    caption: "Auspicious Bhoomi Pooja & Ceremony with Ayyagaru and Devotees",
    category: "Ceremony",
  },
  {
    url: FEATURED_IMAGES.mainAyyagaru,
    alt: "Main Ayyagaru performing Gow Pooja",
    caption: "Main Ayyagaru Performing Sacred Gow Pooja",
    category: "Ayyagaru",
  },
  {
    url: FEATURED_IMAGES.ayyagaruWithCows,
    alt: "Ayyagaru blessing the cows",
    caption: "Ayyagaru Tending to Our Gow Matas",
    category: "Ayyagaru",
  },
  {
    url: FEATURED_IMAGES.shedWideOverview,
    alt: "Open-air cow shed overview",
    caption: "Main Shelter with Resting Cows & Caretakers",
    category: "Shed",
  },
  {
    url: FEATURED_IMAGES.dryGrassShed,
    alt: "Dry grass storage shed",
    caption: "Dry Grass & Fodder Storage Shed",
    category: "Shed",
  },
  {
    url: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915002/WhatsApp_Image_2026-12-20_at_4.46.54_PM_c82300.jpg",
    alt: "Wide exterior view of the shed with cows feeding",
    caption: "Morning Feeding Under the Green Shade Shed",
    category: "Shed",
  },
  {
    url: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915112/WhatsApp_Image_2026-12-20_at_4.46.52_PM_1_zemp42.jpg",
    alt: "Group of indigenous cows and calves",
    caption: "Our Rescued Indigenous Gow Matas & Calves",
    category: "Gow Matas",
  },
  {
    url: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915109/WhatsApp_Image_2026-12-20_at_4.46.53_PM_1_yyefjy.jpg",
    alt: "White calf inside the shelter",
    caption: "Young White Calf Inside the Goshala",
    category: "Gow Matas",
  },
  {
    url: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915108/WhatsApp_Image_2026-12-20_at_4.46.53_PM_2_ixkjgf.jpg",
    alt: "Cows eating dry hay from trough",
    caption: "Daily Fodder & Dry Hay Feeding",
    category: "Gow Matas",
  },
  {
    url: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915113/WhatsApp_Image_2026-12-20_at_4.46.52_PM_a0gjrt.jpg",
    alt: "White cow resting in shaded shed",
    caption: "Shaded Rest Area with Ventilation & Fans",
    category: "Gow Matas",
  },
  {
    url: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915115/WhatsApp_Image_2026-12-20_at_4.46.51_PM_bromhs.jpg",
    alt: "Dark bull in profile",
    caption: "Healthy Dark Bull at the Goshala",
    category: "Gow Matas",
  },
  {
    url: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915116/WhatsApp_Image_2026-12-20_at_4.46.50_PM_1_fncpze.jpg",
    alt: "Garlanded brown cow eating fodder",
    caption: "Close-Up of a Garlanded Cow During Feeding",
    category: "Gow Matas",
  },
  {
    url: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1797915117/WhatsApp_Image_2026-12-20_at_4.46.50_PM_sqgipk.jpg",
    alt: "Two brown cows standing by trough",
    caption: "Gow Matas Standing by the Feeding Trough",
    category: "Gow Matas",
  },
];
