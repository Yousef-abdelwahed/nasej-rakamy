var $=function(s){return document.querySelectorAll(s)};
var L=["◬ logoipsum","▣ logoipsum.","● Logoipsum","⬢ Logoipsum","logoipsum"];$("#mq")[0].innerHTML=L.concat(L,L,L).map(function(x){return"<span>"+x+"</span>"}).join("");
setTimeout(function(){$("#ld")[0].classList.add("o");document.body.classList.add("on")},700);
$("#mb")[0].onclick=function(){var m=$("#menu")[0];m.classList.toggle("o");this.textContent=m.classList.contains("o")?"×":"+"};
$("#menu a").forEach(function(a){a.onclick=function(){$("#menu")[0].classList.remove("o");$("#mb")[0].textContent="+"}});
$(".num").forEach(function(n){var d=n.dataset.n.split("");n.innerHTML=d.map(function(){return'<span>'+[0,1,2,3,4,5,6,7,8,9].map(function(i){return"<b>"+i+"</b>"}).join("")+'</span>'}).join("")});
function odo(n){var d=n.dataset.n.split("");n.querySelectorAll("span").forEach(function(s,i){s.style.transform="translateY(-"+d[i]+"em)"})}
function cnt(e){var t=+e.dataset.c,st=null;(function f(ts){st=st||ts;var p=Math.min((ts-st)/1800,1);e.textContent=Math.round(t*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(f)})(0)}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;var t=x.target;t.classList.add("in");if(t.dataset.c)requestAnimationFrame(function(){cnt(t)});if(t.classList.contains("num"))setTimeout(function(){odo(t)},100);io.unobserve(t)})},{threshold:.2});
$(".rv,[data-c],.num").forEach(function(e){io.observe(e)});
$(".fq button").forEach(function(b){b.onclick=function(){var p=b.parentNode,o=p.classList.contains("o");$(".fq").forEach(function(q){q.classList.remove("o")});if(!o)p.classList.add("o")}});
var G=function(i){return document.getElementById(i)},scene=G("top"),hl=G("hl"),cw=G("cw"),pw=G("pw"),aw=G("aw"),hbw=G("hbw"),kw=G("kw"),st2=G("st2"),sc=$(".scene .card"),secs=$(".sv"),tabs=$(".tabs a"),cd=false;
var POS=[[-1,-.3],[1,-.32],[-1.2,-.02],[1.2,0],[0,-.3]],POSM=[[-1,-.34],[1,-.34],[-1,-.12],[1,-.12],[0,-.9]],bn=function(t){var n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375},slot=G("slot"),tile=G("tile"),lk=G("lk"),tg1=G("tg1");
function cl(x){return Math.max(0,Math.min(1,x))}function sg(p,a,b){return cl((p-a)/(b-a))}function ez(t){return 1-Math.pow(1-t,3)}
function upd(){var r=scene.getBoundingClientRect(),H=innerHeight,W=innerWidth,m=W<860,p=cl(-r.top/(r.height-H)),a=sg(p,0,.2),b=ez(sg(p,.2,.4)),ea=ez(a);
hl.style.opacity=1-sg(p,.04,.2);hl.style.transform="translateY("+(-a*90)+"px) scale("+(1+a*.06)+")";
hbw.style.opacity=1-sg(p,0,.1);cw.style.opacity=1-sg(p,0,.2);
aw.style.opacity=1-sg(p,0,.14);aw.style.transform="translateX("+(-a*140)+"px)";
var ph=1+ea*.15,pu=ez(sg(p,.18,.26)),f=sg(p,.26,.42),fo=sg(p,.26,.36);
pw.style.transform="translateY("+((1-ea)*H*.22+fo*H*.06)+"px) scale("+(ph*(1-fo*.08))+")";pw.style.opacity=1-fo;
var sr=slot.getBoundingClientRect(),S=sr.width||60,k0=1+.22*pu,w0=130*ph*k0,h0=210*ph*k0,ef=ez(f),tw=w0+(S-w0)*ef,th=h0+(S-h0)*ef,x0=W/2,y0=H/2+(1-ea)*H*.22-24*pu,cx=x0+(sr.left+sr.width/2-x0)*ef,cy=y0+(sr.top+sr.height/2-y0)*bn(f),cc=sg(f,.55,1),mn=Math.min(tw,th);
tile.style.width=tw+"px";tile.style.height=th+"px";tile.style.borderRadius=mn*(.2+.06*cc)+"px";tile.style.transform="translate("+(cx-tw/2)+"px,"+(cy-th/2)+"px) rotate("+(-6*pu*(1-f)-25*Math.sin(Math.PI*f))+"deg)";tile.style.boxShadow="0 "+(20+30*pu)+"px "+(60+40*pu)+"px rgba(0,0,0,.7)";tg1.style.opacity=1-cc;
lk.style.transform="scale("+(mn*.4/30)+")";lk.style.filter="grayscale("+(1-cc)+") brightness("+(1+(1-cc)*.8)+")";
var k=ez(sg(p,.36,.52));kw.style.opacity=ez(sg(p,.36,.5));kw.style.transform="scale("+((.3+.7*k)*(m?.6:1))+")";
var q=ez(sg(p,.22,.34));st2.style.opacity=q;st2.style.transform="translateY("+((1-q)*40)+"px)";
sc.forEach(function(c,i){var s=.5+i*.085,t=ez(sg(p,s,s+.12)),d=(m?POSM:POS)[i],dx=d[0]*(m?.24:.3)*W,dy=d[1]*H;c.style.opacity=t;c.style.transform="translate(-50%,-50%) translate("+dx*t+"px,"+dy*t+"px) scale("+(.3+.7*t)+")";
if(i==2&&t>.6&&!cd){cd=true;var n=c.querySelector("[data-cc]");n.dataset.c=n.dataset.cc;cnt(n)}});
secs.forEach(function(v,i){var bb=v.getBoundingClientRect();if(bb.top<H*.6){tabs.forEach(function(t){t.classList.remove("a")});tabs[i].classList.add("a")}})}
addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);upd();

var DICT={},TN=[],D=`Code That Builds=>برمجيات تبني
Brands That Grow=>وعلامات تنمو
Start A Project=>ابدأ مشروعك
Talk with Alex=>تحدّث مع أليكس
NASIJ RAQMI GROWTH TEAM=>فريق نمو نسيج رقمي
Schedule a demo=>احجز عرضًا تجريبيًا
A software house and digital marketing agency building custom software, apps, and campaigns that drive measurable growth.=>شركة برمجيات ووكالة تسويق رقمي نبني برمجيات وتطبيقات وحملات مخصصة تحقق نموًا قابلًا للقياس.
SCROLL FOR MORE=>مرّر للمزيد
Software that ships. Marketing that converts.=>برمجيات تُسلَّم. وتسويق يحوّل.
Home=>الرئيسية
Marketing=>تسويق
Software=>برمجيات
Careers=>الوظائف
About=>من نحن
Blogs=>المدونة
Contact=>تواصل معنا
Facebook · WhatsApp · Instagram=>فيسبوك · واتساب · إنستغرام
Where Code Meets Growth=>حيث تلتقي البرمجة بالنمو
Revenue by Service=>الإيرادات حسب الخدمة
Day=>يوم
Week=>أسبوع
Month=>شهر
Total revenue=>إجمالي الإيرادات
Software 54%=>برمجيات 54%
Marketing 30%=>تسويق 30%
Support 16%=>دعم 16%
Campaign conversions=>تحويلات الحملات
Leads Generated=>العملاء المحتملون
▲ 8.5% from yesterday=>▲ 8.5% عن أمس
Today’s schedule=>جدول اليوم
Sprint planning=>تخطيط السبرنت
Campaign review=>مراجعة الحملة
Client launch call=>مكالمة إطلاق العميل
Launch details=>تفاصيل الإطلاق
App Launch Webinar=>ويبينار إطلاق التطبيق
20–22 October 2026 · 8 PM=>20–22 أكتوبر 2026 · 8 م
📍 Live online + on-site=>📍 أونلاين + حضوري
+2.4k registered=>+2.4k مسجّل
Trusted by | Growing brands=>يثق بنا | علامات في نمو
trusted companies · est. 2026=>شركة موثوقة · تأسست 2026
Join The Team=>انضم إلى الفريق
Building Tomorrow=>الذي يبني الغد
View all=>عرض الكل
April 23, 2026=>23 أبريل 2026
April 20, 2026=>20 أبريل 2026
April 18, 2026=>18 أبريل 2026
April 15, 2026=>15 أبريل 2026
April 12, 2026=>12 أبريل 2026
Engineering=>الهندسة
Design=>التصميم
Performance Marketing Manager=>مدير التسويق بالأداء
Full-Stack Developer=>مطوّر Full-Stack
SEO & Content Specialist=>أخصائي SEO ومحتوى
Mobile App Developer=>مطوّر تطبيقات موبايل
UI/UX Designer=>مصمم UI/UX
What we do —=>ماذا نقدّم —
Code That Works.=>برمجة تعمل.
Campaigns That Convert.=>وحملات تحوّل.
Explore Software=>اكتشف البرمجيات
Explore Mobile Apps=>اكتشف تطبيقات الموبايل
Explore Marketing=>اكتشف التسويق
Explore SEO & Social=>اكتشف SEO والسوشيال
01 — SOFTWARE=>01 — برمجيات
02 — MOBILE=>02 — موبايل
03 — MARKETING=>03 — تسويق
04 — SEO & SOCIAL=>04 — SEO وسوشيال
Custom Software=>برمجيات مخصصة
Mobile Apps=>تطبيقات الموبايل
Digital Marketing=>التسويق الرقمي
SEO & Social Media=>SEO والسوشيال ميديا
We design and build scalable web platforms, ERP and CRM systems, and APIs tailored to how your business actually works.=>نصمم ونبني منصات ويب قابلة للتوسع وأنظمة ERP وCRM وواجهات APIs مفصّلة على طريقة عمل شركتك.
Native and cross-platform iOS and Android apps with smooth interactions, secure backends, and store-ready quality.=>تطبيقات iOS وAndroid أصلية ومتعددة المنصات بتفاعل سلس وخوادم آمنة وجودة جاهزة للمتاجر.
Performance campaigns across Google, Meta, and TikTok, planned around data and optimized for leads and sales.=>حملات أداء على Google وMeta وTikTok مبنية على البيانات ومحسّنة لزيادة العملاء والمبيعات.
Technical SEO, content, and social media management that grow organic traffic, community, and long-term brand authority.=>سيو تقني ومحتوى وإدارة سوشيال ميديا تنمّي الزيارات العضوية والمجتمع وسمعة العلامة.
2026 • Building Software=>2026 • بناء البرمجيات
2026 • Shipping Apps=>2026 • إطلاق التطبيقات
2026 • Growing Brands=>2026 • تنمية العلامات
2026 • Growing Reach=>2026 • توسيع الانتشار
What We Offer=>ما نقدّمه
SYSTEMS DELIVERED=>نظام تم تسليمه
CLIENT SATISFACTION=>رضا العملاء
APPS LAUNCHED=>تطبيق تم إطلاقه
USER RETENTION=>الاحتفاظ بالمستخدمين
CAMPAIGNS RUN=>حملة تم تنفيذها
AVERAGE ROAS=>متوسط العائد على الإعلان
PERFORMANCE SCORE=>درجة الأداء
AVG. ORGANIC GROWTH=>متوسط النمو العضوي
Achievement=>الإنجازات
Recognized Through Our=>نُعرَف من خلال
Digital Achievements=>إنجازاتنا الرقمية
2021 - 2026 · Achievements That Showcase=>2021 - 2026 · إنجازات تتحدث عنا
Our Milestones=>محطاتنا
Projects Delivered=>مشروع تم تسليمه
Years Of Experience=>سنوات خبرة
Satisfied Clients=>عملاء راضون
Choose Your=>اختر
Perfect Plan=>خطتك المثالية
Starter=>البداية
Growth=>النمو
Enterprise=>الشركات
Popular=>الأشهر
/month=>/ شهريًا
For startups launching a first product or campaign=>للشركات الناشئة التي تطلق أول منتج أو حملة
For growing businesses scaling software and marketing together=>للشركات النامية التي توسّع البرمجيات والتسويق معًا
For organizations needing full-scale engineering and growth=>للمؤسسات التي تحتاج هندسة ونموًا بحجم كامل
Choose Starter Plan=>اختر خطة البداية
Choose Growth Plan=>اختر خطة النمو
Choose Enterprise Plan=>اختر خطة الشركات
30-day money-back guarantee=>ضمان استرداد الأموال خلال 30 يومًا
Landing page or MVP build=>صفحة هبوط أو بناء MVP
Basic SEO setup=>إعداد SEO أساسي
Social media setup (2 channels)=>إعداد السوشيال ميديا (قناتان)
Monthly performance report=>تقرير أداء شهري
Email support=>دعم بالبريد الإلكتروني
Custom web or mobile app=>موقع أو تطبيق مخصص
Paid ads management=>إدارة الإعلانات المدفوعة
SEO & content strategy=>استراتيجية SEO والمحتوى
CRM & analytics integration=>ربط CRM والتحليلات
Priority support=>دعم ذو أولوية
Dedicated development team=>فريق تطوير مخصص
Full-funnel marketing strategy=>استراتيجية تسويق متكاملة
Custom integrations & APIs=>تكاملات وAPIs مخصصة
DevOps & cloud support=>دعم DevOps والسحابة
Long-term partnership=>شراكة طويلة المدى
FAQ.=>الأسئلة الشائعة.
What services do you offer?=>ما الخدمات التي تقدمونها؟
Custom software development, mobile apps, UI/UX design, and digital marketing including SEO, paid ads, and social media.=>تطوير برمجيات مخصصة وتطبيقات موبايل وتصميم UI/UX وتسويق رقمي يشمل SEO والإعلانات المدفوعة والسوشيال ميديا.
How long does a project usually take?=>كم يستغرق المشروع عادةً؟
Websites and campaigns usually launch in 2 to 6 weeks. Larger software and mobile apps take 3 to 6 months, delivered in sprints.=>المواقع والحملات تنطلق عادةً خلال 2 إلى 6 أسابيع. البرمجيات والتطبيقات الأكبر تستغرق 3 إلى 6 أشهر وتُسلَّم على مراحل.
Startups or established brands?=>شركات ناشئة أم علامات راسخة؟
Both. We work with startups and established companies, from MVPs to enterprise systems and full marketing campaigns.=>الاثنين. نعمل مع الشركات الناشئة والكبرى، من النماذج الأولية إلى أنظمة المؤسسات وحملات التسويق الكاملة.
Do you handle both development and marketing?=>هل تتولون التطوير والتسويق معًا؟
Yes. One team covers strategy, design, development, and marketing, so your product and its growth plan work together.=>نعم. فريق واحد يغطي الاستراتيجية والتصميم والتطوير والتسويق ليعمل منتجك وخطة نموه معًا.
Can you work with our existing product or website?=>هل يمكنكم العمل على منتجنا أو موقعنا الحالي؟
Yes. We can audit, improve, or extend your current software, website, and marketing channels without starting from scratch.=>نعم. نراجع ونحسّن ونوسّع برمجياتك وموقعك وقنوات تسويقك الحالية دون البدء من الصفر.
What industries do you usually work with?=>مع أي قطاعات تعملون عادةً؟
Technology, e-commerce, hospitality, startups, and creative businesses with unique digital needs.=>التقنية والتجارة الإلكترونية والضيافة والشركات الناشئة والأعمال الإبداعية ذات الاحتياجات الرقمية الخاصة.
Recent Writing=>أحدث المقالات
July 7, 2026=>7 يوليو 2026
Custom Software vs Off-the-Shelf: What to Choose=>برمجيات مخصصة أم جاهزة: ماذا تختار؟
How We Build a Marketing Funnel That Converts=>كيف نبني قمع تسويقي يحقق التحويل
SEO in 2026: What Still Works=>SEO في 2026: ما الذي لا يزال فعّالًا
Let’s build &=>لنبنِ وننمّي
grow it.=>مشروعك.
Get started=>ابدأ الآن
Navigation=>التنقل
Career=>الوظائف
Blog=>المدونة
Address=>العنوان
Utilities=>روابط مفيدة
Style Guide=>دليل الأسلوب
License=>الترخيص
Changelog=>سجل التغييرات
Instructions=>التعليمات
Connect with us=>تابعنا
Software That Ships. Marketing That Grows.=>برمجيات تُسلَّم. وتسويق ينمو.
Digital Marketing=>التسويق الرقمي
Marketing We Offer=>التسويق الذي نقدّمه
We Offer=>نقدّمه
From strategy to content to performance, one team covers every step of your growth.=>من الاستراتيجية إلى المحتوى إلى الأداء، فريق واحد يغطي كل خطوة في نموك.
Start a campaign=>ابدأ حملتك
Marketing Strategy=>استراتيجية التسويق
Market Research=>أبحاث السوق
Competitors Analysis=>تحليل المنافسين
Marketing Planning=>التخطيط التسويقي
Content Strategy=>استراتيجية المحتوى
Content Planning=>تخطيط المحتوى
Social Media Management=>إدارة السوشيال ميديا
Content Production=>صناعة المحتوى
Content Writing=>كتابة المحتوى
Creative Copywriting=>الكتابة الإبداعية
Content Creation=>إنشاء المحتوى
Photography & Videography=>التصوير والفيديو
User-Generated Content (UGC)=>المحتوى من إنتاج المستخدمين (UGC)
Performance Marketing=>التسويق بالأداء
Media Buying=>شراء الإعلانات
Creative Design=>التصميم الإبداعي
Graphic Design=>التصميم الجرافيكي
Motion Graphics=>موشن جرافيك
Video Editing=>مونتاج الفيديو
Let’s grow your brand.=>لننمِّ علامتك التجارية.
How We Work=>كيف نعمل
From insight to impact.=>من الفكرة إلى الأثر.
Discover=>الاستكشاف
We study your market, audience, and competitors to find the real opportunity.=>ندرس سوقك وجمهورك ومنافسيك لنجد الفرصة الحقيقية.
Plan=>التخطيط
A clear strategy, content calendar, and media plan tied to your goals.=>استراتيجية واضحة وتقويم محتوى وخطة إعلانية مرتبطة بأهدافك.
Create=>الإنتاج
Copy, design, video, and UGC produced in-house for every channel.=>نصوص وتصميم وفيديو ومحتوى UGC ننتجه داخليًا لكل قناة.
Optimize=>التحسين
We launch, measure every week, and scale what works.=>نطلق ونقيس أسبوعيًا ونوسّع ما ينجح.
Results That Speak=>نتائج تتحدث عن نفسها
BRANDS GROWN=>علامة تجارية نمت
Brand=>الهوية
Brand Guidelines=>دليل الهوية البصرية
Woven=>منسوج
For Growth=>للنمو
نسيج رقمي weaves software and marketing into one fabric. Every thread (code, content, and campaigns) makes the others stronger.=>نسيج رقمي ينسج البرمجيات والتسويق في نسيج واحد. كل خيط (كود ومحتوى وحملات) يقوّي الآخر.
01 — Logo=>01 — الشعار
The mark=>العلامة
Two horizontal and two vertical strands cross over and under each other: a digital weave. Lime stands for software, blue for marketing.=>خيطان أفقيان وخيطان رأسيان يتشابكان فوق بعضهما وتحتها: نسيج رقمي. الليموني للبرمجيات والأزرق للتسويق.
On dark=>على خلفية داكنة
On light=>على خلفية فاتحة
Mono=>أحادي اللون
Horizontal lockup=>التركيب الأفقي
Stacked lockup=>التركيب العمودي
Lockup on light=>التركيب على خلفية فاتحة
02 — Color=>02 — الألوان
Color palette=>لوحة الألوان
Click any swatch to copy its hex code.=>اضغط على أي لون لنسخ كوده.
Lime Thread=>الخيط الليموني
Blue Thread=>الخيط الأزرق
Cyan Thread=>الخيط السماوي
Void Black=>الأسود العميق
Panel=>الأسطح الداكنة
Fog Gray=>الرمادي الضبابي
Primary accent=>اللون الأساسي
Secondary=>اللون الثانوي
Highlight=>لون التمييز
Background=>الخلفية
Surface=>الأسطح
Muted text=>النص الثانوي
03 — Typography=>03 — الخطوط
Typefaces=>الخطوط
Clear, readable text in Arabic and English, set with the same rhythm.=>نصوص واضحة ومقروءة بالعربية والإنجليزية بنفس الإيقاع.
Cairo · Arabic text and headings=>Cairo · النص العربي والعناوين
Space Grotesk · Latin headings=>Space Grotesk · العناوين اللاتينية
Inter · Body text=>Inter · النصوص الأساسية
Software, apps, and campaigns that drive measurable growth.=>برمجيات وتطبيقات وحملات تحقق نموًا قابلًا للقياس.
04 — Voice=>04 — نبرة الصوت
How we sound=>كيف نتحدث
Clear=>واضحة
We explain things simply, without jargon.=>نشرح الأمور ببساطة ودون مصطلحات معقدة.
Confident=>واثقة
We back every claim with data and results.=>ندعم كل ادعاء بالبيانات والنتائج.
Connected=>متصلة
We speak like one team, in Arabic and English.=>نتحدث كفريق واحد، بالعربية والإنجليزية.
05 — Usage=>05 — الاستخدام
Do and don’t=>افعل ولا تفعل
Do=>افعل
Don’t=>لا تفعل
Keep clear space equal to one strand width around the mark.=>اترك حول العلامة مساحة فارغة بعرض خيط واحد.
Use the gradient mark on dark backgrounds.=>استخدم العلامة المتدرجة على الخلفيات الداكنة.
Stretch, rotate, or recolor the mark.=>مدّ العلامة أو أدرها أو غيّر ألوانها.
Place it on busy images without a dark overlay.=>تضعها على صور مزدحمة دون طبقة داكنة.
App icon=>أيقونة التطبيق
Avatar=>الصورة الرمزية
Favicon=>أيقونة التبويب
123 Healtway Dr.=>123 شارع هيلتواي
San Francisco, CA 94107=>سان فرانسيسكو، كاليفورنيا 94107
→=>←
←=>→
↗=>↖`;
D.split("\n").forEach(function(l){var k=l.split("=>");if(k.length==2)DICT[k[0]]=k[1]});
(function(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode())L.push(n);L.forEach(function(n){var t=n.nodeValue.trim();if(t&&DICT[t]&&!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))TN.push({n:n,en:n.nodeValue,ar:n.nodeValue.replace(t,DICT[t])})})})();
function setLang(l){TN.forEach(function(o){o.n.nodeValue=l=="ar"?o.ar:o.en});var h=document.documentElement;h.lang=l;h.dir=l=="ar"?"rtl":"ltr";G("lb").textContent=l=="ar"?"EN":"عربي";document.title=l=="ar"?"نسيج رقمي – شركة برمجيات ووكالة تسويق رقمي":"نسيج رقمي – Software House & Digital Marketing Agency";try{localStorage.setItem("lang",l)}catch(e){}upd()}
G("lb").onclick=function(){setLang(document.documentElement.dir=="rtl"?"en":"ar")};
var PL=["Meta","Google","YouTube","TikTok","Snapchat","LinkedIn","X"];G("mq2").innerHTML=PL.concat(PL,PL,PL).map(function(x){return"<span>"+x+"</span>"}).join("");
function route(){var h=location.hash.slice(1),v=h=="marketing"?"v-mk":h=="brand"?"v-brand":"v-home";["v-home","v-mk","v-brand"].forEach(function(i){G(i).style.display=i==v?"block":"none"});if(v!="v-home")scrollTo(0,0);else if(h&&G(h))setTimeout(function(){G(h).scrollIntoView()},40);else scrollTo(0,0);upd()}
$(".sw button").forEach(function(b){b.onclick=function(){var c=b.querySelector("code"),o=b.dataset.hex;try{navigator.clipboard.writeText(o)}catch(e){}c.textContent=document.documentElement.dir=="rtl"?"تم النسخ ✓":"Copied ✓";setTimeout(function(){c.textContent=o},1200)}});
addEventListener("hashchange",route);route();
var sl=null;try{sl=localStorage.getItem("lang")}catch(e){}if(!sl)sl=(navigator.language||"").slice(0,2)=="ar"?"ar":"en";if(sl=="ar")setLang("ar");
