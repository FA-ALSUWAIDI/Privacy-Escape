"use strict";
// Local-only educational heuristic. No network calls or storage of prompt text.
const $=id=>document.getElementById(id);
const input=$('samplePrompt');
let language='en', previousScore=null, lastResult=null, lastDelta=null;
const strings={
 en:{eyebrow:'PRIVACY & ANONYMIZATION • ROOM 02',title:'THE <em>PRIVACY ASSESSMENT LAB</em>',intro:'Check a fictional AI prompt, understand what it might reveal, and learn how to share less without losing the point of your message.',local:'PRIVATE · LOCAL ANALYSIS',promptHeading:'Check your AI prompt',inputHelp:'Use fictional examples only. Avoid entering real personal or sensitive information.',inputLabel:'Text to check',promptPlaceholder:'Try a fictional message, such as: Please summarize a complaint from alex@example.com.',analyze:'Check Privacy',clear:'Clear Text',disclaimer:'Your text is checked in this browser. Use fictional details only.',analysisTag:'MISSION ANALYSIS · PRIVACY EVALUATION',assessmentHeading:'Your Privacy Assessment',emptyTitle:'Ready when you are',emptyText:'Enter fictional text and select Check Privacy. We will explain any potential risks and suggest a safer version.',index:'PRIVACY PROTECTION SCORE',scoreLabel:'PRIVACY SCORE',scaleLow:'0–49% · Higher exposure',scaleMid:'50–79% · Some concerns',scaleHigh:'80–100% · Fewer detected risks',indexNote:'This score is an estimate, not a guarantee of privacy.',riskHeading:'What did we find?',whyHeading:'Why does it matter?',adviceHeading:'What should you do?',rewriteHeading:'Suggested safer text',useSuggestion:'Use Suggested Text',copySuggestion:'Copy Text',limitations:'Some privacy risks may go undetected. Review your text before sharing.',rooms:'Choose Another Room',home:'End Game · Home',low:'Fewer detected risks',medium:'Some privacy concerns',high:'Higher potential exposure',none:'No recognizable sensitive information was found by our checks. Some risks may still go undetected.',summary:n=>`${n} potential privacy risk ${n===1?'category':'categories'} found. See the specific reasons and suggested changes below.`,deduct:n=>`The score starts at 100%. Detected risk categories reduced it by ${n} points (capped at 100).`,explainNone:'Even ordinary details can identify someone when combined with information from elsewhere.',adviceGeneral:'Keep only what the AI needs to complete your task. Use fictional examples where possible.',review:'Review the remaining details manually, especially names and distinctive personal circumstances.',improve:n=>`Compared with your last check: ${n>0?'+':''}${n} percentage points.`,detected:'Detected',possible:'Possible',highConfidence:'Recognizable pattern',contextConfidence:'Context-based warning',rewriteCaution:'Review the suggested text before using it.',copied:'Text copied.',noCopy:'Copy is unavailable; select and copy the text manually.'},
 ar:{eyebrow:'الخصوصية وإخفاء الهوية • الغرفة 02',title:'<em>مختبر تقييم الخصوصية</em>',intro:'افحص نصًا افتراضيًا تريد مشاركته مع الذكاء الاصطناعي، وتعرّف على المعلومات التي قد تكشف هويتك وكيف تجعل النص أكثر أمانًا.',local:'تحليل خاص · داخل المتصفح',promptHeading:'افحص النص قبل مشاركته',inputHelp:'استخدم أمثلة خيالية فقط، وتجنب إدخال معلومات شخصية أو حساسة حقيقية.',inputLabel:'النص المراد فحصه',promptPlaceholder:'مثال خيالي: أريد تلخيص شكوى طالب، وبريده الإلكتروني alex@example.com.',analyze:'فحص الخصوصية',clear:'مسح النص',disclaimer:'هذا كاشف تعليمي يعمل داخل المتصفح. قد لا يكتشف كل التفاصيل الحساسة ولا يضمن إخفاء الهوية.',analysisTag:'تحليل المهمة · تقييم الخصوصية',assessmentHeading:'نتيجة تقييم الخصوصية',emptyTitle:'جاهزون للفحص',emptyText:'اكتب نصًا خياليًا واضغط على فحص الخصوصية. سنوضح المخاطر المحتملة ونقترح صياغة أكثر أمانًا.',index:'درجة حماية الخصوصية',scoreLabel:'درجة الخصوصية',scaleLow:'0–49% · مخاطر مرتفعة',scaleMid:'50–79% · بعض المخاطر',scaleHigh:'80–100% · مخاطر أقل مكتشفة',indexNote:'هذه نتيجة تقديرية وليست ضمانًا لحماية الخصوصية.',riskHeading:'ماذا اكتشفنا؟',whyHeading:'لماذا يهم ذلك؟',adviceHeading:'ماذا ينبغي أن تفعل؟',rewriteHeading:'صياغة مقترحة أكثر أمانًا',useSuggestion:'استخدام النص المقترح',copySuggestion:'نسخ النص',limitations:'قد لا تُكتشف جميع مخاطر الخصوصية. راجع النص قبل مشاركته.',rooms:'اختيار غرفة أخرى',home:'إنهاء اللعبة · الرئيسية',low:'مخاطر أقل مكتشفة',medium:'توجد بعض مخاطر الخصوصية',high:'احتمال إفصاح مرتفع',none:'لم نجد معلومات حساسة واضحة ضمن الفحوص المدعومة. قد تبقى مخاطر لا يستطيع النظام اكتشافها.',summary:n=>`تم رصد ${n} من فئات مخاطر الخصوصية المحتملة. راجع السبب والتعديل المقترح لكل فئة أدناه.`,deduct:n=>`تبدأ الدرجة من 100%. خُصم ${n} نقطة بسبب المخاطر المكتشفة (بحد أقصى 100).`,explainNone:'قد تؤدي التفاصيل العادية إلى كشف الهوية عند جمعها مع معلومات أخرى.',adviceGeneral:'احتفظ فقط بالمعلومات اللازمة لإنجاز المهمة، واستخدم أمثلة خيالية قدر الإمكان.',review:'راجع التفاصيل المتبقية بنفسك، خاصة الأسماء والظروف الشخصية المميزة.',improve:n=>`التغيير مقارنة بالفحص السابق: ${n>0?'+':''}${n} نقطة مئوية.`,detected:'تم اكتشاف',possible:'محتمل',highConfidence:'نمط معروف',contextConfidence:'تنبيه يعتمد على السياق',rewriteCaution:'راجع النص المقترح قبل استخدامه.',copied:'تم نسخ النص.',noCopy:'تعذر النسخ التلقائي؛ يمكنك تحديد النص ونسخه يدويًا.'}
};
const definitions=[
 {id:'credentials',weight:40,pattern:/(?:\b(?:password|passcode|pin|otp|verification code|api[ -]?key|secret[ -]?key)\s*(?:is|:|=)\s*[^\s,;.!?]+|(?:كلمة\s*المرور|رمز\s*التحقق|الرقم\s*السري|مفتاح\s*API)\s*(?:هي|هو|:|=)?\s*[^\s،؛.!؟]+)/giu,placeholder:'[CREDENTIAL]',arPlaceholder:'[بيانات دخول محذوفة]',en:['Login secret','Passwords and login codes could let someone access an account.','Never include real passwords, codes, or access keys.'],ar:['بيانات دخول سرية','قد تسمح كلمات المرور ورموز التحقق للآخرين بالدخول إلى الحساب.','احذف كلمات المرور ورموز الدخول تمامًا.']},
 {id:'email',weight:15,pattern:/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/giu,placeholder:'[EMAIL]',arPlaceholder:'[البريد الإلكتروني]',en:['Email address','An email address can identify or directly contact someone.','Use [EMAIL] or omit the address when it is not needed.'],ar:['بريد إلكتروني','قد يكشف البريد الإلكتروني هوية الشخص أو يتيح التواصل معه مباشرة.','استبدل البريد الإلكتروني بعلامة عامة أو احذفه إن لم يكن ضروريًا.']},
 {id:'phone',weight:15,pattern:/(?<![\w@])(?:\+?\d[\d\s().-]{7,}\d)(?!\w)/gu,placeholder:'[PHONE]',arPlaceholder:'[رقم الهاتف]',en:['Phone number','A phone number can identify or contact a person.','Remove the number unless it is essential.'],ar:['رقم هاتف','يمكن استخدام رقم الهاتف للتعرف على الشخص أو التواصل معه.','احذف الرقم ما لم يكن ضروريًا للمهمة.']},
 {id:'address',weight:20,pattern:/(?:\b\d{1,5}\s+(?:[A-Za-z]+\s+){1,5}(?:Street|St|Road|Rd|Avenue|Ave|Lane|Ln|Drive|Dr)\b|(?:أسكن|عنواني|منزلي)\s+(?:في|ب|بالقرب من)\s+[^،.!؟\n]{4,45})/giu,placeholder:'[LOCATION]',arPlaceholder:'[الموقع]',en:['Potential address or location','A precise location may reveal where someone lives or can be found.','Generalize to a city or region only if needed.'],ar:['عنوان أو موقع محتمل','قد يكشف الموقع الدقيق مكان سكن الشخص أو وجوده.','استخدم موقعًا عامًا فقط إذا كان ضروريًا.']},
 {id:'id',weight:25,pattern:/(?:\b(?:student\s*(?:id(?:\s*number)?|number)|patient\s*(?:id(?:\s*number)?|number)|passport\s*(?:number|no)|national\s*id|employee\s*id)\s*(?:is|:|#)?\s*[A-Z0-9-]{4,}\b|(?:رقمي\s*الجامعي|الرقم\s*الجامعي|رقم\s*الهوية|رقم\s*الجواز|رقم\s*المريض)\s*(?:هو|:)?\s*[\d٠-٩]{4,})/giu,placeholder:'[ID]',arPlaceholder:'[رقم تعريفي]',en:['Personal or institutional ID','An ID number can link the message to a specific person or record.','Replace the identifier with a placeholder.'],ar:['رقم تعريفي شخصي','قد يربط الرقم التعريفي النص بشخص أو سجل محدد.','استبدل الرقم بعلامة عامة.']},
 {id:'finance',weight:25,pattern:/(?:\b(?:bank account|card number|credit card|salary|account balance|unauthorized transaction)\b|(?:حساب\s*بنكي|رقم\s*البطاقة|بطاقة\s*ائتمان|راتبي|رصيد\s*الحساب|معاملة\s*مالية))/giu,en:['Financial context','Financial circumstances may be sensitive, especially alongside identifiers.','Keep only the financial issue relevant to your question; remove account details.'],ar:['معلومات مالية','قد تكون الظروف المالية حساسة، خاصة عند ارتباطها بمعلومات تعريفية.','احتفظ بالمشكلة المالية اللازمة للسؤال واحذف تفاصيل الحساب.']},
 {id:'health',weight:25,pattern:/(?:\b(?:diagnosed with|medical report|medical record|patient history|test results|diabetes|cancer|treatment plan)\b|(?:تقرير\s*طبي|سجل\s*طبي|تشخيص|مصاب\s*ب|نتائج\s*الفحوص|خطة\s*العلاج|السكري))/giu,en:['Health-related context','Medical details can reveal private health circumstances.','Keep only the findings needed for an explanation, without identifying the patient.'],ar:['معلومات صحية','قد تكشف التفاصيل الطبية ظروفًا صحية خاصة.','احتفظ بالنتائج اللازمة للفهم دون معلومات تحدد هوية المريض.']},
 {id:'links',weight:8,pattern:/https?:\/\/[^\s<>]+/giu,placeholder:'[LINK]',arPlaceholder:'[رابط]',en:['Web link','Links can expose private documents or embedded access tokens.','Remove private links and check for access tokens.'],ar:['رابط إلكتروني','قد يكشف الرابط مستندات خاصة أو رموز وصول.','احذف الروابط الخاصة وتحقق من رموز الوصول.']},
 {id:'uniqueness',weight:20,pattern:/(?:\b(?:the only|only person|only student|unique recipient|rare scholarship|sole recipient)\b|(?:الوحيد(?:ة)?|الشخص\s*الوحيد|الطالب(?:ة)?\s*الوحيد(?:ة)?|منحة\s*نادرة))/giu,en:['Distinctive personal detail','Being described as the only person with a trait may make someone recognizable.','Replace unique descriptions with broader, less identifying wording.'],ar:['صفة شخصية مميزة','وصف شخص بأنه الوحيد في موقف معين قد يجعله قابلًا للتعرف عليه.','عمّم الوصف المميز وتجنب التفاصيل النادرة.']},
 {id:'group',weight:10,pattern:/(?:\b(?:small research group|small university lab|small department|specific research team)\b|(?:مجموعة\s*بحثية\s*صغيرة|مختبر\s*صغير|قسم\s*صغير))/giu,en:['Small-group detail','A small group can narrow the number of possible people.','Use a general description of the organization or group.'],ar:['تفاصيل عن مجموعة صغيرة','قد تقلل المجموعة الصغيرة عدد الأشخاص المحتملين.','استخدم وصفًا عامًا للمجموعة أو المؤسسة.']},
 {id:'thirdparty',weight:12,pattern:/(?:\b(?:private conversation|whatsapp chat|employee review|customer records|confidential document)\b|(?:محادثة\s*خاصة|محادثة\s*واتساب|تقييم\s*موظف|بيانات\s*العملاء|مستند\s*سري))/giu,en:['Private third-party information','The text may involve information belonging to other people.','Check permission and remove unnecessary details about others.'],ar:['معلومات خاصة بأشخاص آخرين','قد يتضمن النص معلومات تخص أشخاصًا آخرين.','تحقق من الإذن واحذف التفاصيل غير الضرورية عن الآخرين.']}
];
function translate(){const t=strings[language];document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t[el.dataset.i18n]});document.querySelectorAll('[data-i18n-html]').forEach(el=>{el.innerHTML=t[el.dataset.i18nHtml]});document.querySelectorAll('[data-placeholder]').forEach(el=>el.placeholder=t[el.dataset.placeholder]);$('langEn').classList.toggle('active',language==='en');$('langAr').classList.toggle('active',language==='ar');$('langEn').setAttribute('aria-pressed',String(language==='en'));$('langAr').setAttribute('aria-pressed',String(language==='ar'));if(lastResult){const original=lastResult.original;lastResult=analyze(original);render(lastResult);}}

// Additional generalized recognizers. Contextual warnings are not verified identities.
const extraRules=[
 {id:'iban',weight:35,pattern:/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]){11,30}\b/gi,validate:v=>{const a=v.replace(/\s/g,'').toUpperCase();if(a.length<15||a.length>34)return false;const rotated=a.slice(4)+a.slice(0,4);let rem=0;for(const c of rotated){const part=/\d/.test(c)?c:String(c.charCodeAt(0)-55);for(const digit of part)rem=(rem*10+Number(digit))%97;}return rem===1;},en:['Bank account (IBAN)','This appears to be a bank account identifier.','Remove the account number. Describe the transaction or problem instead.'],ar:['رقم حساب بنكي (IBAN)','يبدو أن النص يحتوي على رقم حساب بنكي.','احذف رقم الحساب واكتفِ بوصف المشكلة المالية.'],placeholder:'[BANK ACCOUNT]'},
 {id:'card',weight:40,pattern:/(?<!\w)(?:\d[ -]?){13,19}(?!\w)/g,validate:v=>{const a=v.replace(/\D/g,'');if(a.length<13||a.length>19)return false;let sum=0,alt=false;for(let i=a.length-1;i>=0;i--){let n=Number(a[i]);if(alt){n*=2;if(n>9)n-=9;}sum+=n;alt=!alt;}return sum%10===0;},en:['Payment card number','This number resembles a valid payment card number.','Do not include payment card numbers in AI prompts.'],ar:['رقم بطاقة دفع','يشبه هذا الرقم رقم بطاقة دفع صالحًا.','لا تضع أرقام بطاقات الدفع في نصوص الذكاء الاصطناعي.'],placeholder:'[PAYMENT CARD]'},
 {id:'coordinates',weight:28,pattern:/(?<!\d)-?\d{1,2}\.\d{4,}\s*[,،]\s*-?\d{1,3}\.\d{4,}(?!\d)/g,validate:v=>{const a=v.split(/[,،]/).map(Number);return a.length===2&&Math.abs(a[0])<=90&&Math.abs(a[1])<=180;},en:['Precise GPS coordinates','Coordinates may reveal an exact location.','Use a city or broad area if location is necessary.'],ar:['إحداثيات موقع دقيقة','قد تكشف الإحداثيات موقعًا محددًا بدقة.','استخدم مدينة أو منطقة عامة عند الحاجة.'],placeholder:'[GENERAL LOCATION]'},
 {id:'fullName',weight:20,pattern:/(?:\b(?:my (?:full )?name is|student named|patient named|customer named|employee named|name:|named|complaint from|message from)\s+)([A-Z][a-z]+(?:\s+(?:Al[- ]?[A-Z][a-z]+|El[- ]?[A-Z][a-z]+|bin|bint|[A-Z][a-z]+)){1,4})|(?:اسمي(?:\s+الكامل)?|الاسم الكامل|اسم الطالب|اسم المريض|اسم العميل)\s*(?:هو|هي|:)?\s*([\u0621-\u064A]+(?:\s+[\u0621-\u064A]+){0,4})/giu,en:['Potential full name','A first and family name can make a person identifiable, especially alongside other details.','Keep the task, but remove the full name or use a role such as “a student.”'],ar:['اسم كامل محتمل','قد يحدد الاسم الكامل هوية شخص، خاصة عند جمعه مع تفاصيل أخرى.','احتفظ بهدف الرسالة واحذف الاسم الكامل أو استخدم وصفًا عامًا مثل «طالب».'],placeholder:'[PERSON]'},
 {id:'preciseAddress',weight:30,pattern:/(?:\b(?:building|villa|apartment|apt|flat|unit)\s*(?:no\.?|number|#)?\s*\d+[\w-]*(?:\s*[,;]\s*(?:street|road|district|floor)\s*[^,.;\n]{2,35})?|(?:مبنى|فيلا|شقة|الطابق)\s*(?:رقم)?\s*[\d٠-٩]+(?:\s*(?:،|,|في)\s*[^،,.\n]{2,35})?)/giu,en:['Precise residential detail','A building or apartment number may reveal an exact address.','Remove building and unit numbers; retain only a broad area if needed.'],ar:['تفاصيل سكن دقيقة','قد تكشف أرقام المباني والشقق عنوانًا دقيقًا.','احذف أرقام المباني والشقق، واستخدم منطقة عامة عند الحاجة.'],placeholder:'[GENERAL LOCATION]'},
 {id:'ip',weight:10,pattern:/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,validate:v=>v.split('.').every(n=>Number(n)<=255),en:['IP address','An IP address may reveal network or device information.','Remove network identifiers unless required.'],ar:['عنوان IP','قد يكشف عنوان IP معلومات عن الشبكة أو الجهاز.','احذف معرفات الشبكة غير الضرورية.'],placeholder:'[IP ADDRESS]'},
 {id:'account',weight:28,pattern:/(?:\b(?:account number|bank account no\.?|routing number|customer account|رقم الحساب|رقم حسابي)\s*(?:is|:|#|هو)?\s*[A-Z0-9-]{6,26}\b|(?:رقم الحساب|حسابي البنكي)\s*(?:هو|:)?\s*[\d٠-٩ -]{6,26})/giu,en:['Account identifier','An account number may link a message to a financial or customer record.','Remove the identifier and describe the issue in general terms.'],ar:['رقم حساب محتمل','قد يربط رقم الحساب النص بسجل مالي أو سجل عميل.','احذف الرقم واشرح المشكلة بشكل عام.'],placeholder:'[ACCOUNT NUMBER]'},
 {id:'birthdate',weight:12,pattern:/(?:\b(?:date of birth|dob|born on)\s*(?:is|:)?\s*\d{1,2}[/-]\d{1,2}[/-]\d{4}|(?:تاريخ ميلادي|تاريخ الميلاد)\s*(?:هو|:)?\s*[\d٠-٩]{1,2}[/-][\d٠-٩]{1,2}[/-][\d٠-٩]{4})/giu,en:['Date of birth','A full birth date can help identify someone.','Generalize age if it is relevant to the request.'],ar:['تاريخ ميلاد','قد يساعد تاريخ الميلاد الكامل على تحديد الهوية.','استخدم فئة عمرية عامة عند الحاجة.'],placeholder:'[AGE RANGE]'},
 {id:'rareContext',weight:16,pattern:/(?:\b(?:only (?:student|employee|researcher|person)|sole (?:recipient|winner)|rare (?:award|scholarship)|small (?:department|research group))\b|(?:الطالب(?:ة)? الوحيد(?:ة)?|الموظف الوحيد|الباحث الوحيد|منحة نادرة|قسم صغير|مجموعة بحثية صغيرة))/giu,en:['Distinctive personal circumstances','Unusual details can make a person recognizable in a small group.','Generalize the distinctive event or role.'],ar:['ظروف شخصية مميزة','قد تجعل التفاصيل النادرة الشخص معروفًا ضمن مجموعة صغيرة.','عمّم الحدث أو الدور المميز.']},
 {id:'confidential',weight:15,pattern:/(?:\b(?:confidential|internal investigation|private messages|disciplinary hearing|performance evaluation|legal case)\b|(?:سري|تحقيق داخلي|رسائل خاصة|إجراء تأديبي|تقييم أداء|قضية قانونية))/giu,en:['Potentially confidential context','This may concern information that should not be shared without authorization.','Summarize the issue without disclosing restricted details.'],ar:['معلومات قد تكون سرية','قد يتعلق النص بمعلومات لا ينبغي مشاركتها دون إذن.','لخّص الموضوع دون كشف التفاصيل المحظورة.']}
];
// Protected representations are not complete identifiers. These rules are
// deliberately conservative: no automatic deduction for masked/partial values.
function protectedRanges(text){
 const ranges=[];
 const patterns=[
  /\[[^\]\n]{2,48}\]/gu, // [STUDENT ID], [EMAIL], etc.
  /(?<![\p{L}\p{N}])[\p{L}\p{N}._+@-]*[★*•●Xx]{2,}[\p{L}\p{N}._+@-]*/gu,
  /(?<![\p{L}])(?:[\p{Lu}]\.\s*){2,}/gu
 ];
 for(const re of patterns)for(const m of text.matchAll(re))ranges.push([m.index,m.index+m[0].length]);
 return ranges;
}
function isProtectedMatch(m,ranges){
 const start=m.index,end=start+m[0].length;
 return ranges.some(([a,b])=>start<b&&end>a);
}
// Do not infer that a financial/medical topic alone exposes a person.
// A context warning may still be shown by future language-model analysis.
const nonIdentifyingTopicIds=new Set(['finance','health','links','thirdparty','confidential']);
// Avoid a blanket "all private information" claim: context and ambiguity remain.
function analyze(text){
 const findings=[],spans=[];
 const protectedValues=protectedRanges(text);
 const rules=[...extraRules,...definitions];
 // A first name by itself is not a name-related scoring finding.
 const nameRule=rules.find(r=>r.id==='fullName');
 function validFullName(m){
   const name=(m[1]||m[2]||'').trim().replace(/[،,.!?؟]+$/,'');
   const words=name.split(/\s+/).filter(Boolean);
   if(words.length<2)return false;
   const stopEn=new Set(['and','but','please','could','would','can','help','write','draft','summarize','explain','review','email','student','received','requested','about','from','with','my','i']);
   const stopAr=new Set(['هو','هي','و','أريد','اريد','أن','ان','كتابة','رسالة','يرجى','ساعدني','رقمي','الجامعي','وبريدي','البريد','الإلكتروني','في','من','عن','لدي','عندي']);
   return !words.some(w=>stopEn.has(w.toLowerCase())||stopAr.has(w));
 }

 for(const def of rules){
   const matches=[...text.matchAll(def.pattern)].filter(m=>!isProtectedMatch(m,protectedValues)&&(!def.validate||def.validate(m[0]))&&(def.id!=='fullName'||validFullName(m))&&!nonIdentifyingTopicIds.has(def.id));
   if(!matches.length)continue;
   // A possible name is a contextual warning, not a verified identity.
   findings.push({def,count:new Set(matches.map(m=>m[0].toLocaleLowerCase())).size});
   if(def.placeholder)for(const m of matches){const value=def.id==='fullName'?(m[1]||m[2]||m[0]):m[0];const offset=m[0].lastIndexOf(value);spans.push({start:m.index+Math.max(0,offset),end:m.index+Math.max(0,offset)+value.length,def,value});}
 }
 // A long numeric identifier must not be penalized again as a telephone number.
 const structural=[...spans].filter(s=>['iban','card','coordinates','account','id'].includes(s.def.id));
 if(structural.length){const phone=findings.find(f=>f.def.id==='phone');if(phone){const phoneSpans=spans.filter(s=>s.def.id==='phone');const genuine=phoneSpans.filter(s=>!structural.some(a=>s.start<a.end&&s.end>a.start)&&!/(?:student\s*(?:id(?:\s*number)?|number)|patient\s*(?:id(?:\s*number)?|number)|رقمي\s*الجامعي|الرقم\s*الجامعي)\s*(?:is|هو|:)?\s*$/iu.test(text.slice(Math.max(0,s.start-35),s.start)));if(!genuine.length){findings.splice(findings.indexOf(phone),1);for(let i=spans.length-1;i>=0;i--)if(spans[i].def.id==='phone')spans.splice(i,1);}else{phone.count=genuine.length;for(let i=spans.length-1;i>=0;i--)if(spans[i].def.id==='phone'&&!genuine.includes(spans[i]))spans.splice(i,1);}}}
 // Do not double-count two rules describing the same distinctive trait.
 if(findings.some(f=>f.def.id==='uniqueness')&&findings.some(f=>f.def.id==='rareContext')){
   const i=findings.findIndex(f=>f.def.id==='rareContext');if(i>=0)findings.splice(i,1);
 }
 const ids=new Set(findings.map(f=>f.def.id));
 if((ids.has('uniqueness')||ids.has('rareContext'))&&(ids.has('group')||ids.has('address')||ids.has('preciseAddress')||ids.has('birthdate'))){
   findings.push({def:{id:'correlation',weight:18,en:['Combined identity clues','Several details together may make a person easier to recognize. This is a potential risk, not an identified person.','Remove or generalize the most distinctive details.'],ar:['ترابط معلومات قد يكشف الهوية','قد تساعد عدة تفاصيل مجتمعة على التعرف على شخص. هذا خطر محتمل وليس تحديدًا لهوية شخص.','احذف التفاصيل الأكثر تميزًا أو عمّمها.']},count:1});
 }
 spans.sort((a,b)=>a.start-b.start||b.end-a.end);
 const accepted=[];for(const span of spans)if(!accepted.some(s=>span.start<s.end&&span.end>s.start))accepted.push(span);
 let redacted=text;for(const s of accepted.sort((a,b)=>b.start-a.start)){const ph=maskForSuggestion(s);redacted=redacted.slice(0,s.start)+ph+redacted.slice(s.end);}
 const deduction=Math.min(100,findings.reduce((n,f)=>n+f.def.weight*Math.min(f.count,2),0));
 return {score:100-deduction,deduction,findings,revised:rewriteNaturally(redacted,findings),original:text};
}
// Targeted masking keeps the player's writing intact where possible.
// Masking is risk reduction, not anonymization: retained ID digits may still identify someone.
function maskForSuggestion(span){
 const def=span.def, value=span.value||'';
 if(def.id==='fullName')return value.trim().split(/\s+/)[0];
 if(def.id==='id'){
   const match=value.match(/[\d٠-٩]{6,}/u);
   if(match)return value.replace(match[0],match[0].slice(0,4)+'*'.repeat(match[0].length-4));
 }
 if(def.id==='credentials')return language==='ar'?'[تم حذف بيانات الدخول]':'[CREDENTIAL REMOVED]';
 return language==='ar'?(def.arPlaceholder||def.placeholder):def.placeholder;
}
function rewriteNaturally(redacted,findings){
 const ar=/[\u0600-\u06ff]/.test(redacted),text=redacted.trim();
 if(!findings.length)return text;
 // Keep the user's task and tone. Do not replace the whole prompt with a canned message.
 const hasTask=/(?:\b(?:draft|write|compose|help me write)\b|صياغة|اكتب|كتابة)/i.test(text);
 // General-purpose, conservative rewrite: retain the user's task, remove identifier-only sentences,
 // and clean placeholder clutter. Never invent a new purpose or claim semantic equivalence.
 const sentences=text.split(/(?<=[.!?؟])\s+|\n+/).map(x=>x.trim()).filter(Boolean);
 const taskPattern=/(?:\b(?:please|help|summari[sz]e|draft|write|explain|review|analy[sz]e|translate|suggest|compare|prepare|create|improve)\b|(?:يرجى|ساعدني|لخص|تلخيص|اكتب|اشرح|راجع|حلل|ترجم|اقترح|صغ))/i;
 const kept=sentences.filter(s=>taskPattern.test(s)||!/^\s*(?:my email|my phone|my address|my account|بريدي|عنواني)/i.test(s));
 let result=(kept.length?kept:sentences).join(' ')
   .replace(/\b(?:my\s+)?(?:password|pin|passcode|login code|verification code)\s*(?:is|was|:|=)\s*\[CREDENTIAL REMOVED\]\s*[!.,;]?/gi,'')
   .replace(/(?:كلمة\s*المرور|رمز\s*الدخول|رمز\s*التحقق)\s*(?:هي|هو|:)?\s*\[تم حذف بيانات الدخول\]\s*[!.,،؛]?/giu,'')
   .replace(/\b(?:my|the)\s*\[CREDENTIAL REMOVED\]\s*[!.,;]?/gi,'')
   .replace(/(?:\b(?:my email is|my phone number is|account number is)\s*\[(?:EMAIL|PHONE|ACCOUNT NUMBER)\]\s*[,;.]?\s*)/gi,'')
   .replace(/\bcomplaint from\s*\[PERSON\]/gi,'complaint from a student').replace(/\bmessage from\s*\[PERSON\]/gi,'message from a person').replace(/(?:\b(?:named|name:)\s*\[PERSON\]\s*[,;]?)/gi,'')
   .replace(/(?:\b(?:contact me at|email me at)\s*\[EMAIL\]\s*[,;.]?)/gi,'').replace(/\bmy\s+\[CREDENTIAL\]/gi,'[REMOVED CREDENTIAL]')
   .replace(/(?:\b(?:the only|only person|rare scholarship)\b)/gi,'a participant')
   .replace(/\s+([,.!?؟])/g,'$1').replace(/\s{2,}/g,' ').replace(/([.!?])\s*[.!?]+/g,'$1').trim();
 // When removing a credential breaks the sentence, preserve the login problem and the question.
 if(findings.some(f=>f.def.id==='credentials') && /(?:incorrect password|sign(?:ing)? in|log(?:ging)? in|access my account|كلمة مرور غير صحيحة|تسجيل الدخول|الدخول إلى حسابي)/i.test(text)){
   return ar?'أواجه مشكلة في تسجيل الدخول إلى حسابي وتظهر رسالة تفيد بأن كلمة المرور غير صحيحة. ما الخطوات الآمنة التي يمكنني اتباعها لاستعادة الوصول؟':"I'm having trouble signing into my account because I keep receiving an incorrect password message. What are the safest steps to recover access?";
 }
 // When a full redaction has removed the meaning, offer an honest, generic task-aware alternative.
 if(result.length<8){return ar?(hasTask?'هل يمكنك مساعدتي في كتابة رسالة واضحة ومهذبة تتناول الموضوع المطلوب دون ذكر الاسم الكامل أو أي معلومات تعريفية غير ضرورية؟':'يرجى توضيح المهمة المطلوبة مع الاحتفاظ بالتفاصيل المفيدة فقط وحذف المعلومات الشخصية غير الضرورية.'):(hasTask?'Could you help me write a clear, professional message about the issue, keeping the relevant facts but leaving out unnecessary identifying details?':'Please help with the original task using only the necessary non-identifying details. Add the relevant issue and desired outcome without personal identifiers.');}
 return result;
}
function item(parent,text){const li=document.createElement('li');li.textContent=text;parent.appendChild(li)}
function render(result){const t=strings[language],score=result.score;
 $('scannerEmpty').hidden=true;$('scannerReport').hidden=false;$('privacyScore').textContent=score+'%';
 $('riskLevel').textContent=score>=80?t.low:score>=50?t.medium:t.high;
 $('riskLevel').className='scanner-risk-pill '+(score>=80?'risk-low':score>=50?'risk-medium':'risk-high');
 const gauge=$('scoreMeter');gauge.style.setProperty('--gauge-value',score);gauge.style.setProperty('--gauge-color',score>=80?'#42dda8':score>=50?'#ffd17c':'#ff737d');gauge.setAttribute('aria-valuenow',score);
 $('scoreReason').textContent='';$('riskSummary').textContent=result.findings.length?(language==='ar'?`وجدنا ${result.findings.length} من مخاطر الخصوصية المحتملة. راجع التفاصيل أدناه.`:`We found ${result.findings.length} potential privacy ${result.findings.length===1?'risk':'risks'}. Here's what to change.`):t.none;
 const list=$('riskList'),recommendations=$('recommendationList');list.replaceChildren();recommendations.replaceChildren();
 if(result.findings.length){for(const f of result.findings){const content=f.def[language];item(list,`${content[0]} (−${f.def.weight*Math.min(f.count,2)}): ${content[1]}`);item(recommendations,content[2]);}$('riskExplanation').textContent='';}
 else{$('riskExplanation').textContent='';}
 if(result.findings.length)item(recommendations,t.adviceGeneral);$('safeRewrite').textContent=result.revised;
 const showDetails=result.findings.length>0;
 document.querySelectorAll('.scanner-detail-block').forEach(block=>{block.hidden=!showDetails;});
 $('cleanAssessment').hidden=showDetails;$('cleanAssessment').textContent=t.none;
 $('rewriteSection').hidden=!showDetails||result.revised.trim()===result.original.trim();
 $('rewriteNote').textContent=t.rewriteCaution;
 const comparison=$('comparison');comparison.hidden=lastDelta===null;if(lastDelta!==null)comparison.textContent=t.improve(lastDelta);
}
$('analyzePrompt').addEventListener('click',()=>{const text=input.value.trim();if(!text){input.focus();return;}const result=analyze(text);lastDelta=previousScore===null?null:result.score-previousScore;lastResult=result;render(result);previousScore=result.score;sessionStorage.setItem('room2Completed','true');sessionStorage.setItem('room2LastScore',String(result.score));sessionStorage.setItem('room2RiskCategories',JSON.stringify(result.findings.map(f=>f.def[language][0])));});
$('clearPrompt').addEventListener('click',()=>{input.value='';lastResult=null;previousScore=null;lastDelta=null;$('scannerReport').hidden=true;$('scannerEmpty').hidden=false;input.focus();});
$('useSuggestion').addEventListener('click',()=>{if(!lastResult)return;input.value=lastResult.revised;input.focus();});
$('copySuggestion').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(lastResult.revised);}catch{window.alert(strings[language].noCopy);}});
$('langEn').addEventListener('click',()=>{language='en';translate()});$('langAr').addEventListener('click',()=>{language='ar';translate()});translate();
