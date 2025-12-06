import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import RevealOnView from "@/components/reveal-on-view";

type Props = {
  title?: string;
  subtitle?: string;
  imageSrc?: string;
  tags?: string[];
  target?: string;
  tagsClassName?: string;
  href?: string;
  priority?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  imageContainerClassName?: string;
  containerClassName?: string;
  revealDelay?: number;
};

export default function ProjectCard({
  title = "Project title",
  subtitle = "Project subtitle",
  imageSrc = "/placeholder.svg?height=720&width=1280",
  tags = ["Design", "Web"],
  tagsClassName,
  href = "/#",
  target = "_blank",
  priority = false,
  gradientFrom = "#0f172a",
  gradientTo = "#6d28d9",
  imageContainerClassName,
  containerClassName,
  revealDelay = 0,
}: Props) {
  return (
    <article className={cn("group relative", containerClassName)}>
      <RevealOnView
        delay={revealDelay}
        className="rounded-3xl border border-white/10 p-1 shadow-[0_10px_60px_-10px_rgba(0,0,0,0.6)] h-full"
        style={{
          backgroundImage: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
        }}
      >
        <div className="overflow-hidden rounded-[1.35rem] flex flex-col h-full">
          {/* Image Container */}
          <div className="relative shrink-0 flex-grow">
            <div
              className={cn(
                "relative w-full h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px]",
                imageContainerClassName
              )}
            >
              <Image
                src={imageSrc || "/placeholder.svg"}
                alt={title}
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                priority={priority}
                className="object-cover"
              />
              {/* Subtle vignette */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/30" />
            </div>

            {/* Top-left tags */}
            <div className="pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4 flex flex-wrap gap-1.5 sm:gap-2">
              {tags.map((t) => (
                <Badge
                  key={t}
                  variant="secondary"
                  className={cn(
                    "pointer-events-auto bg-black/50 text-white border-white/20 backdrop-blur-sm text-xs sm:text-sm",
                    tagsClassName
                  )}
                >
                  {t}
                </Badge>
              ))}
            </div>
          </div>

          {/* Content below image */}
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="space-y-1 sm:space-y-2">
                <h3 className="text-base font-semibold sm:text-lg lg:text-4xl">
                  {title}
                </h3>
                <p className="text-xs text-white/70 sm:text-sm lg:text-base line-clamp-2 sm:line-clamp-3">
                  {subtitle}
                </p>
              </div>
              <Link
                href={href}
                target={target}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium backdrop-blur transition-colors hover:bg-white/20 self-start"
                aria-label={`Open case study: ${title}`}
              >
                View Project
                <ArrowUpRight className="h-6 w-6 sm:h-6 sm:w-6" />
              </Link>
            </div>
          </div>
        </div>
      </RevealOnView>
    </article>
  );
}
