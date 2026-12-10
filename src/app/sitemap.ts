import type { MetadataRoute } from "next";
import { siteContent } from "@/content/siteContent";
import { getAllPosts } from "@/content/blog";
import { getAllCaseStudySlugs } from "@/content/caseStudies";

function contentDate(value?: string) {
  if (!value) {
    return undefined;
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteContent.brand.siteUrl;

  // Pagine statiche e case study non portano una data di contenuto nel sorgente.
  // Dichiarare il timestamp di build, identico per tutti gli URL a ogni rilascio,
  // e un segnale falso che i motori di ricerca ignorano: meglio omettere lastmod
  // e indicarlo solo dove esiste una data reale (gli articoli del blog).
  const staticRoutes = [
    "/",
    "/servizi",
    "/sviluppo-software",
    "/mvp-startup",
    "/migrazione-shopify",
    "/freelance-sviluppatore-software",
    "/ai",
    "/metodo",
    "/progetti-strategici",
    "/chi-siamo",
    "/lavora-con-noi",
    "/faq",
    "/blog",
    "/contatti",
    "/cookie",
    "/trattamento-dati",
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
  }));

  const postEntries = getAllPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: contentDate(post.updated) ?? contentDate(post.date),
  }));

  const caseStudyEntries = getAllCaseStudySlugs().map((slug) => ({
    url: `${baseUrl}/progetti-strategici/${slug}`,
  }));

  return [...staticEntries, ...postEntries, ...caseStudyEntries];
}
