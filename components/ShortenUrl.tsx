"use client"

import {useEffect, useState} from "react";
import insertUrl from "@/lib/insertUrl";

export default function ShortenUrl() {

    const [url, setUrl] = useState("");
    const [shortcut, setShortcut] = useState("");
    const [error, setError] = useState("");
    const [newUrl, setNewUrl] = useState("");

    // contingencies
    const [isLoading, setIsLoading] = useState(false);
    const [domain, setDomain] = useState("");
    const [isCopied, setIsCopied] = useState(false);

    async function submitUrl() {
        setIsLoading(true); // now loading
        setError(""); // init error
        setIsCopied(false);

        try {
            const res = await insertUrl( {url, shortcut} );

            if (res.length > 0) {
                setError(res); // ERROR
            } else {
                setNewUrl(`${domain}/${shortcut}`); // set the new URL to [OUR DOMAIN]/[SHORTCUT]
            }
        } catch (err) {
            console.log(err);
            setError("ERROR when trying submitUrl"); // failing HERE
        } finally {
            setIsLoading(false);
        }
    }

    const copyUrl = () => {
        if (newUrl) {
            navigator.clipboard.writeText(newUrl);
            setIsCopied(true);
        }
    }

    useEffect(() => {
        setDomain(window.location.origin);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center w-[90%] bg-blue-200 rounded-lg p-10">
            <div className="flex flex-col items-center w-[90%] bg-white rounded-sm p-2">
                <h2 className={"font-bold text-blue-950"}>Enter a URL to Shorten</h2>
            </div>

            <form
                className="flex flex-col items-center justify-center w-[90%] bg-blue-100 rounded-sm p-10 m-2"
                onSubmit={(e) => {
                e.preventDefault();
                submitUrl();
            }}>
                <div className="flex flex-row w-full bg-white rounded-sm p-2 my-2">
                    <label htmlFor="url"
                    className={"font-bold px-3 py-2 justify-center text-blue-950 p-2"}>
                        URL
                    </label>
                    <div className={"font-light text-blue-950 w-full"}>
                        <input
                            placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                            name="url"
                            required={true}
                            value={url}
                            disabled={isLoading}
                            className={"font-light border px-3 py-2 rounded-sm text-blue-950 w-full"}
                            onChange={(e) => setUrl(e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex flex-row w-full bg-white rounded-sm p-2 my-2">
                    <label htmlFor="shortcut"
                           className={"font-bold justify-center text-blue-950 p-2"}>
                        Shortcut
                    </label>
                    <div
                    className={"flex flex-row w-full"}>
                        <p className={"font-light px-3 py-2 text-blue-950"}>{domain}/</p>
                        <input
                            placeholder="Custom Shortcut"
                            name="shortcut"
                            required
                            disabled={isLoading}
                            className={"font-light border px-3 py-2 rounded-sm text-blue-950 w-full"}
                            value={shortcut}
                            onChange={(e) => setShortcut(e.target.value)}
                        />
                    </div>
                </div>

                <button type="submit" disabled={isLoading}
                className={"flex flex-row border bg-gray-50 rounded-sm px-10 py-2 text-blue-950 font-bold"}>
                    {isLoading ? ("Loading...") : "Shorten"}
                </button>

                {error && (
                    <div
                        className={"flex flex-row justify-center w-full bg-white rounded-sm p-2 text-blue-950 m-2 font-bold"}>
                        {error}
                    </div>
                )}
            </form>

            {newUrl && (
                <div
                className={"flex flex-col justify-center w-[90%] bg-white rounded-sm p-2"}>
                    <div
                    className={"flex flex-row font-bold justify-center text-blue-950 p-2"}>
                        <h2 className={"flex flex-row font-bold text-blue-950"}>URL Shortened:</h2>
                        <div>
                            <a href={newUrl} target={"_blank"} rel={"noopener noreferrer"}
                            className={"font-light px-3 py-2 text-blue-950"}>
                                {newUrl}
                            </a>
                        </div>
                        <button
                            className={"block border bg-gray-50 rounded-sm px-10 py-2 text-blue-950 font-bold"}
                            onClick={copyUrl}>
                            {isCopied ? ("Copied to clipboard!") : "Copy"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}