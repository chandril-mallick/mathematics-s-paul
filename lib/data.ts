export type Course = {
  id: string; title: string; klass: string;
  category: "Secondary" | "Class XI" | "Class XII" | "Competitive" | "Board";
  tags: string[]; description: string; outcomes: string[]; syllabus: string[];
  level: string; accent: string; fee: number;
};
const c = (id:string,title:string,klass:string,category:Course["category"],tags:string[],description:string,outcomes:string[],syllabus:string[],level:string,accent:string,fee:number):Course =>
  ({id,title,klass,category,tags,description,outcomes,syllabus,level,accent,fee});

// Courses from the centre's own posters (Google profile, 16 Dec 2026):
// VIII Maths+Science, IX/X Maths, XI/XII Higher Maths (semester system),
// JEE Main & Advanced, special classes for CBSE & ICSE.
export const courses: Course[] = [
  c("class-8","Class 8 Mathematics & Science — অষ্টম শ্রেণী","Class 8","Secondary",["Secondary","Board"],
    "Class 8 Mathematics and Science (গণিত ও বিজ্ঞান) with concept-first teaching — the strong base every board and JEE journey needs.",
    ["Strong concepts from day one","Regular chapter assessments","Personal care for every student"],
    ["Mathematics — Algebra & Geometry","Science — Physics · Chemistry · Biology basics","Chapter Tests & Doubt Sessions","Study Material & Revision"],
    "Secondary · Class 8","#14337F",1000),
  c("class-9","Class 9 Mathematics — নবম শ্রেণী","Class 9","Secondary",["Secondary","Board"],
    "Class 9 Mathematics (গণিত) taught step by step — concepts, question-solving and doubt-clearing before the board year.",
    ["Concept clarity, no rote learning","Regular assessments & feedback","Doubt-clearing in every class"],
    ["Number Systems & Polynomials","Coordinate Geometry & Triangles","Trigonometry Introduction","Chapter Tests & Revision"],
    "Secondary · Class 9 · CBSE · ICSE","#C9A227",1000),
  c("class-10-board","Class 10 Board Mathematics — দশম শ্রেণী","Class 10","Board",["Secondary","Board"],
    "Class 10 board year with a system: chapter-wise teaching, previous-year questions, mock tests and board-pattern answer writing.",
    ["Board-pattern answer writing","Mock tests & revision plan","Personal attention till the exam"],
    ["Real Numbers & Polynomials","Trigonometry & Applications","Circles, Areas & Volumes","Previous-Year Questions","Mock Tests & Revision"],
    "Board · Class 10 · CBSE · ICSE","#0D9488",1000),
  c("class-11","Class 11 Higher Mathematics — একাদশ শ্রেণী","Class 11","Class XI",["Class XI","Board"],
    "Class 11 Higher Mathematics (উচ্চতর গণিত, 1st & 2nd semester) — sets, functions, trigonometry and calculus foundations built properly.",
    ["Semester-wise concept building","Numerical & problem practice","Weekly doubt-solving"],
    ["Sets, Relations & Functions","Trigonometric Functions","Limits & Derivatives","Chapter Tests & Study Material"],
    "Higher Maths · Class XI · Semester 1 & 2","#14337F",1200),
  c("class-12-board","Class 12 Higher Mathematics — দ্বাদশ শ্রেণী","Class 12","Class XII",["Class XII","Board"],
    "Class 12 Higher Mathematics (উচ্চতর গণিত, 3rd & 4th semester) — calculus, vectors and probability with board-pattern practice.",
    ["Board-pattern answers","Previous-year question practice","Revision and mock tests"],
    ["Continuity, Derivatives & Integrals","Vectors & 3D Geometry","Probability","PYQs · Mock Tests · Revision"],
    "Higher Maths · Class XII · Semester 3 & 4","#C9A227",1200),
  c("jee-main","JEE Main Mathematics","Classes 11–12 + Dropper","Competitive",["Competitive","Class XI","Class XII"],
    "JEE Main Mathematics with concept-first teaching, shortcut methods, MCQ practice and regular mock tests by Sudipta Pal Sir (B.Sc. Hons. Math).",
    ["Problem-solving speed & accuracy","MCQ practice sets","Mock-test analysis"],
    ["Algebra & Calculus","Coordinate Geometry","Trigonometry & Vectors","MCQ Practice & Mock Tests"],
    "Competitive · JEE Main","#14337F",1500),
  c("jee-advanced","JEE Advanced Mathematics","Classes 11–12 + Dropper","Competitive",["Competitive","Class XI","Class XII"],
    "JEE Advanced level problem-solving — multi-concept questions, proof-style thinking and personal mentoring for serious aspirants.",
    ["Advanced problem-solving","Multi-concept practice","Personal mentoring"],
    ["Advanced Calculus","Complex Numbers & P&C","Matrices & Determinants","Advanced Practice Sets"],
    "Competitive · JEE Advanced","#0D9488",1500),
  c("cbse-icse-special","CBSE & ICSE Special Classes","Classes 8–12","Board",["Board","Secondary","Class XI","Class XII"],
    "Special classes available for CBSE and ICSE students — board syllabus, examination pattern and answer-writing, exactly as your school expects.",
    ["Board-specific teaching","Answer-writing practice","Model test practice"],
    ["CBSE Mathematics","ICSE Mathematics","Model Tests","Revision Planning"],
    "Special · CBSE · ICSE","#C9A227",1200),
];

export const filters = ["All Courses","Secondary","Class XI","Class XII","Competitive","Board Preparation"] as const;

export const faqs = [
  { q:"Which classes do you teach?", a:"Class 8 Mathematics & Science, Class 9–10 Mathematics, Class 11–12 Higher Mathematics (semester system), plus JEE Main & Advanced preparation." },
  { q:"Which boards do you cover?", a:"Special classes are available for CBSE and ICSE. Teaching follows your school board's syllabus and examination pattern." },
  { q:"Who teaches here?", a:"Sudipta Pal Sir, B.Sc. Hons. (Mathematics), with 11 years of teaching experience." },
  { q:"What are the centre timings?", a:"Open every day, 6:15 AM–10:15 PM. Exact batch timings for your class are confirmed on enquiry — call or WhatsApp 081459 80787." },
  { q:"What is the course fee?", a:"Indicative fees shown on this website are preview figures for the demo checkout. The final fee is confirmed personally by the centre before admission." },
  { q:"How can I enrol?", a:"Tap Enroll Now on your course to preview the demo checkout (no real charge and nothing is stored). Final admission and fee are confirmed by the centre; you can also enquire on WhatsApp at 081459 80787." },
  { q:"Where is the centre located?", a:"Kochuya More, beside Jay Jayanti, Ashoknagar, Ashoknagar Kalyangarh, West Bengal 743222." },
  { q:"Are online classes available?", a:"Online classes are listed on the centre's Google profile. Confirm availability for your batch on enquiry." },
  { q:"How is Mathematics S. Pal rated?", a:"Mathematics S. Pal is rated 5.0 on Google with 82 reviews — every review is 5-star. Students praise the caring teacher, clear teaching style and doubt-clearing." },
];

export const gallery = [
  { src:"/images/real-banner.jpg?v=20261216-real", label:"Mathematics S. Pal — 11 years experience", category:"Events" },
  { src:"/images/real-poster.jpg?v=20261216-real", label:"গণিত — Class 8 to 12 & JEE", category:"Students" },
  { src:"/images/gallery-maths.jpg", label:"Mathematics practice & doubt-clearing", category:"Students" },
  { src:"/images/gallery-classroom.jpg", label:"Inside the classroom", category:"Students" },
  { src:"/images/gallery-board-revision.jpg", label:"Board revision & mock tests", category:"Events" },
];

export type Achiever = { name: string; marks: string; photo: string; tag?: string };
const a = (name: string, marks: string, photo: string, tag?: string): Achiever =>
  ({ name, marks, photo, tag });

// Highlight card: the teacher himself — 11 years experience (centre poster).
export const neetTopper = {
  name: "Sudipta Pal Sir",
  exam: "B.Sc. Hons. (Mathematics)",
  rank: "11 Years",
  marks: "5.0 ★ · 82 reviews",
  percentile: "VIII–XII · JEE",
  category: "Ashoknagar",
  photo: "/images/real-poster.jpg?v=20261216-real",
};

export const achieverRows: { title: string; items: Achiever[] }[] = [
  { title: "Classes · শ্রেণী", items: [
    a("অষ্টম শ্রেণী", "Class 8 · Maths + Science", "/images/gallery-maths.jpg"),
    a("নবম শ্রেণী", "Class 9 · Mathematics", "/images/gallery-classroom.jpg"),
    a("দশম শ্রেণী", "Class 10 · Board Maths", "/images/gallery-board-revision.jpg"),
    a("একাদশ শ্রেণী", "Class 11 · Higher Maths", "/images/gallery-students.jpg"),
    a("দ্বাদশ শ্রেণী", "Class 12 · Higher Maths", "/images/about-students.jpg"),
  ]},
  { title: "Competitive · JEE", items: [
    a("JEE Main", "Mathematics", "/images/mascot-jee.jpg"),
    a("JEE Advanced", "Mathematics", "/images/hero-mascot.jpg"),
    a("CBSE Special", "Special Classes", "/images/mascot-boards.jpg"),
    a("ICSE Special", "Special Classes", "/images/real-banner.jpg?v=20261216-real"),
  ]},
];

// Google review themes from the Business Profile (5.0, 82 reviews, all
// 5-star), collected 16 Dec 2026. Themes, not invented quotes.
export const googleReviews = [
  { name:"Google review theme", when:"82 reviews · all 5-star", text:"Math teacher — mentioned again and again by students (10 mentions on Google)." },
  { name:"Google review theme", when:"82 reviews · all 5-star", text:"Math coaching — students recommend the coaching for school and JEE mathematics." },
  { name:"Google review theme", when:"82 reviews · all 5-star", text:"Caring teacher — personal care and support for every student." },
  { name:"Google review theme", when:"82 reviews · all 5-star", text:"Clear teaching style — simple explanations, fun and motivating lessons." },
  { name:"Google review theme", when:"82 reviews · all 5-star", text:"Doubt-clearing — every doubt solved in class, no chapter rushed just to finish it." },
] as const;
