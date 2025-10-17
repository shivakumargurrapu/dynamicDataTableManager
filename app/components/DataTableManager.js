// app/components/DataTableManager.js
'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  IconButton,
  Tooltip,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Checkbox,
  Snackbar,
  Alert
} from '@mui/material';
import {
  Add as AddIcon,
  ImportExport as ImportExportIcon,
  Settings as SettingsIcon
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import {
  setData,
  setSearchTerm,
  setSortConfig,
  setPagination,
  toggleColumnVisibility,
  addColumn,
  updateRow,
  deleteRow,
  setColumns
} from '../store/tableSlice';
import DataTable from './DataTable';
import ImportExportDialog from './ImportExportDialog';
import ColumnManager from './ColumnManager';
import RowEditor from './RowEditor';

const DataTableManager = () => {
  const dispatch = useDispatch();
  const { data, columns, searchTerm, sortConfig, pagination } = useSelector(state => state.table);
  
  const [importExportOpen, setImportExportOpen] = useState(false);
  const [columnManagerOpen, setColumnManagerOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Initialize with sample data
  useEffect(() => {
    if (data.length === 0) {
      const sampleData = [
        { id: 1, name: 'John Doe', email: 'john@example.com', age: 28, role: 'Developer' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 32, role: 'Designer' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 45, role: 'Manager' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', age: 29, role: 'Developer' },
        { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', age: 35, role: 'Analyst' },
      ];
      dispatch(setData(sampleData));
    }
  }, [data.length, dispatch]);

  const handleSearch = (event) => {
    dispatch(setSearchTerm(event.target.value));
  };

  const handleSort = (columnId) => {
    dispatch(setSortConfig({ key: columnId }));
  };

  const handlePageChange = (page) => {
    dispatch(setPagination({ ...pagination, page }));
  };

  const handleRowsPerPageChange = (rowsPerPage) => {
    dispatch(setPagination({ ...pagination, rowsPerPage, page: 0 }));
  };

  const handleEditRow = (row) => {
    setEditingRow(row);
  };

  const handleDeleteRow = (rowId) => {
    if (window.confirm('Are you sure you want to delete this row?')) {
      dispatch(deleteRow(rowId));
      showSnackbar('Row deleted successfully', 'success');
    }
  };

  const handleSaveRow = (updatedRow) => {
    dispatch(updateRow(updatedRow));
    setEditingRow(null);
    showSnackbar('Row updated successfully', 'success');
  };

  const handleCancelEdit = () => {
    setEditingRow(null);
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Box>
      {/* Toolbar */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 2 }}>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={handleSearch}
          sx={{ minWidth: 200 }}
        />
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title="Import/Export">
            <IconButton onClick={() => setImportExportOpen(true)}>
              <ImportExportIcon />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Manage Columns">
            <IconButton onClick={() => setColumnManagerOpen(true)}>
              <SettingsIcon />
            </IconButton>
          </Tooltip>
          
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => {
              const newId = Math.max(...data.map(row => row.id), 0) + 1;
              setEditingRow({ id: newId, name: '', email: '', age: '', role: '' });
            }}
          >
            Add Row
          </Button>
        </Box>
      </Box>

      {/* Data Table */}
      <DataTable
        onSort={handleSort}
        onEdit={handleEditRow}
        onDelete={handleDeleteRow}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
      />

      {/* Dialogs */}
      <ImportExportDialog
        open={importExportOpen}
        onClose={() => setImportExportOpen(false)}
        onSuccess={showSnackbar}
      />
      
      <ColumnManager
        open={columnManagerOpen}
        onClose={() => setColumnManagerOpen(false)}
      />

      {/* Row Editor */}
      {editingRow && (
        <RowEditor
          row={editingRow}
          onSave={handleSaveRow}
          onCancel={handleCancelEdit}
          columns={columns}
        />
      )}

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default DataTableManager;