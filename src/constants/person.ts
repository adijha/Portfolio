import { SITE } from "./site";

const PERSON_ID = `${SITE.url}/#person`;

export const PERSON = {
    name: SITE.name,
    shortName: "Adi Jha",
    tagline: "Software Engineer at Deel. Founder of MagicSell.ai.",
    bio: "Aditya Kumar Jha, also known as Aditya Jha or Adi Jha, is a software engineer at Deel and the founder of MagicSell.ai, an AI upselling app for Shopify. He previously worked at JioHotstar, Razorpay and Mojito Labs.",
    photo: "/aditya-kumar-jha.jpg",
    photoSmall: "/aditya-kumar-jha-192.jpg",
    links: {
        LinkedIn: "https://www.linkedin.com/in/adijha07/",
        GitHub: "https://github.com/adijha",
        X: "https://x.com/adijha07",
    },
} as const;

/** The one full description of the site owner. Other pages point to it by @id. */
export const personSchema = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON.name,
    alternateName: ["Aditya Jha", PERSON.shortName, "adijha", "adijha07"],
    url: `${SITE.url}/`,
    image: `${SITE.url}${PERSON.photo}`,
    description: PERSON.bio,
    jobTitle: "Software Engineer",
    worksFor: {
        "@type": "Organization",
        name: "Deel",
        url: "https://www.deel.com/",
    },
    sameAs: [
        ...Object.values(PERSON.links),
        "https://huggingface.co/adijha",
        "https://www.instagram.com/adijha07/",
        "https://www.instagram.com/adijha_builds/",
    ],
};

/** Short reference to the person, for use as an author or publisher. */
export const personRef = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON.name,
    url: `${SITE.url}/`,
};
