import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInteractions,
  deleteInteraction,
} from "../redux/interactionSlice";

function InteractionList({ setSelectedInteraction }) {
  const dispatch = useDispatch();

  const { interactions, loading, error } = useSelector(
    (state) => state.interactions
  );

  useEffect(() => {
    dispatch(fetchInteractions());
  }, [dispatch]);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this interaction?"
    );

    if (confirmDelete) {
      dispatch(deleteInteraction(id));
    }
  };

  const handleEdit = (interaction) => {
    setSelectedInteraction(interaction);
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <h5>Loading interactions...</h5>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div className="card shadow-lg mt-5">
      <div className="card-header bg-dark text-white">
        <h4 className="mb-0">📋 Saved Interactions</h4>
      </div>

      <div className="card-body">
        {interactions.length === 0 ? (
          <p className="text-center text-muted">
            No interactions found.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">

              <thead className="table-primary">
                <tr>
                  <th>Doctor</th>
                  <th>Hospital</th>
                  <th>Medicines</th>
                  <th>Follow Up</th>
                  <th>Summary</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {interactions.map((item) => (
                  <tr key={item.id}>

                    <td>{item.doctor_name}</td>

                    <td>{item.hospital || "-"}</td>

                    <td>{item.medicines || "-"}</td>

                    <td>{item.follow_up || "-"}</td>

                    <td>{item.summary || "-"}</td>

                    <td className="text-center">

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(item)}
                      >
                        ✏ Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(item.id)}
                      >
                        🗑 Delete
                      </button>

                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default InteractionList;