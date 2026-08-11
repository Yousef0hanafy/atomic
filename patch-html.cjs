const fs = require('fs');

const run = () => {
    // ----------------------------------------------------
    // centers.html
    // ----------------------------------------------------
    let html = fs.readFileSync('g:/Freelance Projects/Projects/Atomic/eaea-website/centers.html', 'utf8');

    const repl = [
        ['<a href="/index.html">الرئيسية</a>', '<a href="/index.html" data-i18n="nav.home">الرئيسية</a>'],
        ['<span>المراكز والمنشآت</span>', '<span data-i18n="nav.centers">المراكز والمنشآت</span>'],
        ['<p class="section-tag" style="margin-bottom: var(--space-4);">البنية التحتية العلمية</p>', '<p class="section-tag" style="margin-bottom: var(--space-4);" data-i18n="centers.tag">البنية التحتية العلمية</p>'],
        ['<h1 class="page-hero__title">المراكز البحثية والمنشآت الرئيسية</h1>', '<h1 class="page-hero__title" data-i18n="centers.title">المراكز البحثية والمنشآت الرئيسية</h1>'],
        ['<p class="page-hero__lead">أربعة مراكز متخصصة وعشرات المنشآت الكبرى — من مفاعل أبحاث 22 ميجاوات إلى مجمع سيكلوترون وخطوط إنتاج للنظائر المشعة</p>', '<p class="page-hero__lead" data-i18n="centers.lead">أربعة مراكز متخصصة وعشرات المنشآت الكبرى — من مفاعل أبحاث 22 ميجاوات إلى مجمع سيكلوترون وخطوط إنتاج للنظائر المشعة</p>'],
        
        ['<h2 class="section-title" id="nrc-heading">مركز البحوث النووية</h2>', '<h2 class="section-title" id="nrc-heading" data-i18n="center.nrc.title">مركز البحوث النووية</h2>'],
        ['Nuclear Research Center · أنشاص، الشرقية · تأسّس 1957', '<span data-i18n="center.nrc.loc">Nuclear Research Center · أنشاص، الشرقية · تأسّس 1957</span>'],
        ['أقدم وأكبر مراكز الهيئة. يضمّ أهم المنشآت النووية في مصر ويشكّل العمود الفقري للبرنامج الوطني للبحث النووي وإنتاج النظائر المشعة.', '<span data-i18n="center.nrc.text">أقدم وأكبر مراكز الهيئة. يضمّ مفاعل ETRR-2 (22 ميجاوات)، ومجمع السيكلوترون MGC-20، ومصنع إنتاج النظائر المشعة، ومصنع الوقود النووي.</span>'],
        
        ['<span class="capability-tag">فيزياء نووية أساسية</span>', '<span class="capability-tag" data-i18n="center.nrc.tags.1">فيزياء نووية أساسية</span>'],
        ['<span class="capability-tag">تشعيع نيوتروني</span>', '<span class="capability-tag" data-i18n="center.nrc.tags.2">تشعيع نيوتروني</span>'],
        ['<span class="capability-tag">تنشيط نيوتروني</span>', '<span class="capability-tag" data-i18n="center.nrc.tags.3">تنشيط نيوتروني</span>'],
        ['<span class="capability-tag">فيزياء الجسيمات</span>', '<span class="capability-tag" data-i18n="center.nrc.tags.4">فيزياء الجسيمات</span>'],
        ['<span class="capability-tag">كيمياء إشعاعية</span>', '<span class="capability-tag" data-i18n="center.nrc.tags.5">كيمياء إشعاعية</span>'],
        ['<span class="capability-tag">هندسة نووية</span>', '<span class="capability-tag" data-i18n="center.nrc.tags.6">هندسة نووية</span>'],
        ['<span class="capability-tag">إنتاج نظائر طبية</span>', '<span class="capability-tag" data-i18n="center.nrc.tags.7">إنتاج نظائر طبية</span>'],
        ['<span class="capability-tag">تصنيع وقود نووي</span>', '<span class="capability-tag" data-i18n="center.nrc.tags.8">تصنيع وقود نووي</span>'],
        
        ['منشآت مركز البحوث النووية</h3>', 'منشآت مركز البحوث النووية</h3>'.replace('منشآت مركز البحوث النووية', '<span data-i18n="center.nrc.facilities">منشآت مركز البحوث النووية</span>')],

        ['<h4 class="facility-card__title">مفاعل ETRR-2</h4>', '<h4 class="facility-card__title" data-i18n="facility.etrr2.title">مفاعل ETRR-2</h4>'],
        ['مفاعل الحوض المفتوح متعدد الأغراض — بُني بتعاون مع شركة INVAP الأرجنتينية. حقّق الحرجية الأولى في 27 نوفمبر 1997. يستخدم وقود UMo LEU ومعدّل الماء الخفيف.', '<span data-i18n="facility.etrr2.desc">مفاعل الحوض المفتوح متعدد الأغراض — بُني بتعاون مع شركة INVAP الأرجنتينية. حقّق الحرجية الأولى في 27 نوفمبر 1997. يستخدم وقود UMo LEU ومعدّل الماء الخفيف.</span>'],
        ['<span class="facility-card__spec-label">القدرة الحرارية</span>', '<span class="facility-card__spec-label" data-i18n="facility.etrr2.power.label">القدرة الحرارية</span>'],
        ['<span class="facility-card__spec-value">22 ميجاوات</span>', '<span class="facility-card__spec-value" data-i18n="facility.etrr2.power">22 ميجاوات</span>'],
        ['<span class="facility-card__spec-label">نوع المفاعل</span>', '<span class="facility-card__spec-label" data-i18n="facility.etrr2.type.label">نوع المفاعل</span>'],
        ['<span class="facility-card__spec-value">حوض مفتوح (MTR)</span>', '<span class="facility-card__spec-value" data-i18n="facility.etrr2.type">حوض مفتوح (MTR)</span>'],
        ['<span class="facility-card__spec-label">المنشئ</span>', '<span class="facility-card__spec-label" data-i18n="facility.etrr2.builder.label">المنشئ</span>'],
        ['<span class="facility-card__spec-value">INVAP — الأرجنتين</span>', '<span class="facility-card__spec-value" data-i18n="facility.etrr2.builder">INVAP — الأرجنتين</span>'],
        ['<span class="facility-card__spec-label">أول تشغيل</span>', '<span class="facility-card__spec-label" data-i18n="facility.etrr2.run">أول تشغيل</span>'],
        ['<span class="facility-card__spec-value">1997 (رسمي: 1998)</span>', '<span class="facility-card__spec-value" data-i18n="facility.etrr2.run.val">1997 (رسمي: 1998)</span>'],
        
        ['<span class="facility-card__status facility-card__status--active">نشط</span>', '<span class="facility-card__status facility-card__status--active" data-i18n="facility.cyclotron.status">نشط</span>'],
        ['<h4 class="facility-card__title">مجمع السيكلوترون MGC-20</h4>', '<h4 class="facility-card__title" data-i18n="facility.cyclotron.title">مجمع السيكلوترون MGC-20</h4>'],
        ['معجّل جسيمات متعدد الأغراض — أُنجز بتعاون مع NIIEFA الروسية. أُعلن إنتاج أول شعاع بروتونات في 19 فبراير 2000. يُنتج نظائر مشعة قصيرة العمر للتصوير الطبي.', '<span data-i18n="facility.cyclotron.desc">معجّل جسيمات متعدد الأغراض — أُنجز بتعاون مع NIIEFA الروسية. أُعلن إنتاج أول شعاع بروتونات في 19 فبراير 2000. يُنتج نظائر مشعة قصيرة العمر للتصوير الطبي.</span>'],
        ['<span class="facility-card__spec-label">نطاق الطاقة</span>', '<span class="facility-card__spec-label" data-i18n="facility.cyclotron.energy.label">نطاق الطاقة</span>'],
        ['<span class="facility-card__spec-value">2–20 MeV</span>', '<span class="facility-card__spec-value" data-i18n="facility.cyclotron.energy">2–20 MeV</span>'],
        ['<span class="facility-card__spec-label">نوع الجسيمات</span>', '<span class="facility-card__spec-label" data-i18n="facility.cyclotron.type.label">نوع الجسيمات</span>'],
        ['<span class="facility-card__spec-value">بروتونات / دوترونات</span>', '<span class="facility-card__spec-value" data-i18n="facility.cyclotron.type.val">بروتونات / دوترونات</span>'],
        ['<span class="facility-card__spec-value">NIIEFA — روسيا</span>', '<span class="facility-card__spec-value" data-i18n="facility.cyclotron.builder">NIIEFA — روسيا</span>'],
        ['<span class="facility-card__spec-value">فبراير 2000</span>', '<span class="facility-card__spec-value" data-i18n="facility.cyclotron.run.val">فبراير 2000</span>'],

        ['<h4 class="facility-card__title">مصنع إنتاج النظائر المشعة (RPF)</h4>', '<h4 class="facility-card__title" data-i18n="facility.rpf.title">مصنع إنتاج النظائر المشعة (RPF)</h4>'],
        ['افتُتح 15 أغسطس 2015. يُنتج المستحضرات الصيدلانية المشعة المعتمدة من وزارة الصحة. المنتج الرئيسي: Mo-99/Tc-99m Generator (60-70% من السوق المصري).', '<span data-i18n="facility.rpf.desc">افتُتح 15 أغسطس 2015. يُنتج المستحضرات الصيدلانية المشعة المعتمدة من وزارة الصحة. المنتج الرئيسي: Mo-99/Tc-99m Generator (60-70% من السوق المصري).</span>'],
        ['<span class="facility-card__spec-label">المساحة</span>', '<span class="facility-card__spec-label" data-i18n="facility.rpf.area.label">المساحة</span>'],
        ['<span class="facility-card__spec-value">1,200 م²</span>', '<span class="facility-card__spec-value" data-i18n="facility.rpf.area">1,200 م²</span>'],
        ['<span class="facility-card__spec-label">الاعتماد</span>', '<span class="facility-card__spec-label" data-i18n="facility.rpf.cert.label">الاعتماد</span>'],
        ['<span class="facility-card__spec-value">ISO 9001:2015</span>', '<span class="facility-card__spec-value" data-i18n="facility.rpf.cert">ISO 9001:2015</span>'],
        ['<span class="facility-card__spec-label">الافتتاح</span>', '<span class="facility-card__spec-label" data-i18n="facility.rpf.run.label">الافتتاح</span>'],
        ['<span class="facility-card__spec-value">أغسطس 2015</span>', '<span class="facility-card__spec-value" data-i18n="facility.rpf.run.val">أغسطس 2015</span>'],

        ['<span class="facility-card__status facility-card__status--active">للاستخدام الداخلي</span>', '<span class="facility-card__status facility-card__status--active" data-i18n="facility.fmpp.status">للاستخدام الداخلي</span>'],
        ['<h4 class="facility-card__title">مصنع تصنيع الوقود النووي (FMPP)</h4>', '<h4 class="facility-card__title" data-i18n="facility.fmpp.title">مصنع تصنيع الوقود النووي (FMPP)</h4>'],
        ['قدرة تصنيعية للوقود النووي لمفاعلات الأبحاث. يُصنّع ألواح الوقود من اليورانيوم منخفض التخصيب (LEU) لتغذية ETRR-2 وأبحاث التطوير.', '<span data-i18n="facility.fmpp.desc">قدرة تصنيعية للوقود النووي لمفاعلات الأبحاث. يُصنّع ألواح الوقود من اليورانيوم منخفض التخصيب (LEU) لتغذية ETRR-2 وأبحاث التطوير.</span>'],
        ['<span class="facility-card__spec-label">نوع الوقود</span>', '<span class="facility-card__spec-label" data-i18n="facility.fmpp.fuel.label">نوع الوقود</span>'],
        ['<span class="facility-card__spec-value">LEU — UMo</span>', '<span class="facility-card__spec-value" data-i18n="facility.fmpp.fuel.val">LEU — UMo</span>'],
        ['<span class="facility-card__spec-label">الاستخدام</span>', '<span class="facility-card__spec-label" data-i18n="facility.fmpp.use.label">الاستخدام</span>'],
        ['<span class="facility-card__spec-value">داخلي — ETRR-2</span>', '<span class="facility-card__spec-value" data-i18n="facility.fmpp.use.val">داخلي — ETRR-2</span>'],

        ['<h2 class="section-title" id="ncrrt-heading">المركز القومي لبحوث وتكنولوجيا الإشعاع</h2>', '<h2 class="section-title" id="ncrrt-heading" data-i18n="center.ncrrt.title">المركز القومي لبحوث وتكنولوجيا الإشعاع</h2>'],
        ['يضمّ منشآت التشعيع الكبرى (ميجا جاما-1) ومعجّلات الإلكترونات. يقود تطوير تطبيقات الإشعاع في مجالات الطب والزراعة والصناعة وتعديل خواص المواد.', '<span data-i18n="center.ncrrt.text">يقود تطبيقات الإشعاع في الصحة والزراعة والصناعة. يشغّل منشأة ميجا جاما-1 (750,000 كوري) ومشعع الإسكندرية ومعجل شعاع الإلكترونات.</span>'],

        ['<h2 class="section-title" id="hlwmc-heading">مركز المعامل الحارة وإدارة النفايات</h2>', '<h2 class="section-title" id="hlwmc-heading" data-i18n="center.hlwmc.title">مركز المعامل الحارة وإدارة النفايات</h2>'],
        ['الجهة الوطنية الوحيدة المسؤولة عن جمع ومعالجة وتخزين النفايات المشعة من كافة أنحاء الجمهورية (المستشفيات، البترول، الصناعة). يمتلك منشآت متقدمة للتخلص الآمن وحماية البيئة.', '<span data-i18n="center.hlwmc.text">المركز الوطني الحصري لإدارة النفايات المشعة. يضمّ المعامل الحارة ووحدات معالجة النفايات السائلة وتطهير المصادر المشعة المستهلكة.</span>'],

        ['<h2 class="section-title" id="ncnsrc-heading">المركز القومي للأمان النووي</h2>', '<h2 class="section-title" id="ncnsrc-heading" data-i18n="center.ncnsrc.title">المركز القومي للأمان النووي</h2>'],
        ['متخصص في دراسات الأمان النووي والإشعاعي وتقييم المخاطر البيئية. يضم معمل هيدرولوجيا النظائر، ومعامل القياسات الإشعاعية والدوزيمترية لخدمة القطاع الطبي والصناعي.', '<span data-i18n="center.ncnsrc.text">ذراع الأمان النووي والبحثي. يشغّل معمل المعايرة الدوزيمترية القياسي (SSDL) ومعمل هيدرولوجيا النظائر البيئية المعتمد من IAEA.</span>']
    ];

    repl.forEach(r => {
        html = html.replace(r[0], r[1]);
    });

    fs.writeFileSync('g:/Freelance Projects/Projects/Atomic/eaea-website/centers.html', html);
    
    // ----------------------------------------------------
    // contact.html
    // ----------------------------------------------------
    let htmlC = fs.readFileSync('g:/Freelance Projects/Projects/Atomic/eaea-website/contact.html', 'utf8');

    const replC = [
        ['<a href="/index.html">الرئيسية</a>', '<a href="/index.html" data-i18n="nav.home">الرئيسية</a>'],
        ['<span>تواصل معنا</span>', '<span data-i18n="nav.contact">تواصل معنا</span>'],
        ['<h1 class="page-hero__title">تواصل مع الهيئة</h1>', '<h1 class="page-hero__title" data-i18n="contact.title">تواصل مع الهيئة</h1>'],
        ['<p class="page-hero__lead">للاستفسار عن خدماتنا أو إجراء بحث مشترك أو التواصل مع أي من مراكزنا</p>', '<p class="page-hero__lead" data-i18n="contact.lead">للاستفسار عن خدماتنا أو إجراء بحث مشترك أو التواصل مع أي من مراكزنا</p>'],
        
        ['<h2 class="section-title">أرسل رسالة</h2>', '<h2 class="section-title" data-i18n="contact.form.title">أرسل رسالة</h2>'],
        ['<label for="name">الاسم <span style="color:var(--danger)">*</span></label>', '<label for="name"><span data-i18n="contact.form.name">الاسم</span> <span style="color:var(--danger)">*</span></label>'],
        ['<label for="email">البريد الإلكتروني <span style="color:var(--danger)">*</span></label>', '<label for="email"><span data-i18n="contact.form.email">البريد الإلكتروني</span> <span style="color:var(--danger)">*</span></label>'],
        ['<label for="org">المؤسسة / الشركة</label>', '<label for="org" data-i18n="contact.form.org">المؤسسة / الشركة</label>'],
        
        ['<label for="topic">الموضوع <span style="color:var(--danger)">*</span></label>', '<label for="topic"><span data-i18n="contact.form.topic">الموضوع</span> <span style="color:var(--danger)">*</span></label>'],
        ['<option value="general">استفسار عام</option>', '<option value="general" data-i18n="contact.form.topic.general">استفسار عام</option>'],
        ['<option value="services">استفسار عن الخدمات</option>', '<option value="services" data-i18n="contact.form.topic.services">استفسار عن الخدمات</option>'],
        ['<option value="training">التدريب والتأهيل</option>', '<option value="training" data-i18n="contact.form.topic.training">التدريب والتأهيل</option>'],
        ['<option value="research">تعاون بحثي</option>', '<option value="research" data-i18n="contact.form.topic.research">تعاون بحثي</option>'],
        ['<option value="media">إعلام وصحافة</option>', '<option value="media" data-i18n="contact.form.topic.media">إعلام وصحافة</option>'],
        
        ['<label for="message">الرسالة <span style="color:var(--danger)">*</span></label>', '<label for="message"><span data-i18n="contact.form.message">الرسالة</span> <span style="color:var(--danger)">*</span></label>'],
        ['<button type="submit" class="btn btn--primary" style="width:100%; justify-content:center;">إرسال الرسالة</button>', '<button type="submit" class="btn btn--primary" style="width:100%; justify-content:center;" data-i18n="contact.form.submit">إرسال الرسالة</button>'],
        
        ['<h2 class="section-title">مواقعنا</h2>', '<h2 class="section-title" data-i18n="contact.locations.title">مواقعنا</h2>'],
        ['ملاحظة: الموقع قيد التطوير. للتواصل المباشر يُرجى مراسلتنا على البريد الإلكتروني.', '<span data-i18n="contact.note">ملاحظة: الموقع قيد التطوير. للتواصل المباشر يُرجى مراسلتنا على البريد الإلكتروني.</span>']
    ];

    replC.forEach(r => {
        htmlC = htmlC.replace(r[0], r[1]);
    });

    fs.writeFileSync('g:/Freelance Projects/Projects/Atomic/eaea-website/contact.html', htmlC);
};

run();
console.log('Patched centers and contact pages');
