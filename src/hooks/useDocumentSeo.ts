import { useEffect } from "react";
import type { AppRoute } from "../routes/projectRoutes";
import {
  homeSeo,
  personJsonLd,
  projectSeo,
  projectsJsonLd,
  SITE,
  websiteJsonLd,
} from "../lib/seo";

function upsertMeta(
  selector: string,
  attributes: Record<string, string>,
  content: string,
) {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement("meta");
    Object.entries(attributes).forEach(([key, value]) => {
      element?.setAttribute(key, value);
    });
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector(
    `link[rel="${rel}"]`,
  ) as HTMLLinkElement | null;
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let element = document.getElementById(id) as HTMLScriptElement | null;
  if (!element) {
    element = document.createElement("script");
    element.type = "application/ld+json";
    element.id = id;
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data);
}

export function useDocumentSeo(route: AppRoute) {
  useEffect(() => {
    const seo =
      route.type === "project" ? projectSeo(route.projectId) : homeSeo();

    document.title = seo.title;

    upsertMeta('meta[name="description"]', { name: "description" }, seo.description);
    upsertMeta(
      'meta[name="keywords"]',
      { name: "keywords" },
      SITE.keywords.join(", "),
    );
    upsertMeta('meta[name="author"]', { name: "author" }, SITE.name);
    upsertMeta(
      'meta[name="robots"]',
      { name: "robots" },
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );

    upsertMeta('meta[property="og:title"]', { property: "og:title" }, seo.title);
    upsertMeta(
      'meta[property="og:description"]',
      { property: "og:description" },
      seo.description,
    );
    upsertMeta('meta[property="og:url"]', { property: "og:url" }, seo.url);
    upsertMeta('meta[property="og:type"]', { property: "og:type" }, seo.type);
    upsertMeta('meta[property="og:image"]', { property: "og:image" }, seo.image);
    upsertMeta(
      'meta[property="og:image:alt"]',
      { property: "og:image:alt" },
      `${SITE.name} — ${SITE.role}`,
    );
    upsertMeta(
      'meta[property="og:site_name"]',
      { property: "og:site_name" },
      `${SITE.name} Portfolio`,
    );
    upsertMeta(
      'meta[property="og:locale"]',
      { property: "og:locale" },
      SITE.locale,
    );

    upsertMeta(
      'meta[name="twitter:card"]',
      { name: "twitter:card" },
      "summary_large_image",
    );
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title" }, seo.title);
    upsertMeta(
      'meta[name="twitter:description"]',
      { name: "twitter:description" },
      seo.description,
    );
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image" }, seo.image);

    upsertLink("canonical", seo.url);

    upsertJsonLd("seo-jsonld-person", personJsonLd());
    upsertJsonLd("seo-jsonld-website", websiteJsonLd());
    upsertJsonLd("seo-jsonld-projects", projectsJsonLd());
  }, [route]);
}
