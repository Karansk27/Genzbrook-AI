/** Set to true only after a qualified professional has reviewed these pages. */
export const legalReviewed = false;
export const legalUpdated = "29 December 2026";

export const legal = {
  privacy: {
    title: "Privacy Policy",
    intro: "How Genzbrook AI handles personal information collected through this website.",
    sections: [
      ["What we collect", "Details you type into our forms (such as name, email, company and your message), your consent and the time you gave it. To limit abuse we keep a one-way hash of your network address for a short period."],
      ["Why we use it", "To answer your enquiry, arrange calls or demonstrations, and, if you subscribe, to send occasional updates. We do not sell personal information."],
      ["Where it is stored", "In our database and email provider accounts. If a form cannot send directly, it opens your own email app and nothing reaches us until you press Send. The website is hosted by a cloud provider, which processes technical request logs."],
      ["How long we keep it", "Only as long as needed for the purpose above or as required by law. Newsletter details are kept until you unsubscribe."],
      ["Your choices", "You can ask to see, correct or delete your information, or withdraw consent, including rights available under India's Digital Personal Data Protection Act, 2023. Email genzbrookai@gmail.com or call +91 6383415246."],
      ["Analytics", "If analytics is switched on, Google Analytics runs only after you accept it, and Google processes the usage data."],
      ["Demonstrations", "Demo areas are for sample information only. Do not enter personal, medical or financial details."],
    ],
  },
  terms: {
    title: "Terms of Service",
    intro: "Terms for using this website. Project work is governed by a separate written agreement.",
    sections: [
      ["Website content", "Content is provided for general information. Product status labels describe our current plans, which may change."],
      ["No offer or guarantee", "Use cases described here are proposals. Nothing on this site guarantees a capability, price, timeline or outcome."],
      ["Acceptable use", "Do not attempt to disrupt the site, access restricted areas or submit unlawful or misleading content."],
      ["Intellectual property", "The Genzbrook AI name, logo and site content belong to Genzbrook AI unless stated otherwise."],
      ["Liability", "To the extent permitted by law, we are not liable for losses arising from reliance on general website content."],
      ["Changes", "We may update these terms. The date on this page shows the latest version."],
    ],
  },
  cookies: {
    title: "Cookie Policy",
    intro: "What this website stores in your browser.",
    sections: [
      ["Public pages", "The public website sets no advertising cookies. Google Analytics cookies are set only if analytics is switched on and you accept it."],
      ["Your preferences", "Your theme, language and analytics choice are saved in your browser. Clear the site data to reset them."],
      ["Administrator sign-in", "Staff who sign in to the admin area receive essential session cookies so they stay signed in."],
      ["Third-party content", "An embedded scheduler or live demo, when present, is run by another provider that may set its own cookies."],
      ["Changes", "We will update this page if this changes. Questions: genzbrookai@gmail.com."],
    ],
  },
} as const;
