# سایت رادیو راز

این مخزن شامل پیش‌نمایش استاتیک فارسی رادیو راز است. [نسخهٔ مستقل](outputs/radio-raaz-site.html) یک فایل HTML است و فونت، نشان، سبک و تعامل‌ها را همراه دارد. منبع اصلی صفحه `index.html` است؛ `site/styles.css` و `site/preview.js` سبک و تعامل را تعریف می‌کنند.

## Run with Docker

From the repository root on a machine with Docker:

```sh
docker build -t radio-raaz:local .
docker run -d --rm --name radio-raaz -p 127.0.0.1:8080:8080 radio-raaz:local
curl -fsS -o /dev/null http://127.0.0.1:8080/
```

The `curl` command exits successfully when the page is served; retry it if NGINX is still starting. Stop the container with `docker stop radio-raaz`. If host port 8080 is occupied, change the first port in the mapping and in the `curl` command (for example to 8081). The bind is local to the Docker host; this recipe does not deploy the site publicly.

The build regenerates the standalone HTML from source. The runtime image uses unprivileged NGINX on port 8080, without Python. Only the files needed to build the page enter the build context, and only the generated page is copied into the runtime image. Raw uploads, the transcript, planning docs, and workspace state are excluded.

## بازتولید و بررسی

```sh
python -I site/build_preview.py
node --check site/preview.js
node site/preview.test.cjs
```

پلیر فقط فایل صوتی انتخاب‌شده توسط کاربر را در مرورگر همان دستگاه باز می‌کند. فایل خام، رونویسی، آمارگیری، حساب کاربری و فرم ارسال اطلاعات در پیش‌نمایش وجود ندارند. برای نسخهٔ عمومی، ابتدا صوت و متن مجاز، RSS، راه تماس، دامنه و مقصد استقرار تأیید شوند. فقط فایل‌های لازم برای نسخهٔ عمومی منتشر شوند؛ `uploads/`، `outputs/assets/` و اسناد اجرایی جزو دارایی‌های سایت عمومی نیستند.

- [راهنمای برند](outputs/radio-raaz-brand.md)
- [نقشه‌راه اجرایی](outputs/radio-raaz-roadmap.md)
