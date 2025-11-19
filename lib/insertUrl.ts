
"use server";

import getCollection, { SHORTCUT_COLLECTION } from "@/db";
import getUrl from "./getUrl";

import { ShortcutProps } from "@/types";

export default async function insertUrl( entry : ShortcutProps ) : Promise<string> {

    const { url, shortcut } = entry;

    // URL validation
    if (!url || !shortcut) {
        return "Missing URL or Shortcut";
    } else if (url.startsWith("https://mp-5-2dn15e3sr-shepherds-projects-54be64df.vercel.app/") ||
    url.startsWith("https://mp-5-bice.vercel.app/") ||
    url.startsWith(`${window.location.origin}`)) {
        return "Invalid URL: No looping!";
    } else if (encodeURI(shortcut) !== encodeURI(shortcut)) {
        return "Invalid shortcut";
    }

    try {
        const response = await fetch(url);

        if (response.status < 200 || response.status >= 500) {
            console.log("Invalid URL response");
            return "Invalid URL: "+ response.status;
        }
    } catch {
        console.log("Failed to fetch URL")
        return "Invalid URL: Cannot fetch URL";
    }

    // if Shortcut exists
    const existingUrl = await getUrl(shortcut);
    if (existingUrl) {
        return "Invalid Shortcut: the shortcut you entered already exists";
    }

    const shortcutCollection = await getCollection(SHORTCUT_COLLECTION);
    const result = await shortcutCollection.insertOne({
        shortcut,
        url,
    });

    if (!result.acknowledged) {
        throw new Error("DB insert failed...")
    }

    return result.acknowledged ? "" : "There was an error creating your shortcut. Please try again.";




}