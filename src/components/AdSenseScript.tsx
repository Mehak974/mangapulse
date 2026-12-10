import React from "react";

/**
 * Renders the Google AdSense script tag ONLY on content-rich, indexable editorial routes
 * (homepage, editorial guides, /about, and curated bespoke manga reviews).
 * Excluded from utility, login-gated, search, and thin unreviewed pages.
 */
export default function AdSenseScript() {
  return (
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4938022536946038"
      crossOrigin="anonymous"
    />
  );
}
