
import { useState } from "react";
import API from "../services/api";

function AddReading({ onReadingAdded }) {
    const [formData, setFormData] = useState({
        reading_date: "",
        time_slot: "",
        value: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

        try {
            const response = await API.post("/readings", {
                ...formData,
                value: Number(formData.value)
            });

            setMessage("Glucose reading added successfully!");

            setFormData({
                reading_date: "",
                time_slot: "",
                value: ""
            });

            onReadingAdded();

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to add glucose reading"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow p-6 mt-8">
            <h2 className="text-xl font-semibold text-blue-700 mb-5">
                Add Glucose Reading
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                    <label className="block text-gray-700 mb-2">
                        Reading Date
                    </label>
                    <input
                        type="date"
                        name="reading_date"
                        value={formData.reading_date}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 mb-2">
                        Time Slot
                    </label>
                    <select
                        name="time_slot"
                        value={formData.time_slot}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                        <option value="">Select time slot</option>
                        <option value="Morning">Morning</option>
                        <option value="After breakfast">After breakfast</option>
                        <option value="After lunch">After lunch</option>
                        <option value="After dinner">After dinner</option>
                    </select>
                </div>

                <div>
                    <label className="block text-gray-700 mb-2">
                        Glucose Value (mg/dL)
                    </label>
                    <input
                        type="number"
                        name="value"
                        value={formData.value}
                        onChange={handleChange}
                        min="40"
                        max="600"
                        step="1"
                        required
                        placeholder="Enter glucose value"
                        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>

                {message && (
                    <p className="text-green-600">{message}</p>
                )}

                {error && (
                    <p className="text-red-500">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
                >
                    {loading ? "Saving..." : "Save Reading"}
                </button>

            </form>
        </div>
    );
}

export default AddReading;
