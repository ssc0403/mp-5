import getCollection, { SHORTCUT_COLLECTION} from "@/db";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AllUrls() {

    const shortcutCollection = await getCollection(SHORTCUT_COLLECTION);
    const getLinks = await shortcutCollection.find({}).toArray();

    return (
        <div>
            <h1>All URLs</h1>
            <div>
                {getLinks.map((entry, i) => (
                    <div key={i}>
                        <h3>{i}</h3>
                        <div>
                            <p>{entry.shortcut}</p>
                            <Link href={entry.url} target={"_blank"}>{entry.url}</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}