/* FlyForCure shared content data.
 * All prices are approximate USD ranges for demo purposes. Replace with figures
 * confirmed by your partner hospitals before going live.
 */
window.FFC_DATA = (function () {
  const treatments = [
    {
      id: 'blood-cancer', rank: 1, name: 'Blood Cancer Treatment', specialty: 'Hematology & Oncology',
      summary: 'Leukemia, lymphoma and myeloma care from chemo to transplant and CAR-T.',
      lo: 3000, hi: 45000, west: 150000,
      variants: [
        { id: 'oral', name: 'Oral Targeted Therapy', lo: 3000, hi: 6000, pre: 5, hosp: 0, post: 14 },
        { id: 'chemo', name: 'Inpatient Chemotherapy', lo: 6000, hi: 12000, pre: 5, hosp: 21, post: 14 },
        { id: 'immuno', name: 'Immunochemotherapy', lo: 8000, hi: 15000, pre: 5, hosp: 14, post: 21 },
        { id: 'auto', name: 'Autologous BMT', lo: 15000, hi: 22000, pre: 10, hosp: 25, post: 45 },
        { id: 'allo', name: 'Allogeneic Sibling BMT', lo: 25000, hi: 35000, pre: 14, hosp: 35, post: 60 },
        { id: 'haplo', name: 'Haploidentical BMT', lo: 30000, hi: 45000, pre: 14, hosp: 35, post: 60 },
        { id: 'cart', name: 'CAR-T Cell Therapy', lo: 40000, hi: 60000, pre: 14, hosp: 21, post: 45 }
      ]
    },
    {
      id: 'bmt', rank: 2, name: 'Bone Marrow Transplant', specialty: 'Hematology & BMT',
      summary: 'Autologous, allogeneic and haploidentical transplants in HEPA-filtered units.',
      lo: 15000, hi: 45000, west: 400000,
      variants: [
        { id: 'auto', name: 'Autologous BMT', lo: 15000, hi: 22000, pre: 10, hosp: 25, post: 45 },
        { id: 'allo', name: 'Allogeneic Sibling BMT', lo: 25000, hi: 35000, pre: 14, hosp: 35, post: 60 },
        { id: 'haplo', name: 'Haploidentical BMT', lo: 30000, hi: 45000, pre: 14, hosp: 35, post: 60 }
      ]
    },
    {
      id: 'liver-transplant', rank: 3, name: 'Liver Transplant', specialty: 'Transplant Surgery',
      summary: 'Living-donor liver transplant at high-volume transplant centres.',
      lo: 30000, hi: 45000, west: 500000,
      variants: [
        { id: 'ldlt', name: 'Living Donor Liver Transplant', lo: 30000, hi: 45000, pre: 14, hosp: 21, post: 45 },
        { id: 'peds', name: 'Paediatric Liver Transplant', lo: 28000, hi: 40000, pre: 14, hosp: 21, post: 45 }
      ]
    },
    {
      id: 'kidney-transplant', rank: 4, name: 'Kidney Transplant', specialty: 'Nephrology',
      summary: 'Related-donor kidney transplant with donor work-up and legal approvals.',
      lo: 13000, hi: 18000, west: 300000,
      variants: [
        { id: 'related', name: 'Related Donor Transplant', lo: 13000, hi: 18000, pre: 10, hosp: 10, post: 30 },
        { id: 'abo', name: 'ABO-Incompatible Transplant', lo: 18000, hi: 25000, pre: 14, hosp: 14, post: 30 }
      ]
    },
    {
      id: 'cabg', rank: 5, name: 'Heart Bypass (CABG)', specialty: 'Cardiac Surgery',
      summary: 'Beating-heart and conventional bypass surgery by senior cardiac surgeons.',
      lo: 5000, hi: 8000, west: 120000,
      variants: [
        { id: 'cabg', name: 'Conventional CABG', lo: 5000, hi: 7000, pre: 2, hosp: 7, post: 10 },
        { id: 'mics', name: 'Minimally Invasive CABG', lo: 6500, hi: 9000, pre: 2, hosp: 5, post: 10 }
      ]
    },
    {
      id: 'breast-cancer', rank: 6, name: 'Breast Cancer Surgery', specialty: 'Surgical Oncology',
      summary: 'Breast-conserving surgery or mastectomy with reconstruction options.',
      lo: 4000, hi: 9000, west: 60000,
      variants: [
        { id: 'bcs', name: 'Breast-Conserving Surgery', lo: 4000, hi: 6000, pre: 3, hosp: 3, post: 10 },
        { id: 'mrm', name: 'Modified Radical Mastectomy', lo: 4500, hi: 7000, pre: 3, hosp: 4, post: 10 },
        { id: 'recon', name: 'Mastectomy + Reconstruction', lo: 7000, hi: 9000, pre: 3, hosp: 6, post: 14 }
      ]
    },
    {
      id: 'knee-replacement', rank: 7, name: 'Knee Replacement', specialty: 'Orthopaedics',
      summary: 'Single or bilateral total knee replacement, including robotic options.',
      lo: 4500, hi: 9000, west: 35000,
      variants: [
        { id: 'tkr', name: 'Single Knee (TKR)', lo: 4500, hi: 6500, pre: 1, hosp: 5, post: 14 },
        { id: 'bilateral', name: 'Both Knees', lo: 7500, hi: 10000, pre: 1, hosp: 7, post: 14 },
        { id: 'robotic', name: 'Robotic Knee Replacement', lo: 6500, hi: 9000, pre: 1, hosp: 4, post: 14 }
      ]
    },
    {
      id: 'spinal-fusion', rank: 8, name: 'Spinal Fusion', specialty: 'Spine Surgery',
      summary: 'Lumbar and cervical fusion with navigation-guided instrumentation.',
      lo: 6000, hi: 10000, west: 110000,
      variants: [
        { id: 'lumbar', name: 'Lumbar Fusion', lo: 6000, hi: 9000, pre: 2, hosp: 5, post: 14 },
        { id: 'cervical', name: 'Cervical Fusion', lo: 6500, hi: 10000, pre: 2, hosp: 5, post: 14 }
      ]
    },
    {
      id: 'hip-replacement', rank: 9, name: 'Hip Replacement', specialty: 'Orthopaedics',
      summary: 'Total hip replacement with ceramic or metal-on-poly implants.',
      lo: 5000, hi: 7500, west: 40000,
      variants: [
        { id: 'thr', name: 'Total Hip Replacement', lo: 5000, hi: 7500, pre: 1, hosp: 5, post: 14 }
      ]
    },
    {
      id: 'ivf', rank: 10, name: 'IVF (per cycle)', specialty: 'Fertility',
      summary: 'IVF and ICSI cycles with embryology labs and donor programmes.',
      lo: 2500, hi: 4000, west: 20000,
      variants: [
        { id: 'ivf', name: 'IVF Cycle', lo: 2500, hi: 3500, pre: 3, hosp: 0, post: 18 },
        { id: 'icsi', name: 'IVF + ICSI Cycle', lo: 3000, hi: 4000, pre: 3, hosp: 0, post: 18 }
      ]
    }
  ];

  /* visa: 'paper' or 'e-visa'. visaFee is an approximate USD figure per traveller. */
  const countries = [
    { code: 'SD', name: 'Sudan', visa: 'paper', visaFee: 80, flight: [700, 1100], via: 'Port Sudan via Cairo, Jeddah or Addis Ababa' },
    { code: 'NG', name: 'Nigeria', visa: 'e-visa', visaFee: 80, flight: [900, 1400], via: 'Lagos or Abuja via Addis Ababa or Dubai' },
    { code: 'KE', name: 'Kenya', visa: 'e-visa', visaFee: 80, flight: [500, 900], via: 'Nairobi direct to Mumbai or Delhi' },
    { code: 'ET', name: 'Ethiopia', visa: 'e-visa', visaFee: 80, flight: [500, 850], via: 'Addis Ababa direct to Delhi or Mumbai' },
    { code: 'TZ', name: 'Tanzania', visa: 'e-visa', visaFee: 80, flight: [550, 900], via: 'Dar es Salaam via Nairobi or Muscat' },
    { code: 'ZW', name: 'Zimbabwe', visa: 'e-visa', visaFee: 80, flight: [800, 1300], via: 'Harare via Johannesburg or Addis Ababa' },
    { code: 'SO', name: 'Somalia', visa: 'paper', visaFee: 80, flight: [700, 1100], via: 'Mogadishu via Nairobi or Addis Ababa' },
    { code: 'IQ', name: 'Iraq', visa: 'e-visa', visaFee: 80, flight: [450, 800], via: 'Baghdad or Erbil via Dubai or Doha' },
    { code: 'YE', name: 'Yemen', visa: 'paper', visaFee: 80, flight: [600, 1000], via: 'Aden or Sanaa via Amman or Cairo' },
    { code: 'UZ', name: 'Uzbekistan', visa: 'e-visa', visaFee: 80, flight: [350, 650], via: 'Tashkent direct to Delhi' },
    { code: 'BD', name: 'Bangladesh', visa: 'paper', visaFee: 30, flight: [150, 350], via: 'Dhaka direct to Kolkata, Delhi or Chennai' },
    { code: 'OM', name: 'Oman', visa: 'e-visa', visaFee: 80, flight: [250, 500], via: 'Muscat direct to most Indian metros' }
  ];

  const cities = ['Delhi NCR', 'Mumbai', 'Chennai', 'Bengaluru', 'Hyderabad'];

  const specialties = [
    'Medical Oncology', 'Hematology & BMT', 'Cardiology', 'Cardiac Surgery', 'Orthopaedics',
    'Neurology', 'Neurosurgery', 'Spine Surgery', 'Nephrology', 'Urology', 'Liver Transplant',
    'Kidney Transplant', 'Gastroenterology', 'GI Surgery', 'Bariatric Surgery', 'Gynaecology',
    'IVF & Fertility', 'Paediatrics', 'Paediatric Cardiology', 'Pulmonology', 'ENT',
    'Ophthalmology', 'Dermatology', 'Plastic Surgery', 'Endocrinology', 'Rheumatology',
    'Radiation Oncology', 'Surgical Oncology', 'Vascular Surgery', 'Dental Care', 'Psychiatry',
    'Robotic Surgery', 'Rehabilitation'
  ];

  /* Replace with your real partner hospitals. Bed counts and years are placeholders. */
  const hospitals = [
    { name: 'Apollo Hospitals', type: 'network', count: '70+ hospitals', city: 'Pan-India', badges: ['JCI', 'NABH'] },
    { name: 'Max Healthcare', type: 'network', count: '20+ hospitals', city: 'Delhi NCR & North India', badges: ['JCI', 'NABH'] },
    { name: 'Fortis Healthcare', type: 'network', count: '25+ hospitals', city: 'Pan-India', badges: ['JCI', 'NABH'] },
    { name: 'Artemis Hospital', type: 'single', beds: 400, est: 2007, city: 'Delhi NCR', badges: ['JCI', 'NABH', 'NABL'] },
    { name: 'Medanta – The Medicity', type: 'single', beds: 1250, est: 2009, city: 'Delhi NCR', badges: ['JCI', 'NABH', 'NABL'] },
    { name: 'Gleneagles Hospitals', type: 'network', count: 'Multiple cities', city: 'Chennai, Mumbai, Bengaluru', badges: ['JCI', 'NABH'] },
    { name: 'Medicover Hospitals', type: 'network', count: 'Multiple cities', city: 'Hyderabad & South India', badges: ['NABH'] },
    { name: 'Yashoda Hospitals', type: 'network', count: 'Multiple cities', city: 'Hyderabad', badges: ['NABH', 'NABL'] }
  ];

  /* Fictional placeholder doctors. Replace with consenting, verified specialists. */
  const doctors = [
    { name: 'Dr. A. Mehra', title: 'Director, Hematology & BMT', quals: 'MD, DM (Clinical Hematology)', city: 'Delhi NCR', exp: 24, transplants: '1,200+ BMTs', langs: 'English, Hindi' },
    { name: 'Dr. S. Iyer', title: 'Senior Consultant, Medical Oncology', quals: 'MD, DM (Medical Oncology)', city: 'Chennai', exp: 19, transplants: 'Lymphoma & myeloma lead', langs: 'English, Tamil' },
    { name: 'Dr. R. Kapoor', title: 'Head, Paediatric Hemato-Oncology', quals: 'MD, Fellowship (Peds BMT)', city: 'Delhi NCR', exp: 17, transplants: '500+ paediatric BMTs', langs: 'English, Hindi, Arabic (basic)' },
    { name: 'Dr. N. Rao', title: 'Director, Cellular Therapy (CAR-T)', quals: 'MD, DM, Fellowship (Cell Therapy)', city: 'Hyderabad', exp: 21, transplants: 'CAR-T programme lead', langs: 'English, Telugu' },
    { name: 'Dr. P. Desai', title: 'Consultant, Hematology', quals: 'MD, DNB (Hematology)', city: 'Mumbai', exp: 15, transplants: 'Leukemia specialist', langs: 'English, Hindi, Marathi' },
    { name: 'Dr. K. Reddy', title: 'Senior Consultant, BMT', quals: 'MD, DM (Clinical Hematology)', city: 'Bengaluru', exp: 18, transplants: '800+ BMTs', langs: 'English, Kannada' }
  ];

  const reviews = [
    { name: 'Amna Osman', initials: 'AO', country: 'SD', when: '2 weeks ago', text: 'My father had an autologous transplant in Delhi. Our coordinator answered every message, even at night, and helped us find a clean apartment near the hospital for the full three months.', tags: ['Bone Marrow Transplant', 'Delhi NCR'] },
    { name: 'Chinedu Okafor', initials: 'CO', country: 'NG', when: '1 month ago', text: 'We compared three hospital plans before deciding. The written estimate matched our final bill within a few hundred dollars. No surprises.', tags: ['Heart Bypass', 'Chennai'] },
    { name: 'Wanjiru Kamau', initials: 'WK', country: 'KE', when: '1 month ago', text: 'The visa invitation letter came in two days. Airport pickup, SIM card and translator were all arranged before we landed.', tags: ['Knee Replacement', 'Hyderabad'] },
    { name: 'Hassan Abdi', initials: 'HA', country: 'SO', when: '2 months ago', text: 'They spoke to us in Arabic and explained every report. My son is now back home and his local doctor gets the follow-up notes directly.', tags: ['Blood Cancer', 'Delhi NCR'] },
    { name: 'Tigist Bekele', initials: 'TB', country: 'ET', when: '3 months ago', text: 'Free second opinion from two specialists within 48 hours. It changed our treatment plan and saved us a lot of money.', tags: ['Breast Cancer', 'Mumbai'] }
  ];

  const faqs = [
    { q: 'Is your counselling service really free for patients?', a: 'Yes. You pay nothing to us. Our partner hospitals pay us a facilitation fee, and you pay the same hospital rates you would pay walking in directly.' },
    { q: 'How fast will I get a treatment plan and cost estimate?', a: 'Send your reports on WhatsApp or through the form. Most patients receive specialist opinions and written estimates from 2–3 hospitals within 48 hours.' },
    { q: 'Do you help with the medical visa?', a: 'Yes. We arrange the hospital invitation letter, usually within 24–48 hours, and guide you through the e-Medical Visa or paper visa process for your country.' },
    { q: 'Which hospitals do you work with?', a: 'Only JCI or NABH accredited hospitals in Delhi NCR, Mumbai, Chennai, Bengaluru and Hyderabad.' },
    { q: 'Can a family member travel with the patient?', a: 'Yes. Up to two medical attendants can travel on a Medical Attendant visa linked to the patient’s visa.' },
    { q: 'What happens after I return home?', a: 'Your coordinator schedules tele-consultations with your treating doctor and shares follow-up notes with your local physician.' }
  ];

  const articles = [
    { title: 'Medical visa to India: step-by-step guide for 2026', tag: 'Visa & Travel', mins: 8 },
    { title: 'Bone marrow transplant in India: cost, stay and success factors', tag: 'Hematology', mins: 12 },
    { title: 'CAR-T cell therapy in India: who qualifies and what it costs', tag: 'Oncology', mins: 10 }
  ];

  return { treatments, countries, cities, specialties, hospitals, doctors, reviews, faqs, articles };
})();
