import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const initialState = {
  interactions: [],
  currentInteraction: null,
  leadInteractions: [],
  upcomingTasks: [],
  overdueTasks: [],
  stats: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  },
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: '',
};

// Get interactions
export const getInteractions = createAsyncThunk(
  'interactions/getInteractions',
  async (params = {}, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params,
      };
      
      const response = await axios.get(`${API_URL}/interactions`, config);
      return response.data.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get single interaction
export const getInteraction = createAsyncThunk(
  'interactions/getInteraction',
  async (id, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.get(`${API_URL}/interactions/${id}`, config);
      return response.data.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get lead interactions
export const getLeadInteractions = createAsyncThunk(
  'interactions/getLeadInteractions',
  async (leadId, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.get(`${API_URL}/interactions/lead/${leadId}`, config);
      return response.data.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Create interaction
export const createInteraction = createAsyncThunk(
  'interactions/createInteraction',
  async (interactionData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.post(`${API_URL}/interactions`, interactionData, config);
      return response.data.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Update interaction
export const updateInteraction = createAsyncThunk(
  'interactions/updateInteraction',
  async ({ id, interactionData }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.put(`${API_URL}/interactions/${id}`, interactionData, config);
      return response.data.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete interaction
export const deleteInteraction = createAsyncThunk(
  'interactions/deleteInteraction',
  async (id, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      await axios.delete(`${API_URL}/interactions/${id}`, config);
      return id;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get upcoming tasks
export const getUpcomingTasks = createAsyncThunk(
  'interactions/getUpcomingTasks',
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.get(`${API_URL}/interactions/upcoming`, config);
      return response.data.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get overdue tasks
export const getOverdueTasks = createAsyncThunk(
  'interactions/getOverdueTasks',
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      
      const response = await axios.get(`${API_URL}/interactions/overdue`, config);
      return response.data.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get interaction stats
export const getInteractionStats = createAsyncThunk(
  'interactions/getInteractionStats',
  async (params = {}, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params,
      };
      
      const response = await axios.get(`${API_URL}/interactions/stats`, config);
      return response.data.data;
    } catch (error) {
      const message = 
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const interactionSlice = createSlice({
  name: 'interactions',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
    clearError: (state) => {
      state.isError = false;
      state.message = '';
    },
    setCurrentInteraction: (state, action) => {
      state.currentInteraction = action.payload;
    },
    clearCurrentInteraction: (state) => {
      state.currentInteraction = null;
    },
    clearLeadInteractions: (state) => {
      state.leadInteractions = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Get interactions
      .addCase(getInteractions.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getInteractions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.interactions = action.payload.interactions;
        state.pagination = action.payload.pagination;
      })
      .addCase(getInteractions.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Get single interaction
      .addCase(getInteraction.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getInteraction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.currentInteraction = action.payload;
      })
      .addCase(getInteraction.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Get lead interactions
      .addCase(getLeadInteractions.fulfilled, (state, action) => {
        state.leadInteractions = action.payload;
      })
      // Create interaction
      .addCase(createInteraction.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createInteraction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.interactions.unshift(action.payload);
        state.leadInteractions.unshift(action.payload);
      })
      .addCase(createInteraction.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Update interaction
      .addCase(updateInteraction.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateInteraction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        const index = state.interactions.findIndex(interaction => interaction._id === action.payload._id);
        if (index !== -1) {
          state.interactions[index] = action.payload;
        }
        const leadIndex = state.leadInteractions.findIndex(interaction => interaction._id === action.payload._id);
        if (leadIndex !== -1) {
          state.leadInteractions[leadIndex] = action.payload;
        }
        if (state.currentInteraction && state.currentInteraction._id === action.payload._id) {
          state.currentInteraction = action.payload;
        }
      })
      .addCase(updateInteraction.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Delete interaction
      .addCase(deleteInteraction.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteInteraction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.interactions = state.interactions.filter(interaction => interaction._id !== action.payload);
        state.leadInteractions = state.leadInteractions.filter(interaction => interaction._id !== action.payload);
      })
      .addCase(deleteInteraction.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Get upcoming tasks
      .addCase(getUpcomingTasks.fulfilled, (state, action) => {
        state.upcomingTasks = action.payload;
      })
      // Get overdue tasks
      .addCase(getOverdueTasks.fulfilled, (state, action) => {
        state.overdueTasks = action.payload;
      })
      // Get interaction stats
      .addCase(getInteractionStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getInteractionStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.stats = action.payload;
      })
      .addCase(getInteractionStats.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { 
  reset, 
  clearError, 
  setCurrentInteraction, 
  clearCurrentInteraction,
  clearLeadInteractions
} = interactionSlice.actions;

export default interactionSlice.reducer;

