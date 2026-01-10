import React, { useEffect, useRef, useState } from 'react';

export default function EmergencyRequestForm() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [hospital, setHospital] = useState("");

  // New state for UX and messages
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'success' | 'error' | 'info'>('info');

  // Abort controller ref to cancel pending requests on unmount
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    void handleSubmit();
  };

  const handleBloodGroupChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    setBloodGroup(e.target.value);
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setCity(e.target.value);
  };

  const handleHospitalChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setHospital(e.target.value);
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setMessage(null);
    setIsSubmitting(true);

    // Abort previous request (if any) and create a new controller
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const res = await fetch("http://localhost:3001/send-emergency", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          bloodGroup,
          city,
          hospital
        })
      });

      // Prefer helpful server message when status is not OK
      if (!res.ok) {
        const errResp = await res.json().catch(() => null);
        throw new Error(errResp?.message || `Server error (${res.status})`);
      }

      const data = await res.json();

      if (!data.success) {
        setMessageType('error');
        setMessage(data.message || "No donors found nearby");
        return;
      }

      setMessageType('success');
      setMessage(`Notified ${Array.isArray(data.donors) ? data.donors.length : 0} donor(s). Emergency alert sent.`);

      // Optionally clear form on success
      setBloodGroup("");
      setCity("");
      setHospital("");

    } catch (err: any) {
      if (err.name === 'AbortError') {
        setMessageType('info');
        setMessage('Request cancelled');
      } else {
        setMessageType('error');
        setMessage(err?.message || "Something went wrong");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleFormSubmit} aria-labelledby="emergency-form">
      <label htmlFor="bloodGroup">Blood Group</label>
      <select
        id="bloodGroup"
        value={bloodGroup}
        onChange={handleBloodGroupChange}
        required
      >
        <option value="">Select blood group</option>
        <option value="A+">A+</option>
        <option value="A-">A-</option>
        <option value="B+">B+</option>
        <option value="B-">B-</option>
        <option value="AB+">AB+</option>
        <option value="AB-">AB-</option>
        <option value="O+">O+</option>
        <option value="O-">O-</option>
      </select>

      <label htmlFor="city">City</label>
      <input
        id="city"
        type="text"
        placeholder="City"
        value={city}
        onChange={handleCityChange}
        required
      />

      <label htmlFor="hospital">Hospital</label>
      <input
        id="hospital"
        type="text"
        placeholder="Hospital"
        value={hospital}
        onChange={handleHospitalChange}
        required
      />

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send Emergency Request"}
      </button>

      <div role="status" aria-live="polite">
        {message && (
          <p style={{ color: messageType === 'error' ? 'crimson' : messageType === 'success' ? 'green' : 'black' }}>
            {message}
          </p>
        )}
      </div>
    </form>
  );
}

