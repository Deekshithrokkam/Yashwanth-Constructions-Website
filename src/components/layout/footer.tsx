import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { SkylineDivider } from "@/components/ui/skyline";
import { Particles } from "@/components/ui/particles";
import { navLinks, siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-foreground/10 bg-navy-950 text-steel-100">
      <SkylineDivider className="absolute -top-9 left-0 text-navy-950" />
      <Particles count={20} />

      <div className="container grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt={`${siteConfig.name} logo`} width={40} height={40} className="rounded-lg" />
            <span className="font-display text-base font-semibold text-white">{siteConfig.name}</span>
          </div>
          <p className="max-w-xs text-sm text-steel-300">{siteConfig.tagline}</p>
          <div className="flex gap-3 pt-2">
            {[
              { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
              { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
              { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
              { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-steel-200 transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 hover:border-gold-400 hover:text-gold-400 hover:shadow-[0_8px_20px_-8px_rgba(212,162,76,0.5)]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-steel-300">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-gold-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-steel-300">
            {services.slice(0, 6).map((service) => (
              <li key={service.id}>
                <Link href="#services" className="transition-colors hover:text-gold-400">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-steel-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-400" />
              <span>{siteConfig.address.full}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 flex-shrink-0 text-gold-400" />
              <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-gold-400">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 flex-shrink-0 text-gold-400" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold-400">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container flex flex-col items-center justify-between gap-3 text-xs text-steel-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Designed &amp; built for Hyderabad&apos;s next skyline.</p>
        </div>
      </div>
    </footer>
  );
}
