"use client";

import { useEffect, useState } from "react";

// The pages are static, so the HTML carries the year of the last deploy. The
// browser then corrects it, and the footer rolls over on 1 January by itself.
// `built` has to come from the server: if the browser worked out its own first
// value, React would think the HTML already said that and leave the old year.
export default function Year({ built }: { built: number }) {
  const [year, setYear] = useState(built);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span>{year}</span>;
}
