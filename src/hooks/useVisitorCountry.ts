import { useEffect, useState } from "react";

export interface VisitorCountry {
  /** Three-letter name as in src/utils/countryCode.tsx, e.g. "DEU" */
  name: string;
  /** Phone code, e.g. "+49" */
  code: string;
}

// One request per page load, shared by every form on the page.
let request: Promise<VisitorCountry | null> | undefined;

function loadCountry() {
  // Trailing slash: the site uses trailingSlash, so /api/country would redirect first.
  request ??= fetch("/api/country/")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => (data?.name && data?.code ? { name: data.name, code: data.code } : null))
    .catch(() => null);
  return request;
}

/** Where the visitor is browsing from, or null until it is known (or when it can't be told). */
export function useVisitorCountry() {
  const [country, setCountry] = useState<VisitorCountry | null>(null);
  useEffect(() => {
    let active = true;
    loadCountry().then((found) => {
      if (active) setCountry(found);
    });
    return () => {
      active = false;
    };
  }, []);
  return country;
}

/**
 * Calls `apply` once the visitor's country is known. Forms use it to replace the "+91" they start
 * with; a code the visitor has already picked must be kept by `apply`.
 */
export function useOnVisitorCountry(apply: (country: VisitorCountry) => void) {
  const country = useVisitorCountry();
  useEffect(() => {
    if (country) apply(country);
    // Only when the country becomes known, not whenever the form re-renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country]);
  return country;
}
