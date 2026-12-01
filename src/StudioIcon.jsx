import React from 'react';

/** A shared, hand-drawn duotone icon family with a consistent 24px grid. */
export default function StudioIcon({name='spark',size=24}) {
 const shapes={
  store:<><path className="icon-tint" d="M5 8h14l2 13H3L5 8Z"/><path d="M5 8h14l2 13H3L5 8Zm3 0V6a4 4 0 0 1 8 0v2"/><path d="M9 13c0-2 6-2 6 0 0 3-6 1-6 4 0 2 6 2 6 0M12 11v8"/></>,
  code:<><rect className="icon-tint" x="2" y="3" width="20" height="18" rx="4"/><rect x="2" y="3" width="20" height="18" rx="4"/><path d="M2 8h20M6 5.5h.01M9 5.5h.01m-1 6-3 3 3 3m8-6 3 3-3 3m-3-7-2 8"/></>,
  layers:<><path className="icon-tint" d="m12 2 10 6-10 6L2 8l10-6Z"/><path d="m12 2 10 6-10 6L2 8l10-6Zm-10 10 10 6 10-6M2 16l10 6 10-6"/></>,
  web:<><rect className="icon-tint" x="2" y="3" width="20" height="18" rx="4"/><rect x="2" y="3" width="20" height="18" rx="4"/><path d="M2 8h20M6 5.5h.01M9 5.5h.01M7 12h5m-5 4h9m0-4h1"/></>,
  palette:<><path className="icon-tint" d="M12 2a10 10 0 1 0 0 20h1a3 3 0 0 0 2-5c-1-2 1-3 3-3 6 0 4-12-6-12Z"/><path d="M12 2a10 10 0 1 0 0 20h1a3 3 0 0 0 2-5c-1-2 1-3 3-3 6 0 4-12-6-12Z"/><circle cx="7" cy="10" r="1"/><circle cx="11" cy="6" r="1"/><circle cx="17" cy="8" r="1"/><circle cx="7" cy="16" r="1"/></>,
  flow:<><rect className="icon-tint" x="7" y="2" width="10" height="6" rx="2"/><rect x="7" y="2" width="10" height="6" rx="2"/><rect x="1" y="16" width="8" height="6" rx="2"/><rect x="15" y="16" width="8" height="6" rx="2"/><path d="M12 8v4H5v4m7-4h7v4"/></>,
  phone:<><rect className="icon-tint" x="6" y="2" width="12" height="20" rx="3"/><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/><path d="m9 12 2 2 4-4"/></>,
  chart:<><path className="icon-tint" d="M5 14h4v7H5zm6-5h4v12h-4zm6-6h4v18h-4Z"/><path d="M3 3v18h19M7 16v-3m6 3V8m6 8V4"/><path d="m6 9 6-5 4 1 5-3"/></>,
  spark:<><path className="icon-tint" d="m12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z"/><path d="m12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Zm7-1v4m-2-2h4"/></>,
  badge:<><path className="icon-tint" d="m12 2 3 2 4 .5.5 4 2 3-2 3-.5 4-4 .5-3 2-3-2-4-.5-.5-4-2-3 2-3 .5-4L9 4l3-2Z"/><path d="m12 2 3 2 4 .5.5 4 2 3-2 3-.5 4-4 .5-3 2-3-2-4-.5-.5-4-2-3 2-3 .5-4L9 4l3-2Z"/><path d="m8 12 3 3 5-6"/></>,
  devices:<><rect className="icon-tint" x="2" y="3" width="16" height="12" rx="2"/><path d="M14 15H2V3h16v5M8 15v5m-4 0h8"/><rect x="15" y="9" width="7" height="13" rx="2"/><path d="M18 19h1"/></>,
  globe:<><circle className="icon-tint" cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20M4 6h16M4 18h16"/></>,
  sun:<><circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>,
  moon:<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>,menu:<path d="M3 6h18M3 12h18M3 18h18"/>,close:<path d="m5 5 14 14M5 19 19 5"/>,search:<><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></>,check:<path d="m4 12 5 5L20 6"/>,plus:<path d="M12 4v16M4 12h16"/>,up:<path d="m6 14 6-6 6 6"/>,copy:<><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/></>
 };
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]||shapes.spark}</svg>;
}
