import { contact } from "../data/content";
import ContactIcon from "./ContactIcon";
import ImagePlaceholder from "./ImagePlaceholder";

export default function Contact() {
  const mailto = `mailto:${contact.email}?subject=Hannah%20Zhang%20Brand%20Enquiry`;

  return (
    <section id="contact" className="section-padding mx-auto max-w-6xl">
      <div className="grid gap-16 lg:grid-cols-[1fr_auto] lg:items-start">
        <div className="space-y-6">
          <p className="section-label">Contact</p>
          <h2 className="font-display text-4xl font-medium text-ink md:text-5xl">
            {contact.title}
          </h2>
          <p className="text-base leading-relaxed text-stone md:text-lg">
            {contact.description}
          </p>
          <div className="flex flex-col gap-4 pt-4 sm:flex-row">
            <a href={mailto} className="btn-primary text-center">
              发送邮件
            </a>
            <a
              href="/hannah-wechat.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-center"
            >
              品牌合作咨询
            </a>
          </div>

          <ul className="grid gap-3 pt-6 sm:grid-cols-2">
            {contact.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={
                    link.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-center gap-4 rounded-sm border border-mist/80 bg-white/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne/40 hover:shadow-soft"
                >
                  <ContactIcon icon={link.icon} />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-stone">
                      {link.label}
                    </p>
                    <p className="mt-0.5 text-sm text-ink">{link.value}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div
          id="wechat-qr"
          className="flex flex-col items-center rounded-sm border border-mist/80 bg-white/60 p-8"
        >
          <p className="section-label mb-5">WeChat</p>
          <ImagePlaceholder
            src={contact.wechatQr}
            alt="WeChat QR code"
            aspect="square"
            className="w-40 md:w-44"
          />
        </div>
      </div>
    </section>
  );
}
