
import getCollection, { SHORTCUT_COLLECTION } from "@/db";

export default async function getUrl( shortcut : string ) : Promise<string | null> {

    if (!shortcut) return null; // no shortcut

    const shortcutCollection = await getCollection(SHORTCUT_COLLECTION);
    const document = await shortcutCollection.findOne( {shortcut} );

    if (!document) return null; // no shortcut collection

    return document.url;
}