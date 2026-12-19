import { socialLinks } from "@/config/social";
import { siteConfig } from "@/config/portfolio";
import { SocialIcon } from "./SocialIcons";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {socialLinks.map((s) => {
        const url = s.url || (s.key === "whatsapp" && siteConfig.contact.whatsappNumber ? `https://wa.me/${siteConfig.contact.whatsappNumber}` : "");
        const cls = "grid place-items-center size-11 rounded-full glass transition hover:-translate-y-1 hover:border-accent hover:text-accent";
        return (
          <li key={s.label}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={cls}>
                <SocialIcon name={s.key} />
              </a>
            ) : (
              <span role="img" aria-label={`${s.label} (link not set yet)`} title={`${s.label}: add URL in src/config/social.ts`} className={`${cls} opacity-40 cursor-not-allowed hover:translate-y-0 hover:border-transparent hover:text-inherit`}>
                <SocialIcon name={s.key} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
