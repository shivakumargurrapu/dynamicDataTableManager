// app/store/tableSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Load initial state from localStorage if available
const loadInitialState = () => {
  if (typeof window === 'undefined') {
    return {
      data: [],
      columns: [
        { id: 'name', label: 'Name', visible: true, editable: true },
        { id: 'email', label: 'Email', visible: true, editable: true },
        { id: 'age', label: 'Age', visible: true, editable: true },
        { id: 'role', label: 'Role', visible: true, editable: true },
      ],
      searchTerm: '',
      sortConfig: { key: null, direction: 'asc' },
      pagination: { page: 0, rowsPerPage: 10 },
    };
  }

  const savedColumns = localStorage.getItem('tableColumns');
  const savedData = localStorage.getItem('tableData');

  return {
    data: savedData ? JSON.parse(savedData) : [],
    columns: savedColumns ? JSON.parse(savedColumns) : [
      { id: 'name', label: 'Name', visible: true, editable: true },
      { id: 'email', label: 'Email', visible: true, editable: true },
      { id: 'age', label: 'Age', visible: true, editable: true },
      { id: 'role', label: 'Role', visible: true, editable: true },
    ],
    searchTerm: '',
    sortConfig: { key: null, direction: 'asc' },
    pagination: { page: 0, rowsPerPage: 10 },
  };
};

const initialState = loadInitialState();

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setData: (state, action) => {
      state.data = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableData', JSON.stringify(action.payload));
      }
    },
    setColumns: (state, action) => {
      state.columns = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableColumns', JSON.stringify(action.payload));
      }
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setSortConfig: (state, action) => {
      if (state.sortConfig.key === action.payload.key) {
        state.sortConfig.direction = state.sortConfig.direction === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortConfig.key = action.payload.key;
        state.sortConfig.direction = 'asc';
      }
    },
    setPagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    toggleColumnVisibility: (state, action) => {
      const column = state.columns.find(col => col.id === action.payload);
      if (column) {
        column.visible = !column.visible;
        if (typeof window !== 'undefined') {
          localStorage.setItem('tableColumns', JSON.stringify(state.columns));
        }
      }
    },
    addColumn: (state, action) => {
      const newColumn = {
        id: action.payload.id.toLowerCase().replace(/\s+/g, '_'),
        label: action.payload.id,
        visible: true,
        editable: true
      };
      state.columns.push(newColumn);
      
      // Add the new column to all existing rows
      state.data.forEach(row => {
        row[newColumn.id] = action.payload.defaultValue || '';
      });
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableColumns', JSON.stringify(state.columns));
        localStorage.setItem('tableData', JSON.stringify(state.data));
      }
    },
    updateRow: (state, action) => {
      const index = state.data.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = { ...state.data[index], ...action.payload };
        if (typeof window !== 'undefined') {
          localStorage.setItem('tableData', JSON.stringify(state.data));
        }
      }
    },
    deleteRow: (state, action) => {
      state.data = state.data.filter(row => row.id !== action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableData', JSON.stringify(state.data));
      }
    },
  },
});

export const {
  setData,
  setColumns,
  setSearchTerm,
  setSortConfig,
  setPagination,
  toggleColumnVisibility,
  addColumn,
  updateRow,
  deleteRow,
} = tableSlice.actions;

export default tableSlice.reducer;