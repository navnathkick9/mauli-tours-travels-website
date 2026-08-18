export const COMPANY_CONTACT = {
  name: 'MAULI TOURS & TRAVELS',
  tagline: 'Your Journey. Our Responsibility.',
  subTagline: 'Travel Comfortably. Travel Confidently.',
  phoneDisplay: '+91 98224 85555',
  phoneRaw: '+919822485555',
  altPhoneDisplay: '+91 91588 33333',
  altPhoneRaw: '+919158833333',
  whatsappRaw: '919822485555',
  email: 'bookings@maulitravelspune.com',
  address: 'Shop No. 4, Sai Chowk, Near Dr. D.Y. Patil College Road, Pimpri-Chinchwad, Pune, Maharashtra 411018',
  landmark: 'Serving all of Pune, PCMC, Hinjewadi, Wakad, Chakan, Talawade, Nigdi, Pimple Saudagar & Pune Airport',
  hours: '24 Hours / 7 Days a Week Available for Booking & Travel',
  googleRating: '4.9 ★ (340+ Verified Local Travellers)',
  locationMapUrl: 'https://maps.google.com/?q=Pimpri-Chinchwad+Pune+Maharashtra'
};

export function createWhatsAppUrl(customMessage: string): string {
  const encodedText = encodeURIComponent(customMessage.trim());
  return `https://wa.me/${COMPANY_CONTACT.whatsappRaw}?text=${encodedText}`;
}

export function generateBookingWhatsAppMessage(params: {
  name?: string;
  phone?: string;
  travelType: string;
  pickupLocation: string;
  destination: string;
  travelDate: string;
  returnDate?: string;
  passengers?: number | string;
  vehiclePreference?: string;
  additionalRequirements?: string;
}): string {
  let message = `Hello *MAULI TOURS & TRAVELS*,\nI would like to enquire about a travel booking.\n\n`;
  message += `👤 *Name:* ${params.name || 'Guest'}\n`;
  if (params.phone) message += `📞 *Phone:* ${params.phone}\n`;
  message += `🚗 *Trip Type:* ${params.travelType}\n`;
  message += `📍 *Pickup Location:* ${params.pickupLocation || 'Pune / PCMC'}\n`;
  message += `🎯 *Destination:* ${params.destination || 'Maharashtra Destination'}\n`;
  message += `📅 *Travel Date:* ${params.travelDate || 'Earliest available'}\n`;
  if (params.returnDate) message += `🔄 *Return Date:* ${params.returnDate}\n`;
  if (params.passengers) message += `👥 *Passengers:* ${params.passengers} person(s)\n`;
  if (params.vehiclePreference) message += `🚘 *Vehicle Preferred:* ${params.vehiclePreference}\n`;
  if (params.additionalRequirements) message += `📝 *Special Requirement:* ${params.additionalRequirements}\n`;
  message += `\nPlease share best available quote and cab details. Thank you!`;
  return message;
}

export function generateRouteWhatsAppMessage(route: string, vehicle?: string): string {
  return `Hello *MAULI TOURS & TRAVELS*,\nI am planning a trip for *${route}*.\n\n` +
    `🚘 *Vehicle Preference:* ${vehicle || 'Sedan / SUV / Innova'}\n` +
    `📍 *Pickup:* Pune / Pimpri-Chinchwad\n` +
    `Please share the one-way and round-trip cab fare details, toll inclusions, and driver availability.\n\nThank you!`;
}

export function generateTourWhatsAppMessage(tourTitle: string, duration?: string): string {
  return `Hello *MAULI TOURS & TRAVELS*,\nI am interested in the *${tourTitle}* (${duration || 'Custom Plan'}).\n\n` +
    `Please share the customized tour itinerary, vehicle choices (Ertiga / Innova / Tempo Traveller), and quotation for our group.\n\nThank you!`;
}

export function generateFleetWhatsAppMessage(vehicleName: string): string {
  return `Hello *MAULI TOURS & TRAVELS*,\nI would like to inquire about booking the *${vehicleName}* for an upcoming journey from Pune/PCMC.\n\n` +
    `Please provide per km / package rates and availability.\n\nThank you!`;
}
