'use client';
import { ThemeProvider } from '@mui/material/styles';
import {theme} from "@/app/scriptfuncs/mui/theme";
import CustomButton from "@/app/components/mui/CustomButton";
import UserTable from '@/app/components/mui/UserTable';
import Link from 'next/link';
import { Box, Typography } from '@mui/material';

export default function Home() {
  return (
    <ThemeProvider theme={theme}>
      <main
        style={{
          backgroundColor: '#121212',
          minHeight: '100vh',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
          gap: '10px',
        }}
      >
        <Typography variant="h4" color="white" gutterBottom>
          UI Components Alternatives
        </Typography>

        <Box display="flex" gap={2} mb={2}>
          <Link href="/antdesign" passHref>
            <CustomButton variant="primary" size="medium">
              Ant Design (3-4)
            </CustomButton>
          </Link>

          <Link href="/chakra" passHref>
            <CustomButton variant="secondary" size="medium">
              Chakra UI (5-6)
            </CustomButton>
          </Link>

          <Link href="/radix" passHref>
            <CustomButton variant="danger" size="medium">
              Radix UI (7-8)
            </CustomButton>
          </Link>
        </Box>

        <Typography variant="h5" color="white" gutterBottom>
          Material UI Components
        </Typography>

        <CustomButton variant="primary" size="large" onClick={() => alert('Primary')}>
          Normal
        </CustomButton>
        <CustomButton variant="secondary" size="medium" loading>
          Loading
        </CustomButton>
        <CustomButton variant="danger" size="small" disabled>
          Disabled
        </CustomButton>
        <UserTable />
      </main>
    </ThemeProvider>
  );
}