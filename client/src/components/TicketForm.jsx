import React, { useState } from "react";
import axios from "axios";

export default function TicketForm({ setResult }) {
  const [ticket, setTicket] = useState("");
  const [loading, setLoading] = useState(false);

  const submitTicket = async () => {
    if (!ticket) return;

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/ticket",
        {
          ticket,
        }
      );

      setResult(response.data);
    } catch (error) {
      console.log(error);

      alert("Backend Connection Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-5">
        Submit Support Ticket
      </h2>

      <textarea
        rows="8"
        className="w-full border-2 border-gray-300 rounded-xl p-4 focus:outline-none focus:border-black"
        placeholder="Describe customer or partner issue..."
        value={ticket}
        onChange={(e) => setTicket(e.target.value)}
      />

      <button
        onClick={submitTicket}
        className="mt-5 w-full bg-black text-white py-4 rounded-xl text-lg font-semibold hover:bg-gray-800 transition"
      >
        {loading ? "Processing AI Workflow..." : "Run AI Agents"}
      </button>
    </div>
  );
}