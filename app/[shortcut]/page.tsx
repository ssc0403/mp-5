import getUrl from "@/lib/getUrl";
import { redirect } from "next/navigation";

export default async function RedirectPage( {params}: {params: Promise<{shortcut: string}>;} ) {

    const { shortcut } = await params;

    console.log("Shortcut: ", shortcut);

    const url = await getUrl(shortcut);

    if (url) {
        redirect(url);
    }

    // else
    redirect("/");
}
