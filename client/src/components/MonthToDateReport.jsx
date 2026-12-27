import { useState } from "react";
import API from "../services/api";

function MonthToDateReport() {
    const today = new Date().toLocaleDateString("en-CA");

    const [selectedDate, setSelectedDate] = useState(today);
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchReport = async () => {
        setLoading(true);
        setError("");
        setReport(null);

        try {
            const response = await API.get(
                `/reports/month-to-date?date=${selectedDate}`
            );

            setReport(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to fetch month-to-date report"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow p-6 mt-8">
            <h2 className="text-xl font-bold text-blue-700 mb-5">
                Month-to-Date Report
            </h2>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="border rounded-lg p-3"
                />

                <button
                    onClick={fetchReport}
                    disabled={loading || !selectedDate}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
                >
                    {loading ? "Loading..." : "Generate Report"}
                </button>
            </div>

            {error && (
                <p className="text-red-500 mb-4">{error}</p>
            )}

            {report && (
                <>
                    <p className="text-gray-500 mb-4">
                        Report period: {report.start_date} to {report.end_date}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-blue-50 p-5 rounded-lg">
                            <p className="text-gray-500">Highest</p>
                            <h3 className="text-2xl font-bold text-blue-700">
                                {report.summary.highest ?? "-"} mg/dL
                            </h3>
                        </div>

                        <div className="bg-green-50 p-5 rounded-lg">
                            <p className="text-gray-500">Lowest</p>
                            <h3 className="text-2xl font-bold text-green-700">
                                {report.summary.lowest ?? "-"} mg/dL
                            </h3>
                        </div>

                        <div className="bg-purple-50 p-5 rounded-lg">
                            <p className="text-gray-500">Average</p>
                            <h3 className="text-2xl font-bold text-purple-700">
                                {report.summary.average == null
                                    ? "-"
                                    : Number(report.summary.average).toFixed(1)} mg/dL
                            </h3>
                        </div>

                        <div className="bg-orange-50 p-5 rounded-lg">
                            <p className="text-gray-500">Total Readings</p>
                            <h3 className="text-2xl font-bold text-orange-700">
                                {report.summary.total_readings}
                            </h3>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default MonthToDateReport;