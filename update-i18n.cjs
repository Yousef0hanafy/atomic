const fs = require('fs');

const arAdditions = \`
    // Training Page
    'training.tag': 'بناء الكوادر الوطنية',
    'training.title': 'برامج التدريب والتأهيل العلمي',
    'training.lead': 'نلتزم بنقل المعرفة النووية وبناء قدرات الأجيال القادمة من المتخصصين والفنيين والطلاب في مصر والمنطقة العربية.',
    
    'train.univ.title': 'التدريب الجامعي الصيفي',
    'train.univ.text': 'تستقبل مراكز الهيئة سنوياً آلاف الطلاب من كليات العلوم والهندسة والزراعة والصيدلة من مختلف الجامعات المصرية الحكومية والخاصة. يوفر البرنامج تدريباً عملياً في المعامل والمنشآت لاطلاع الطلاب على أحدث التطبيقات السلمية للطاقة النووية.',
    'train.univ.topic1': 'الفيزياء والكيمياء النووية',
    'train.univ.topic2': 'الهندسة وتكنولوجيا المفاعلات',
    'train.univ.topic3': 'الوقاية الإشعاعية والدوزيمتريا',
    'train.univ.topic4': 'التطبيقات الطبية والبيولوجية',
    'train.univ.tag1': 'لطلاب الجامعات',
    'train.univ.tag2': 'فترة الصيف',

    'train.customs.title': 'تدريب الكوادر الجمركية والأمنية',
    'train.customs.text': 'برامج متخصصة لضباط الجمارك والجهات الأمنية العاملة في الموانئ والمنافذ الحدودية. يهدف التدريب إلى رفع الكفاءة في استخدام أجهزة الكشف الإشعاعي (البوابات والأجهزة المحمولة)، والتعامل الآمن مع المواد المشعة والمشتبه بها.',
    'train.customs.topic1': 'أساسيات الكشف الإشعاعي',
    'train.customs.topic2': 'تشغيل وصيانة البوابات الإشعاعية',
    'train.customs.topic3': 'إجراءات الاستجابة للطوارئ الإشعاعية',
    'train.customs.tag1': 'الجمارك',
    'train.customs.tag2': 'الجهات الرقابية',

    'train.regional.title': 'التدريب الإقليمي العربي والإفريقي',
    'train.regional.text': 'بصفتها جهة رائدة إقليمياً، تستضيف الهيئة دورات تدريبية متقدمة بالتعاون مع الهيئة العربية للطاقة الذرية (AAEA) والوكالة الدولية للطاقة الذرية (IAEA). تُنظم الهيئة ورش عمل ولقاءات علمية لنقل الخبرات للباحثين والمهنيين من الدول العربية والإفريقية.',
    'train.regional.tag1': 'باحثون عرب وأفارقة',
    'train.regional.tag2': 'بالتعاون مع IAEA/AAEA',

    'train.ndt.title': 'التدريب المهني المتخصص (NDT)',
    'train.ndt.text': 'تقديم دورات متخصصة في الاختبارات اللاإتلافية (Non-Destructive Testing) للعاملين في القطاع الصناعي (البترول، الغاز، الهندسة). تشمل الدورات التصوير الإشعاعي الصناعي وإجراءات الأمان الإشعاعي للعاملين الميدانيين.',
    'train.ndt.tag1': 'القطاع الصناعي',
    'train.ndt.tag2': 'شركات البترول والغاز',

    'train.cta.title': 'هل ترغب في الالتحاق ببرامجنا التدريبية؟',
    'train.cta.text': 'يتم التقديم للتدريب الصيفي للجامعات من خلال خطابات رسمية من الكليات إلى إدارة التدريب بالهيئة. للبرامج المهنية، يرجى التواصل معنا.',
    'train.cta.btn': 'تواصل مع إدارة التدريب',

    // Research Page
    'research.tag': 'المعرفة وتطوير التكنولوجيا',
    'research.title': 'البحث العلمي والابتكار النووي',
    'research.lead': 'تُشكل الأبحاث والتطوير جوهر عمل الهيئة منذ تأسيسها. نُسخّر العلوم النووية الأساسية والتطبيقية لحل المشكلات الوطنية والمساهمة في التنمية المستدامة.',
    'research.section.title': 'المجالات البحثية الرئيسية',
    'research.section.lead': 'تتوزع الأنشطة البحثية للهيئة على مراكزها الأربعة، وتغطي طيفاً واسعاً من التخصصات الدقيقة.',
    
    'research.reactor.tag': 'العلوم الأساسية والهندسة',
    'research.reactor.title': 'فيزياء المفاعلات والهندسة النووية',
    'research.reactor.text': 'دراسات تصميم وقلوب المفاعلات البحثية، فيزياء النيوترونات، الحسابات النيوترونية، الديناميكا الحرارية، وتطوير وقود المفاعلات (UMo). إجراء تجارب التشعيع العلمي داخل مفاعل ETRR-2 لدراسة تأثيرات الإشعاع على المواد والهياكل المعدنية المستخدمة في الصناعات النووية.',
    
    'research.agri.tag': 'الزراعة والغذاء',
    'research.agri.title': 'التطبيقات الزراعية للإشعاع',
    'research.agri.text': 'استخدام التشعيع الجامي لإحداث طفرات جينية إيجابية بهدف استنباط أصناف زراعية جديدة (كالقمح والسمسم) تتميز بإنتاجية أعلى ومقاومة للأمراض والجفاف والملوحة. دراسات حفظ الأغذية بالتشعيع للقضاء على مسببات الأمراض وإطالة فترة الصلاحية.',

    'research.medical.tag': 'الطب والصيدلة',
    'research.medical.title': 'البيولوجيا الإشعاعية والنظائر الطبية',
    'research.medical.text': 'تطوير طرق إنتاج نظائر مشعة جديدة للتطبيقات الطبية باستخدام مفاعل ETRR-2 والسيكلوترون MGC-20. إجراء أبحاث متقدمة في مجال العلاج باصطياد النيوترون بالبورون (BNCT) لعلاج الأورام المستعصية، ودراسات تأثير الإشعاع على الخلايا الحية والميكروبات.',

    'research.poly.tag': 'الصناعة والمواد',
    'research.poly.title': 'كيمياء البوليمرات والمواد المتقدمة',
    'research.poly.text': 'استخدام تكنولوجيا الإشعاع (شعاع الإلكترونات وأشعة جاما) لتطوير مواد بوليمرية متقدمة، تعديل خواص اللدائن لرفع مقاومتها الحرارية والميكانيكية، إنتاج مواد طبية حيوية متوافقة (Biomaterials)، ومعالجة المطاط وإعادة تدوير مخلفات البلاستيك.',

    'research.safety.tag': 'الأمان والبيئة',
    'research.safety.title': 'الأمان النووي وتقييم المخاطر',
    'research.safety.text': 'إجراء تحليلات الأمان الحتمية والاحتمالية (PSA) للمنشآت النووية. دراسات التأثير البيئي للمنشآت، علوم القياسات الإشعاعية (الدوزيمتريا)، أبحاث هيدرولوجيا النظائر للمياه الجوفية، وتطوير تكنولوجيا معالجة وتثبيت النفايات المشعة لحماية البيئة.',

    'research.journal.tag': 'النشر العلمي',
    'research.journal.title': 'المجلة العربية للعلوم النووية (AJNSA)',
    'research.journal.text': 'تُصدر الهيئة "المجلة العربية للعلوم النووية وتطبيقاتها" (AJNSA)، وهي دورية علمية مُحكمة تنشر أبحاثاً أصلية في كافة فروع العلوم والتكنولوجيا النووية منذ عقود، وتُعد منصة رئيسية للباحثين في العالم العربي ومصر.',
    'research.journal.link': 'تصفح أبحاث المجلة ↗',
    
    // Centers Extras
    'center.nrc.loc': 'Nuclear Research Center · أنشاص، الشرقية · تأسّس 1957',
    'center.nrc.tags.1': 'فيزياء نووية أساسية',
    'center.nrc.tags.2': 'تشعيع نيوتروني',
    'center.nrc.tags.3': 'تنشيط نيوتروني',
    'center.nrc.tags.4': 'فيزياء الجسيمات',
    'center.nrc.tags.5': 'كيمياء إشعاعية',
    'center.nrc.tags.6': 'هندسة نووية',
    'center.nrc.tags.7': 'إنتاج نظائر طبية',
    'center.nrc.tags.8': 'تصنيع وقود نووي',
    'center.nrc.facilities': 'منشآت مركز البحوث النووية',
    'facility.etrr2.desc': 'مفاعل الحوض المفتوح متعدد الأغراض — بُني بتعاون مع شركة INVAP الأرجنتينية. حقّق الحرجية الأولى في 27 نوفمبر 1997. يستخدم وقود UMo LEU ومعدّل الماء الخفيف.',
    'facility.etrr2.run': 'أول تشغيل',
    'facility.etrr2.run.val': '1997 (رسمي: 1998)',
    'facility.cyclotron.desc': 'معجّل جسيمات متعدد الأغراض — أُنجز بتعاون مع NIIEFA الروسية. أُعلن إنتاج أول شعاع بروتونات في 19 فبراير 2000. يُنتج نظائر مشعة قصيرة العمر للتصوير الطبي.',
    'facility.cyclotron.run.val': 'فبراير 2000',
    'facility.cyclotron.type.val': 'بروتونات / دوترونات',
    'facility.cyclotron.type.label': 'نوع الجسيمات',
    'facility.rpf.desc': 'افتُتح 15 أغسطس 2015. يُنتج المستحضرات الصيدلانية المشعة المعتمدة من وزارة الصحة. المنتج الرئيسي: Mo-99/Tc-99m Generator (60-70% من السوق المصري).',
    'facility.rpf.run.val': 'أغسطس 2015',
    'facility.rpf.run.label': 'الافتتاح',
    'facility.fmpp.title': 'مصنع تصنيع الوقود النووي (FMPP)',
    'facility.fmpp.status': 'للاستخدام الداخلي',
    'facility.fmpp.desc': 'قدرة تصنيعية للوقود النووي لمفاعلات الأبحاث. يُصنّع ألواح الوقود من اليورانيوم منخفض التخصيب (LEU) لتغذية ETRR-2 وأبحاث التطوير.',
    'facility.fmpp.fuel.label': 'نوع الوقود',
    'facility.fmpp.fuel.val': 'LEU — UMo',
    'facility.fmpp.use.label': 'الاستخدام',
    'facility.fmpp.use.val': 'داخلي — ETRR-2',
\`;

const enAdditions = \`
    // Training Page
    'training.tag': 'National Capacity Building',
    'training.title': 'Training & Academic Qualification Programs',
    'training.lead': 'We are committed to transferring nuclear knowledge and building the capabilities of future generations of specialists, technicians, and students in Egypt and the Arab region.',
    
    'train.univ.title': 'Summer University Training',
    'train.univ.text': 'EAEA centers host thousands of students annually from the faculties of Science, Engineering, Agriculture, and Pharmacy across Egyptian public and private universities. The program provides hands-on laboratory and facility training to acquaint students with the latest peaceful applications of nuclear energy.',
    'train.univ.topic1': 'Nuclear Physics & Chemistry',
    'train.univ.topic2': 'Reactor Engineering & Technology',
    'train.univ.topic3': 'Radiation Protection & Dosimetry',
    'train.univ.topic4': 'Medical & Biological Applications',
    'train.univ.tag1': 'University Students',
    'train.univ.tag2': 'Summer Term',

    'train.customs.title': 'Customs & Security Personnel Training',
    'train.customs.text': 'Specialized programs for customs officers and security personnel operating at ports and border crossings. The training aims to enhance efficiency in using radiation detection equipment (portals and handheld devices) and safely handling radioactive and suspicious materials.',
    'train.customs.topic1': 'Radiation Detection Basics',
    'train.customs.topic2': 'Operation & Maintenance of Radiation Portals',
    'train.customs.topic3': 'Radiation Emergency Response Procedures',
    'train.customs.tag1': 'Customs',
    'train.customs.tag2': 'Regulatory Authorities',

    'train.regional.title': 'Regional Arab & African Training',
    'train.regional.text': 'As a regional leader, EAEA hosts advanced training courses in collaboration with the Arab Atomic Energy Agency (AAEA) and the International Atomic Energy Agency (IAEA). EAEA organizes workshops and scientific meetings to transfer expertise to researchers and professionals from Arab and African countries.',
    'train.regional.tag1': 'Arab & African Researchers',
    'train.regional.tag2': 'In cooperation with IAEA/AAEA',

    'train.ndt.title': 'Specialized Vocational Training (NDT)',
    'train.ndt.text': 'Providing specialized courses in Non-Destructive Testing (NDT) for workers in the industrial sector (petroleum, gas, engineering). Courses include industrial radiography and radiation safety procedures for field workers.',
    'train.ndt.tag1': 'Industrial Sector',
    'train.ndt.tag2': 'Oil & Gas Companies',

    'train.cta.title': 'Are you interested in joining our training programs?',
    'train.cta.text': 'Applications for summer university training are submitted via official letters from faculties to the EAEA Training Department. For professional programs, please contact us.',
    'train.cta.btn': 'Contact Training Department',

    // Research Page
    'research.tag': 'Knowledge & Technology Development',
    'research.title': 'Scientific Research & Nuclear Innovation',
    'research.lead': 'Research and development form the core of EAEA\\'s work since its inception. We harness basic and applied nuclear sciences to solve national problems and contribute to sustainable development.',
    'research.section.title': 'Primary Research Areas',
    'research.section.lead': 'EAEA\\'s research activities are distributed across its four centers, covering a broad spectrum of specialized disciplines.',
    
    'research.reactor.tag': 'Basic Sciences & Engineering',
    'research.reactor.title': 'Reactor Physics & Nuclear Engineering',
    'research.reactor.text': 'Studies on research reactor design and cores, neutron physics, neutronic calculations, thermodynamics, and reactor fuel development (UMo). Conducting scientific irradiation experiments within the ETRR-2 reactor to study radiation effects on materials and metallic structures used in nuclear industries.',
    
    'research.agri.tag': 'Agriculture & Food',
    'research.agri.title': 'Agricultural Applications of Radiation',
    'research.agri.text': 'Using gamma irradiation to induce positive genetic mutations aimed at developing new agricultural varieties (like wheat and sesame) with higher yield and resistance to diseases, drought, and salinity. Food preservation studies via irradiation to eliminate pathogens and extend shelf life.',

    'research.medical.tag': 'Medicine & Pharmacy',
    'research.medical.title': 'Radiobiology & Medical Isotopes',
    'research.medical.text': 'Developing new production methods for radioisotopes for medical applications using the ETRR-2 reactor and the MGC-20 Cyclotron. Conducting advanced research in Boron Neutron Capture Therapy (BNCT) for treating intractable tumors, and studying radiation effects on living cells and microbes.',

    'research.poly.tag': 'Industry & Materials',
    'research.poly.title': 'Polymer Chemistry & Advanced Materials',
    'research.poly.text': 'Using radiation technology (electron beam and gamma rays) to develop advanced polymeric materials, modify plastic properties to increase their thermal and mechanical resistance, produce compatible biomaterials, and treat rubber and recycle plastic waste.',

    'research.safety.tag': 'Safety & Environment',
    'research.safety.title': 'Nuclear Safety & Risk Assessment',
    'research.safety.text': 'Conducting Deterministic and Probabilistic Safety Assessments (PSA) for nuclear facilities. Environmental impact studies of facilities, radiation measurement sciences (dosimetry), isotope hydrology research for groundwater, and developing technology for treating and immobilizing radioactive waste to protect the environment.',

    'research.journal.tag': 'Scientific Publishing',
    'research.journal.title': 'Arab Journal of Nuclear Sciences & Applications (AJNSA)',
    'research.journal.text': 'EAEA publishes the "Arab Journal of Nuclear Sciences & Applications" (AJNSA), a peer-reviewed scientific journal that has published original research in all branches of nuclear science and technology for decades, serving as a primary platform for researchers in Egypt and the Arab world.',
    'research.journal.link': 'Browse Journal Research ↗',
    
    // Centers Extras
    'center.nrc.loc': 'Nuclear Research Center · Inshas, Sharqia · Established 1957',
    'center.nrc.tags.1': 'Basic Nuclear Physics',
    'center.nrc.tags.2': 'Neutron Irradiation',
    'center.nrc.tags.3': 'Neutron Activation',
    'center.nrc.tags.4': 'Particle Physics',
    'center.nrc.tags.5': 'Radiochemistry',
    'center.nrc.tags.6': 'Nuclear Engineering',
    'center.nrc.tags.7': 'Medical Isotope Production',
    'center.nrc.tags.8': 'Nuclear Fuel Manufacturing',
    'center.nrc.facilities': 'Nuclear Research Center Facilities',
    'facility.etrr2.desc': 'Multi-purpose open-pool reactor — built in cooperation with the Argentine company INVAP. Achieved first criticality on November 27, 1997. Uses UMo LEU fuel and light water moderator.',
    'facility.etrr2.run': 'First Operation',
    'facility.etrr2.run.val': '1997 (Official: 1998)',
    'facility.cyclotron.desc': 'Multi-purpose particle accelerator — completed in cooperation with Russian NIIEFA. First proton beam production announced February 19, 2000. Produces short-lived radioisotopes for medical imaging.',
    'facility.cyclotron.run.val': 'February 2000',
    'facility.cyclotron.type.val': 'Protons / Deuterons',
    'facility.cyclotron.type.label': 'Particle Type',
    'facility.rpf.desc': 'Inaugurated August 15, 2015. Produces Ministry of Health-approved radiopharmaceuticals. Main product: Mo-99/Tc-99m Generator (60-70% of the Egyptian market).',
    'facility.rpf.run.val': 'August 2015',
    'facility.rpf.run.label': 'Inauguration',
    'facility.fmpp.title': 'Fuel Manufacturing Pilot Plant (FMPP)',
    'facility.fmpp.status': 'Internal Use',
    'facility.fmpp.desc': 'Manufacturing capacity for research reactor nuclear fuel. Manufactures Low Enriched Uranium (LEU) fuel plates to supply ETRR-2 and support development research.',
    'facility.fmpp.fuel.label': 'Fuel Type',
    'facility.fmpp.fuel.val': 'LEU — UMo',
    'facility.fmpp.use.label': 'Usage',
    'facility.fmpp.use.val': 'Internal — ETRR-2',
\`;

let i18nContent = fs.readFileSync('g:/Freelance Projects/Projects/Atomic/eaea-website/src/i18n.js', 'utf8');

// Insert arAdditions before the first 'contact.note' in the AR block
i18nContent = i18nContent.replace(/('contact\\.note'.*?,)(\\s*})/, (match, p1, p2) => {
  return p1 + '\\n' + arAdditions + p2;
});

// Since the regex above replaces the FIRST match, we need to match the EN block carefully.
// The easiest way is to split by 'en: {'
let parts = i18nContent.split('en: {');
if (parts.length > 1) {
    let enPart = parts[1];
    enPart = enPart.replace(/('contact\\.note'.*?,)(\\s*})/, (match, p1, p2) => {
        return p1 + '\\n' + enAdditions + p2;
    });
    i18nContent = parts[0] + 'en: {' + enPart;
}

fs.writeFileSync('g:/Freelance Projects/Projects/Atomic/eaea-website/src/i18n.js', i18nContent);
console.log('Injected translations into i18n.js');
