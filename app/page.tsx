import AgeZipFlow from "./src/components/AgeZipFlow";
import AttributedLink from "./src/components/AttributedLink";

export default function Home() {
    return (
        <main className="p-8">
            Hello World!

            <AttributedLink href="/compare" className="btn btn-primary">
                Compare my options
            </AttributedLink>

            <AgeZipFlow />
        </main>
    );
}