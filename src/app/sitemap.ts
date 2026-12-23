import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/** Only the home page: the sign-in pages are for show and stay out of search results. */
const sitemap = (): MetadataRoute.Sitemap => [{ url: siteUrl }];
export default sitemap;
