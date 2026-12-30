export const DASHBOARD_KPIS = [
  {
    id: 'papers',
    label: 'Papers Checked',
    value: '148',
    trend: '+18 this week',
    tone: 'navy',
  },
  {
    id: 'average',
    label: 'Class Average',
    value: '76.4%',
    trend: '+4.2% vs last quiz',
    tone: 'purple',
  },
  {
    id: 'gaps',
    label: 'Concepts Needing Review',
    value: '4',
    trend: 'Across Grade 9 & 10',
    tone: 'amber',
  },
  {
    id: 'lessons',
    label: 'Personalized Lessons',
    value: '32',
    trend: 'English & Urdu ready',
    tone: 'emerald',
  },
];

export const SCORE_DISTRIBUTION = [
  { range: '0–40%', count: 8, pct: 18 },
  { range: '41–60%', count: 24, pct: 46 },
  { range: '61–80%', count: 68, pct: 86 },
  { range: '81–100%', count: 48, pct: 68 },
];

export const SUBJECT_MASTERY = [
  { topic: 'Linear Equations', mastery: 88, color: '#1e3a8a' },
  { topic: 'Quadratic Factoring', mastery: 61, color: '#7c3aed' },
  { topic: 'Chemical Balancing', mastery: 79, color: '#1d4ed8' },
  { topic: 'Newton’s Laws of Motion', mastery: 54, color: '#6d28d9' },
  { topic: 'Essay Structure & Grammar', mastery: 83, color: '#047857' },
];

export const RECENT_PAPERS = [
  {
    id: 'p1',
    student: 'Ayesha Khan',
    grade: 'Grade 9-A',
    subject: 'Mathematics — Quadratics',
    score: '18 / 25',
    pct: '72%',
    status: 'Reviewed',
    tone: 'emerald',
  },
  {
    id: 'p2',
    student: 'Bilal Ahmed',
    grade: 'Grade 9-A',
    subject: 'Physics — Kinematics',
    score: '14 / 25',
    pct: '56%',
    status: 'Needs Lesson',
    tone: 'amber',
  },
  {
    id: 'p3',
    student: 'Fatima Zahra',
    grade: 'Grade 10-B',
    subject: 'Chemistry — Mole Concept',
    score: '23 / 25',
    pct: '92%',
    status: 'Mastered',
    tone: 'navy',
  },
  {
    id: 'p4',
    student: 'Hamza Tariq',
    grade: 'Grade 9-B',
    subject: 'Mathematics — Quadratics',
    score: '11 / 25',
    pct: '44%',
    status: 'Action Required',
    tone: 'rose',
  },
];

export const SAMPLE_UPLOAD_PAPERS = [
  {
    id: 'sample-1',
    name: 'Ayesha_Khan_Quadratics_Quiz.jpg',
    size: '2.4 MB',
    student: 'Ayesha Khan',
    grade: 'Grade 9-A',
    subject: 'Mathematics',
    title: 'Quadratic Equations Unit Quiz',
  },
  {
    id: 'sample-2',
    name: 'Bilal_Ahmed_Physics_Test.pdf',
    size: '3.1 MB',
    student: 'Bilal Ahmed',
    grade: 'Grade 9-A',
    subject: 'Physics',
    title: 'Newtonian Mechanics Mid-Term',
  },
];

export const PAPER_ANALYSIS_ITEMS = [
  {
    id: 'q1',
    question: 'Q1. Solve x² - 5x + 6 = 0 by factoring',
    topic: 'Quadratic Factoring',
    handwrittenSnippet: 'x² - 5x + 6 = 0  →  (x - 2)(x - 3) = 0  →  x = 2, 3',
    marks: '5 / 5',
    status: 'Correct',
    tone: 'emerald',
    feedback: 'Clear factorization steps and correct roots identified.',
  },
  {
    id: 'q2',
    question: 'Q2. Factorize 2x² + 7x + 3',
    topic: 'Splitting the Middle Term',
    handwrittenSnippet: '2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3)',
    marks: '5 / 5',
    status: 'Correct',
    tone: 'emerald',
    feedback: 'Accurate grouping and clean algebraic notation.',
  },
  {
    id: 'q3',
    question: 'Q3. Find the discriminant of 3x² - 4x + 2 = 0',
    topic: 'Discriminant & Nature of Roots',
    handwrittenSnippet: 'b² - 4ac = (-4)² - 4(3)(2) = 16 - 24 = 8 (real roots)',
    marks: '2 / 5',
    status: 'Partial Credit',
    tone: 'amber',
    feedback: 'Sign error: 16 - 24 = -8 (not +8). Because Δ < 0, roots are complex.',
  },
  {
    id: 'q4',
    question: 'Q4. Word problem: Area of rectangular garden is 48 m²',
    topic: 'Quadratic Word Problems',
    handwrittenSnippet: 'x(x + 2) = 48  →  x² + 2x = 48  (stopped here)',
    marks: '2 / 5',
    status: 'Needs Review',
    tone: 'rose',
    feedback: 'Equation setup is correct, but standard form and final dimensions were left incomplete.',
  },
];

export const CONCEPTS_DATA = [
  {
    id: 'c1',
    title: 'Linear Equations',
    subject: 'Mathematics',
    mastery: 88,
    level: 'Mastered',
    tone: 'emerald',
    studentsMastered: '28 / 32 students',
    prerequisite: 'Algebraic Expressions',
    misconception: 'Minor sign slips when transposing negative terms across equals.',
  },
  {
    id: 'c2',
    title: 'Quadratic Factoring',
    subject: 'Mathematics',
    mastery: 64,
    level: 'Developing',
    tone: 'purple',
    studentsMastered: '20 / 32 students',
    prerequisite: 'Linear Equations',
    misconception: 'Difficulty finding factor pairs when leading coefficient a > 1.',
  },
  {
    id: 'c3',
    title: 'Discriminant & Roots',
    subject: 'Mathematics',
    mastery: 49,
    level: 'Needs Attention',
    tone: 'rose',
    studentsMastered: '15 / 32 students',
    prerequisite: 'Quadratic Factoring',
    misconception: 'Dropping the negative sign in b² - 4ac when subtracting a larger product.',
  },
  {
    id: 'c4',
    title: 'Quadratic Word Problems',
    subject: 'Mathematics',
    mastery: 58,
    level: 'Developing',
    tone: 'amber',
    studentsMastered: '18 / 32 students',
    prerequisite: 'Quadratic Factoring',
    misconception: 'Setting up the equation correctly but forgetting to reject negative lengths.',
  },
  {
    id: 'c5',
    title: 'Newton’s Laws of Motion',
    subject: 'Physics',
    mastery: 54,
    level: 'Needs Attention',
    tone: 'rose',
    studentsMastered: '17 / 32 students',
    prerequisite: 'Force & Inertia',
    misconception: 'Confusing mass with weight in free-body diagram calculations.',
  },
  {
    id: 'c6',
    title: 'Chemical Equations',
    subject: 'Chemistry',
    mastery: 82,
    level: 'Mastered',
    tone: 'emerald',
    studentsMastered: '26 / 32 students',
    prerequisite: 'Valency & Formulas',
    misconception: 'Occasional subscript changes instead of adjusting coefficients.',
  },
];

export const PERSONALIZED_LESSONS = [
  {
    id: 'l1',
    concept: 'Discriminant & Nature of Roots',
    studentGroup: 'Ayesha Khan & 11 classmates',
    duration: '8 min read',
    difficulty: 'Focused Review',
    english: {
      title: 'Understanding the Discriminant (b² - 4ac)',
      summary:
        'The discriminant tells us how many real solutions a quadratic equation has before we even solve it.',
      steps: [
        'Write the quadratic equation in standard form: ax² + bx + c = 0.',
        'Identify a, b, and c carefully—include negative signs with each coefficient.',
        'Compute Δ = b² - 4ac. Pay close attention when 4ac is larger than b², because the result will be negative.',
        'Interpret Δ: Positive (> 0) means 2 real roots, Zero (= 0) means 1 repeated root, Negative (< 0) means no real roots.',
      ],
      workedExample:
        'For 3x² - 4x + 2 = 0: a = 3, b = -4, c = 2. Then Δ = (-4)² - 4(3)(2) = 16 - 24 = -8. Since -8 < 0, there are no real roots.',
    },
    urdu: {
      title: 'ممیّز (Discriminant: b² - 4ac) کو سمجھنا',
      summary:
        'ممیّز ہمیں مساوات حل کیے بغیر یہ بتاتا ہے کہ دو درجی مساوات کے کتنے حقیقی حل (roots) موجود ہیں۔',
      steps: [
        'سب سے پہلے مساوات کو معیاری شکل ax² + bx + c = 0 میں لکھیں۔',
        'a، b اور c کی قدریں منفی علامت کے ساتھ احتیاط سے الگ کریں۔',
        'Δ = b² - 4ac معلوم کریں۔ اگر 4ac کی قدر b² سے بڑی ہو تو جواب منفی آئے گا۔',
        'نتیجہ دیکھیں: مثبت (> 0) ہو تو 2 حقیقی حل، صفر (= 0) ہو تو 1 حل، اور منفی (< 0) ہو تو کوئی حقیقی حل نہیں۔',
      ],
      workedExample:
        'مثال 3x² - 4x + 2 = 0 میں a = 3, b = -4, c = 2 ہیں۔ پس Δ = (-4)² - 4(3)(2) = 16 - 24 = -8۔ چونکہ جواب منفی ہے، اس لیے حقیقی حل موجود نہیں۔',
    },
    quiz: {
      question: 'What is the discriminant of x² - 6x + 9 = 0?',
      options: ['0 (one repeated real root)', '36 (two real roots)', '-36 (no real roots)'],
      correctIndex: 0,
    },
  },
  {
    id: 'l2',
    concept: 'Quadratic Word Problems',
    studentGroup: 'Hamza Tariq & 7 classmates',
    duration: '10 min read',
    difficulty: 'Step-by-Step Guide',
    english: {
      title: 'Turning Geometry Word Problems into Equations',
      summary:
        'Translate word sentences into algebraic expressions, solve the quadratic, and check which root makes physical sense.',
      steps: [
        'Define a clear variable for the unknown dimension (e.g., let width = x).',
        'Write the second dimension in terms of x (e.g., length = x + 2).',
        'Form the equation using the area formula and move all terms to one side (= 0).',
        'Factorize and discard any negative value, because length cannot be negative.',
      ],
      workedExample:
        'If x(x + 2) = 48, then x² + 2x - 48 = 0 → (x + 8)(x - 6) = 0. Since width > 0, x = 6 m and length = 8 m.',
    },
    urdu: {
      title: 'عبارتی سوالات کو دو درجی مساوات میں بدلنا',
      summary:
        'عبارت کو الجبری علامتوں میں تبدیل کریں، مساوات حل کریں اور صرف مثبت قابلِ عمل جواب منتخب کریں۔',
      steps: [
        'نامعلوم پیمائش کے لیے ایک متغیر فرض کریں (مثلاً چوڑائی = x)۔',
        'دوسری پیمائش کو x کی صورت میں لکھیں (مثلاً لمبائی = x + 2)۔',
        'رقبے کے فارمولے سے مساوات بنائیں اور تمام رقوم کو ایک طرف لا کر صفر کے برابر رکھیں۔',
        'تجزی کریں اور منفی جواب کو ترک کر دیں کیونکہ لمبائی منفی نہیں ہو سکتی۔',
      ],
      workedExample:
        'اگر x(x + 2) = 48 ہو تو x² + 2x - 48 = 0 یعنی (x + 8)(x - 6) = 0۔ چونکہ چوڑائی مثبت ہوتی ہے، اس لیے x = 6 میٹر اور لمبائی = 8 میٹر۔',
    },
    quiz: {
      question: 'Why do we reject x = -8 in a garden width problem?',
      options: [
        'Physical dimensions cannot be negative',
        'Negative numbers cannot be factored',
        'Area must always be odd',
      ],
      correctIndex: 0,
    },
  },
];
