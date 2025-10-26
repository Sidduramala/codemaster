/*
  FINAL — Coding Ninjas Clone
  ALL ERRORS FIXED
  JAVASCRIPT COVER 100% WORKING
*/

import React, { useState } from "react";

/* ------------------- Sample Data — ALL IMAGES WORKING ------------------- */
const COURSES = [
  {
    id: "js-bootcamp",
    title: "JavaScript Bootcamp",
    short: "Master modern JavaScript from basics to advanced.",
    price: 1299,
    level: "Beginner to Advanced",
    students: 4580,
    hours: 80,
    tags: ["JavaScript", "Frontend", "ESNext"],
    // FIXED: 100% WORKING JS IMAGE
    cover: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "data-structures",
    title: "Data Structures & Algorithms",
    short: "Build efficient algorithms for real-world problems.",
    price: 1799,
    level: "Intermediate to Advanced",
    students: 6120,
    hours: 120,
    tags: ["DSA", "Algorithms", "Prep"],
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "python-for-devs",
    title: "Python for Developers",
    short: "Build web apps, scripts and automate tasks using Python.",
    price: 999,
    level: "Beginner to Intermediate",
    students: 3890,
    hours: 60,
    tags: ["Python", "Back-end"],
    cover: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "machine-learning",
    title: "Machine Learning A-Z",
    short: "From linear models to deep learning, practical approach.",
    price: 2199,
    level: "Intermediate to Advanced",
    students: 2700,
    hours: 140,
    tags: ["ML", "AI", "Deep Learning"],
    cover: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=800&q=80"
  },
];

const INSTRUCTORS = [
  { name: "Ankit Sharma", title: "Senior Instructor — DSA", avatar: "https://i.pravatar.cc/150?img=3" },
  { name: "Priya Verma", title: "Frontend Mentor", avatar: "https://i.pravatar.cc/150?img=5" },
  { name: "Rohit Kumar", title: "ML Researcher", avatar: "https://i.pravatar.cc/150?img=7" },
  { name: "Shreya Patel", title: "Python Expert", avatar: "https://i.pravatar.cc/150?img=8" },
];

/* ------------------- UI Helpers ------------------- */
function Container({ children, className = "" }) {
  return <div className={`max-w-7xl mx-auto px-4 md:px-6 ${className}`}>{children}</div>;
}
function Badge({ children }) {
  return (
    <span className="inline-block bg-orange-100 text-orange-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
      {children}
    </span>
  );
}

/* ------------------- Navbar ------------------- */
function Navbar({ onNavigate, onOpenAuth }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow sticky top-0 z-40">
      <Container className="py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate("home")}>
          <div className="w-10 h-10 rounded-md bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold">
            CN
          </div>
          <div className="font-bold text-lg text-gray-800">Coding Ninjas</div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-gray-700">
          <button onClick={() => onNavigate("courses")} className="hover:text-orange-600">
            Courses
          </button>
          <button onClick={() => onNavigate("mentorship")} className="hover:text-orange-600">
            Mentorship
          </button>
          <button onClick={() => onNavigate("pricing")} className="hover:text-orange-600">
            Pricing
          </button>
          <button onClick={() => onNavigate("blog")} className="hover:text-orange-600">
            Blog
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenAuth(true)}
            className="px-4 py-2 border border-orange-500 text-orange-600 rounded-md font-medium"
          >
            Login
          </button>
          <button
            onClick={() => onNavigate("courses")}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md"
          >
            Enroll
          </button>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <div className="md:hidden bg-gray-50 border-t">
          <div className="p-4 flex flex-col gap-3">
            <button onClick={() => { onNavigate("courses"); setOpen(false); }}>Courses</button>
            <button onClick={() => { onNavigate("mentorship"); setOpen(false); }}>Mentorship</button>
            <button onClick={() => { onNavigate("pricing"); setOpen(false); }}>Pricing</button>
            <button onClick={() => { onOpenAuth(true); setOpen(false); }}>Login</button>
          </div>
        </div>
      )}
    </header>
  );
}

/* ------------------- Hero ------------------- */
function Hero({ onCTAClick }) {
  return (
    <section className="relative bg-gradient-to-r from-orange-100 via-orange-50 to-white py-16 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/patterns/dot-grid.png')] opacity-20"></div>

      <Container className="relative flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-6/12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Upskill with industry-relevant courses<br />and mentorship
          </h1>
          <p className="mt-4 text-gray-600">
            Hands-on projects, peer support, and expert mentors to help you land your dream job.
          </p>
          <div className="mt-6 flex gap-3">
            <button
              onClick={onCTAClick}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 hover:scale-105 transition-transform duration-200 text-white rounded-md font-semibold"
            >
              Explore Courses
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100">
              View Pricing
            </button>
          </div>
        </div>

        <div className="md:w-6/12 flex justify-center items-center h-80 md:h-96 bg-white rounded-2xl shadow-lg p-6">
          <div className="w-full h-full max-w-md max-h-80 rounded-xl overflow-hidden shadow-2xl border-8 border-white">
            <img
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80"
              alt="Group of Students Learning"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------- Highlights ------------------- */
function Highlights() {
  const data = [
    { number: "50K+", label: "Students Trained" },
    { number: "200+", label: "Courses & Tracks" },
    { number: "100+", label: "Expert Mentors" },
    { number: "95%", label: "Placement Rate" },
  ];

  return (
    <section className="bg-white py-12 border-t border-gray-100">
      <Container className="grid grid-cols-2 md:grid-cols-4 text-center gap-6">
        {data.map((item) => (
          <div key={item.label}>
            <div className="text-3xl font-bold text-orange-600">{item.number}</div>
            <div className="text-gray-600 text-sm">{item.label}</div>
          </div>
        ))}
      </Container>
    </section>
  );
}

/* ------------------- Course Card & List ------------------- */
function CourseCard({ course, onOpen }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-transform duration-300 hover:-translate-y-1">
      <img
        src={course.cover}
        alt={course.title}
        className="h-44 w-full object-cover rounded-t-xl"
        loading="lazy"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800">{course.title}</h3>
        <p className="text-sm text-gray-600 mt-1">{course.short}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {course.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-gray-500">{course.level}</div>
          <div className="font-bold text-orange-600 text-lg">₹{course.price}</div>
        </div>
        <div className="mt-4 flex gap-3">
          <button
            onClick={() => onOpen(course)}
            className="w-1/2 border border-orange-400 text-orange-600 py-2 rounded-md"
          >
            View
          </button>
          <button className="w-1/2 bg-orange-500 text-white py-2 rounded-md">Enroll</button>
        </div>
      </div>
    </div>
  );
}

function Courses({ data, onOpenCourse }) {
  return (
    <section className="bg-gray-50 py-16">
      <Container>
        <h2 className="text-2xl font-bold text-gray-900">Our Top Courses</h2>
        <p className="text-gray-600">Choose from our most popular learning paths</p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((c) => (
            <CourseCard key={c.id} course={c} onOpen={onOpenCourse} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------- Testimonials ------------------- */
function Testimonials() {
  const reviews = [
    { name: "Ravi Kumar", feedback: "The mentorship and DSA course helped me get placed at Amazon!" },
    { name: "Sneha Patel", feedback: "Clear teaching style and helpful projects." },
    { name: "Arjun Singh", feedback: "Loved the structured Python course and coding challenges." },
  ];

  return (
    <section className="bg-orange-50 py-16">
      <Container>
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">
          What Our Students Say
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow text-center">
              <p className="text-gray-600 mb-4 italic">"{r.feedback}"</p>
              <div className="font-semibold text-orange-600">{r.name}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------- Instructors ------------------- */
function InstructorsSection() {
  return (
    <section className="bg-white py-16">
      <Container>
        <h2 className="text-2xl font-bold text-gray-900 text-center">Meet Our Instructors</h2>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {INSTRUCTORS.map((ins, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-lg p-4 text-center shadow-sm hover:shadow-md transition"
            >
              <img src={ins.avatar} alt={ins.name} className="w-20 h-20 rounded-full mx-auto" />
              <div className="mt-3 font-semibold text-gray-800">{ins.name}</div>
              <div className="text-sm text-gray-500">{ins.title}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------- Pricing ------------------- */
function PricingSection() {
  const plans = [
    { name: "Starter", price: 499, features: ["10+ beginner courses", "Community support"], highlight: false },
    { name: "Pro", price: 1499, features: ["Projects & mentorship", "Mock interviews"], highlight: true },
    { name: "Premium", price: 2999, features: ["1:1 coaching", "Placement support"], highlight: false },
  ];

  return (
    <section className="bg-gradient-to-br from-orange-50 to-white py-16">
      <Container>
        <h2 className="text-2xl font-bold text-gray-900 text-center">Pricing Plans</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div
              key={i}
              className={`p-6 rounded-xl shadow-md bg-white text-center transform transition ${
                p.highlight ? "scale-105 border-2 border-orange-500" : ""
              }`}
            >
              <div className="text-sm text-gray-500">{p.name}</div>
              <div className="text-3xl font-bold text-orange-600 mt-2">₹{p.price}</div>
              <ul className="mt-4 text-gray-700 text-sm space-y-1">
                {p.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <button
                className={`mt-6 w-full py-2 rounded-md ${
                  p.highlight ? "bg-orange-600 text-white" : "border border-orange-500 text-orange-600"
                }`}
              >
                Select
              </button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------- FAQ ------------------- */
function FAQSection() {
  const faqs = [
    { q: "Do I get a certificate?", a: "Yes, every completed course includes a certificate." },
    { q: "Are courses self-paced?", a: "Most are self-paced, while mentorship tracks have live sessions." },
    { q: "Is there a refund policy?", a: "Yes, a 7-day full refund policy applies." },
  ];
  const [open, setOpen] = useState(null);

  return (
    <section className="bg-gray-100 py-16">
      <Container>
        <h2 className="text-2xl font-bold text-gray-900 text-center">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 max-w-3xl mx-auto space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white border rounded-md p-4">
              <button
                className="flex justify-between w-full text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-gray-800">{f.q}</span>
                <span>{open === i ? "-" : "+"}</span>
              </button>
              {open === i && <p className="mt-3 text-sm text-gray-600">{f.a}</p>}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------- Footer ------------------- */
function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <Container className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white">Coding Ninjas</h3>
          <p className="text-sm mt-2 text-gray-400">Build skills. Build career.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Company</h4>
          <ul className="text-sm text-gray-400 mt-2 space-y-1">
            <li>About</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Legal</h4>
          <ul className="text-sm text-gray-400 mt-2 space-y-1">
            <li>Terms</li>
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
          </ul>
        </div>
      </Container>
      <p className="text-center text-gray-500 text-sm mt-8">
        © 2025 Coding Ninjas Clone — Built with React & Tailwind
      </p>
    </footer>
  );
}

/* ------------------- Modals ------------------- */
function CourseModal({ course, onClose }) {
  if (!course) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-3xl w-full overflow-hidden shadow-lg">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            X
          </button>
        </div>
        <div className="p-6 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <img src={course.cover} alt={course.title} className="w-full h-56 object-cover rounded-md" />
            <p className="mt-4 text-gray-700">{course.short}</p>
            <ul className="mt-4 list-disc list-inside text-sm text-gray-700">
              <li>Comprehensive curriculum</li>
              <li>Projects & quizzes</li>
              <li>1:1 mentor support</li>
            </ul>
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-md p-4 text-center">
            <div className="text-sm text-gray-500">Price</div>
            <div className="text-2xl font-bold text-orange-600">₹{course.price}</div>
            <button className="w-full mt-4 py-2 bg-orange-500 text-white rounded-md">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuthModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden">
        <div className="p-6">
          <h3 className="text-lg font-bold">Login to your account</h3>
          <p className="text-sm text-gray-500">Enter your email to continue</p>
          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              onClose();
            }}
          >
            <input type="email" required placeholder="Email" className="w-full border px-3 py-2 rounded-md" />
            <input type="password" required placeholder="Password" className="w-full border px-3 py-2 rounded-md" />
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">Forgot password?</div>
            </div>
            <div className="mt-3 flex gap-2">
              <button type="submit" className="w-full py-2 bg-orange-500 text-white rounded-md">
                Login
              </button>
              <button type="button" onClick={onClose} className="w-full py-2 border rounded-md">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ------------------- Main App ------------------- */
export default function App() {
  const [page, setPage] = useState("home");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar onNavigate={setPage} onOpenAuth={() => setAuthOpen(true)} />

      <main className="flex-1">
        {page === "home" && (
          <>
            <Hero onCTAClick={() => setPage("courses")} />
            <Highlights />
            <Courses data={COURSES} onOpenCourse={setSelectedCourse} />
            <Testimonials />
            <InstructorsSection />
            <PricingSection />
            <FAQSection />
          </>
        )}

        {page === "courses" && (
          <>
            <div className="py-6 bg-white">
              <Container>
                <h1 className="text-3xl font-bold">Courses</h1>
                <p className="text-gray-600 mt-1">Explore all our courses and specializations</p>
              </Container>
            </div>
            <Courses data={COURSES} onOpenCourse={setSelectedCourse} />
          </>
        )}

        {page === "pricing" && <PricingSection />}

        {page === "mentorship" && (
          <section className="py-16">
            <Container>
              <h2 className="text-2xl font-bold">Mentorship & Career Support</h2>
              <p className="text-gray-600 mt-2">Guided learning, project reviews and mock interviews.</p>
            </Container>
          </section>
        )}

        {page === "blog" && (
          <section className="py-16">
            <Container>
              <h2 className="text-2xl font-bold">Blog</h2>
              <p className="text-gray-600 mt-2">Latest articles, interview experiences and tutorials.</p>
            </Container>
          </section>
        )}
      </main>

      <Footer />

      <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}