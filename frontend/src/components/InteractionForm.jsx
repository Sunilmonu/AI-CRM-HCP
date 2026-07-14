import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  createInteraction,
  updateInteraction,
  fetchInteractions,
} from "../redux/interactionSlice";
import api from "../services/api";

function InteractionForm({
  selectedInteraction,
  setSelectedInteraction,
}) {
  const dispatch = useDispatch();

  const [aiInput, setAiInput] = useState("");

  const [formData, setFormData] = useState({
    doctor_name: "",
    hospital: "",
    discussion: "",
    medicines: "",
    follow_up: "",
    summary: "",
  });

  // Fill form when Edit is clicked
  useEffect(() => {
    if (selectedInteraction) {
      setFormData({
        doctor_name: selectedInteraction.doctor_name || "",
        hospital: selectedInteraction.hospital || "",
        discussion: selectedInteraction.discussion || "",
        medicines: selectedInteraction.medicines || "",
        follow_up: selectedInteraction.follow_up || "",
        summary: selectedInteraction.summary || "",
      });
    }
  }, [selectedInteraction]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // AI Extract
  const handleExtract = async () => {
    if (!aiInput.trim()) {
      alert("Please enter an interaction.");
      return;
    }

    try {
      const response = await api.post("/ai/extract", {
        prompt: aiInput,
      });

      const data = response.data.data;

      setFormData({
        doctor_name: data.doctor_name || "",
        hospital: data.hospital || "",
        discussion: data.discussion || "",
        medicines: data.medicines || "",
        follow_up: data.follow_up || "",
        summary: data.summary || "",
      });
    } catch (error) {
      console.log(error);
      alert("AI Extraction Failed");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedInteraction) {
      await dispatch(
        updateInteraction({
          id: selectedInteraction.id,
          interaction: formData,
        })
      );

      alert("Interaction Updated Successfully");
    } else {
      await dispatch(createInteraction(formData));

      alert("Interaction Saved Successfully");
    }

    dispatch(fetchInteractions());

    setSelectedInteraction(null);

    setAiInput("");

    setFormData({
      doctor_name: "",
      hospital: "",
      discussion: "",
      medicines: "",
      follow_up: "",
      summary: "",
    });
  };

  return (
    <div className="row">

      {/* AI Assistant */}

      <div className="col-md-6">

        <div className="card shadow p-4 h-100">

          <h3 className="text-primary">
            🤖 AI Assistant
          </h3>

          <textarea
            className="form-control mt-3"
            rows="12"
            placeholder="Example:

Met Dr. Rajesh today at Apollo Hospital.

Discussed diabetes treatment.

Prescribed Glycomet.

Follow-up next Monday."
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
          />

          <button
            className="btn btn-primary mt-3"
            onClick={handleExtract}
          >
            ✨ Extract Using AI
          </button>

        </div>

      </div>

      {/* CRM Form */}

      <div className="col-md-6">

        <div className="card shadow p-4 h-100">

          <h3 className="text-success">

            {selectedInteraction
              ? "✏ Edit Interaction"
              : "📄 CRM Form"}

          </h3>

          <form onSubmit={handleSubmit}>

            <input
              className="form-control mt-3"
              placeholder="Doctor Name"
              name="doctor_name"
              value={formData.doctor_name}
              onChange={handleChange}
              required
            />

            <input
              className="form-control mt-3"
              placeholder="Hospital"
              name="hospital"
              value={formData.hospital}
              onChange={handleChange}
            />

            <textarea
              className="form-control mt-3"
              rows="3"
              placeholder="Discussion"
              name="discussion"
              value={formData.discussion}
              onChange={handleChange}
            />

            <input
              className="form-control mt-3"
              placeholder="Medicines"
              name="medicines"
              value={formData.medicines}
              onChange={handleChange}
            />

            <input
              className="form-control mt-3"
              placeholder="Follow Up"
              name="follow_up"
              value={formData.follow_up}
              onChange={handleChange}
            />

            <textarea
              className="form-control mt-3"
              rows="2"
              placeholder="Summary"
              name="summary"
              value={formData.summary}
              onChange={handleChange}
            />

            <button
              className={`btn mt-4 w-100 ${
                selectedInteraction
                  ? "btn-warning"
                  : "btn-success"
              }`}
            >
              {selectedInteraction
                ? "💾 Update Interaction"
                : "💾 Save Interaction"}
            </button>

            {selectedInteraction && (
              <button
                type="button"
                className="btn btn-secondary w-100 mt-2"
                onClick={() => {
                  setSelectedInteraction(null);

                  setFormData({
                    doctor_name: "",
                    hospital: "",
                    discussion: "",
                    medicines: "",
                    follow_up: "",
                    summary: "",
                  });

                  setAiInput("");
                }}
              >
                Cancel
              </button>
            )}

          </form>

        </div>

      </div>

    </div>
  );
}

export default InteractionForm;