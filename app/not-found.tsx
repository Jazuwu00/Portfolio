import Link from "next/link";
import ArrowIcon from "./components/icons/arrowIcon";

export default function NotFound() {
  return (
    <div className="h-svh flex gap-4 flex-col justify-center text-center align-middle">
      <h1 className=" text-2xl">404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Link className="group button glass "  href="/"><p className="group-hover:text-accent transition-colors">Go back</p><ArrowIcon size={20} className="group-hover:stroke-accent" /></Link>
    </div>
  );
}   