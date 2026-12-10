export function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div>
          <p className="eyebrow">
            <span className="dot" /> دربارهٔ راز
          </p>
          <h2 id="about-title">
            گاهی یک رویا،
            <br /> اول صدا پیدا می‌کند.
          </h2>
        </div>
        <div className="about-copy">
          <p>
            رادیو راز از رؤیای ساختن جایی برای هنر، فرهنگ و قصه‌هایی شکل گرفت که کمتر فرصت
            شنیده‌شدن داشته‌اند. پیش از ساختن آن مکان، با کاری ساده شروع می‌کنیم: کمی بیشتر و
            بدون قضاوت به هم گوش بدهیم.
          </p>
          <a className="text-link" href="#future">
            ببین بعد از رادیو چه در پیش است <span aria-hidden="true">↙</span>
          </a>
        </div>
      </div>
    </section>
  );
}
