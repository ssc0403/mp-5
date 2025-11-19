import ShortenUrl from "@/components/ShortenUrl";

export default function Home() {
    return (

        <div
        className="flex flex-col justify-center items-center h-screen bg-blue-100">
            <h1 className="flex flex-col items-center justify-center w-[20%] bg-white text-blue-950 rounded-sm p-2 m-2 font-bold text-lg">Shorten your URLs!</h1>
            <ShortenUrl />
        </div>
    );
}
