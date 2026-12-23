/**
 * The facts the owner still has to supply are null. While one is null the site shows a
 * dashed placeholder in its place; fill it in here and every page picks it up.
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

export const siteTitle = `Badminton coaching by ${site.mentor}`;
export const siteDescription = `Badminton coaching led by ${site.mentor}: sound fundamentals, steady discipline, and the temperament to perform under pressure.`;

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
