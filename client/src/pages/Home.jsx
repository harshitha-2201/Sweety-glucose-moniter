
import { useNavigate } from "react-router-dom";
import {
  HeartPulse,
  Activity,
  ChartNoAxesCombined,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-xl text-white">
            <HeartPulse size={24} />
          </div>
          <span className="text-2xl font-bold text-blue-800">
            Sweety
          </span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/login")}
            className="text-blue-700 font-semibold px-4 py-2"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold"
          >
            Register
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">

          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <HeartPulse size={17} />
            Your Personal Glucose Tracker
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight max-w-4xl mx-auto">
            Take Control of Your
            <span className="text-blue-600"> Glucose Health</span>
          </h1>

          <p className="text-slate-500 text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
            Sweety helps you record daily blood glucose readings,
            monitor your progress, and understand your health
            through simple daily and monthly reports.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">
            <button
              onClick={() => navigate("/signup")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
            >
              Get Started
              <ArrowRight size={19} />
            </button>

            <button
              onClick={() => navigate("/login")}
              className="border border-blue-200 bg-white hover:bg-blue-50 text-blue-700 px-8 py-4 rounded-xl font-semibold"
            >
              Login to Account
            </button>
          </div>

          <div className="mt-16 max-w-3xl mx-auto bg-white border border-blue-100 rounded-2xl shadow-xl shadow-blue-100/50 p-8">
            <div className="bg-blue-50 rounded-2xl p-8">
              <HeartPulse size={65} className="text-blue-600 mx-auto" />
              <h3 className="text-xl font-bold text-blue-900 mt-4">
                Your Health, Your Progress
              </h3>
              <p className="text-slate-500 mt-2">
                Record. Track. Understand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">
            Everything You Need in One Place
          </h2>
          <p className="text-slate-500 mt-3">
            Simple tools to help you manage your glucose records.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">

          <div className="border border-blue-100 rounded-2xl p-7 hover:shadow-lg transition">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-xl w-fit">
              <Activity size={28} />
            </div>
            <h3 className="font-bold text-xl mt-5 text-slate-800">
              Daily Tracking
            </h3>
            <p className="text-slate-500 mt-3 leading-relaxed">
              Easily record and manage your daily glucose readings
              across four time slots.
            </p>
          </div>

          <div className="border border-blue-100 rounded-2xl p-7 hover:shadow-lg transition">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-xl w-fit">
              <ChartNoAxesCombined size={28} />
            </div>
            <h3 className="font-bold text-xl mt-5 text-slate-800">
              Detailed Reports
            </h3>
            <p className="text-slate-500 mt-3 leading-relaxed">
              Review daily and monthly summaries with highest,
              lowest, and average readings.
            </p>
          </div>

          <div className="border border-blue-100 rounded-2xl p-7 hover:shadow-lg transition">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-xl w-fit">
              <ShieldCheck size={28} />
            </div>
            <h3 className="font-bold text-xl mt-5 text-slate-800">
              Secure Records
            </h3>
            <p className="text-slate-500 mt-3 leading-relaxed">
              Access your personal glucose records through
              your authenticated account.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#102B50] text-white text-center py-7">
        <p className="font-semibold">Sweety – Glucose Tracker</p>
        <p className="text-blue-200 text-sm mt-2">
          Your personal glucose tracking companion.
        </p>
      </footer>

    </div>
  );
}

export default Home;
