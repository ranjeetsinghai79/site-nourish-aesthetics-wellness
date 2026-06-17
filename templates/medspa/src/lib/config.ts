import type { SiteConfig } from "@core/web/types"

export const config: SiteConfig = {
  business: {
    name: "Nourish Aesthetics & Wellness",
    tagline: "Rejuvenate Your Skin, Renew Your Confidence",
    phone: "(704) 555-0123",
    phoneHref: "tel:+17045550123",
    email: "Findme@nourishsuite.com",
    address: "123 Wellness Way",
    city: "Charlotte",
    serviceAreas: ["Charlotte", "Huntersville", "Cornelius"],
    license: "NC Medical Board Licensed",
    since: "2023",
    google_rating: "4.9",
    review_count: "200",
    emergency: false,
    theme: "navy",
    niche: "medspa",
  },

  services: [
    { icon: "sparkles", title: "Aerolase Laser", desc: "Advanced laser treatment for various skin concerns, delivering clear, radiant results.", urgent: false },
    { icon: "scissors", title: "Neurotoxin Injections", desc: "Smooth fine lines and wrinkles with expertly administered Botox and Xeomin.", urgent: false },
    { icon: "droplets", title: "Dermal Fillers", desc: "Restore volume, enhance contours, and reduce wrinkles for a youthful appearance.", urgent: false },
    { icon: "heart", title: "Hydrafacials", desc: "Deeply cleanse, extract, and hydrate your skin for an instant glow and lasting health.", urgent: false },
    { icon: "shield-check", title: "Chemical Peels", desc: "Reveal smoother, brighter skin by removing damaged outer layers.", urgent: false },
    { icon: "star", title: "Microneedling with PRP", desc: "Stimulate collagen production and enhance skin regeneration using your body's own plasma.", urgent: false }
  ],

  testimonials: [
    { name: "Sarah L.", location: "Charlotte, NC", stars: 5, text: "I had my first Hydrafacial at Nourish Aesthetics & Wellness last month, and my skin has never felt so clean and refreshed! The esthetician was incredibly knowledgeable and made me feel so comfortable. I've already booked my next appointment!" },
    { name: "Michael P.", location: "Huntersville, NC", stars: 5, text: "The Neurotoxin injections here are fantastic. No downtime, and the results are incredibly natural. I appreciate the professional and friendly staff who always make sure I understand the process and feel at ease. Highly recommend!" },
    { name: "Jessica R.", location: "Cornelius, NC", stars: 5, text: "I recently tried the Dermal Fillers for my lips, and I'm absolutely thrilled with the outcome. They look perfectly plump and natural, just what I wanted. The team at Nourish Aesthetics is truly skilled and attentive to detail. A wonderful experience from start to finish." }
  ],

  trustBadges: [
    "NC Medical Board Licensed", "Experienced Injectors", "5-Star Rated", "Personalized Care", "Advanced Technology"
  ],

  stats: [
    { value: 4.9, label: "Google Rating", suffix: "★", decimals: 1 },
    { value: 500, label: "Happy Clients", suffix: "+", decimals: 0 },
    { value: 10, label: "Years Combined Experience", suffix: "+", decimals: 0 }
  ],

  reasons: [
    { icon: "award", title: "Certified Professionals", desc: "Our team consists of highly trained and certified aesthetic specialists dedicated to your care." },
    { icon: "sparkles", title: "Cutting-Edge Treatments", desc: "We utilize the latest in aesthetic technology and techniques for superior results." },
    { icon: "heart", title: "Personalized Treatment Plans", desc: "Every client receives a customized plan tailored to their unique skin goals and needs." },
    { icon: "shield-check", title: "Safe & Sterile Environment", desc: "Your safety and comfort are our top priorities in our meticulously maintained facility." },
    { icon: "thumbs-up", title: "Exceptional Client Care", desc: "We pride ourselves on providing a warm, welcoming, and supportive experience for every visit." },
    { icon: "star", title: "Visible, Lasting Results", desc: "Experience transformative outcomes that enhance your natural beauty and confidence." }
  ],

  formServiceOptions: ["Aerolase Laser", "Neurotoxin Injections", "Dermal Fillers", "Hydrafacials", "Chemical Peels", "Microneedling with PRP"]
}

// Backward-compat re-exports
export const BUSINESS = config.business
export const SERVICES = config.services!
export const TESTIMONIALS = config.testimonials!
export const TRUST_BADGES = config.trustBadges!