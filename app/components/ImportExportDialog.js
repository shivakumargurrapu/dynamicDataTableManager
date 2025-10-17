// app/components/ImportExportDialog.js
'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Tabs,
  Tab,
  Box,
  Typography,
  Alert
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { setData } from '../store/tableSlice';
import Papa from 'papaparse';

const ImportExportDialog = ({ open, onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const { data, columns } = useSelector(state => state.table);
  
  const [activeTab, setActiveTab] = useState(0);
  const [importError, setImportError] = useState('');

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setImportError('');
  };

  const handleExport = () => {
    const visibleColumns = columns.filter(col => col.visible);
    const headers = visibleColumns.map(col => col.label);
    
    const csvData = data.map(row => 
      visibleColumns.map(col => row[col.id])
    );
    
    const csvContent = [headers, ...csvData];
    const csvString = Papa.unparse(csvContent);
    
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', 'table_data.csv');
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    onSuccess('Data exported successfully');
    onClose();
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      complete: (results) => {
        if (results.errors.length > 0) {
          setImportError('Error parsing CSV file');
          return;
        }

        const [headers, ...rows] = results.data;
        
        // Basic validation
        if (headers.length === 0 || rows.length === 0) {
          setImportError('Invalid CSV format');
          return;
        }

        // Convert to our data format
        const importedData = rows
          .filter(row => row.some(cell => cell)) // Filter empty rows
          .map((row, index) => {
            const rowData = { id: index + 1 };
            headers.forEach((header, idx) => {
              rowData[header.toLowerCase().replace(/\s+/g, '_')] = row[idx] || '';
            });
            return rowData;
          });

        dispatch(setData(importedData));
        onSuccess('Data imported successfully');
        onClose();
        setImportError('');
      },
      error: () => {
        setImportError('Error reading file');
      }
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Import/Export Data</DialogTitle>
      <DialogContent>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Import" />
          <Tab label="Export" />
        </Tabs>
        
        <Box sx={{ mt: 2 }}>
          {activeTab === 0 && (
            <Box>
              <Typography variant="body1" gutterBottom>
                Upload a CSV file to import data. The first row should contain column headers.
              </Typography>
              <input
                type="file"
                accept=".csv"
                onChange={handleImport}
                style={{ marginTop: '16px' }}
              />
              {importError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {importError}
                </Alert>
              )}
            </Box>
          )}
          
          {activeTab === 1 && (
            <Box>
              <Typography variant="body1" gutterBottom>
                Export the current table data to a CSV file. Only visible columns will be exported.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Rows: {data.length} | Visible Columns: {columns.filter(col => col.visible).length}
              </Typography>
            </Box>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        {activeTab === 1 && (
          <Button onClick={handleExport} variant="contained">
            Export CSV
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ImportExportDialog;