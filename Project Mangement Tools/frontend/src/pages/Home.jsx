"use client";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";


export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // ---------------- NAVBAR ----------------
  const HomeNavbar = () => (
    <nav className="w-full px-10 py-4 fixed top-0 left-0 bg-white/70 backdrop-blur-lg border-b border-gray-200 flex justify-between items-center z-50">
      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        PM Tool
      </h1>

      <div className="flex gap-8 items-center">
        {["Features", "Pricing", "About", "Team", "FAQ"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-gray-700 hover:text-blue-600 transition-all font-medium"
          >
            {item}
          </a>
        ))}

        <a
          href="/login"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow"
        >
          Login
        </a>
      </div>
    </nav>
  );

  // ---------------- FEATURE CARD ----------------
  const FeatureCard = ({ icon, title, description }) => (
    <div
      data-aos="zoom-in"
      className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-3 border border-gray-200"
    >
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-2xl font-semibold mb-3 text-gray-800">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );

  // ---------------- TEAM MEMBER CARD ----------------
  const TeamCard = ({ name, role }) => (
    <div
      data-aos="fade-up"
      className="p-6 bg-white rounded-lg shadow hover:shadow-xl transition transform hover:-translate-y-1"
    >
      <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4"></div>
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="text-sm text-gray-500">{role}</p>
    </div>
  );

  // ---------------- FAQ ITEM ----------------
  const FAQItem = ({ q, a }) => (
    <div className="mb-6">
      <h3 className="font-bold text-lg text-gray-800">{q}</h3>
      <p className="text-gray-600 mt-1">{a}</p>
    </div>
  );

  // ---------------- FOOTER ----------------
  const HomeFooter = () => (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="text-center space-y-4">
        <h2 className="text-xl font-bold text-white">Project Management Tool</h2>
        <p className="text-sm">
          © {new Date().getFullYear()} PM Tool — All Rights Reserved.
        </p>

        <div className="flex justify-center gap-6 text-gray-400">
          <a href="#" className="hover:text-white transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition">
            Terms of Use
          </a>
          <a href="#" className="hover:text-white transition">
            Support
          </a>
        </div>
      </div>
    </footer>
  );

  // ---------------- HOME UI ----------------
  return (
    <div className="bg-gray-50 overflow-x-hidden">
      <HomeNavbar />

      {/* Hero Section */}
      <section className="h-[95vh] bg-gradient-to-br from-blue-700 to-indigo-800 text-white flex items-center justify-center text-center px-6">
        <div data-aos="fade-up">
          <h1 className="text-6xl font-extrabold mb-6">
            Manage Projects Like a Pro 🚀
          </h1>
          <p className="text-lg max-w-3xl mx-auto mb-8 opacity-90">
            A powerful, modern & elegant project management system to organize
            your work, track tasks, collaborate and deliver faster.
          </p>

          <a
            href="/register"
            className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg shadow-xl hover:bg-gray-200 transition transform hover:scale-105"
          >
            Get Started Free →
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gray-100">
        <h2
          data-aos="fade-up"
          className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
        >
          Powerful Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-10">
          <FeatureCard
            icon="🗂"
            title="Project Management"
            description="Create & manage multiple projects with dashboards, deadlines & tracking."
          />
          <FeatureCard
            icon="📌"
            title="Task Tracking"
            description="Assign tasks, update status, set deadlines, and track progress."
          />
          <FeatureCard
            icon="⚡"
            title="Lightning Fast UI"
            description="Smooth animations, responsive design & a clean user interface."
          />
          <FeatureCard
            icon="👥"
            title="Team Collaboration"
            description="Add team members and work together efficiently."
          />
          <FeatureCard
            icon="📊"
            title="Progress Insights"
            description="Track completed tasks and project performance instantly."
          />
          <FeatureCard
            icon="🔒"
            title="Secure Access"
            description="Secure login, authentication and protected routes."
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white px-10">
        <h2
          data-aos="fade-up"
          className="text-4xl font-bold text-center mb-12 text-gray-800"
        >
          Pricing Plans
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {/* Free */}
          <div
            className="p-8 bg-gray-100 rounded-xl shadow hover:shadow-xl transition"
            data-aos="fade-up"
          >
            <h3 className="text-2xl font-bold mb-2">Free</h3>
            <p className="text-gray-600 mb-6">For Students & Beginners</p>
            <p className="text-4xl font-extrabold mb-6">₹0 /month</p>
            <ul className="text-gray-700 space-y-2 mb-6">
              <li>✔ 3 Projects</li>
              <li>✔ 10 Tasks</li>
              <li>✔ Basic Support</li>
            </ul>
            <a className="px-6 py-2 bg-blue-600 text-white rounded-lg block text-center">
              Choose Plan
            </a>
          </div>

          {/* Pro */}
          <div
            className="p-8 bg-blue-600 text-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition"
            data-aos="fade-up"
          >
            <h3 className="text-2xl font-bold mb-2">Pro</h3>
            <p className="opacity-90 mb-6">For Working Professionals</p>
            <p className="text-4xl font-extrabold mb-6">₹499 /month</p>
            <ul className="space-y-2 mb-6">
              <li>✔ Unlimited Projects</li>
              <li>✔ Unlimited Tasks</li>
              <li>✔ Team Collaboration</li>
            </ul>
            <a className="px-6 py-2 bg-white text-blue-600 rounded-lg block text-center">
              Choose Plan
            </a>
          </div>

          {/* Enterprise */}
          <div
            className="p-8 bg-gray-100 rounded-xl shadow hover:shadow-xl transition"
            data-aos="fade-up"
          >
            <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
            <p className="text-gray-600 mb-6">For Companies & Teams</p>
            <p className="text-4xl font-extrabold mb-6">₹1499 /month</p>
            <ul className="text-gray-700 space-y-2 mb-6">
              <li>✔ Priority Support</li>
              <li>✔ Custom Integrations</li>
              <li>✔ Admin Dashboard</li>
            </ul>
            <a className="px-6 py-2 bg-blue-600 text-white rounded-lg block text-center">
              Choose Plan
            </a>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-gray-100 px-10 text-center">
        <h2
          data-aos="fade-up"
          className="text-4xl font-bold mb-12 text-gray-800"
        >
          Meet The Team
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <TeamCard name="Gaurav Yadav" role="Founder & Developer" />
          <TeamCard name="Rahul Sharma" role="UI/UX Designer" />
          <TeamCard name="Neha Verma" role="Backend Engineer" />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white px-10 max-w-4xl mx-auto">
        <h2
          data-aos="fade-up"
          className="text-4xl font-bold mb-12 text-center text-gray-800"
        >
          Frequently Asked Questions
        </h2>

        <FAQItem
          q="Is PM Tool free to use?"
          a="Yes! PM Tool includes a free plan for students and individual developers."
        />
        <FAQItem
          q="Can I add team members?"
          a="Yes, you can add unlimited team members in the Pro and Enterprise plans."
        />
        <FAQItem
          q="Is my data secure?"
          a="Absolutely! PM Tool uses secure authentication and protected APIs."
        />
      </section>

      <HomeFooter />
    </div>
  );
}
