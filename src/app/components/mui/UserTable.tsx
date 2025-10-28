'use client';

import React, { useState } from 'react';
import { DataGrid, GridColDef, GridRenderCellParams, GridRowSelectionModel, GridRowId } from '@mui/x-data-grid';
import { Chip, Switch } from '@mui/material';

interface User {
  id: number;
  name: string;
  email: string;
  roles: string[];
  status: boolean;
}

const initialRows: User[] = [
  { id: 1, name: 'Noxus', email: 'Noxus@example.com', roles: ['Admin', 'Editor'], status: true },
  { id: 2, name: 'Nexus', email: 'Nexus@example.com', roles: ['User'], status: false },
];

const columns: GridColDef<User>[] = [
  { field: 'id', headerName: 'ID', width: 90, type: 'number' },
  { field: 'name', headerName: 'Имя', width: 150, type: 'string' },
  { field: 'email', headerName: 'Email', width: 200, type: 'string' },
  {
    field: 'roles',
    headerName: 'Роли',
    width: 250,
    renderCell: (params: GridRenderCellParams<User, string[]>) => (
      <>
        {params.value?.map((role, index) => (
          <Chip
            key={index}
            label={role}
            color={role === 'Admin' ? 'error' : 'primary'}
            size="small"
            sx={{ mr: 1 }}
          />
        ))}
      </>
    ),
  },
  {
    field: 'status',
    headerName: 'Статус',
    width: 120,
    type: 'boolean',
    renderCell: (params: GridRenderCellParams<User, boolean>) => (
      <Switch
        checked={params.value ?? false}
        onChange={(event) => {
          params.api.updateRows([{ id: params.row.id, status: event.target.checked }]);
        }}
        size="small"
      />
    ),
  },
];

const UserTable: React.FC = () => {
  const [rows, setRows] = useState<User[]>(initialRows);
  const [rowSelectionModel, setRowSelectionModel] = useState<GridRowSelectionModel>({
    type: 'include',
    ids: new Set<GridRowId>(),
  });

  const handleRowSelectionChange = (newModel: GridRowSelectionModel) => {
    setRowSelectionModel(newModel);
    console.log('Выбранные строки:', newModel);
  };

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        checkboxSelection
        rowSelectionModel={rowSelectionModel}
        onRowSelectionModelChange={handleRowSelectionChange}
        disableRowSelectionOnClick
        onRowClick={(params) => {
          console.log('Клик по строке:', params.row);
        }}
      />
    </div>
  );
};

export default UserTable;