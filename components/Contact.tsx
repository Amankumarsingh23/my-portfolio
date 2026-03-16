'use client';

type Link = { label: string; value: string; href: string };

const links: Link[] = [
  {
    label: 'GitHub',
    value: 'github.com/Amankumarsingh23',
    href: 'https://github.com/Amankumarsingh23',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/aman-singh-iitkanpur',
    href: 'https://linkedin.com/in/aman-singh-iitkanpur',
  },
  {
    label: 'Email',
    value: 'amansingh23@iitk.ac.in',
    href: 'mailto:amansingh23@iitk.ac.in',
  },
  {
    label: 'Phone',
    value: '+91 910 298 6529',
    href: 'tel:+919102986529',
  },
];

export default function Contact() {
  return (
    <section className="relative z-20 bg-black px-6 py-24 md:px-20 border-t border-white/10">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
        <p className="text-white/40 mb-12 text-base">
          Open to Software Engineering internships and Quant Research roles.
        </p>
        <div className="space-y-4">
          {links.map((link: Link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-6 py-4 hover:border-white/30 hover:bg-white/10 transition-all duration-300 group"
            >
              <span className="text-white/40 text-sm">{link.label}</span>
              <span className="text-white text-sm group-hover:text-white/80 transition-colors">
                {link.value}
              </span>
            </a>
          ))}
        </div>
        <p className="mt-12 text-white/20 text-xs">
          © 2026 Aman Kumar Singh · IIT Kanpur
        </p>
      </div>
    </section>
  );
}