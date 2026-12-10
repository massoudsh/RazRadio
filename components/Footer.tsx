import { site } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-inner">
        <a className="brand" href="#top" aria-label={`${site.name}، ابتدای صفحه`}>
          <Logo size={40} />
          <span>
            <b>{site.name}</b>
            <small lang="en" dir="ltr">
              RADIO RAAZ
            </small>
          </span>
        </a>
        <p>نسخهٔ پیش‌نمایش · هنوز منتشر نشده</p>
        <a className="text-link" href="#top">
          بازگشت به بالا <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
