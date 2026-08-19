import { Product, CartItem } from '../types';

export const WHATSAPP_PHONE = '94718817406'; // +94 71 881 7406
export const WHATSAPP_DISPLAY = '+94 71 881 7406';

/**
 * Generates a pre-filled WhatsApp link for a single product order
 */
export function getProductWhatsAppUrl(
  product: Product,
  quantity: number = 1,
  customNote: string = ''
): string {
  const totalLKR = (product.price * quantity).toLocaleString();
  
  let text = `🌿 *New Order Request - Woodlanthaya (Woodලන්තය)*\n\n`;
  text += `Hello Woodlanthaya Team! I would like to order this handcrafted item:\n\n`;
  text += `🪵 *Item:* ${product.title}\n`;
  if (product.sinhalaTitle) {
    text += `🏷️ *Sinhala Title:* ${product.sinhalaTitle}\n`;
  }
  text += `🏷️ *Category:* ${product.category}\n`;
  text += `🪵 *Wood Type:* ${product.woodType}\n`;
  text += `🔢 *Quantity:* ${quantity}\n`;
  text += `💰 *Unit Price:* LKR ${product.price.toLocaleString()}\n`;
  text += `💳 *Total Amount:* LKR ${totalLKR}\n`;
  
  if (customNote.trim()) {
    text += `✨ *Custom Engraving / Notes:* ${customNote.trim()}\n`;
  }
  
  text += `\n📍 *Delivery Location (Sri Lanka):* [Please enter your City/Address here]\n`;
  text += `📦 *Payment Method Preference:* Cash on Delivery (COD) / Bank Deposit / Koko\n\n`;
  text += `Could you please confirm the availability and estimated crafting / delivery timeframe? Thank you! 🙏🇱🇰`;

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}

/**
 * Generates a pre-filled WhatsApp link for the entire shopping cart
 */
export function getCartWhatsAppUrl(
  items: CartItem[],
  customerNote?: string,
  deliveryCity?: string
): string {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  let text = `🌿 *Multi-Item Order Request - Woodlanthaya (Woodලන්තය)*\n\n`;
  text += `Ayubowan! I would like to place an order for the following items from your catalog:\n\n`;
  
  items.forEach((item, index) => {
    text += `*${index + 1}. ${item.product.title}*\n`;
    text += `   - Qty: ${item.quantity} × LKR ${item.product.price.toLocaleString()} = LKR ${(item.product.price * item.quantity).toLocaleString()}\n`;
    text += `   - Wood: ${item.product.woodType}\n`;
    if (item.customEngraving) {
      text += `   - Engraving: "${item.customEngraving}"\n`;
    }
    text += `\n`;
  });

  text += `━━━━━━━━━━━━━━━━━━━━━\n`;
  text += `💰 *Grand Total:* LKR ${subtotal.toLocaleString()}\n`;
  text += `━━━━━━━━━━━━━━━━━━━━━\n\n`;

  if (deliveryCity) {
    text += `📍 *Delivery Town/City:* ${deliveryCity}\n`;
  }
  if (customerNote) {
    text += `📝 *Special Requests:* ${customerNote}\n`;
  }

  text += `\nPlease let me know the delivery charges and bank account details / COD confirmation. Thank you! 🙏🇱🇰`;

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}

/**
 * Generates a custom inquiry WhatsApp URL
 */
export function getCustomInquiryWhatsAppUrl(
  subject: string,
  details: string,
  woodPreference?: string
): string {
  let text = `🌿 *Custom Woodcraft Inquiry - Woodlanthaya (Woodලන්තය)*\n\n`;
  text += `Hello! I would like to inquire about a custom-made wooden creation:\n\n`;
  text += `🎯 *Inquiry Type:* ${subject}\n`;
  if (woodPreference) {
    text += `🪵 *Preferred Wood:* ${woodPreference}\n`;
  }
  text += `📋 *Description / Dimensions / Text:* \n${details}\n\n`;
  text += `I have attached reference photos / sketches if needed. Please quote the estimated price and delivery timeline. Thank you!`;

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}
