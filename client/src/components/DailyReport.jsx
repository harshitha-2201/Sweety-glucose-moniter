
import { useState } from "react";
import API from "../services/api";

function DailyReport() {
    const today = new Date().toLocaleDateString("en-CA");

    const [selectedDate, setSelectedDate] = useState(today);
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchDailyReport = async () => {
        setLoading(true);
        setError("");
        setReport(null);

        try {
            const response = await API.get(
                `/reports/daily?date=${selectedDate}`
            );

            setReport(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to fetch daily report"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow p-6 mt-8">

            <h2 className="text-xl font-bold text-blue-700 mb-5">
                Daily Glucose Report
            </h2>

            {/* Date Selection */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">

                <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="border rounded-lg p-3"
                />

                <button
                    onClick={fetchDailyReport}
                    disabled={loading || !selectedDate}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
                >
                    {loading ? "Loading..." : "Generate Report"}
                </button>

            </div>

            {/* Error Message */}
            {error && (
                <p className="text-red-500 mb-4">{error}</p>
            )}

            {/* Report Summary */}
            {report && (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                        <div className="bg-blue-50 p-5 rounded-lg">
                            <p className="text-gray-500">Highest</p>
                            <h3 className="text-2xl font-bold text-blue-700">
                                {report.summary.highest} mg/dL
                            </h3>
                        </div>

                        <div className="bg-green-50 p-5 rounded-lg">
                            <p className="text-gray-500">Lowest</p>
                            <h3 className="text-2xl font-bold text-green-700">
                                {report.summary.lowest} mg/dL
                            </h3>
                        </div>

                        <div className="bg-purple-50 p-5 rounded-lg">
                            <p className="text-gray-500">Average</p>
                            <h3 className="text-2xl font-bold text-purple-700">
                                {Number(report.summary.average).toFixed(1)} mg/dL
                            </h3>
                        </div>

                        <div className="bg-orange-50 p-5 rounded-lg">
                            <p className="text-gray-500">Total Readings</p>
                            <h3 className="text-2xl font-bold text-orange-700">
                                {report.summary.total_readings}
                            </h3>
                        </div>

                    </div>

                    {/* Individual Readings */}
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                        Readings for {report.date}
                    </h3>

                    {report.readings.length === 0 ? (
                        <p className="text-gray-500">
                            No readings available for this date.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b text-gray-600">
                                        <th className="p-3">Time Slot</th>
                                        <th className="p-3">Glucose Value</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {report.readings.map((reading, index) => (
                                        <tr key={index} className="border-b">
                                            <td className="p-3">
                                                {reading.time_slot}
                                            </td>
                                            <td className="p-3 font-semibold text-blue-600">
                                                {reading.value} mg/dL
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}

        </div>
    );
}

export default DailyReport;
