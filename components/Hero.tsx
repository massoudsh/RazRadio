import { HeroArt } from "./HeroArt";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" /> رادیوی مستقل فرهنگ و روایت
          </p>
          <h1 id="hero-title">
            پیش از دیوارها،
            <br />
            <em>صدا.</em>
          </h1>
          <p className="intro">
            رادیو راز جایی برای شنیدن قصه‌های آدم‌هاست؛ از زندگی، هنر و تجربه‌هایی که گاهی
            فکر می‌کنیم فقط برای ما اتفاق افتاده‌اند.
          </p>
          <div className="actions">
            <a className="button primary" href="#listen">
              رفتن به اتاق شنیدن <span aria-hidden="true">◀</span>
            </a>
            <a className="text-link" href="#episodes">
              دیدن فصل اول <span aria-hidden="true">↙</span>
            </a>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}
