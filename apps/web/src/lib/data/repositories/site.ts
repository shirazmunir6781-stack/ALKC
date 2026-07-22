import { site } from "@/content/site";

const primaryEmail = "alkc.uae@gmail.com";
const telephone = "+971 2 555 3404";
const mobile = "+971 50 443 4538";
const whatsappDisplay = "+971 56 934 5911";
const whatsappNumber = "971569345911";

export function getSite() {
  return {
    ...site,
    email: primaryEmail,
    phone: telephone,
    mobile,
    contact: {
      ...site.contact,
      phones: [telephone, mobile],
      email: primaryEmail,
      phone: telephone,
      tel: telephone,
      mobile,
      whatsappDisplay,
      whatsappNumber,
      whatsappUrl: `https://wa.me/${whatsappNumber}`,
    },
  };
}
