export const SITE = {
  name: "Avalon Furniture",
  description:
    "Avalon Furniture is an American-owned furniture supplier based in Houston, Texas, offering bedroom, dining and upholstery collections with sophisticated design, elegant finishes and exceptional value.",
  locale: "en_US",
  phone: "+1-713-747-1167",
  phoneDisplay: "713-747-1167",
  locations: [
    {
      name: "Houston",
      lines: ["6900 Overmyer Dr.", "Houston, TX 77008"],
      phone: "713-747-1167",
      address: { street: "6900 Overmyer Dr.", city: "Houston", region: "TX", postalCode: "77008" },
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3462.5057252905356!2d-95.42133508489!3d29.793805981967592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640c6e7c4af2711%3A0xd13f1e07e0f74a47!2s6900%20Overmyer%20Dr%2C%20Houston%2C%20TX%2077008!5e0!3m2!1sen!2sus!4v1626288287646!5m2!1sen!2sus",
    },
    {
      name: "High Point Showroom",
      lines: ["The Atrium - Suite 100,", "430 South Main St.", "High Point, NC 27260"],
      address: { street: "430 South Main St., Suite 100", city: "High Point", region: "NC", postalCode: "27260" },
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3225.40548388845!2d-80.00580668465043!3d35.95537968013396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8853e78f26c481e5%3A0x2e7b6f8c9e8f7f7a!2s430%20S%20Main%20St%2C%20High%20Point%2C%20NC%2027260!5e0!3m2!1sen!2sus!4v1626288366486!5m2!1sen!2sus",
    },
  ],
} as const;

export const PRODUCT_PAGES = ["/bedroom", "/dining", "/upholstery"] as const;

export const INTERESTS = ["bedroom", "dining", "upholstery"] as const;

/** Clean public path: "/bedroom.html" → "/bedroom", "/index.html" → "/" (matches how Cloudflare serves files). */
export function cleanPath(pathname: string): string {
  const p = pathname.replace(/\.html$/, "").replace(/\/index$/, "/").replace(/(.)\/$/, "$1");
  return p || "/";
}
