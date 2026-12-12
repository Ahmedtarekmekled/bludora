import { Link } from "react-router-dom";
import BirdLogo from "./BirdLogo";

export default function BrandLink({ onClick }: { onClick?: () => void }) {
  return <Link to="/" onClick={onClick} aria-label="Bludora home" className="inline-flex min-h-[44px] w-fit items-center gap-2">
    <BirdLogo />
    <span className="text-[27px] font-semibold leading-none tracking-[-0.065em]">Bludora</span>
  </Link>;
}
