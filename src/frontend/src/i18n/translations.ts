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
  vegetarianScanner: string;
  certificationDecoder: string;
  veganScanner: string;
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
  'textReport.title': string;
  'textReport.description': string;
  'textReport.formTitle': string;
  'textReport.formDescription': string;
  'textReport.productName': string;
  'textReport.productNamePlaceholder': string;
  'textReport.adulterantDescription': string;
  'textReport.adulterantDescriptionPlaceholder': string;
  'textReport.visualAppearance': string;
  'textReport.visualAppearancePlaceholder': string;
  'textReport.problemExplanation': string;
  'textReport.problemExplanationPlaceholder': string;
  'textReport.location': string;
  'textReport.locationPlaceholder': string;
  'textReport.submit': string;
  'textReport.success': string;
  'textReport.reportWithoutCamera': string;
  'vegetarianScanner.title': string;
  'vegetarianScanner.description': string;
  'vegetarianScanner.scanning': string;
  'vegetarianScanner.results': string;
  'vegetarianScanner.isVegetarian': string;
  'vegetarianScanner.notVegetarian': string;
  'vegetarianScanner.certificationDetected': string;
  'vegetarianScanner.hiddenIngredients': string;
  'vegetarianScanner.confidenceScore': string;
  'vegetarianScanner.noHiddenIngredients': string;
  'certificationDecoder.title': string;
  'certificationDecoder.description': string;
  'certificationDecoder.scanning': string;
  'certificationDecoder.marksDetected': string;
  'certificationDecoder.authority': string;
  'certificationDecoder.meaning': string;
  'certificationDecoder.standards': string;
  'certificationDecoder.certified': string;
  'certificationDecoder.noMarksDetected': string;
  'veganScanner.title': string;
  'veganScanner.description': string;
  'veganScanner.scanning': string;
  'veganScanner.results': string;
  'veganScanner.isVegan': string;
  'veganScanner.notVegan': string;
  'veganScanner.certificationDetected': string;
  'veganScanner.animalIngredients': string;
  'veganScanner.alternatives': string;
  'veganScanner.source': string;
  'veganScanner.noAnimalProducts': string;
  'veganScanner.containsAnimalProducts': string;
  'veganScanner.fullyVegan': string;
  'chatbot.title': string;
  'chatbot.description': string;
  'chatbot.inputPlaceholder': string;
  'chatbot.sendButton': string;
  'chatbot.emptyState': string;
  'chatbot.loading': string;
  'chatbot.error': string;
  'chatbot.loginRequired': string;
  'chatbot.cardDescription': string;
  'layout.askAI': string;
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
  vegetarianScanner: 'Vegetarian Scanner',
  certificationDecoder: 'Certification Decoder',
  veganScanner: 'Vegan Scanner',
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
  'textReport.title': 'Report Adulterant',
  'textReport.description': 'Describe the adulterant without using a camera',
  'textReport.formTitle': 'Adulterant Report Form',
  'textReport.formDescription': 'Help us identify food safety issues in your area',
  'textReport.productName': 'Product Name',
  'textReport.productNamePlaceholder': 'e.g., Milk, Rice, Spices',
  'textReport.adulterantDescription': 'Adulterant Description',
  'textReport.adulterantDescriptionPlaceholder': 'Describe what you suspect is adulterated',
  'textReport.visualAppearance': 'Visual Appearance',
  'textReport.visualAppearancePlaceholder': 'Describe how it looks (color, texture, etc.)',
  'textReport.problemExplanation': 'Problem Explanation',
  'textReport.problemExplanationPlaceholder': 'Explain what seems wrong with the product',
  'textReport.location': 'Location',
  'textReport.locationPlaceholder': 'City or area where you found this product',
  'textReport.submit': 'Submit Report',
  'textReport.success': 'Report submitted successfully!',
  'textReport.reportWithoutCamera': 'Report Without Camera',
  'vegetarianScanner.title': 'Vegetarian Scanner',
  'vegetarianScanner.description': 'Detect hidden non-vegetarian ingredients',
  'vegetarianScanner.scanning': 'Scanning for vegetarian compliance...',
  'vegetarianScanner.results': 'Vegetarian Scan Results',
  'vegetarianScanner.isVegetarian': 'Vegetarian',
  'vegetarianScanner.notVegetarian': 'Contains Non-Vegetarian Ingredients',
  'vegetarianScanner.certificationDetected': 'Vegetarian Certification Detected',
  'vegetarianScanner.hiddenIngredients': 'Hidden Non-Vegetarian Ingredients',
  'vegetarianScanner.confidenceScore': 'Confidence Score',
  'vegetarianScanner.noHiddenIngredients': 'No hidden non-vegetarian ingredients detected',
  'certificationDecoder.title': 'Certification Decoder',
  'certificationDecoder.description': 'Identify and decode certification marks on products',
  'certificationDecoder.scanning': 'Scanning for certification marks...',
  'certificationDecoder.marksDetected': 'Certification Marks Detected',
  'certificationDecoder.authority': 'Issuing Authority',
  'certificationDecoder.meaning': 'Meaning',
  'certificationDecoder.standards': 'Compliance Standards',
  'certificationDecoder.certified': 'Certified',
  'certificationDecoder.noMarksDetected': 'No certification marks detected',
  'veganScanner.title': 'Vegan Scanner',
  'veganScanner.description': 'Detect all animal-derived ingredients',
  'veganScanner.scanning': 'Scanning for vegan compliance...',
  'veganScanner.results': 'Vegan Scan Results',
  'veganScanner.isVegan': 'Vegan',
  'veganScanner.notVegan': 'Contains Animal Products',
  'veganScanner.certificationDetected': 'Vegan Certification Detected',
  'veganScanner.animalIngredients': 'Animal-Derived Ingredients',
  'veganScanner.alternatives': 'Vegan Alternatives',
  'veganScanner.source': 'Source',
  'veganScanner.noAnimalProducts': 'No animal-derived ingredients detected',
  'veganScanner.containsAnimalProducts': 'Contains animal-derived ingredients',
  'veganScanner.fullyVegan': 'Fully vegan product',
  'chatbot.title': 'Ask AI About Food Safety',
  'chatbot.description': 'Get instant answers about E-codes, ingredients, and food safety',
  'chatbot.inputPlaceholder': 'Ask about E-codes, ingredients, or food safety...',
  'chatbot.sendButton': 'Send',
  'chatbot.emptyState': 'Start a conversation by asking a question about food safety',
  'chatbot.loading': 'AI is thinking...',
  'chatbot.error': 'Failed to send message. Please try again.',
  'chatbot.loginRequired': 'Login Required',
  'chatbot.cardDescription': 'Ask about E-codes, ingredients, FSSAI regulations, and food safety topics',
  'layout.askAI': 'Ask AI',
};

const hindiTranslations: TranslationKeys = {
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
  organicScanner: 'जैविक स्कैनर',
  packagingScanner: 'पैकेजिंग स्कैनर',
  vegetarianScanner: 'शाकाहारी स्कैनर',
  certificationDecoder: 'प्रमाणन डिकोडर',
  veganScanner: 'वीगन स्कैनर',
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
  organicCertified: 'जैविक प्रमाणित',
  organicBenefits: 'जैविक लाभ',
  packageDamage: 'पैकेज क्षति',
  expiryDate: 'समाप्ति तिथि',
  tamperedSeal: 'छेड़छाड़ की गई सील',
  age: 'आयु',
  weight: 'वजन (किलो)',
  healthConditions: 'स्वास्थ्य स्थितियाँ',
  saveProfile: 'प्रोफ़ाइल सहेजें',
  personalizedWarnings: 'व्यक्तिगत चेतावनियाँ',
  diseaseRiskPrediction: 'रोग जोखिम भविष्यवाणी',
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
  'textReport.title': 'मिलावट की रिपोर्ट करें',
  'textReport.description': 'कैमरे का उपयोग किए बिना मिलावट का वर्णन करें',
  'textReport.formTitle': 'मिलावट रिपोर्ट फॉर्म',
  'textReport.formDescription': 'अपने क्षेत्र में खाद्य सुरक्षा मुद्दों की पहचान करने में हमारी मदद करें',
  'textReport.productName': 'उत्पाद का नाम',
  'textReport.productNamePlaceholder': 'उदा., दूध, चावल, मसाले',
  'textReport.adulterantDescription': 'मिलावट का विवरण',
  'textReport.adulterantDescriptionPlaceholder': 'वर्णन करें कि आपको क्या मिलावटी लगता है',
  'textReport.visualAppearance': 'दृश्य उपस्थिति',
  'textReport.visualAppearancePlaceholder': 'वर्णन करें कि यह कैसा दिखता है (रंग, बनावट, आदि)',
  'textReport.problemExplanation': 'समस्या की व्याख्या',
  'textReport.problemExplanationPlaceholder': 'समझाएं कि उत्पाद में क्या गलत लगता है',
  'textReport.location': 'स्थान',
  'textReport.locationPlaceholder': 'शहर या क्षेत्र जहाँ आपने यह उत्पाद पाया',
  'textReport.submit': 'रिपोर्ट जमा करें',
  'textReport.success': 'रिपोर्ट सफलतापूर्वक जमा की गई!',
  'textReport.reportWithoutCamera': 'कैमरे के बिना रिपोर्ट करें',
  'vegetarianScanner.title': 'शाकाहारी स्कैनर',
  'vegetarianScanner.description': 'छिपे हुए मांसाहारी सामग्री का पता लगाएं',
  'vegetarianScanner.scanning': 'शाकाहारी अनुपालन के लिए स्कैन कर रहे हैं...',
  'vegetarianScanner.results': 'शाकाहारी स्कैन परिणाम',
  'vegetarianScanner.isVegetarian': 'शाकाहारी',
  'vegetarianScanner.notVegetarian': 'मांसाहारी सामग्री शामिल है',
  'vegetarianScanner.certificationDetected': 'शाकाहारी प्रमाणन का पता चला',
  'vegetarianScanner.hiddenIngredients': 'छिपे हुए मांसाहारी सामग्री',
  'vegetarianScanner.confidenceScore': 'विश्वास स्कोर',
  'vegetarianScanner.noHiddenIngredients': 'कोई छिपी हुई मांसाहारी सामग्री नहीं मिली',
  'certificationDecoder.title': 'प्रमाणन डिकोडर',
  'certificationDecoder.description': 'उत्पादों पर प्रमाणन चिह्नों की पहचान और डिकोड करें',
  'certificationDecoder.scanning': 'प्रमाणन चिह्नों के लिए स्कैन कर रहे हैं...',
  'certificationDecoder.marksDetected': 'प्रमाणन चिह्न का पता चला',
  'certificationDecoder.authority': 'जारी करने वाला प्राधिकरण',
  'certificationDecoder.meaning': 'अर्थ',
  'certificationDecoder.standards': 'अनुपालन मानक',
  'certificationDecoder.certified': 'प्रमाणित',
  'certificationDecoder.noMarksDetected': 'कोई प्रमाणन चिह्न नहीं मिला',
  'veganScanner.title': 'वीगन स्कैनर',
  'veganScanner.description': 'सभी पशु-व्युत्पन्न सामग्री का पता लगाएं',
  'veganScanner.scanning': 'वीगन अनुपालन के लिए स्कैन कर रहे हैं...',
  'veganScanner.results': 'वीगन स्कैन परिणाम',
  'veganScanner.isVegan': 'वीगन',
  'veganScanner.notVegan': 'पशु उत्पाद शामिल हैं',
  'veganScanner.certificationDetected': 'वीगन प्रमाणन का पता चला',
  'veganScanner.animalIngredients': 'पशु-व्युत्पन्न सामग्री',
  'veganScanner.alternatives': 'वीगन विकल्प',
  'veganScanner.source': 'स्रोत',
  'veganScanner.noAnimalProducts': 'कोई पशु-व्युत्पन्न सामग्री नहीं मिली',
  'veganScanner.containsAnimalProducts': 'पशु-व्युत्पन्न सामग्री शामिल है',
  'veganScanner.fullyVegan': 'पूर्ण रूप से वीगन उत्पाद',
  'chatbot.title': 'खाद्य सुरक्षा के बारे में AI से पूछें',
  'chatbot.description': 'E-कोड, सामग्री और खाद्य सुरक्षा के बारे में तुरंत उत्तर प्राप्त करें',
  'chatbot.inputPlaceholder': 'E-कोड, सामग्री या खाद्य सुरक्षा के बारे में पूछें...',
  'chatbot.sendButton': 'भेजें',
  'chatbot.emptyState': 'खाद्य सुरक्षा के बारे में प्रश्न पूछकर बातचीत शुरू करें',
  'chatbot.loading': 'AI सोच रहा है...',
  'chatbot.error': 'संदेश भेजने में विफल। कृपया पुनः प्रयास करें।',
  'chatbot.loginRequired': 'लॉगिन आवश्यक',
  'chatbot.cardDescription': 'E-कोड, सामग्री, FSSAI नियम और खाद्य सुरक्षा विषयों के बारे में पूछें',
  'layout.askAI': 'AI से पूछें',
};

const urduTranslations: TranslationKeys = {
  appName: 'فوڈسائفر X AI',
  home: 'ہوم',
  education: 'تعلیم',
  heatMap: 'حفاظتی نقشہ',
  helplines: 'ہیلپ لائنز',
  healthProfile: 'صحت کی پروفائل',
  scanNow: 'ابھی اسکین کریں',
  adulterationScanner: 'ملاوٹ اسکینر',
  ingredientScanner: 'اجزاء اسکینر',
  licenseScanner: 'لائسنس اسکینر',
  junkFoodScanner: 'جنک فوڈ اسکینر',
  organicScanner: 'نامیاتی اسکینر',
  packagingScanner: 'پیکیجنگ اسکینر',
  vegetarianScanner: 'سبزی خور اسکینر',
  certificationDecoder: 'سرٹیفیکیشن ڈیکوڈر',
  veganScanner: 'ویگن اسکینر',
  safe: 'محفوظ',
  moderate: 'اعتدال پسند',
  dangerous: 'خطرناک',
  contaminationLevel: 'آلودگی کی سطح',
  riskLevel: 'خطرے کی سطح',
  healthScore: 'صحت کا اسکور',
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
  submit: 'جمع کریں',
  dailyTip: 'روزانہ فوڈ سیفٹی ٹپ',
  takeQuiz: 'کوئز لیں',
  didYouKnow: 'کیا آپ جانتے ہیں؟',
  score: 'اسکور',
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
  'textReport.title': 'ملاوٹ کی رپورٹ کریں',
  'textReport.description': 'کیمرے کے بغیر ملاوٹ کی وضاحت کریں',
  'textReport.formTitle': 'ملاوٹ رپورٹ فارم',
  'textReport.formDescription': 'اپنے علاقے میں فوڈ سیفٹی کے مسائل کی شناخت میں ہماری مدد کریں',
  'textReport.productName': 'پروڈکٹ کا نام',
  'textReport.productNamePlaceholder': 'مثلاً، دودھ، چاول، مصالحے',
  'textReport.adulterantDescription': 'ملاوٹ کی تفصیل',
  'textReport.adulterantDescriptionPlaceholder': 'بیان کریں کہ آپ کو کیا ملاوٹ لگتی ہے',
  'textReport.visualAppearance': 'بصری ظہور',
  'textReport.visualAppearancePlaceholder': 'بیان کریں کہ یہ کیسا دکھتا ہے (رنگ، ساخت، وغیرہ)',
  'textReport.problemExplanation': 'مسئلے کی وضاحت',
  'textReport.problemExplanationPlaceholder': 'وضاحت کریں کہ پروڈکٹ میں کیا غلط لگتا ہے',
  'textReport.location': 'مقام',
  'textReport.locationPlaceholder': 'شہر یا علاقہ جہاں آپ نے یہ پروڈکٹ پایا',
  'textReport.submit': 'رپورٹ جمع کریں',
  'textReport.success': 'رپورٹ کامیابی سے جمع ہو گئی!',
  'textReport.reportWithoutCamera': 'کیمرے کے بغیر رپورٹ کریں',
  'vegetarianScanner.title': 'سبزی خور اسکینر',
  'vegetarianScanner.description': 'چھپے ہوئے غیر سبزی خور اجزاء کا پتہ لگائیں',
  'vegetarianScanner.scanning': 'سبزی خور تعمیل کے لیے اسکین کر رہے ہیں...',
  'vegetarianScanner.results': 'سبزی خور اسکین کے نتائج',
  'vegetarianScanner.isVegetarian': 'سبزی خور',
  'vegetarianScanner.notVegetarian': 'غیر سبزی خور اجزاء شامل ہیں',
  'vegetarianScanner.certificationDetected': 'سبزی خور سرٹیفیکیشن کا پتہ چلا',
  'vegetarianScanner.hiddenIngredients': 'چھپے ہوئے غیر سبزی خور اجزاء',
  'vegetarianScanner.confidenceScore': 'اعتماد کا اسکور',
  'vegetarianScanner.noHiddenIngredients': 'کوئی چھپے ہوئے غیر سبزی خور اجزاء نہیں ملے',
  'certificationDecoder.title': 'سرٹیفیکیشن ڈیکوڈر',
  'certificationDecoder.description': 'پروڈکٹس پر سرٹیفیکیشن نشانات کی شناخت اور ڈیکوڈ کریں',
  'certificationDecoder.scanning': 'سرٹیفیکیشن نشانات کے لیے اسکین کر رہے ہیں...',
  'certificationDecoder.marksDetected': 'سرٹیفیکیشن نشانات کا پتہ چلا',
  'certificationDecoder.authority': 'جاری کرنے والی اتھارٹی',
  'certificationDecoder.meaning': 'معنی',
  'certificationDecoder.standards': 'تعمیل کے معیارات',
  'certificationDecoder.certified': 'تصدیق شدہ',
  'certificationDecoder.noMarksDetected': 'کوئی سرٹیفیکیشن نشانات نہیں ملے',
  'veganScanner.title': 'ویگن اسکینر',
  'veganScanner.description': 'تمام جانوروں سے ماخوذ اجزاء کا پتہ لگائیں',
  'veganScanner.scanning': 'ویگن تعمیل کے لیے اسکین کر رہے ہیں...',
  'veganScanner.results': 'ویگن اسکین کے نتائج',
  'veganScanner.isVegan': 'ویگن',
  'veganScanner.notVegan': 'جانوروں کی مصنوعات شامل ہیں',
  'veganScanner.certificationDetected': 'ویگن سرٹیفیکیشن کا پتہ چلا',
  'veganScanner.animalIngredients': 'جانوروں سے ماخوذ اجزاء',
  'veganScanner.alternatives': 'ویگن متبادل',
  'veganScanner.source': 'ذریعہ',
  'veganScanner.noAnimalProducts': 'کوئی جانوروں سے ماخوذ اجزاء نہیں ملے',
  'veganScanner.containsAnimalProducts': 'جانوروں سے ماخوذ اجزاء شامل ہیں',
  'veganScanner.fullyVegan': 'مکمل طور پر ویگن پروڈکٹ',
  'chatbot.title': 'فوڈ سیفٹی کے بارے میں AI سے پوچھیں',
  'chatbot.description': 'E-کوڈز، اجزاء اور فوڈ سیفٹی کے بارے میں فوری جوابات حاصل کریں',
  'chatbot.inputPlaceholder': 'E-کوڈز، اجزاء یا فوڈ سیفٹی کے بارے میں پوچھیں...',
  'chatbot.sendButton': 'بھیجیں',
  'chatbot.emptyState': 'فوڈ سیفٹی کے بارے میں سوال پوچھ کر بات چیت شروع کریں',
  'chatbot.loading': 'AI سوچ رہا ہے...',
  'chatbot.error': 'پیغام بھیجنے میں ناکام۔ براہ کرم دوبارہ کوشش کریں۔',
  'chatbot.loginRequired': 'لاگ ان ضروری ہے',
  'chatbot.cardDescription': 'E-کوڈز، اجزاء، FSSAI ضوابط اور فوڈ سیفٹی کے موضوعات کے بارے میں پوچھیں',
  'layout.askAI': 'AI سے پوچھیں',
};

// Placeholder translations for other languages (using English as fallback)
const createPlaceholderTranslations = (languageName: string): TranslationKeys => ({
  ...englishTranslations,
  // Keep language-specific values where appropriate
});

export const translations: Record<Language, TranslationKeys> = {
  english: englishTranslations,
  hindi: hindiTranslations,
  urdu: urduTranslations,
  bengali: createPlaceholderTranslations('Bengali'),
  tamil: createPlaceholderTranslations('Tamil'),
  telugu: createPlaceholderTranslations('Telugu'),
  marathi: createPlaceholderTranslations('Marathi'),
  gujarati: createPlaceholderTranslations('Gujarati'),
  punjabi: createPlaceholderTranslations('Punjabi'),
  kannada: createPlaceholderTranslations('Kannada'),
  malayalam: createPlaceholderTranslations('Malayalam'),
  odia: createPlaceholderTranslations('Odia'),
  assamese: createPlaceholderTranslations('Assamese'),
  sanskrit: createPlaceholderTranslations('Sanskrit'),
  konkani: createPlaceholderTranslations('Konkani'),
  manipuri: createPlaceholderTranslations('Manipuri'),
  nepali: createPlaceholderTranslations('Nepali'),
  bodo: createPlaceholderTranslations('Bodo'),
  santhali: createPlaceholderTranslations('Santhali'),
  maithili: createPlaceholderTranslations('Maithili'),
  dogri: createPlaceholderTranslations('Dogri'),
  kashmiri: createPlaceholderTranslations('Kashmiri'),
};
