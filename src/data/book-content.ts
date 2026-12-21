export interface PricingSeason {
  label: string;
  price: string;
  closed?: boolean;
}

export interface PlatformLink {
  name: string;
  brand: "airbnb" | "booking" | "homeexchange";
  url: string;
  subtitle: string;
}

export const pricingSeasons: PricingSeason[] = [
  { label: "April – May", price: "€75/night" },
  { label: "June – August", price: "€85/night" },
  { label: "September – October", price: "€75/night" },
  { label: "November, March", price: "€65/night" },
  { label: "December – February", price: "Closed", closed: true },
];

// Ratings and GuestPoints are copied by hand from each listing, as of December 2026.
export const platformLinks: PlatformLink[] = [
  {
    name: "Airbnb",
    brand: "airbnb",
    url: "https://airbnb.com/h/nomadsnestcy",
    subtitle: "4.81 ★ · Our own local guidebook",
  },
  {
    name: "Booking.com",
    brand: "booking",
    url: "https://www.booking.com/hotel/cy/nomads-nest-quiet-flat-with-terrace-in-ayia-napa.html",
    subtitle: "8.9 Fabulous · 10% off for Genius members",
  },
  {
    name: "HomeExchange",
    brand: "homeexchange",
    url: "https://www.homeexchange.com/holiday-home/2895395",
    subtitle: "4.8 ★ · 144 GuestPoints a night, or swap homes",
  },
];

export const fees = [
  { label: "Extra guests (3rd+)", value: "+€7 / person / night" },
  { label: "Cleaning fee", value: "€85 compulsory" },
];

export const discounts = [
  { period: "Weekly", pct: "5%" },
  { period: "Monthly", pct: "30%" },
];

export const limits = ["4 guests max", "3 nights min"];

export { contactEmail, contactWhatsApp } from "./contact-content";

export const discountInquiry = {
  airbnbMessageUrl: "https://www.airbnb.com/contact_host/1417953515842415053/send_message",
};
