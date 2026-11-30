import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
       {
        source: "/ventu",
        destination: "/books/landing/index.html",
      },
      {
        source: "/ventu/notebook",
        destination: "/books/au-vecceo-id1.html",
      },
      {
        source: "/ventu/:slug(mission-2|mission|zero-to-one|skin-in-the-game|lesson-90000)",
        destination: "/books/ventu/:slug.html",
      },
      {
        source: "/af/confessione-lezioni/en",
        destination: "/books/af-confessione-lezioni-en.html",
      },
      {
        source: "/af/confessione-lezioni",
        destination: "/books/af-confessione-lezioni.html",
      },
      {
        source: "/om/lesson",
        destination: "/books/au-vecceo-lost90k.html",
      },
      {
        source: "/au/vecceo/neokazakh",
        destination: "/books/au-vecceo-neokazakh.html",
      },
      {
        source: "/pay/ka",
        destination: "/pay/a/index.html",
      },
      {
        source: "/pay/km",
        destination: "/pay/b/index.html",
      },
      {
        source: "/pay/p",
        destination: "/pay/c/index.html",
      },
       {
        source: "/pay/be",
        destination: "/pay/d/index.html",
      },
      {
        source: "/pay/bg",
        destination: "/pay/e/index.html",
      },
      {
        source: "/pay/bu",
        destination: "/pay/f/index.html",
      },
      {
        source: "/pay/r",
        destination: "/pay/g/index.html",
      },
    ];
  },
};

export default nextConfig;
