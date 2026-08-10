import Image from "next/image";
import { Link } from "@/i18n/navigation";

type BrandLogoProps = {
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  variant = "light",
  className = "h-10 w-auto",
  priority = false,
}: BrandLogoProps) {
  const src =
    variant === "dark" ? "/brand/logo-dark.png" : "/brand/logo-light.png";

  return (
    <Link href="/" className={`inline-flex items-center ${className}`}>
      <Image
        src={src}
        alt="عوائد الراقية | Awaed Al-Raqiya"
        width={180}
        height={72}
        className="h-full w-auto object-contain"
        priority={priority}
      />
    </Link>
  );
}
