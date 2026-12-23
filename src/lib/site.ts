/**
 * Two facts are still to come from the owner. Until they are filled in here, the site goes by
 * the mentor's name and leaves the training hours out.
 */
export const site: {
  academyName: string | null;
  mentor: string;
  phone: { display: string; href: string };
  email: string;
  address: string;
  trainingHours: string | null;
} = {
  academyName: null,
  mentor: "Soumya Shrivastava",
  phone: { display: "+91 70006 13239", href: "tel:+917000613239" },
  email: "shrivastav.soumya@gmail.com",
  address: "Bhopal",
  trainingHours: null,
};

export const siteTitle = site.academyName ?? `${site.mentor} | Badminton coaching in ${site.address}`;
export const siteDescription = `Badminton coaching in ${site.address} with ${site.mentor}, for beginners, regular players and competitors. Ask about batches.`;

export const navLinks = [
  { label: "Mentor", href: "/#mentor" },
  { label: "Levels", href: "/#levels" },
  { label: "Approach", href: "/#approach" },
  { label: "Shots", href: "/#strokes" },
  { label: "Tournaments", href: "/#tournaments" },
];
export const accountLinks = [
  { label: "Log in", href: "/login" },
  { label: "Sign up", href: "/signup" },
];
export const enquireHref = "/#contact";
