import { useState } from 'react';

import {
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
} from '@mui/material';

import { Link, useNavigate } from 'react-router-dom';

import API from '../services/api';

import { useDispatch } from 'react-redux';

import { registerUser } from '../redux/authSlice';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const dispatch = useDispatch();

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await dispatch(
      registerUser(formData),
    ).unwrap();

    alert('Registration Successful');

    navigate('/');
  } catch (error) {
    alert('Registration Failed');
  }
};

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card>
        <CardContent>
          <Typography
            variant="h4"
            gutterBottom
          >
            Register
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              margin="normal"
              label="Name"
              name="name"
              onChange={handleChange}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Username"
              name="username"
              onChange={handleChange}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Email"
              name="email"
              onChange={handleChange}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Password"
              type="password"
              name="password"
              onChange={handleChange}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
            >
              Register
            </Button>
          </form>

          <Typography sx={{ mt: 2 }}>
            Already have account?

            <Link to="/">
              Login
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}

export default Register;