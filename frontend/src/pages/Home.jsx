import { useState } from "react";
import InteractionForm from "../components/InteractionForm";
import InteractionList from "../components/InteractionList";

function Home() {
  // Stores the interaction selected for editing
  const [selectedInteraction, setSelectedInteraction] = useState(null);

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        🤖 AI CRM HCP Assistant
      </h2>

      {/* AI Assistant + CRM Form */}
      <InteractionForm
        selectedInteraction={selectedInteraction}
        setSelectedInteraction={setSelectedInteraction}
      />

      {/* Saved Interactions */}
      <InteractionList
        setSelectedInteraction={setSelectedInteraction}
      />

    </div>
  );
}

export default Home;