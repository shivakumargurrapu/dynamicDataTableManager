// app/components/RowEditor.js
'use client';

import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box
} from '@mui/material';
import { useSelector } from 'react-redux';

const RowEditor = ({ row, onSave, onCancel, columns }) => {
  const [editedRow, setEditedRow] = React.useState({ ...row });
  const visibleColumns = columns.filter(col => col.visible && col.editable);

  const handleChange = (field, value) => {
    setEditedRow(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Basic validation
    if (!editedRow.name || !editedRow.email) {
      alert('Name and Email are required');
      return;
    }
    
    if (editedRow.age && isNaN(editedRow.age)) {
      alert('Age must be a number');
      return;
    }
    
    onSave(editedRow);
  };

  return (
    <Dialog open={true} onClose={onCancel} maxWidth="md" fullWidth>
      <DialogTitle>
        {row.id ? 'Edit Row' : 'Add New Row'}
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          {visibleColumns.map(column => (
            <TextField
              key={column.id}
              label={column.label}
              value={editedRow[column.id] || ''}
              onChange={(e) => handleChange(column.id, e.target.value)}
              fullWidth
              type={column.id === 'age' ? 'number' : 'text'}
            />
          ))}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RowEditor;