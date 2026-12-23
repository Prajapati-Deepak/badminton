/** The live address. Vercel supplies it at build time, including a custom domain once one is connected. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "http://localhost:3000";
