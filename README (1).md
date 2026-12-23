# My Money Alert — Push notifications

مشروع تجريبي مستقل. لا يتصل بـ InstaPay أو البنوك ولا يقرأ التحويلات الحقيقية.

## النشر على Render
1. ارفعي محتويات هذا المشروع إلى مستودع GitHub.
2. في Render اختاري New → Web Service ثم اربطي مستودع GitHub.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. أضيفي Environment Variables:
   - `VAPID_PUBLIC_KEY`
   - `VAPID_PRIVATE_KEY` (سري، لا تضعيه في GitHub)
   - `VAPID_SUBJECT` بقيمة `mailto:remobadr98@gmail.com`
6. بعد النشر افتحي رابط Render من الهاتف واسمحي بالإشعارات، ثم اضغطي «إرسال إشعار تجريبي».

## ملاحظات
- يلزم HTTPS، وRender يوفره عادةً على رابط الخدمة.
- لا يمكن للموقع اكتشاف تحويلات مالية تلقائيًا؛ الإرسال هنا يدوي وتجريبي فقط.
- ملف `subscriptions.json` يخزن اشتراكات الأجهزة محليًا على خادم Render؛ قد تحتاجين تخزينًا دائمًا إذا أعيد تشغيل/نشر الخدمة.
