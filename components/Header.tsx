import Link from "next/link";

export default function Header() {
    const linkStyling = "p-1 m-2 text-x1 hover:underline";

    return (
        <header className={"flex justify-between items-center h-20 bg-blue-950"}>
            <h2 className={"text-4x1 font-bold p-4"}>Url Shortener</h2>
            <nav>
                <Link href="/" className={linkStyling}>
                    Home
                </Link>
            </nav>
        </header>
    )
}