// src/components/mui/CustomButton.tsx
import React from 'react';
import { Button, CircularProgress, ButtonProps } from '@mui/material';
import { styled } from '@mui/material/styles';

type CustomVariant = 'primary' | 'secondary' | 'danger';

type CustomButtonProps = {
  variant?: CustomVariant;
  loading?: boolean;
} & Omit<ButtonProps, 'variant' | 'color'>;

const StyledButton = styled(Button)<{ variantprop?: CustomVariant }>(
  ({ theme, variantprop }) => ({
    ...(variantprop === 'primary' && {
      background: `linear-gradient(45deg, ${theme.gradient?.primaryStart}, ${theme.gradient?.primaryEnd}, ${theme.gradient?.primaryStart})`,
      backgroundSize: '200% 100%',
      animation: 'gradientShift 3s ease infinite',
      color: '#ffffff',
      '&:hover': {
        backgroundPosition: '100% 0',
      },
    }),
    ...(variantprop === 'secondary' && {
      backgroundColor: theme.palette.secondary.main,
      color: '#ffffff',
    }),
    ...(variantprop === 'danger' && {
      backgroundColor: theme.palette.error.main,
      color: '#ffffff',
    }),
    '@keyframes gradientShift': {
      '0%': { backgroundPosition: '0% 50%' },
      '50%': { backgroundPosition: '100% 50%' },
      '100%': { backgroundPosition: '0% 50%' },
    },
  })
);

const CustomButton: React.FC<CustomButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  children,
  ...props
  }) => {
  const color: ButtonProps['color'] = variant === 'danger' ? 'error' : variant;

  return (
    <StyledButton
      className={variant === 'primary' ? 'gradient-button' : undefined}
      variant="contained"
      color={color}
      size={size}
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={14} /> : undefined}
      variantprop={variant}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default CustomButton;