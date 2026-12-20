import About from "@/components/About";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  
  return (
    <>
    <Link href="/enquery">
      <Button>Go to Enquiry</Button>
      </Link>
      <About />
    </>
  );
}
