import React, { createContext, useContext, useState } from 'react'

type Language = 'en' | 'ar'

interface LanguageContextType {
  lang: Language
  setLang: (l: Language) => void
  t: (key: string) => string
  isAr: boolean
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.services': 'Services',
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cta': 'Become Our Client',
    'hero.line1': 'WE CREATE',
    'hero.line2': 'CONTENT',
    'hero.line3': 'PEOPLE',
    'hero.line4': 'REMEMBER',
    'hero.sub': 'We help brands grow through viral content, storytelling, UGC, and social media strategies that drive attention, trust, and sales.',
    'hero.cta1': 'Become Our Client',
    'hero.cta2': 'WhatsApp Us',
    'stats.views': 'Views Generated',
    'stats.brands': 'Brands Scaled',
    'stats.retention': 'Client Retention',
    'services.label': 'WHAT WE DO',
    'services.heading': 'Services Built to Grow Brands',
    'services.sub': 'Every service is engineered for attention, trust, and conversion.',
    'services.s1.title': 'Content Creation',
    'services.s1.desc': 'Cinematic short-form content crafted to stop the scroll, tell your story, and move audiences to act.',
    'services.s2.title': 'UGC Production',
    'services.s2.desc': 'Authentic creator content built to increase trust, engagement, and conversions.',
    'services.s3.title': 'Social Media Growth',
    'services.s3.desc': 'Data-driven strategies that grow your audience, expand your reach, and keep your brand top of mind.',
    'services.s4.title': 'Content Strategy',
    'services.s4.desc': 'A clear, purposeful roadmap that aligns every piece of content with your business goals.',
    'work.label': 'OUR WORK',
    'work.heading': 'Content That Moves People',
    'work.sub': 'Every frame is intentional. Every story is built to convert.',
    'work.storytelling': 'Storytelling',
    'work.storytelling.desc': 'Narrative-driven content that builds emotional connection and brand loyalty.',
    'work.skits': 'Skits',
    'work.skits.desc': 'Entertaining, shareable content that puts your brand in conversations.',
    'work.voxpop': 'Vox Pop',
    'work.voxpop.desc': 'Real people, real reactions — social proof at its most authentic.',
    'about.label': 'ABOUT US',
    'about.heading1': 'WHY HIRE VIRAL REEL?',
    'about.heading2': 'BECAUSE WE DON\'T JUST CREATE CONTENT.',
    'about.heading3': 'WE CREATE STORIES PEOPLE REMEMBER.',
    'about.p1': 'Anyone can shoot a reel.',
    'about.p2': 'But turning a brand into a story that captures attention, builds trust, and drives results takes something different.',
    'about.p3': 'At Viral Reel, we believe that great content starts long before the camera starts recording. It starts with understanding your brand, your audience, and the story that makes you different.',
    'cta.heading': 'READY TO GROW YOUR BRAND?',
    'cta.sub': 'Let\'s create content your audience actually remembers.',
    'cta.btn1': 'Become Our Client',
    'cta.btn2': 'WhatsApp Us',
    'footer.tagline': 'Viral content. Real results.',
    'footer.copy': '© 2025 Viral Reel. All rights reserved.',
  },
  ar: {
    'nav.services': 'خدماتنا',
    'nav.work': 'أعمالنا',
    'nav.about': 'من نحن',
    'nav.contact': 'تواصل معنا',
    'nav.cta': 'ابقى عميلنا',
    'hero.line1': 'نحن نصنع',
    'hero.line2': 'محتوى',
    'hero.line3': 'لا ينسى',
    'hero.line4': 'أبداً',
    'hero.sub': 'نساعد الماركات على النمو من خلال المحتوى الفيروسي والقصص الإبداعية واستراتيجيات وسائل التواصل الاجتماعي التي تجذب الانتباه وتبني الثقة وتحقق المبيعات.',
    'hero.cta1': 'ابقى عميلنا',
    'hero.cta2': 'واتساب',
    'stats.views': 'مشاهدة محققة',
    'stats.brands': 'ماركة كبّرنا نتائجها',
    'stats.retention': 'نسبة الاحتفاظ بالعملاء',
    'services.label': 'ماذا نقدم',
    'services.heading': 'خدمات مصممة لتنمية الماركات',
    'services.sub': 'كل خدمة مصممة للجذب والثقة والتحويل.',
    'services.s1.title': 'إنتاج المحتوى',
    'services.s1.desc': 'محتوى قصير سينمائي مصمم لإيقاف التمرير وسرد قصتك وتحريك الجماهير للتصرف.',
    'services.s2.title': 'إنتاج UGC',
    'services.s2.desc': 'محتوى منشئين أصيل مبني لزيادة الثقة والمشاركة والتحويلات.',
    'services.s3.title': 'نمو وسائل التواصل',
    'services.s3.desc': 'استراتيجيات مدفوعة بالبيانات تنمي جمهورك وتوسع وصولك وتبقي ماركتك في الذاكرة.',
    'services.s4.title': 'استراتيجية المحتوى',
    'services.s4.desc': 'خريطة طريق واضحة وهادفة تضع كل محتوى في خدمة أهداف عملك.',
    'work.label': 'أعمالنا',
    'work.heading': 'محتوى يحرك الناس',
    'work.sub': 'كل إطار مقصود. كل قصة مبنية للتحويل.',
    'work.storytelling': 'القصص',
    'work.storytelling.desc': 'محتوى قائم على السرد يبني ارتباطاً عاطفياً وولاءً للماركة.',
    'work.skits': 'المشاهد',
    'work.skits.desc': 'محتوى ترفيهي قابل للمشاركة يضع ماركتك في المحادثات.',
    'work.voxpop': 'آراء الشارع',
    'work.voxpop.desc': 'أشخاص حقيقيون وردود فعل حقيقية — دليل اجتماعي في أكثر صوره أصالة.',
    'about.label': 'من نحن',
    'about.heading1': 'لماذا تختار فايرل ريل؟',
    'about.heading2': 'لأننا لا نصنع محتوى فحسب.',
    'about.heading3': 'نحن نصنع قصصاً لا ينساها الناس.',
    'about.p1': 'أي شخص يمكنه تصوير ريل.',
    'about.p2': 'لكن تحويل ماركة إلى قصة تجذب الانتباه وتبني الثقة وتحقق نتائج يتطلب شيئاً مختلفاً.',
    'about.p3': 'في فايرل ريل، نؤمن بأن المحتوى الرائع يبدأ قبل أن يبدأ التصوير. يبدأ بفهم ماركتك وجمهورك والقصة التي تجعلك مختلفاً.',
    'cta.heading': 'هل أنت مستعد لتنمية ماركتك؟',
    'cta.sub': 'لنصنع معاً محتوى يتذكره جمهورك.',
    'cta.btn1': 'ابقى عميلنا',
    'cta.btn2': 'واتساب',
    'footer.tagline': 'محتوى فيروسي. نتائج حقيقية.',
    'footer.copy': '© 2025 فايرل ريل. جميع الحقوق محفوظة.',
  },
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (k) => k,
  isAr: false,
})

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('en')

  const setLang = (l: Language) => {
    setLangState(l)
    document.documentElement.lang = l
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
  }

  const t = (key: string) => translations[lang][key] ?? key

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isAr: lang === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLang = () => useContext(LanguageContext)
