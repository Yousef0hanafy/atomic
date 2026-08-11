const fs = require('fs');

const servicesContent = `<!doctype html>
<html lang="ar" dir="rtl" data-lang="ar">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>الخدمات — هيئة الطاقة الذرية المصرية</title>
  <meta name="description" content="تعرف على الخدمات التي تقدمها هيئة الطاقة الذرية المصرية للقطاعات الطبية والصناعية والزراعية والبيئية، من إنتاج النظائر المشعة إلى الرقابة الإشعاعية والتخلص من النفايات المشعة." />
  <link rel="canonical" href="https://www.eaea.org.eg/services" />
  <link rel="icon" type="image/png" href="/EAEA_Logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
</head>
<body>

  <main id="main-content">

    <!-- PAGE HERO -->
    <section class="page-hero" style="position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 0; z-index: 0;">
        <img src="/images/isotope-lab.png" alt="" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.15;" aria-hidden="true" />
      </div>
      <div class="container" style="position: relative; z-index: 1;">
        <nav class="page-hero__breadcrumb" aria-label="Breadcrumb">
          <a href="/index.html" data-i18n="nav.home">الرئيسية</a>
          <span aria-hidden="true">›</span>
          <span data-i18n="nav.services">الخدمات</span>
        </nav>
        <p class="section-tag" style="margin-bottom: var(--space-4);" data-i18n="services.tag">تطبيقات تخدم المجتمع</p>
        <h1 class="page-hero__title" data-i18n="services.title">خدمات هيئة الطاقة الذرية المصرية</h1>
        <p class="page-hero__lead" data-i18n="services.lead">تسع فئات متكاملة تلبي احتياجات قطاعات الصحة والزراعة والصناعة والبيئة، مع الالتزام التام بمعايير الجودة والأمان الدولية.</p>
      </div>
    </section>

    <!-- SERVICES OVERVIEW -->
    <section class="section">
      <div class="container">
        
        <div class="grid grid-2" style="margin-bottom: var(--space-12);">
          <div class="service-card fade-in" id="isotopes">
            <div class="service-card__code" data-i18n="service.a.code">A</div>
            <h3 class="service-card__title" data-i18n="service.a.title">إنتاج النظائر المشعة الطبية</h3>
            <p class="service-card__text" data-i18n="service.a.text">
              يُعد مصنع إنتاج النظائر المشعة (RPF) المزوّد الرئيسي للمستشفيات ومراكز الأورام في مصر. نغطي 60-70% من احتياجات السوق المحلي من مولدات التكنيشيوم (Mo-99/Tc-99m) و 90-98% من نظير اليود-131 المُستخدم في تشخيص وعلاج أمراض الغدة الدرقية.
            </p>
            <div class="service-card__sectors">
              <span class="sector-tag" data-i18n="service.a.sector1">مستشفيات الأورام</span>
              <span class="sector-tag" data-i18n="service.a.sector2">مراكز الطب النووي</span>
              <span class="sector-tag" data-i18n="service.a.sector3">تصدير دولي</span>
            </div>
          </div>
          
          <div class="service-card fade-in fade-in-delay-1" id="dosimetry">
            <div class="service-card__code" data-i18n="service.e.code">E</div>
            <h3 class="service-card__title" data-i18n="service.e.title">القياس والمعايرة الدوزيمترية (SSDL)</h3>
            <p class="service-card__text" data-i18n="service.e.text">
              معايرة الأجهزة الإشعاعية المُستخدمة في التشخيص والعلاج الإشعاعي (الخطية، أشعة إكس، الكوبالت-60) لضمان دقة الجرعات للمرضى والعاملين. يقدم معمل SSDL المعتمد من الوكالة الدولية خدمات قراءة مقاييس الجرعات الشخصية (Dosimeters) للعاملين في المجال الطبي.
            </p>
            <div class="service-card__sectors">
              <span class="sector-tag" data-i18n="service.e.sector1">أقسام العلاج الإشعاعي</span>
              <span class="sector-tag" data-i18n="service.e.sector2">مراكز الأشعة</span>
              <span class="sector-tag" data-i18n="service.e.sector3">المختبرات</span>
            </div>
          </div>
        </div>
        
        <div class="grid grid-2" style="margin-bottom: var(--space-12);">
          <div class="service-card fade-in" id="customs">
            <div class="service-card__code" data-i18n="service.b.code">B</div>
            <h3 class="service-card__title" data-i18n="service.b.title">الفحص الإشعاعي للواردات (الجمارك)</h3>
            <p class="service-card__text" data-i18n="service.b.text">
              خدمة سيادية لحماية الأمن القومي. فحص كافة الواردات الغذائية والصناعية للكشف عن أي تلوث إشعاعي عبر 6 منافذ جمركية رئيسية (الإسكندرية، الدخيلة، دمياط، شرق وغرب بورسعيد، مطار القاهرة). المعمل المركزي للقياسات الإشعاعية حاصل على شهادة ISO/IEC 17025:2017.
            </p>
            <div class="service-card__sectors">
              <span class="sector-tag" data-i18n="service.b.sector1">الجمارك المصرية</span>
              <span class="sector-tag" data-i18n="service.b.sector2">شركات الاستيراد والتصدير</span>
              <span class="sector-tag" data-i18n="service.b.sector3">الطيران</span>
            </div>
          </div>
          
          <div class="service-card fade-in fade-in-delay-1" id="irradiation">
            <div class="service-card__code" data-i18n="service.c.code">C</div>
            <h3 class="service-card__title" data-i18n="service.c.title">التشعيع الصناعي والتعقيم</h3>
            <p class="service-card__text" data-i18n="service.c.text">
              باستخدام منشأة "ميجا جاما-1" بمدينة نصر ومشعع الإسكندرية. تشمل الخدمات تعقيم المستلزمات الطبية ذات الاستخدام الواحد (السرنجات، القفازات)، حفظ الأغذية المعدة للتصدير (التوابل، الأعشاب) للقضاء على الميكروبات والحشرات، وتعديل خواص اللدائن (البوليمرات) لزيادة مقاومتها للحرارة.
            </p>
            <div class="service-card__sectors">
              <span class="sector-tag" data-i18n="service.c.sector1">شركات المستلزمات الطبية</span>
              <span class="sector-tag" data-i18n="service.c.sector2">قطاع التصدير الزراعي</span>
              <span class="sector-tag" data-i18n="service.c.sector3">الصناعة</span>
            </div>
          </div>

          <div class="service-card fade-in" id="ndt">
            <div class="service-card__code" data-i18n="service.h.code">H</div>
            <h3 class="service-card__title" data-i18n="service.h.title">الاختبارات اللاإتلافية (NDT)</h3>
            <p class="service-card__text" data-i18n="service.h.text">
              إنتاج مصادر نظير الإيريديوم-192 المُستخدمة في التصوير الإشعاعي الصناعي لكشف عيوب اللحامات والتشققات الدقيقة في أنابيب البترول والغاز، هياكل الطائرات، والصناعات الهندسية الثقيلة، دون إتلاف القطع المختبرة.
            </p>
            <div class="service-card__sectors">
              <span class="sector-tag" data-i18n="service.h.sector1">قطاع البترول والغاز</span>
              <span class="sector-tag" data-i18n="service.h.sector2">الطيران والهندسة</span>
              <span class="sector-tag" data-i18n="service.h.sector3">الطب</span>
            </div>
          </div>
        </div>

        <div class="grid grid-2" style="margin-bottom: var(--space-12);">
          <div class="service-card fade-in" id="waste">
            <div class="service-card__code" data-i18n="service.d.code">D</div>
            <h3 class="service-card__title" data-i18n="service.d.title">إدارة النفايات المشعة والمصادر المستهلكة</h3>
            <p class="service-card__text" data-i18n="service.d.text">
              الجهة الوحيدة المصرّح لها قانونًا في مصر باستلام ومعالجة وتخزين النفايات المشعة من كافة القطاعات الطبية والصناعية والبحثية. يتم التخزين في منشآت متخصصة ومصممة هندسيًا لضمان عزل النظائر المشعة عن البيئة لآلاف السنين.
            </p>
            <div class="service-card__sectors">
              <span class="sector-tag" data-i18n="service.d.sector1">المستشفيات</span>
              <span class="sector-tag" data-i18n="service.d.sector2">شركات البترول</span>
              <span class="sector-tag" data-i18n="service.d.sector3">المصانع</span>
            </div>
          </div>
          
          <div class="service-card fade-in fade-in-delay-1" id="hydrology">
            <div class="service-card__code" data-i18n="service.f.code">F</div>
            <h3 class="service-card__title" data-i18n="service.f.title">هيدرولوجيا النظائر البيئية</h3>
            <p class="service-card__text" data-i18n="service.f.text">
              تحليل عينات المياه باستخدام النظائر البيئية المستقرة والمشعة لتحديد عمر المياه الجوفية وأصلها، رصد مسارات التلوث، وتقييم استدامة الخزانات الجوفية. خدمة أساسية لدعم مشاريع التنمية الزراعية والأمن المائي القومي.
            </p>
            <div class="service-card__sectors">
              <span class="sector-tag" data-i18n="service.f.sector1">وزارة الموارد المائية</span>
              <span class="sector-tag" data-i18n="service.f.sector2">مشاريع الاستصلاح الزراعي</span>
              <span class="sector-tag" data-i18n="service.f.sector3">البيئة</span>
            </div>
          </div>
          
          <div class="service-card fade-in" id="heritage">
            <div class="service-card__code" data-i18n="service.g.code">G</div>
            <h3 class="service-card__title" data-i18n="service.g.title">تحليل وحفظ التراث الثقافي</h3>
            <p class="service-card__text" data-i18n="service.g.text">
              استخدام التقنيات النووية غير الإتلافية للحفاظ على التراث. يشمل ذلك تأريخ الآثار والمومياوات باستخدام الكربون-14، وتحديد مصدر الخامات بالطرق الطيفية، وعلاج الوثائق والمخطوطات من التلف البيولوجي بالتشعيع بأشعة جاما.
            </p>
            <div class="service-card__sectors">
              <span class="sector-tag" data-i18n="service.g.sector1">وزارة السياحة والآثار</span>
              <span class="sector-tag" data-i18n="service.g.sector2">المتاحف والمكتبات</span>
              <span class="sector-tag" data-i18n="service.g.sector3">الجامعات</span>
            </div>
          </div>
        </div>
        
      </div>
    </section>

  </main>

  <script type="module" src="/src/main.js"></script>
</body>
</html>`;

fs.writeFileSync('g:/Freelance Projects/Projects/Atomic/eaea-website/services.html', servicesContent);
console.log('Fixed services.html translations.');
