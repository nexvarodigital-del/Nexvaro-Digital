import { BRAND } from '../data/catalog';

export interface OrderSummaryPayload {
  customerName: string;
  phoneNumber: string;
  whatsappNumber: string;
  city: string;
  deliveryAddress: string;
  productName: string;
  size: string;
  quantity: string;
  material: string;
  gsm: string;
  sides: string;
  finishing: string;
  requirements: string;
  instructions: string;
  artworkFileName?: string;
}

export interface DesignInquiryPayload {
  customerName: string;
  contactNumber: string;
  designType: string;
  requiredSize: string;
  quantity: string;
  description: string;
  referenceFileName?: string;
}

export interface ContactInquiryPayload {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappIntl}?text=${encodeURIComponent(message)}`;
}

export function formatPrintingOrderMessage(order: OrderSummaryPayload): string {
  const lines = [
    `*${BRAND.name} — NEW PRINTING ORDER*`,
    `Location: ${BRAND.location}`,
    ``,
    `*ORDER SPECIFICATIONS*`,
    `• Product: ${order.productName}`,
    `• Size: ${order.size}`,
    `• Quantity: ${order.quantity}`,
    `• Material: ${order.material}`,
    order.gsm ? `• GSM: ${order.gsm}` : null,
    order.sides ? `• Printing Side: ${order.sides}` : null,
    order.finishing ? `• Finishing: ${order.finishing}` : null,
    order.requirements ? `• Printing Requirements: ${order.requirements}` : null,
    order.instructions ? `• Additional Instructions: ${order.instructions}` : null,
    order.artworkFileName
      ? `• Artwork File: ${order.artworkFileName} (Please attach this file below)`
      : `• Artwork File: Not attached yet`,
    ``,
    `*CUSTOMER DETAILS*`,
    `• Full Name: ${order.customerName}`,
    `• Phone Number: ${order.phoneNumber}`,
    `• WhatsApp Number: ${order.whatsappNumber}`,
    `• City: ${order.city}`,
    order.deliveryAddress ? `• Delivery Address: ${order.deliveryAddress}` : null,
    ``,
    `Please confirm availability and quote for this order.`,
  ];

  return lines.filter((line): line is string => line !== null).join('\n');
}

export function formatDesignInquiryMessage(inquiry: DesignInquiryPayload): string {
  const lines = [
    `*${BRAND.name} — GRAPHIC DESIGN INQUIRY*`,
    ``,
    `• Design Type: ${inquiry.designType}`,
    `• Required Size: ${inquiry.requiredSize || 'To be discussed'}`,
    inquiry.quantity ? `• Quantity: ${inquiry.quantity}` : null,
    `• Design Description: ${inquiry.description}`,
    inquiry.referenceFileName
      ? `• Reference File: ${inquiry.referenceFileName} (Please attach this file below)`
      : null,
    ``,
    `*CUSTOMER DETAILS*`,
    `• Name: ${inquiry.customerName}`,
    `• Contact Number: ${inquiry.contactNumber}`,
    ``,
    `Please share the timeline and quote for this design request.`,
  ];

  return lines.filter((line): line is string => line !== null).join('\n');
}

export function formatContactMessage(contact: ContactInquiryPayload): string {
  const lines = [
    `*${BRAND.name} — WEBSITE INQUIRY*`,
    ``,
    `• Name: ${contact.name}`,
    `• Phone / WhatsApp: ${contact.phone}`,
    contact.email ? `• Email: ${contact.email}` : null,
    `• Topic: ${contact.subject}`,
    `• Message: ${contact.message}`,
  ];

  return lines.filter((line): line is string => line !== null).join('\n');
}
