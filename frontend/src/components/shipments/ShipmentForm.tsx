import { useState } from "react";
import type {
  Shipment,
  ShipmentPayload,
  ShipmentFormState,
} from "../../types/shipment";
import {
  createShipment,
  updateShipment,
} from "../../services/shipments";

const CITIES = [
  "Delhi",
  "Dehradun",
  "Mumbai",
  "Bengaluru",
  "Chennai",
  "Kolkata",
];

interface ShipmentFormProps {
  initialData?: Shipment;
  onSuccess?: () => void;
}

const ShipmentForm = ({ initialData, onSuccess }: ShipmentFormProps) => {
  const [formData, setFormData] = useState<ShipmentFormState>({
    origin: initialData?.origin ?? "",
    destination: initialData?.destination ?? "",
    weight: initialData?.loadWeight ?? "",
    volume: initialData?.volume ?? "",
    deadline: initialData
      ? initialData.deadline.split("T")[0]
      : "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "weight" || name === "volume"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  const isValid =
    formData.origin &&
    formData.destination &&
    formData.weight !== "" &&
    formData.volume !== "" &&
    formData.deadline;

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!isValid) {
      setError("Please fill all fields correctly");
      return;
    }

    const payload: ShipmentPayload = {
      origin: formData.origin,
      destination: formData.destination,
      weight: Number(formData.weight),
      volume: Number(formData.volume),
      deadline: formData.deadline,
    };

    try {
      setLoading(true);
      setError(null);

      if (initialData) {
        await updateShipment(initialData._id, payload);
      } else {
        await createShipment(payload);
      }

      onSuccess?.();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Failed to save shipment"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-xl shadow-md space-y-5 max-w-xl w-full"
    >
      <h2 className="text-2xl font-semibold">
        {initialData ? "Edit Shipment" : "Add Shipment"}
      </h2>

      {error && (
        <div className="text-red-600 bg-red-50 p-2 rounded text-sm">
          {error}
        </div>
      )}

      <input
        list="cities"
        name="origin"
        placeholder="Starting Point"
        value={formData.origin}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />

      <input
        list="cities"
        name="destination"
        placeholder="Destination"
        value={formData.destination}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />

      <datalist id="cities">
        {CITIES.map((city) => (
          <option key={city} value={city} />
        ))}
      </datalist>

      <input
        type="number"
        name="weight"
        min={1}
        placeholder="Weight (kg)"
        value={formData.weight}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />

      <input
        type="number"
        name="volume"
        min={1}
        placeholder="Volume (m³)"
        value={formData.volume}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />

      <input
        type="date"
        name="deadline"
        min={new Date().toISOString().split("T")[0]}
        value={formData.deadline}
        onChange={handleChange}
        className="w-full border rounded px-3 py-2"
      />

      <button
        type="submit"
        disabled={!isValid || loading}
        className={`w-full py-3 rounded-lg text-white font-medium
          ${
            !isValid || loading
              ? "bg-blue-300 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
      >
        {loading ? "Saving..." : "Save Shipment"}
      </button>
    </form>
  );
};

export default ShipmentForm;
