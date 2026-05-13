import { useState } from 'react';

import {
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
} from '@mui/material';

import {
  Link,
  useNavigate,
} from 'react-router-dom';

import { useDispatch } from 'react-redux';

import { loginUser } from '../redux/authSlice';

function Login() {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const [formData, setFormData] =
    useState({
      username: '',
      password: '',
    });

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // HANDLE LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(
        loginUser(formData),
      ).unwrap();

      navigate('/products');
    } catch (error) {
      console.log(error);

      alert(
        error?.message ||
          error?.response?.data
            ?.message ||
          'Login Failed',
      );
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{ mt: 5 }}
    >
      <Card>
        <CardContent>
          <Typography
            variant="h4"
            gutterBottom
          >
            Login
          </Typography>

          <form
            onSubmit={handleSubmit}
          >
            {/* USERNAME */}
            <TextField
              fullWidth
              margin="normal"
              label="Username"
              name="username"
              value={
                formData.username
              }
              onChange={
                handleChange
              }
            />

            {/* PASSWORD */}
            <TextField
              fullWidth
              margin="normal"
              label="Password"
              type="password"
              name="password"
              value={
                formData.password
              }
              onChange={
                handleChange
              }
            />

            {/* LOGIN BUTTON */}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
            >
              LOGIN
            </Button>
          </form>

          {/* REGISTER LINK */}
          <Typography
            sx={{ mt: 2 }}
          >
            Don't have account?{' '}
            <Link to="/register">
              Register
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}

export default Login;