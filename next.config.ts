import type { NextConfig } from "next";

/* BADEXPERTE — eigenständiges Projekt, getrennt von RADEX und BADSANIEREN.
   Keine gemeinsamen Routen, keine Weiterleitungen. */
const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
