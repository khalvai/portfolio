import Header from "@/components/header";
import Writing from "@/components/writing";

export const metadata = {
  title: "Writing",
  description: "Essays and notes by Khalvai Ozbek.",
};

export default function WritingPage() {
  return (
    <>
      <Header />
      <Writing className="mt-8" allHref={null} />
    </>
  );
}
