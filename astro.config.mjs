import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import remarkReadingTime from "remark-reading-time";

export default defineConfig({
  site: "https://wortaso.app/",
  trailingSlash: "always",
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en-US",
          de: "de-DE",
          fa: "fa",
        },
      },
      filter: (page) =>
        !page.includes("/de/404") &&
        !page.includes("/widgets") &&
        // Redirect-only pages (old German tag/category URLs)
        !page.includes("/de/blog/tags/") &&
        !page.includes("/de/blog/category/") &&
        // noindex pages: tags, categories and blog pagination
        !page.includes("/blog/tags/") &&
        !page.includes("/blog/category/") &&
        !/\/blog\/\d+\/$/.test(page),
    }),
    icon(),
    mdx(),
  ],
  // GitHub Pages can't send real 301s, so these build as instant
  // meta-refresh pages with a canonical to the target (and stay out of the sitemap).
  redirects: {
    // Old German slugs without /de/
    "/blog/deutsche-nomen-mit-er-endung-maskulin": "/de/blog/deutsche-nomen-mit-er-endung-maskulin/",
    "/blog/die-verkleinerungsform-im-deutschen-chen-und-lein": "/de/blog/die-verkleinerungsform-im-deutschen-chen-und-lein/",
    "/blog/der-die-das-bei-englischen-woertern-im-deutschen": "/de/blog/der-die-das-bei-englischen-woertern-im-deutschen/",
    "/blog/deutsche-tum-ment-endungen-neutrum": "/de/blog/deutsche-tum-ment-endungen-neutrum/",
    // English posts that used to be built under /de/
    "/de/blog/ge-trick-german-neuter-nouns": "/de/blog/ge-trick-deutsche-neutrale-nomen/",
    "/de/blog/german-tat-ik-feminine-rule": "/de/blog/deutsche-taet-ik-endungen-feminin/",
    "/de/blog/german-tum-ment-endings-neuter": "/de/blog/deutsche-tum-ment-endungen-neutrum/",
    "/de/blog/german-nouns-with-er-ending-masculine": "/de/blog/deutsche-nomen-mit-er-endung-maskulin/",
    "/de/blog/german-articles-der-die-das-noun-endings": "/de/blog/deutsche-artikel-substantivendungen/",
    "/de/blog/german-nouns-with-different-genders": "/de/blog/deutsche-nomen-mit-verschiedenen-geschlechtern/",
    "/de/blog/german-diminutives-chen-lein-das-neuter": "/de/blog/die-verkleinerungsform-im-deutschen-chen-und-lein/",
    "/de/blog/der-die-das-english-words-in-german": "/de/blog/der-die-das-bei-englischen-woertern-im-deutschen/",
    // Old German diminutive slug
    "/de/blog/die-diminutive-form-im-deutschen-chen-und-lein": "/de/blog/die-verkleinerungsform-im-deutschen-chen-und-lein/",
  },
  markdown: {
    remarkPlugins: [
      remarkReadingTime,
      () => {
        return function (tree, file) {
          file.data.astro.frontmatter.minutesRead =
            file.data.readingTime.minutes;
        };
      },
    ],
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "de"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
