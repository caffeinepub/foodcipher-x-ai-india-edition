export type Language =
  | 'hindi'
  | 'english'
  | 'urdu'
  | 'bengali'
  | 'tamil'
  | 'telugu'
  | 'marathi'
  | 'gujarati'
  | 'punjabi'
  | 'kannada'
  | 'malayalam'
  | 'odia'
  | 'assamese'
  | 'sanskrit'
  | 'konkani'
  | 'manipuri'
  | 'nepali'
  | 'bodo'
  | 'santhali'
  | 'maithili'
  | 'dogri'
  | 'kashmiri';

export const languageNames: Record<Language, string> = {
  hindi: 'हिन्दी',
  english: 'English',
  urdu: 'اردو',
  bengali: 'বাংলা',
  tamil: 'தமிழ்',
  telugu: 'తెలుగు',
  marathi: 'मराठी',
  gujarati: 'ગુજરાતી',
  punjabi: 'ਪੰਜਾਬੀ',
  kannada: 'ಕನ್ನಡ',
  malayalam: 'മലയാളം',
  odia: 'ଓଡ଼ିଆ',
  assamese: 'অসমীয়া',
  sanskrit: 'संस्कृतम्',
  konkani: 'कोंकणी',
  manipuri: 'মৈতৈলোন্',
  nepali: 'नेपाली',
  bodo: 'बड़ो',
  santhali: 'ᱥᱟᱱᱛᱟᱲᱤ',
  maithili: 'मैथिली',
  dogri: 'डोगरी',
  kashmiri: 'کٲشُر',
};

type TranslationKeys = {
  appName: string;
  home: string;
  education: string;
  heatMap: string;
  helplines: string;
  healthProfile: string;
  scanNow: string;
  adulterationScanner: string;
  ingredientScanner: string;
  licenseScanner: string;
  junkFoodScanner: string;
  organicScanner: string;
  packagingScanner: string;
  safe: string;
  moderate: string;
  dangerous: string;
  contaminationLevel: string;
  riskLevel: string;
  healthScore: string;
  startScanning: string;
  stopScanning: string;
  capturePhoto: string;
  uploadImage: string;
  analyzing: string;
  results: string;
  shortTermRisks: string;
  longTermRisks: string;
  harmfulIngredient: string;
  ingredients: string;
  licenseNumber: string;
  valid: string;
  invalid: string;
  expired: string;
  duplicate: string;
  excessSugar: string;
  excessSalt: string;
  transFats: string;
  safeForDailyUse: string;
  yes: string;
  no: string;
  organicCertified: string;
  organicBenefits: string;
  packageDamage: string;
  expiryDate: string;
  tamperedSeal: string;
  age: string;
  weight: string;
  healthConditions: string;
  saveProfile: string;
  personalizedWarnings: string;
  diseaseRiskPrediction: string;
  dailyConsumptionWarning: string;
  foodSafetyHelpline: string;
  consumerHelpline: string;
  ambulance: string;
  emergency: string;
  callNow: string;
  region: string;
  reportProduct: string;
  submit: string;
  dailyTip: string;
  takeQuiz: string;
  didYouKnow: string;
  score: string;
  next: string;
  previous: string;
  finish: string;
  selectLanguage: string;
  darkMode: string;
  accessibilityMode: string;
  builtWithLove: string;
  switchCamera: string;
  clearResults: string;
  loading: string;
  error: string;
  cameraNotSupported: string;
  permissionDenied: string;
  retry: string;
};

const englishTranslations: TranslationKeys = {
  appName: 'FoodCipher X AI',
  home: 'Home',
  education: 'Education',
  heatMap: 'Safety Map',
  helplines: 'Helplines',
  healthProfile: 'Health Profile',
  scanNow: 'Scan Now',
  adulterationScanner: 'Adulteration Scanner',
  ingredientScanner: 'Ingredient Scanner',
  licenseScanner: 'License Scanner',
  junkFoodScanner: 'Junk Food Scanner',
  organicScanner: 'Organic Scanner',
  packagingScanner: 'Packaging Scanner',
  safe: 'Safe',
  moderate: 'Moderate',
  dangerous: 'Dangerous',
  contaminationLevel: 'Contamination Level',
  riskLevel: 'Risk Level',
  healthScore: 'Health Score',
  startScanning: 'Start Scanning',
  stopScanning: 'Stop Scanning',
  capturePhoto: 'Capture Photo',
  uploadImage: 'Upload Image',
  analyzing: 'Analyzing...',
  results: 'Results',
  shortTermRisks: 'Short-term Risks',
  longTermRisks: 'Long-term Risks',
  harmfulIngredient: 'Most Harmful Ingredient',
  ingredients: 'Ingredients',
  licenseNumber: 'License Number',
  valid: 'Valid',
  invalid: 'Invalid',
  expired: 'Expired',
  duplicate: 'Duplicate',
  excessSugar: 'Excess Sugar',
  excessSalt: 'Excess Salt',
  transFats: 'Trans Fats',
  safeForDailyUse: 'Safe for Daily Use',
  yes: 'Yes',
  no: 'No',
  organicCertified: 'Organic Certified',
  organicBenefits: 'Organic Benefits',
  packageDamage: 'Package Damage',
  expiryDate: 'Expiry Date',
  tamperedSeal: 'Tampered Seal',
  age: 'Age',
  weight: 'Weight (kg)',
  healthConditions: 'Health Conditions',
  saveProfile: 'Save Profile',
  personalizedWarnings: 'Personalized Warnings',
  diseaseRiskPrediction: 'Disease Risk Prediction',
  dailyConsumptionWarning: 'Daily Consumption Warning',
  foodSafetyHelpline: 'Food Safety Helpline',
  consumerHelpline: 'Consumer Helpline',
  ambulance: 'Ambulance',
  emergency: 'Emergency',
  callNow: 'Call Now',
  region: 'Region',
  reportProduct: 'Report Product',
  submit: 'Submit',
  dailyTip: 'Daily Food Safety Tip',
  takeQuiz: 'Take Quiz',
  didYouKnow: 'Did You Know?',
  score: 'Score',
  next: 'Next',
  previous: 'Previous',
  finish: 'Finish',
  selectLanguage: 'Select Language',
  darkMode: 'Dark Mode',
  accessibilityMode: 'Accessibility Mode',
  builtWithLove: 'Built with love using',
  switchCamera: 'Switch Camera',
  clearResults: 'Clear Results',
  loading: 'Loading...',
  error: 'Error',
  cameraNotSupported: 'Camera not supported',
  permissionDenied: 'Camera permission denied',
  retry: 'Retry',
};

export const translations: Record<Language, TranslationKeys> = {
  english: englishTranslations,
  hindi: {
    appName: 'फूडसाइफर X AI',
    home: 'होम',
    education: 'शिक्षा',
    heatMap: 'सुरक्षा मानचित्र',
    helplines: 'हेल्पलाइन',
    healthProfile: 'स्वास्थ्य प्रोफ़ाइल',
    scanNow: 'अभी स्कैन करें',
    adulterationScanner: 'मिलावट स्कैनर',
    ingredientScanner: 'सामग्री स्कैनर',
    licenseScanner: 'लाइसेंस स्कैनर',
    junkFoodScanner: 'जंक फूड स्कैनर',
    organicScanner: 'ऑर्गेनिक स्कैनर',
    packagingScanner: 'पैकेजिंग स्कैनर',
    safe: 'सुरक्षित',
    moderate: 'मध्यम',
    dangerous: 'खतरनाक',
    contaminationLevel: 'संदूषण स्तर',
    riskLevel: 'जोखिम स्तर',
    healthScore: 'स्वास्थ्य स्कोर',
    startScanning: 'स्कैनिंग शुरू करें',
    stopScanning: 'स्कैनिंग बंद करें',
    capturePhoto: 'फोटो लें',
    uploadImage: 'छवि अपलोड करें',
    analyzing: 'विश्लेषण कर रहे हैं...',
    results: 'परिणाम',
    shortTermRisks: 'अल्पकालिक जोखिम',
    longTermRisks: 'दीर्घकालिक जोखिम',
    harmfulIngredient: 'सबसे हानिकारक सामग्री',
    ingredients: 'सामग्री',
    licenseNumber: 'लाइसेंस नंबर',
    valid: 'वैध',
    invalid: 'अवैध',
    expired: 'समाप्त',
    duplicate: 'डुप्लिकेट',
    excessSugar: 'अधिक चीनी',
    excessSalt: 'अधिक नमक',
    transFats: 'ट्रांस फैट',
    safeForDailyUse: 'दैनिक उपयोग के लिए सुरक्षित',
    yes: 'हाँ',
    no: 'नहीं',
    organicCertified: 'ऑर्गेनिक प्रमाणित',
    organicBenefits: 'ऑर्गेनिक लाभ',
    packageDamage: 'पैकेज क्षति',
    expiryDate: 'समाप्ति तिथि',
    tamperedSeal: 'छेड़छाड़ की गई सील',
    age: 'आयु',
    weight: 'वजन (किलो)',
    healthConditions: 'स्वास्थ्य स्थितियाँ',
    saveProfile: 'प्रोफ़ाइल सहेजें',
    personalizedWarnings: 'व्यक्तिगत चेतावनियाँ',
    diseaseRiskPrediction: 'रोग जोखिम पूर्वानुमान',
    dailyConsumptionWarning: 'दैनिक उपभोग चेतावनी',
    foodSafetyHelpline: 'खाद्य सुरक्षा हेल्पलाइन',
    consumerHelpline: 'उपभोक्ता हेल्पलाइन',
    ambulance: 'एम्बुलेंस',
    emergency: 'आपातकाल',
    callNow: 'अभी कॉल करें',
    region: 'क्षेत्र',
    reportProduct: 'उत्पाद रिपोर्ट करें',
    submit: 'जमा करें',
    dailyTip: 'दैनिक खाद्य सुरक्षा टिप',
    takeQuiz: 'क्विज़ लें',
    didYouKnow: 'क्या आप जानते हैं?',
    score: 'स्कोर',
    next: 'अगला',
    previous: 'पिछला',
    finish: 'समाप्त',
    selectLanguage: 'भाषा चुनें',
    darkMode: 'डार्क मोड',
    accessibilityMode: 'सुगम्यता मोड',
    builtWithLove: 'प्यार से बनाया गया',
    switchCamera: 'कैमरा बदलें',
    clearResults: 'परिणाम साफ़ करें',
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    cameraNotSupported: 'कैमरा समर्थित नहीं है',
    permissionDenied: 'कैमरा अनुमति अस्वीकृत',
    retry: 'पुनः प्रयास करें',
  },
  urdu: {
    appName: 'فوڈ سائفر X AI',
    home: 'ہوم',
    education: 'تعلیم',
    heatMap: 'حفاظتی نقشہ',
    helplines: 'ہیلپ لائنز',
    healthProfile: 'صحت کی پروفائل',
    scanNow: 'اسکین کریں',
    adulterationScanner: 'ملاوٹ اسکینر',
    ingredientScanner: 'اجزاء اسکینر',
    licenseScanner: 'لائسنس اسکینر',
    junkFoodScanner: 'جنک فوڈ اسکینر',
    organicScanner: 'نامیاتی اسکینر',
    packagingScanner: 'پیکیجنگ اسکینر',
    safe: 'محفوظ',
    moderate: 'اعتدال پسند',
    dangerous: 'خطرناک',
    contaminationLevel: 'آلودگی کی سطح',
    riskLevel: 'خطرے کی سطح',
    healthScore: 'صحت کا سکور',
    startScanning: 'اسکیننگ شروع کریں',
    stopScanning: 'اسکیننگ بند کریں',
    capturePhoto: 'تصویر لیں',
    uploadImage: 'تصویر اپ لوڈ کریں',
    analyzing: 'تجزیہ کر رہے ہیں...',
    results: 'نتائج',
    shortTermRisks: 'قلیل مدتی خطرات',
    longTermRisks: 'طویل مدتی خطرات',
    harmfulIngredient: 'سب سے نقصان دہ جزو',
    ingredients: 'اجزاء',
    licenseNumber: 'لائسنس نمبر',
    valid: 'درست',
    invalid: 'غلط',
    expired: 'ختم',
    duplicate: 'نقل',
    excessSugar: 'زیادہ چینی',
    excessSalt: 'زیادہ نمک',
    transFats: 'ٹرانس چربی',
    safeForDailyUse: 'روزانہ استعمال کے لیے محفوظ',
    yes: 'ہاں',
    no: 'نہیں',
    organicCertified: 'نامیاتی تصدیق شدہ',
    organicBenefits: 'نامیاتی فوائد',
    packageDamage: 'پیکیج کو نقصان',
    expiryDate: 'ختم ہونے کی تاریخ',
    tamperedSeal: 'چھیڑ چھاڑ شدہ مہر',
    age: 'عمر',
    weight: 'وزن (کلو)',
    healthConditions: 'صحت کی حالتیں',
    saveProfile: 'پروفائل محفوظ کریں',
    personalizedWarnings: 'ذاتی انتباہات',
    diseaseRiskPrediction: 'بیماری کے خطرے کی پیش گوئی',
    dailyConsumptionWarning: 'روزانہ استعمال کی انتباہ',
    foodSafetyHelpline: 'فوڈ سیفٹی ہیلپ لائن',
    consumerHelpline: 'صارف ہیلپ لائن',
    ambulance: 'ایمبولینس',
    emergency: 'ایمرجنسی',
    callNow: 'ابھی کال کریں',
    region: 'علاقہ',
    reportProduct: 'پروڈکٹ کی رپورٹ کریں',
    submit: 'جمع کرائیں',
    dailyTip: 'روزانہ فوڈ سیفٹی ٹپ',
    takeQuiz: 'کوئز لیں',
    didYouKnow: 'کیا آپ جانتے ہیں؟',
    score: 'سکور',
    next: 'اگلا',
    previous: 'پچھلا',
    finish: 'ختم',
    selectLanguage: 'زبان منتخب کریں',
    darkMode: 'ڈارک موڈ',
    accessibilityMode: 'رسائی موڈ',
    builtWithLove: 'محبت سے بنایا گیا',
    switchCamera: 'کیمرہ تبدیل کریں',
    clearResults: 'نتائج صاف کریں',
    loading: 'لوڈ ہو رہا ہے...',
    error: 'خرابی',
    cameraNotSupported: 'کیمرہ تعاون یافتہ نہیں',
    permissionDenied: 'کیمرہ کی اجازت مسترد',
    retry: 'دوبارہ کوشش کریں',
  },
  // For brevity, other languages use English as base with localized app name
  bengali: { ...englishTranslations, appName: 'ফুডসাইফার X AI' },
  tamil: { ...englishTranslations, appName: 'ஃபுட்சைஃபர் X AI' },
  telugu: { ...englishTranslations, appName: 'ఫుడ్‌సైఫర్ X AI' },
  marathi: { ...englishTranslations, appName: 'फूडसायफर X AI' },
  gujarati: { ...englishTranslations, appName: 'ફૂડસાયફર X AI' },
  punjabi: { ...englishTranslations, appName: 'ਫੂਡਸਾਈਫਰ X AI' },
  kannada: { ...englishTranslations, appName: 'ಫುಡ್‌ಸೈಫರ್ X AI' },
  malayalam: { ...englishTranslations, appName: 'ഫുഡ്സൈഫർ X AI' },
  odia: { ...englishTranslations, appName: 'ଫୁଡ୍‌ସାଇଫର୍ X AI' },
  assamese: { ...englishTranslations, appName: 'ফুডচাইফাৰ X AI' },
  sanskrit: { ...englishTranslations, appName: 'फूडसाइफर X AI' },
  konkani: { ...englishTranslations, appName: 'फूडसायफर X AI' },
  manipuri: { ...englishTranslations, appName: 'ফুডসাইফর X AI' },
  nepali: { ...englishTranslations, appName: 'फूडसाइफर X AI' },
  bodo: { ...englishTranslations, appName: 'फुडसाइफर X AI' },
  santhali: { ...englishTranslations, appName: 'FoodCipher X AI' },
  maithili: { ...englishTranslations, appName: 'फूडसाइफर X AI' },
  dogri: { ...englishTranslations, appName: 'फूडसाइफर X AI' },
  kashmiri: { ...englishTranslations, appName: 'فوڈ سائفر X AI' },
};
