
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  ChartNoAxesCombined,
  HeartPulse,
  LogOut,
  Bell,
  TrendingUp,
  TrendingDown,
  Pencil,
  Trash2,
  X,
  Check,
  CalendarDays,
} from "lucide-react";

import API from "../services/api";
import AddReading from "../components/AddReading";
import DailyReport from "../components/DailyReport";
import MonthToDateReport from "../components/MonthToDateReport";
import PreviousMonthReport from "../components/PreviousMonthReport";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    reading_date: "",
    time_slot: "",
    value: "",
  });

  const fetchReadings = async () => {
    try {
      const response = await API.get("/readings");
      setReadings(response.data.readings);
      setError("");
    } catch (error) {
      setError(error.response?.data?.message || "Unable to fetch readings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReadings();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleEdit = (reading) => {
    const date = new Date(reading.reading_date);

    const formattedDate = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    setEditingId(reading.id);
    setEditForm({
      reading_date: formattedDate,
      time_slot: reading.time_slot,
      value: reading.value,
    });
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (id) => {
    try {
      await API.put(`/readings/${id}`, {
        ...editForm,
        value: Number(editForm.value),
      });

      setEditingId(null);
      await fetchReadings();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update reading");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this reading?")) {
      return;
    }

    try {
      await API.delete(`/readings/${id}`);
      await fetchReadings();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete reading");
    }
  };

  const values = readings.map((item) => Number(item.value));

  const highest = values.length ? Math.max(...values) : "-";
  const lowest = values.length ? Math.min(...values) : "-";
  const average = values.length
    ? (
        values.reduce((sum, value) => sum + value, 0) / values.length
      ).toFixed(1)
    : "-";

  const navigation = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "readings", label: "Readings", icon: ClipboardList },
    { id: "add", label: "Add Reading", icon: PlusCircle },
    { id: "reports", label: "Analytics & Reports", icon: ChartNoAxesCombined },
  ];

  const summaryCards = [
    {
      label: "Total Readings",
      value: readings.length,
      icon: Activity,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Highest Reading",
      value: highest,
      icon: TrendingUp,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Lowest Reading",
      value: lowest,
      icon: TrendingDown,
      color: "text-sky-600",
      bg: "bg-sky-50",
    },
    {
      label: "Average Reading",
      value: average,
      icon: HeartPulse,
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FC] md:flex">

      {/* Sidebar */}
      <aside className="bg-[#102B50] text-white md:w-64 md:min-h-screen md:fixed md:inset-y-0 flex flex-col">

        <div className="px-6 py-7 flex items-center gap-3 border-b border-white/10">
          <div className="bg-blue-500 p-2.5 rounded-xl">
            <HeartPulse size={25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-wide">Sweety</h1>
            <p className="text-blue-200 text-xs">Glucose Tracker</p>
          </div>
        </div>

        <div className="px-4 pt-8">
          <p className="text-blue-300 text-xs font-semibold uppercase tracking-widest px-3 mb-4">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                    active
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 mb-3">
            <div className="bg-blue-400/20 text-blue-100 rounded-full w-10 h-10 flex items-center justify-center font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm truncate">
                {user?.name || "User"}
              </p>
              <p className="text-blue-300 text-xs">Patient Account</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-blue-100 hover:bg-red-500/20 hover:text-white rounded-xl text-sm transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-w-0">

        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-5 md:px-8 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Workspace / Dashboard</p>
            <h2 className="font-semibold text-slate-800 mt-1">
              {navigation.find((item) => item.id === activeTab)?.label}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button
              aria-label="Notifications"
              className="p-2 text-slate-500 hover:bg-blue-50 rounded-full"
            >
              <Bell size={20} />
            </button>
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-slate-700">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-slate-400">Welcome back</p>
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8 max-w-7xl mx-auto">

          {/* Overview */}
          {activeTab === "overview" && (
            <>
              <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-[#17365D]">
                  Good to see you, {user?.name || "User"}!
                </h1>
                <p className="text-slate-500 mt-2">
                  Here's an overview of your glucose tracking activity.
                </p>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                {summaryCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <div
                      key={card.label}
                      className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition"
                    >
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-slate-500">{card.label}</p>
                        <div className={`${card.bg} ${card.color} p-3 rounded-xl`}>
                          <Icon size={21} />
                        </div>
                      </div>

                      <h3 className="text-3xl font-bold text-[#17365D] mt-5">
                        {card.value}
                        {card.label !== "Total Readings" && card.value !== "-"
                          ? <span className="text-sm font-medium text-slate-400 ml-1">mg/dL</span>
                          : ""}
                      </h3>
                    </div>
                  );
                })}
              </div>

              {/* Welcome Banner */}
              <div className="bg-gradient-to-r from-[#174A8B] to-[#2563EB] rounded-2xl p-6 md:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-8 shadow-lg shadow-blue-200">
                <div>
                  <p className="text-blue-100 text-sm mb-2">Your health journey</p>
                  <h3 className="text-xl md:text-2xl font-bold">
                    Stay consistent with your daily tracking.
                  </h3>
                  <p className="text-blue-100 text-sm mt-2">
                    Record your readings and review your progress.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab("add")}
                  className="bg-white text-blue-700 hover:bg-blue-50 px-5 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 whitespace-nowrap"
                >
                  <PlusCircle size={18} />
                  Add Reading
                </button>
              </div>

              {/* Recent Readings */}
              <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
                <div className="flex justify-between items-center mb-5">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">
                      Recent Readings
                    </h3>
                    <p className="text-slate-400 text-sm mt-1">
                      Your latest recorded glucose values
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab("readings")}
                    className="text-blue-600 text-sm font-semibold hover:underline"
                  >
                    View all
                  </button>
                </div>

                {loading && <p className="text-slate-500">Loading readings...</p>}
                {error && <p className="text-red-500">{error}</p>}

                {!loading && !error && readings.length === 0 && (
                  <p className="text-slate-400 py-8 text-center">
                    No readings recorded yet.
                  </p>
                )}

                {!loading && !error && readings.slice(0, 5).map((reading) => (
                  <div
                    key={reading.id}
                    className="flex items-center justify-between py-4 border-t border-slate-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                        <Activity size={19} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-700 text-sm">
                          {reading.time_slot}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {new Date(reading.reading_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <p className="font-bold text-blue-700">
                      {reading.value} <span className="text-xs text-slate-400">mg/dL</span>
                    </p>
                  </div>
                ))}
              </section>
            </>
          )}

          {/* Readings */}
          {activeTab === "readings" && (
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-xl font-bold text-slate-800">
                    Glucose Readings
                  </h1>
                  <p className="text-sm text-slate-400 mt-1">
                    Manage your recorded readings
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab("add")}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm flex items-center gap-2"
                >
                  <PlusCircle size={17} /> Add
                </button>
              </div>

              {loading && <p>Loading readings...</p>}
              {error && <p className="text-red-500">{error}</p>}

              {!loading && !error && readings.length === 0 && (
                <p className="text-slate-400 py-8 text-center">
                  No readings available yet.
                </p>
              )}

              {!loading && !error && readings.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left min-w-[650px]">
                    <thead>
                      <tr className="bg-blue-50 text-blue-900 text-sm">
                        <th className="p-4 rounded-l-xl">Date</th>
                        <th className="p-4">Time Slot</th>
                        <th className="p-4">Glucose Value</th>
                        <th className="p-4 rounded-r-xl">Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {readings.map((reading) => (
                        <tr key={reading.id} className="border-b border-slate-100 hover:bg-blue-50/50">
                          <td className="p-4 text-sm text-slate-600">
                            {editingId === reading.id ? (
                              <input
                                type="date"
                                name="reading_date"
                                value={editForm.reading_date}
                                onChange={handleEditChange}
                                className="border rounded-lg p-2"
                              />
                            ) : new Date(reading.reading_date).toLocaleDateString()}
                          </td>

                          <td className="p-4 text-sm text-slate-600">
                            {editingId === reading.id ? (
                              <select
                                name="time_slot"
                                value={editForm.time_slot}
                                onChange={handleEditChange}
                                className="border rounded-lg p-2"
                              >
                                <option>Morning</option>
                                <option>After breakfast</option>
                                <option>After lunch</option>
                                <option>After dinner</option>
                              </select>
                            ) : reading.time_slot}
                          </td>

                          <td className="p-4 font-bold text-blue-700">
                            {editingId === reading.id ? (
                              <input
                                type="number"
                                name="value"
                                min="40"
                                max="600"
                                value={editForm.value}
                                onChange={handleEditChange}
                                className="border rounded-lg p-2 w-24"
                              />
                            ) : `${reading.value} mg/dL`}
                          </td>

                          <td className="p-4">
                            {editingId === reading.id ? (
                              <div className="flex gap-3">
                                <button onClick={() => handleUpdate(reading.id)} className="text-green-600">
                                  <Check size={19} />
                                </button>
                                <button onClick={() => setEditingId(null)} className="text-slate-400">
                                  <X size={19} />
                                </button>
                              </div>
                            ) : (
                              <div className="flex gap-3">
                                <button onClick={() => handleEdit(reading)} className="text-blue-600 hover:text-blue-800">
                                  <Pencil size={17} />
                                </button>
                                <button onClick={() => handleDelete(reading.id)} className="text-red-500 hover:text-red-700">
                                  <Trash2 size={17} />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {/* Add Reading */}
          {activeTab === "add" && (
            <div>
              <div className="mb-6">
                <h1 className="text-xl font-bold text-slate-800">Add New Reading</h1>
                <p className="text-sm text-slate-400 mt-1">
                  Record your blood glucose measurement.
                </p>
              </div>
              <AddReading onReadingAdded={fetchReadings} />
            </div>
          )}

          {/* Reports */}
          {activeTab === "reports" && (
            <div className="space-y-6">
              <div className="mb-6">
                <h1 className="text-xl font-bold text-slate-800">Analytics & Reports</h1>
                <p className="text-sm text-slate-400 mt-1">
                  Review your daily and monthly glucose reports.
                </p>
              </div>
              <DailyReport />
              <MonthToDateReport />
              <PreviousMonthReport />
            </div>
          )}

        </div>

        <footer className="text-center text-xs text-slate-400 py-6 border-t border-slate-200">
          © {new Date().getFullYear()} Sweety · Glucose Tracker
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
