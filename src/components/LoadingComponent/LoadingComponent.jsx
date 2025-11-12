import { Box, CircularProgress, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '200px',
  gap: '1rem',
}));

const StyledProgress = styled(CircularProgress)(({ theme }) => ({
  color: '#ff6b35',
  '& .MuiCircularProgress-circle': {
    strokeLinecap: 'round',
  },
}));

function LoadingComponent({ message = "Loading..." }) {
  return (
    <LoadingContainer>
      <StyledProgress size={60} thickness={4} />
      <Typography variant="body1" color="textSecondary" sx={{ fontWeight: 500 }}>
        {message}
      </Typography>
    </LoadingContainer>
  );
}

export default LoadingComponent;