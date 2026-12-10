import { Logo } from "./Logo";
import { nav, site } from "@/content/site";

export function Header() {
  return (
    <header className="top">
      <div className="wrap top-inner">
        <a className="brand" href="/" aria-label={`${site.name}، ابتدای صفحه`}>
          <Logo size={43} />
          <span>
            <b>{site.name}</b>
            <small lang="en" dir="ltr">
              RADIO RAAZ
            </small>
          </span>
        </a>
        <nav className="nav-links" aria-label="منوی اصلی">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="/#listen">
          اتاق شنیدن <span aria-hidden="true">↙</span>
        </a>
      </div>
    </header>
  );
}
