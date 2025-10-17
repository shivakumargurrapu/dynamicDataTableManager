// app/components/ColumnManager.js
'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormGroup,
  FormControlLabel,
  Checkbox,
  TextField,
  Box,
  Typography,
  Divider
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { toggleColumnVisibility, addColumn } from '../store/tableSlice';

const ColumnManager = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const { columns } = useSelector(state => state.table);
  
  const [newColumnName, setNewColumnName] = useState('');
  const [newColumnDefault, setNewColumnDefault] = useState('');

  const handleToggleColumn = (columnId) => {
    dispatch(toggleColumnVisibility(columnId));
  };

  const handleAddColumn = () => {
    if (newColumnName.trim()) {
      dispatch(addColumn({
        id: newColumnName,
        defaultValue: newColumnDefault
      }));
      setNewColumnName('');
      setNewColumnDefault('');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        <Typography variant="h6" gutterBottom>
          Show/Hide Columns
        </Typography>
        <FormGroup>
          {columns.map(column => (
            <FormControlLabel
              key={column.id}
              control={
                <Checkbox
                  checked={column.visible}
                  onChange={() => handleToggleColumn(column.id)}
                />
              }
              label={column.label}
            />
          ))}
        </FormGroup>
        
        <Divider sx={{ my: 2 }} />
        
        <Typography variant="h6" gutterBottom>
          Add New Column
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Column Name"
            value={newColumnName}
            onChange={(e) => setNewColumnName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Default Value (optional)"
            value={newColumnDefault}
            onChange={(e) => setNewColumnDefault(e.target.value)}
            fullWidth
          />
          <Button 
            variant="contained" 
            onClick={handleAddColumn}
            disabled={!newColumnName.trim()}
          >
            Add Column
          </Button>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ColumnManager;