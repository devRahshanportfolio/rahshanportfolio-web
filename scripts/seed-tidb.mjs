import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";

const INITIAL_SETTINGS = {
  brand_name: "RN",
  copyright_text: "© 2026 RN. All rights reserved.",
  footer_tagline: "Build your sustainable lifestyle together",
  hero_credentials: "NASM-CPT · Precision Nutrition · 10+ Years Coaching",
  hero_title: "Train like it matters",
  hero_subtitle: "Personal Training & Online Coaching",
  hero_year_top: "20",
  hero_year_bottom: "26",
  hero_description:
    "A trusted system designed to enhance performance, cultivate discipline, and produce measurable results.",
  hero_cta_text: "Start Your Training",
  hero_video_url:
    "https://res.cloudinary.com/dwrrnuagx/video/upload/q_auto/f_auto/v1781518584/5319750_b7rspt.mp4",
  hero_poster_url:
    "https://framerusercontent.com/images/UNHciKbTtI6jyYYfw7i5QqHu8c.jpg?width=1920&height=1280",
  ticker_items: [
    "200+ MEN COACHED",
    "4.9/5 AVERAGE RATING",
    "STRENGTH RESULTS IN 8 WEEKS",
    "90% CLIENT RETENTION RATE",
    "ONLINE & IN-PERSON",
    "10,000+ TRAINING SESSIONS DELIVERED",
    "CERTIFIED & INSURED",
  ],
  stats_rating: "4.9",
  stats_label: "Rated by 150+ clients",
  featured_quote:
    "I've tried four different trainers over the years. This is the first time I've actually hit a new 1-rep max two months in a row. The programming is a different level.",
  featured_author: "Michael Torres",
  featured_meta: "34 · Online Coaching · +18kg squat in 10 weeks",
  featured_avatar_url:
    "https://framerusercontent.com/images/yvndXkZfKjfDu4Dt7qVWtqUMhw.jpg?width=1200&height=1200",
  coach_section_title: "Your Coach",
  coach_name: "RN",
  coach_credentials: "NASM-CPT · Precision Nutrition · 10+ Years Coaching",
  coach_headline: "I don't run a gym. I run results",
  coach_bio_1:
    "I spent years watching guys train hard with nothing to show for it — wrong approach, wrong plan, zero accountability. I've been there.",
  coach_bio_2:
    "After a decade coaching men through strength builds, body recomps, athletic conditioning, and performance-focused programs, I figured out what actually separates the guys who get results from the ones who don't: it's never about motivation. It's about a system designed specifically for you.",
  coach_bio_3:
    "Every client I work with gets a program built from scratch — your body, your schedule, your goals. I don't do cookie-cutter. I do results.",
  coach_image_url:
    "https://framerusercontent.com/images/pcwlDVnPPv2HzjjadwlZFszNE4.jpg?width=1920&height=2880",
  programs_title: "Programs built around your goal",
  benefits_title: "The difference isn't the gym. It's the coach",
  process_title: "Four-step process to Serious results",
  process_subtitle:
    "Every client follows the same four-step process. It's structured for a reason — it works.",
  process_cta_text: "Book a Free Strategy Call",
  results_title: "Results",
  faq_title: "Frequently Asked Questions",
  faq_cta_title: "Still have questions?",
  faq_cta_label: "Email me",
  insights_title: "Fitness & Nutrition Insights",
  insights_subtitle:
    "Expert guides on movement, intuitive nutrition, nervous system regulation, sleep architecture, and sustainable lifestyle design.",
  contact_title: "Let’s build your plan together",
  contact_subtitle:
    "Book a free 20-minute strategy call. We'll talk about where you are, where you want to be, and exactly what it's going to take to get there. No fluff. No pressure.",
  contact_note:
    "Replies within 24 hours. Spots are limited — currently accepting new clients.",
  contact_email: "hello@rn-training.com",
  contact_phone: "+61 2 8000 0000",
  contact_cal_url: "https://cal.com/",
  contact_cal_label: "Schedule a 30-min call",
  contact_address: "Level 5, 123 Pitt Street, Sydney NSW 2000",
  contact_maps_url: "https://maps.google.com",
  contact_bg_url:
    "https://framerusercontent.com/images/R7wcqhTxcesI3iVZLvoIUkj7v0.jpg?width=1920&height=1280",
  goal_options: [
    "Build Muscle",
    "Lose Fat",
    "Improve Performance",
    "Body Transformation",
    "General Fitness",
  ],
  social_links: [
    { label: "X.com", url: "https://x.com" },
    { label: "Instagram", url: "https://instagram.com" },
    { label: "Facebook", url: "https://facebook.com" },
    { label: "LinkedIn", url: "https://linkedin.com" },
    { label: "YouTube", url: "https://youtube.com" },
  ],
};

const INITIAL_PROGRAMS = [
  {
    slug: "1-on-1-personal-training",
    title: "1-on-1 Personal Training",
    short_description:
      "The most direct path to results. Face-to-face sessions built entirely around you, with real-time coaching, form work, and weekly progressions.",
    level: "All levels",
    duration: "Ongoing / Monthly",
    tags: "Strength · Fat Loss · Custom Plan · In-Person",
    image_url:
      "https://framerusercontent.com/images/dkYpkMzmoxmzTZYoeJiNF9q8.jpg?width=1920&height=1280",
    overview:
      "This is personal training done right. Every session is planned, purposeful, and specific to where you are in your training. I'll coach your form, push you when you need it, pull back when your body needs recovery, and adjust your program week over week based on actual data — not guesswork.",
    availability_note:
      "Available in-person. Minimum 2 sessions/week recommended.",
    included_items: [
      "Full fitness assessment & goal-setting consultation",
      "Custom weekly training plan",
      "In-session coaching & form correction",
      "Nutrition fundamentals guide",
      "Weekly progress check-in",
      "Access to training app for session logging",
    ],
    result_quote:
      "Best investment I've made in my health. He spotted a form issue in my deadlift week one that I'd had for years. Fixed it. No injury since.",
    result_author: "Ryan Miller",
    result_meta: "36 · +22kg deadlift in 8 weeks",
    sort_order: 1,
  },
  {
    slug: "online-coaching",
    title: "Online Coaching",
    short_description:
      "All the coaching, none of the commute. A fully personalized training and nutrition plan delivered to your phone — with real accountability built in.",
    level: "All levels",
    duration: "3-month minimum",
    tags: "Remote · Custom Programming · Video Form Review · Nutrition",
    image_url:
      "https://framerusercontent.com/images/2m1U5H18jk2w0BYfqqc1F6FJySA.jpg?width=1920&height=1440",
    overview:
      "Online coaching gives you full access to RN's training methodology wherever you live. You get custom programming, weekly video form reviews, personalized macro and nutrition targets, and direct messaging support so you never guess your next move.",
    availability_note: "Available worldwide. 3-month minimum commitment.",
    included_items: [
      "Comprehensive onboarding & movement screening",
      "Custom training program updated every 4 weeks",
      "Weekly video form review & feedback",
      "Personalized nutrition & macro framework",
      "Weekly check-ins & direct messaging access",
      "Progress tracking inside the RN coaching app",
    ],
    result_quote:
      "I was skeptical about online coaching — I thought I'd need someone in the gym with me. Three months in and my squat form has never been better.",
    result_author: "Daniel Ross",
    result_meta: "26 · Online Coaching · +8kg muscle gain",
    sort_order: 2,
  },
  {
    slug: "12-week-strength-build",
    title: "12-Week Strength Build",
    short_description:
      "A structured, 12-week block designed to build a genuine strength foundation. Lift heavier, move better, and walk out of it a different version of yourself.",
    level: "Beginner–Intermediate",
    duration: "12 weeks",
    tags: "Barbell Strength · Progressive Overload · Hypertrophy",
    image_url:
      "https://framerusercontent.com/images/gyNAcay0jDD7FPNvIZEpcPHcxs.jpg?width=1920&height=1280",
    overview:
      "Stop spinning your wheels with random workouts. This 12-week progressive overload block is engineered around compound lifts, intelligent accessory work, and structured deloads so you add real weight to the bar safely and consistently.",
    availability_note: "3 to 4 training days per week. Gym access required.",
    included_items: [
      "12-week periodized strength progression",
      "Squat, bench, deadlift & overhead press mechanics",
      "Accessory hypertrophy protocol",
      "Warm-up & mobility sequences",
      "Bi-weekly load & RPE adjustments",
      "End-of-block testing protocol",
    ],
    result_quote:
      "Added 30kg to my total in 12 weeks without a single nagging joint issue. Best structured block I have ever run.",
    result_author: "Liam Carter",
    result_meta: "31 · 12-Week Strength Build",
    sort_order: 3,
  },
  {
    slug: "body-recomposition-program",
    title: "Body Recomposition",
    short_description:
      "Build muscle and lose fat at the same time. It's not a myth — it just takes the right program and the discipline to run it properly.",
    level: "Intermediate",
    duration: "16 weeks",
    tags: "Fat Loss · Lean Muscle · Precision Nutrition",
    image_url:
      "https://framerusercontent.com/images/5nniTfgzZzd2d8L9gU9Kgv6TM.jpg?width=1920&height=1280",
    overview:
      "Body recomposition demands precision. By pairing high-tension hypertrophy training with strategic protein timing and controlled energy balance, we strip stubborn body fat while preserving and building lean muscle mass.",
    availability_note: "16-week structured coaching block. Online or hybrid.",
    included_items: [
      "Precision calorie & protein cycling targets",
      "4-day hypertrophy & strength training split",
      "Weekly body composition & bio-feedback review",
      "Daily step & cardio conditioning blueprint",
      "Sustainable dining-out & travel guidelines",
      "Direct weekly accountability check-ins",
    ],
    result_quote:
      "Dropped 11 pounds of fat while adding muscle in 16 weeks. I've been training for 6 years and never managed a real recomp before.",
    result_author: "Jordan Watson",
    result_meta: "29 · Body Recomposition Program",
    sort_order: 4,
  },
  {
    slug: "athletic-conditioning",
    title: "Athletic Conditioning",
    short_description:
      "Strength is the base. Conditioning is what you build on top of it. This 8-week block will sharpen your engine and upgrade your physical output across the board.",
    level: "Intermediate–Advanced",
    duration: "8 weeks",
    tags: "Power · Speed · Work Capacity · Energy Systems",
    image_url:
      "https://framerusercontent.com/images/JwrJGxi1usSbDQki9npivbMgYtY.jpg?width=1920&height=1280",
    overview:
      "Built for men who want to look strong and actually perform like athletes. We combine explosive power development, Zone 2 aerobic base building, and high-output anaerobic intervals without burning out your CNS.",
    availability_note: "8-week intensive performance block.",
    included_items: [
      "Power & plyometric development sessions",
      "Aerobic & anaerobic conditioning progressions",
      "Strength maintenance programming",
      "Recovery & sleep optimization framework",
      "Performance benchmark testing at weeks 1 & 8",
    ],
    result_quote:
      "My work capacity went through the roof and I kept every pound of strength on my compound lifts.",
    result_author: "Marcus Chen",
    result_meta: "28 · Athletic Conditioning",
    sort_order: 5,
  },
  {
    slug: "transformation-program",
    title: "Transformation Program",
    short_description:
      "Not a program. A complete reset. Designed for men ready to rebuild their body, sharpen their habits, and walk away genuinely transformed.",
    level: "All levels",
    duration: "3 months",
    tags: "Full Reset · Habit Architecture · High-Touch Coaching",
    image_url:
      "https://framerusercontent.com/images/l2huNIA44BAH1eZt1b2RVccOAEY.jpg?width=1920&height=1280",
    overview:
      "Our flagship 90-day high-touch transformation experience. We overhaul your training, nutrition, sleep, and daily discipline with relentless structure and weekly 1-on-1 feedback until the new standard becomes automatic.",
    availability_note: "Limited spots per quarter. Application required.",
    included_items: [
      "Complete lifestyle, nutrition & training overhaul",
      "1-on-1 onboarding strategy call",
      "Custom training & nutrition system built from scratch",
      "Weekly video check-ins & priority messaging",
      "Habit architecture & travel contingency plans",
      "Long-term maintenance roadmap upon completion",
    ],
    result_quote:
      "In 90 days I dropped two waist sizes, doubled my energy at work, and finally built a routine I can keep for life.",
    result_author: "David Brooks",
    result_meta: "39 · Transformation Program",
    sort_order: 6,
  },
];

const INITIAL_BENEFITS = [
  {
    title: "Programs built for you",
    description:
      "Every plan I write starts from your intake. Your body, your schedule, your injury history, your goals.",
    variant: "inverted",
    image_url:
      "https://framerusercontent.com/images/GqkEto5mMlSUgJgd3nFLnH7AsuY.jpg?width=1920&height=2880",
    sort_order: 1,
  },
  {
    title: "Support that sticks",
    description:
      "Monthly check-ins aren’t coaching. I track and review your sessions, and call out dropped effort.",
    variant: "default",
    image_url: "",
    sort_order: 2,
  },
  {
    title: "Coaching that adjusts",
    description:
      "Static programs ignore your body. I adjust—pulling back when needed, pushing when you’re ready.",
    variant: "default",
    image_url: "",
    sort_order: 3,
  },
  {
    title: "No fluff. Just results",
    description:
      "I don't pad programs to look impressive. Every exercise is there because it earns its place.",
    variant: "inverted",
    image_url: "",
    sort_order: 4,
  },
];

const INITIAL_PROCESS_STEPS = [
  {
    step_number: 1,
    tab_label: "Step 1",
    title: "Assessment & Discovery",
    description:
      "We start with a deep intake: training history, current fitness level, lifestyle, work schedule, injuries, and goals. No assumptions. The more I know, the better the plan.",
    sort_order: 1,
  },
  {
    step_number: 2,
    tab_label: "Step 2",
    title: "Strategy & Plan Build",
    description:
      "I build your program from scratch. Training split, weekly schedule, nutrition targets, and the milestones we're aiming for at 4, 8, and 12 weeks. You review and approve before we start.",
    sort_order: 2,
  },
  {
    step_number: 3,
    tab_label: "Step 3",
    title: "Execution & Coaching",
    description:
      "You train. I coach. Whether that's in-person, via video review, or through your weekly check-in, I'm in your corner every step of the way — adjusting as you progress, not just watching from a distance.",
    sort_order: 3,
  },
  {
    step_number: 4,
    tab_label: "Step 4",
    title: "Review & Optimize",
    description:
      "Results get tracked. Plans get refined. What works gets doubled down on. Ongoing optimization is what separates a program that fades after 6 weeks from one that builds into something lasting.",
    sort_order: 4,
  },
];

const INITIAL_RESULTS = [
  {
    quote:
      "Dropped 11 pounds of fat while adding muscle in 16 weeks. I've been training for 6 years and never managed a real recomp before. The nutrition structure made the difference.",
    author_name: "Jordan Watson",
    author_meta: "29 · Body Recomposition Program",
    before_image_url:
      "https://framerusercontent.com/images/dkYpkMzmoxmzTZYoeJiNF9q8.jpg?width=1920&height=1280",
    after_image_url:
      "https://framerusercontent.com/images/gyNAcay0jDD7FPNvIZEpcPHcxs.jpg?width=1920&height=1280",
    sort_order: 1,
  },
  {
    quote:
      "I was skeptical about online coaching — I thought I'd need someone in the gym with me. Three months in and my squat form has never been better. The video reviews are genuinely useful.",
    author_name: "Daniel Ross",
    author_meta: "26 · Online Coaching · 8kg muscle gain",
    before_image_url:
      "https://framerusercontent.com/images/2m1U5H18jk2w0BYfqqc1F6FJySA.jpg?width=1920&height=1440",
    after_image_url:
      "https://framerusercontent.com/images/JwrJGxi1usSbDQki9npivbMgYtY.jpg?width=1920&height=1280",
    sort_order: 2,
  },
];

const INITIAL_FAQS = [
  {
    question: "Do I need prior training experience?",
    answer:
      "No. I work with complete beginners and experienced lifters. The intake assessment tells me where you are, and the program starts from there.",
    sort_order: 1,
  },
  {
    question: "How does this differ from other online programs?",
    answer:
      "A downloaded program doesn't know you. It doesn't adjust when your squat form breaks down under fatigue, it doesn't respond when your schedule changes, and it doesn't push back when you're sandbagging. Coaching does all of that.",
    sort_order: 2,
  },
  {
    question: "How long before I see results?",
    answer:
      "Most clients notice measurable changes in strength within 4–6 weeks. Body composition changes typically become visible around 8–12 weeks with consistent training and nutrition. The speed depends on your starting point, how dialed in your nutrition is, and your consistency.",
    sort_order: 3,
  },
  {
    question: "How much time per week do I need to commit?",
    answer:
      "The programs are built around your actual schedule. Most clients train 3–5 days per week. Sessions run 45–75 minutes depending on the program. If you only have 3 days, we build a 3-day program that gets results — not a 5-day program cut in half.",
    sort_order: 4,
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Foundation and Performance plans run month-to-month. Elite coaching requires a 3-month minimum commitment because real transformation takes time and I build the program around that timeline. I'll always be upfront about terms before you sign anything.",
    sort_order: 5,
  },
];

const INITIAL_INSIGHTS = [
  {
    slug: "how-often-should-you-actually-lift-for-muscle-and-strength-gains",
    title: "How often you should actually lift for muscle and strength gains",
    category: "Training",
    published_date: "Jun 18, 2026",
    read_time: "5 min read",
    author_name: "RN",
    excerpt:
      "The honest, evidence-backed breakdown of training frequency—and why consistency beats chasing six days a week.",
    content: `"How many days a week should I train?" is one of the most common questions I get, and the honest answer is: it depends — but not in the vague, noncommittal way that phrase usually implies. There are clear principles here, and most people overcomplicate this.

## The research baseline
The current evidence on training frequency is fairly clear: each muscle group benefits from being trained at least twice per week for maximal hypertrophy and strength development. Once per week — the classic bro-split approach — is suboptimal for most people past the beginner stage. Daily training of the same muscle group without adequate recovery is counterproductive.

That leaves a window of 2–4 sessions per muscle group per week as the effective range for most people. Within that range, the differences are smaller than the fitness industry would have you believe.

## More days is not automatically better
If you commit to a 6-day split and miss two sessions every week because work gets busy, your program is broken. A 3-day full-body or 4-day upper/lower split that you hit 100% of the time will outperform an ambitious 6-day plan every single month.`,
    cover_image_url:
      "https://framerusercontent.com/images/dkYpkMzmoxmzTZYoeJiNF9q8.jpg?width=1920&height=1280",
    sort_order: 1,
  },
  {
    slug: "why-most-men-quit-at-week-four",
    title: "Why most men quit at week four (and how to not be one of them)",
    category: "Mindset",
    published_date: "Jun 15, 2026",
    read_time: "6 min read",
    author_name: "RN",
    excerpt:
      "Motivation gets you through week one. Systems carry you through week four and beyond.",
    content: `Week one feels great. You're sore, energized, and telling yourself this time is different. By week four, the novelty is gone, work deadlines hit, and the mirror hasn't dramatically changed yet. That's where 80% of people drop off.

## The Invisible Adaptation Phase
During the first four weeks, most of your progress is neurological. Your nervous system is learning how to recruit muscle fibers efficiently. Real visible body composition changes usually show up between weeks 8 and 12.`,
    cover_image_url:
      "https://framerusercontent.com/images/2m1U5H18jk2w0BYfqqc1F6FJySA.jpg?width=1920&height=1440",
    sort_order: 2,
  },
  {
    slug: "how-much-protein-you-should-actually-be-eating-and-why",
    title: "How much protein you should actually be eating and why",
    category: "Nutrition",
    published_date: "May 22, 2026",
    read_time: "5 min read",
    author_name: "RN",
    excerpt:
      "A practical guide to protein targets for muscle retention, fat loss, and recovery without obsessing over spreadsheets.",
    content: `Protein is the single highest-leverage nutrition variable for changing how your body looks and performs.

## The target range
Aim for **1.6g to 2.2g of protein per kilogram of bodyweight** (roughly 0.75g to 1g per pound of target bodyweight).`,
    cover_image_url:
      "https://framerusercontent.com/images/gyNAcay0jDD7FPNvIZEpcPHcxs.jpg?width=1920&height=1280",
    sort_order: 3,
  },
  {
    slug: "how-to-build-a-training-week-that-doesnt-fall-apart-by-wednesday",
    title: "How to build a training week that doesn't fall apart by Wednesday",
    category: "Training",
    published_date: "Apr 21, 2026",
    read_time: "6 min read",
    author_name: "RN",
    excerpt:
      "How to structure sessions, recovery days, and fallback workouts around a demanding career.",
    content: `Most training plans are written for people whose only job is going to the gym. If you have a career, a family, and travel, your week needs built-in shock absorbers.

## Front-load your heaviest work
Schedule your most demanding sessions earlier in the week when mental and physical fatigue are lowest.`,
    cover_image_url:
      "https://framerusercontent.com/images/5nniTfgzZzd2d8L9gU9Kgv6TM.jpg?width=1920&height=1280",
    sort_order: 4,
  },
  {
    slug: "motivation-isnt-the-problem-your-system-is",
    title: "Motivation Isn’t the Problem. Your System Is",
    category: "Mindset",
    published_date: "Mar 25, 2026",
    read_time: "4 min read",
    author_name: "RN",
    excerpt:
      "Waiting to feel motivated is a trap. High performers rely on non-negotiable structure and feedback loops.",
    content: `Nobody feels motivated every morning. The difference between men who transform their physique and men who restart every January isn't genetics or inspiration — it's having a clear system with zero daily decision fatigue.`,
    cover_image_url:
      "https://framerusercontent.com/images/JwrJGxi1usSbDQki9npivbMgYtY.jpg?width=1920&height=1280",
    sort_order: 5,
  },
  {
    slug: "you-dont-need-a-meal-plan-you-need-a-nutrition-system",
    title: "You don't need a meal plan. You need a nutrition system",
    category: "Nutrition",
    published_date: "Feb 13, 2026",
    read_time: "5 min read",
    author_name: "RN",
    excerpt:
      "Rigid meal plans fail the moment you eat out with friends. Learn the flexible framework that delivers year-round results.",
    content: `Rigid chicken-and-rice meal plans create an all-or-nothing trap. Build a nutrition system around three anchors: a daily protein floor, a sustainable calorie range, and 80% whole minimally processed foods.`,
    cover_image_url:
      "https://framerusercontent.com/images/l2huNIA44BAH1eZt1b2RVccOAEY.jpg?width=1920&height=1280",
    sort_order: 6,
  },
];

const INITIAL_LEGAL = [
  {
    slug: "privacy-policy",
    title: "Privacy policy",
    subtitle:
      "Your trust is the foundation of our partnership. This policy outlines exactly how RN collects, protects, and respects your personal, wellness, and physiological data.",
    last_updated: "June 9, 2026",
    content: `## Data We Collect
We collect information to deliver a deeply personalized, safe, and effective coaching experience.

## How Your Data is Utilized
Your personal and physiological data is never sold, bartered, or shared with unauthorized third parties.

## Your Rights & Autonomy
You maintain complete ownership of your data and may request an export, correction, or deletion at any time.`,
  },
  {
    slug: "terms-of-service",
    title: "Terms of service",
    subtitle:
      "Clear expectations protect both coach and client. Please review these terms before engaging with RN coaching services.",
    last_updated: "June 9, 2026",
    content: `## Coaching Services
RN provides personalized strength training, conditioning, and nutrition coaching both in-person and online.

## Health & Medical Disclaimer
Before starting any exercise or nutrition program, you confirm that you are in good physical health or have received clearance from a qualified physician.`,
  },
];

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.TIDB_HOST,
    port: Number(process.env.TIDB_PORT || 4000),
    user: process.env.TIDB_USER,
    password: process.env.TIDB_PASSWORD,
    database: process.env.TIDB_DATABASE,
    ssl:
      process.env.TIDB_SSL !== "false"
        ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
        : undefined,
  });

  await conn.query(`CREATE TABLE IF NOT EXISTS rn_site_settings (id INT PRIMARY KEY DEFAULT 1, data JSON NOT NULL, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)`);
  await conn.query(`CREATE TABLE IF NOT EXISTS rn_programs (id INT AUTO_INCREMENT PRIMARY KEY, slug VARCHAR(191) NOT NULL UNIQUE, title VARCHAR(255) NOT NULL, short_description TEXT NOT NULL, level VARCHAR(120) NOT NULL, duration VARCHAR(120) NOT NULL, tags VARCHAR(255) DEFAULT '', image_url TEXT, overview TEXT, availability_note VARCHAR(255) DEFAULT '', included_items JSON, result_quote TEXT, result_author VARCHAR(160) DEFAULT '', result_meta VARCHAR(255) DEFAULT '', sort_order INT DEFAULT 0, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)`);
  await conn.query(`CREATE TABLE IF NOT EXISTS rn_benefits (id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(255) NOT NULL, description TEXT NOT NULL, variant VARCHAR(32) DEFAULT 'default', image_url TEXT, sort_order INT DEFAULT 0)`);
  await conn.query(`CREATE TABLE IF NOT EXISTS rn_process_steps (id INT AUTO_INCREMENT PRIMARY KEY, step_number INT NOT NULL, tab_label VARCHAR(64) NOT NULL, title VARCHAR(255) NOT NULL, description TEXT NOT NULL, sort_order INT DEFAULT 0)`);
  await conn.query(`CREATE TABLE IF NOT EXISTS rn_results (id INT AUTO_INCREMENT PRIMARY KEY, quote TEXT NOT NULL, author_name VARCHAR(160) NOT NULL, author_meta VARCHAR(255) NOT NULL, before_image_url TEXT, after_image_url TEXT, sort_order INT DEFAULT 0)`);
  await conn.query(`CREATE TABLE IF NOT EXISTS rn_faqs (id INT AUTO_INCREMENT PRIMARY KEY, question VARCHAR(500) NOT NULL, answer TEXT NOT NULL, sort_order INT DEFAULT 0)`);
  await conn.query(`CREATE TABLE IF NOT EXISTS rn_insights (id INT AUTO_INCREMENT PRIMARY KEY, slug VARCHAR(191) NOT NULL UNIQUE, title VARCHAR(255) NOT NULL, category VARCHAR(100) NOT NULL, published_date VARCHAR(64) NOT NULL, read_time VARCHAR(64) NOT NULL, author_name VARCHAR(120) NOT NULL DEFAULT 'RN', excerpt TEXT, content LONGTEXT NOT NULL, cover_image_url TEXT, sort_order INT DEFAULT 0, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)`);
  await conn.query(`CREATE TABLE IF NOT EXISTS rn_legal_pages (slug VARCHAR(64) PRIMARY KEY, title VARCHAR(255) NOT NULL, subtitle TEXT, content LONGTEXT NOT NULL, last_updated VARCHAR(64) NOT NULL)`);
  await conn.query(`CREATE TABLE IF NOT EXISTS rn_inquiries (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(160) NOT NULL, email VARCHAR(191) NOT NULL, program_interest VARCHAR(160) NOT NULL, primary_goal VARCHAR(160) NOT NULL, message TEXT NOT NULL, status VARCHAR(32) DEFAULT 'new', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
  await conn.query(`CREATE TABLE IF NOT EXISTS rn_admins (id INT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(191) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL, name VARCHAR(120) NOT NULL DEFAULT 'RN Admin', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);

  const [[s]] = await conn.query("SELECT COUNT(*) as cnt FROM rn_site_settings");
  if (!Number(s.cnt)) {
    await conn.query("INSERT INTO rn_site_settings (id, data) VALUES (1, ?)", [JSON.stringify(INITIAL_SETTINGS)]);
  }

  const [[p]] = await conn.query("SELECT COUNT(*) as cnt FROM rn_programs");
  if (!Number(p.cnt)) {
    for (const item of INITIAL_PROGRAMS) {
      await conn.query(
        `INSERT INTO rn_programs (slug, title, short_description, level, duration, tags, image_url, overview, availability_note, included_items, result_quote, result_author, result_meta, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [item.slug, item.title, item.short_description, item.level, item.duration, item.tags, item.image_url, item.overview, item.availability_note, JSON.stringify(item.included_items), item.result_quote, item.result_author, item.result_meta, item.sort_order]
      );
    }
  }

  const [[b]] = await conn.query("SELECT COUNT(*) as cnt FROM rn_benefits");
  if (!Number(b.cnt)) {
    for (const item of INITIAL_BENEFITS) {
      await conn.query("INSERT INTO rn_benefits (title, description, variant, image_url, sort_order) VALUES (?, ?, ?, ?, ?)", [item.title, item.description, item.variant, item.image_url, item.sort_order]);
    }
  }

  const [[ps]] = await conn.query("SELECT COUNT(*) as cnt FROM rn_process_steps");
  if (!Number(ps.cnt)) {
    for (const item of INITIAL_PROCESS_STEPS) {
      await conn.query("INSERT INTO rn_process_steps (step_number, tab_label, title, description, sort_order) VALUES (?, ?, ?, ?, ?)", [item.step_number, item.tab_label, item.title, item.description, item.sort_order]);
    }
  }

  const [[r]] = await conn.query("SELECT COUNT(*) as cnt FROM rn_results");
  if (!Number(r.cnt)) {
    for (const item of INITIAL_RESULTS) {
      await conn.query("INSERT INTO rn_results (quote, author_name, author_meta, before_image_url, after_image_url, sort_order) VALUES (?, ?, ?, ?, ?, ?)", [item.quote, item.author_name, item.author_meta, item.before_image_url, item.after_image_url, item.sort_order]);
    }
  }

  const [[f]] = await conn.query("SELECT COUNT(*) as cnt FROM rn_faqs");
  if (!Number(f.cnt)) {
    for (const item of INITIAL_FAQS) {
      await conn.query("INSERT INTO rn_faqs (question, answer, sort_order) VALUES (?, ?, ?)", [item.question, item.answer, item.sort_order]);
    }
  }

  const [[ins]] = await conn.query("SELECT COUNT(*) as cnt FROM rn_insights");
  if (!Number(ins.cnt)) {
    for (const item of INITIAL_INSIGHTS) {
      await conn.query(
        `INSERT INTO rn_insights (slug, title, category, published_date, read_time, author_name, excerpt, content, cover_image_url, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [item.slug, item.title, item.category, item.published_date, item.read_time, item.author_name, item.excerpt, item.content, item.cover_image_url, item.sort_order]
      );
    }
  }

  const [[l]] = await conn.query("SELECT COUNT(*) as cnt FROM rn_legal_pages");
  if (!Number(l.cnt)) {
    for (const item of INITIAL_LEGAL) {
      await conn.query("INSERT INTO rn_legal_pages (slug, title, subtitle, content, last_updated) VALUES (?, ?, ?, ?, ?)", [item.slug, item.title, item.subtitle, item.content, item.last_updated]);
    }
  }

  const [[a]] = await conn.query("SELECT COUNT(*) as cnt FROM rn_admins");
  if (!Number(a.cnt)) {
    const email = (process.env.ADMIN_EMAIL || "admin@rn-training.com").trim().toLowerCase();
    const pass = process.env.ADMIN_PASSWORD || "Admin@123";
    const hash = await bcrypt.hash(pass, 10);
    await conn.query("INSERT INTO rn_admins (email, password_hash, name) VALUES (?, ?, ?)", [email, hash, "RN Admin"]);
  }

  console.log("All 10 rn_* tables created and seeded in TiDB successfully!");
  await conn.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

