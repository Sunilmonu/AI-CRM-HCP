import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api";

// GET all interactions
export const fetchInteractions = createAsyncThunk(
  "interactions/fetchInteractions",
  async () => {
    const response = await api.get("/interactions/");
    return response.data;
  }
);

// CREATE interaction
export const createInteraction = createAsyncThunk(
  "interactions/createInteraction",
  async (interaction) => {
    const response = await api.post("/interactions/", interaction);
    return response.data;
  }
);

// UPDATE interaction
export const updateInteraction = createAsyncThunk(
  "interactions/updateInteraction",
  async ({ id, interaction }) => {
    const response = await api.put(
      `/interactions/${id}`,
      interaction
    );
    return response.data;
  }
);

// DELETE interaction
export const deleteInteraction = createAsyncThunk(
  "interactions/deleteInteraction",
  async (id) => {
    await api.delete(`/interactions/${id}`);
    return id;
  }
);

const interactionSlice = createSlice({
  name: "interactions",

  initialState: {
    interactions: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // GET
      .addCase(fetchInteractions.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.loading = false;
        state.interactions = action.payload;
      })

      .addCase(fetchInteractions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // CREATE
      .addCase(createInteraction.fulfilled, (state, action) => {
        state.interactions.push(action.payload);
      })

      // UPDATE
      .addCase(updateInteraction.fulfilled, (state, action) => {
        const index = state.interactions.findIndex(
          (item) => item.id === action.payload.id
        );

        if (index !== -1) {
          state.interactions[index] = action.payload;
        }
      })

      // DELETE
      .addCase(deleteInteraction.fulfilled, (state, action) => {
        state.interactions = state.interactions.filter(
          (item) => item.id !== action.payload
        );
      });
  },
});

export default interactionSlice.reducer;