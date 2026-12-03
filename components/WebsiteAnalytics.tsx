"use client";
import { Analytics } from "@vercel/analytics/next";

export function WebsiteAnalytics() {
  return <Analytics beforeSend={event => {
    const url = new URL(event.url);
    if (url.hostname !== "morynnetwork.com" && url.hostname !== "www.morynnetwork.com") return null;
    url.search = "";
    url.hash = "";
    return { ...event, url: url.toString() };
  }} />;
}
