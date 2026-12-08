export const property = {
  name: "SK Short Stays",
  url: "https://skshortstays.lk",
  address: "4 Canal Lane, Ground Floor, Wellawatte, Colombo 06, 00600, Sri Lanka",
  phone: "+94777956449",
  phoneLabel: "+94 77 795 6449",
  secondaryPhone: "+94752963460",
  secondaryLabel: "+94 75 296 3460",
  whatsapp: "94777956449",
  bookingComUrl: "https://www.booking.com/hotel/lk/sk-short-stays.en-gb.html",
  rate: 12000,
  // SK-FLEXIBLE-GUESTS-V1 — enquiry choices are not a confirmed accommodation limit.
  standardGuestOptions: 10,
  mattressRequestFrom: 4,
  area: 107,
  checkIn: "1:00 PM – 6:00 PM",
  checkOut: "8:00 AM – 11:00 AM",
  title: "SK Short Stays | Holiday Home in Wellawatte, Colombo 06",
  description: "SK Short Stays: a private two-bedroom holiday home in Wellawatte, Colombo 06, with flexible guest arrangements. Enquire directly or book online.",
} as const;

export const indexingEnabled = process.env.NODE_ENV === "production" && process.env.SEO_INDEXING === "true" && process.env.SITE_URL?.replace(/\/$/, "") === property.url;
export const whatsappUrl = `https://wa.me/${property.whatsapp}`;
export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.address)}`;
export const money = (value: number) => new Intl.NumberFormat("en-LK").format(value);
export const nav = [["Home","home"],["Residence","the-stay"],["Gallery","gallery"],["Facilities","facilities"],["Location","location"],["Contact","contact"]] as const;
export type Photograph = { id: string; title: string; alt: string; caption: string; width: number; height: number };
export const photos: Photograph[] = [
  {id:"living-room",title:"The living room",alt:"Living room with wooden armchairs, arched doorways and a dining area behind",caption:"Traditional timber seating and open sightlines connect the living and dining areas.",width:1448,height:1086},
  {id:"living-detail",title:"A corner to unwind",alt:"Flat-screen television on a wooden console beside wooden seating and curtained windows",caption:"A furnished living area with a television for quiet moments indoors.",width:1448,height:1086},
  {id:"bedroom-ac",title:"The main bedroom",alt:"Bedroom with a green bedspread, timber door, curtained window and ceiling fan",caption:"The main bedroom has a double bed and air conditioning, as described by the host.",width:1448,height:1086},
  {id:"bedroom-2",title:"The second bedroom",alt:"Second bedroom with a striped bedspread, brown curtains and an open wooden door",caption:"A separate bedroom with a single bed, according to the property listing.",width:1448,height:1086},
  {id:"dining-area",title:"Around the table",alt:"Wooden dining table and chairs beneath a ceiling fan and beside an arched doorway",caption:"A dedicated dining area for meals at your own pace.",width:1448,height:1086},
  {id:"dining-living",title:"Connected spaces",alt:"View through a white arch into dining and living areas with wooden furniture",caption:"Arched openings link the shared spaces of the residence.",width:1269,height:1239},
  {id:"kitchen",title:"The private kitchen",alt:"Kitchen with a refrigerator, tiled counters and cooking utensils",caption:"Private kitchen facilities for preparing meals during your stay.",width:1401,height:1123},
];
export const photoPath = (p: Photograph, small = false) => `/sk-property/${p.id}${small ? "-640" : ""}.webp`;
export const facts = [["107 m²","Entire home"],["Flexible","Guest arrangements"],["2","Bedrooms"],["1","Bathroom"]] as const;
export const facilities = [
 ["bed","Two bedrooms","Large double bed in the main room; single bed in the second; floor mattress on request."],
 ["snow","Air conditioning","Main bedroom only; a fan is also listed."],
 ["bath","Private bathroom","One bathroom with a bath, shower and toilet."],
 ["kitchen","Fully equipped private kitchen","Refrigerator, electric kettle, dishwasher and dining table."],
 ["laundry","Laundry and clothing","Washing machine, iron and clothes rack."],
 ["tv","Living and dining areas","Sofa, seating area, dining area and flat-screen TV."],
 ["door","Private entrance","Entire unit on the ground floor, with tiled or marble flooring."],
 ["users","Family accommodation","Families, friends and small groups welcome; guest arrangements confirmed by the host."],
] as const;
export const surroundings = [
 {title:"Beaches", places:[["Wellawatte Beach","1.2 km"],["Mount Lavinia Beach","1.3 km"],["Milagiriya Beach","1.8 km"],["Bambalapitiya Beach","3.2 km"],["Kollupitiya Beach","4.7 km"]]},
 {title:"Restaurants and cafés", places:[["Indian Restaurant (listing label)","150 m"],["The Chettinad Restaurant","150 m"],["Vino Cafe","250 m"]]},
 {title:"Transport and airport", places:[["Wellawatta railway station","1.3 km"],["Dehiwala Railway Station","2.7 km"],["Mount Lavinia Bus Stand","4.5 km"],["Bandaranaike International Airport","36 km"]]},
 {title:"Colombo attractions", places:[["Independence Square","5 km"],["National Art Gallery","6 km"],["Viharamahadevi Park","6 km"],["Galle Face Green","7 km"],["Dutch Hospital – Colombo","8 km"],["Colombo Lighthouse","8 km"],["Khan Clock Tower","9 km"],["Colombo Dutch Museum","9 km"]]},
 {title:"Parks and nearby sights", places:[["Saranankara Children Park","800 m"],["Cooray Park","1.5 km"],["Local Aviary","2.1 km"],["Dehiwala Zoo","2.2 km"],["Jay Key Garden","2.4 km"],["National Zoological Gardens of Sri Lanka","2.4 km"],["Children Park Entrance","2.4 km"],["Colombo Municipal Park","2.4 km"],["Henry Pedris Childrens Park","2.5 km"],["BRC Ground Entrance","2.5 km"],["Boralesgamuwa Wewa","8 km"]]},
] as const;
export const faqs = [
 ["Where is SK Short Stays?",`${property.address}. Use the address search or contact the host for the exact entrance.`],
 ["Do guests have the entire holiday home?","Yes. The listing describes a private 107 m² ground-floor home with two bedrooms, a living room, dining area, kitchen, bathroom and private entrance."],
 ["How many guests can stay?","Direct guest numbers and sleeping arrangements are subject to host confirmation. A double bed and a single bed are provided, with a floor mattress by prior request. For larger groups, discuss overnight guests and visitors with the host. Booking.com reservations follow the occupancy shown on that platform."],
 ["Is the entire home air-conditioned?","No. Air conditioning is available in the main bedroom only."],
 ["Is internet or Wi-Fi available?","The Booking.com facilities list currently states that internet access is unavailable. Please check with the host before relying on connectivity."],
 ["Is parking available?","The listing's facilities section says no parking, but the host description mentions indoor motorbike parking and possible street parking. Confirm motorbike access directly. There is no private car parking, and street parking is not guaranteed."],
 ["What are the check-in and check-out times?",`The published arrival window is ${property.checkIn}; departure is ${property.checkOut}. Please advise the host of your arrival time in advance and confirm direct-stay arrangements.`],
 ["Can children stay at SK Short Stays?","Children of all ages are welcome according to Booking.com. On that platform, children aged eight and older are priced as adults, and no minimum check-in age is stated. Direct pricing and arrangements must be confirmed with the host."],
 ["Are pets, smoking or celebrations allowed?","No smoking, pets or parties involving alcohol. Small birthday celebrations and family gatherings may be arranged directly with the host in advance. Booking.com reservations follow the rules displayed on that platform."],
 ["How close is SK Short Stays to Wellawatte Beach?","The published surroundings list estimates 1.2 km to Wellawatte Beach. Actual routes and travel times may vary."],
 ["How much does it cost to stay?","The base direct estimate is LKR 12,000 per day. Additional guests, celebrations and final pricing must be confirmed with the host. Booking.com prices and availability depend on the dates and occupancy selected there."],
 ["How do I reserve and pay?","Send a direct WhatsApp enquiry, call the host, or open the Booking.com listing. This website does not take payments or automatically confirm reservations."],
 ["What are the cancellation and prepayment rules?","Booking.com terms vary with the chosen accommodation option and dates. Confirm direct-channel cancellation, deposits, fees and payment arrangements with the host."],
 ["What language does the host speak?","English is listed as the host language."],
] as const;
