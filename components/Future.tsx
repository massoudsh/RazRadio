import { future } from "@/content/site";

export function Future() {
  return (
    <section className="wrap section future" id="future" aria-labelledby="future-title">
      <p className="eyebrow">
        <span className="dot" /> چشم‌انداز مجموعهٔ فرهنگی
      </p>
      <h2 id="future-title">از صدا تا یک مکان</h2>
      <p className="subcopy">
        این‌ها بخش‌های چشم‌اندازند، نه فضاهای افتتاح‌شده. فعلاً کار از رادیو شروع می‌شود.
      </p>
      <ol className="future-grid">
        {future.map((item) => (
          <li key={item.title}>
            <span>{item.index}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
