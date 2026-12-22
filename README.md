# ميكروتك الشامل
موقع مقالات وروابط عربي مع لوحة مدير آمنة على `/admin` وحفظ المحتوى في D1 ورفع الصور في R2.
- `public/`: الواجهة والمحتوى الافتراضي.
- `worker/core.mjs`: واجهة API وعمليات الإدارة.
- `drizzle/0000_cms.sql`: إنشاء الجداول.
- `npm run build`: إنشاء Worker مضمن الأصول في `build/worker.mjs`.
## Cloudflare Workers
1. أنشئ قاعدة D1 وطبّق SQL في `drizzle/0000_cms.sql`.
2. أنشئ R2 bucket للصور.
3. أنشئ Worker، واضبط DB (D1 binding) وBUCKET (R2 binding).
4. اضبط ADMIN_PASSWORD كـ Secret (16 حرفاً عشوائياً على الأقل)، وليس في Git.
5. انشر `build/worker.mjs`. لتفعيل Git integration اضبط build command: `npm run build` و deploy command: `npx wrangler deploy` بعد ضبط wrangler.jsonc بالمعرفات الحقيقية. 
