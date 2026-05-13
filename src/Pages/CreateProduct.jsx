import { useState } from 'react';

import {
  Container,
  Typography,
  TextField,
  Button,
} from '@mui/material';

import { useDispatch } from 'react-redux';

import { useNavigate } from 'react-router-dom';

import { createProduct } from '../redux/productSlice';

function CreateProduct() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      productName: '',
      productPrice: '',
      productAvailability: true,
      multipleImages: [],
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const productData =
      new FormData();

    productData.append(
      'productName',
      formData.productName,
    );

    productData.append(
      'productPrice',
      formData.productPrice,
    );

    productData.append(
      'productAvailability',
      'true',
    );

    for (
      let i = 0;
      i <
      formData.multipleImages.length;
      i++
    ) {
      productData.append(
        'multipleImages',
        formData.multipleImages[i],
      );
    }

    await dispatch(
      createProduct(productData),
    ).unwrap();

navigate('/products');

window.location.reload();

    navigate('/products');
  } catch (error) {
  console.log('FULL ERROR:', error);

  console.log(
    error.response?.data,
  );

  alert(
    error.response?.data?.message ||
      error.message ||
      'Failed To Add Product',
  );
}
};

  return (
    <Container
      maxWidth="sm"
      sx={{ mt: 5 }}
    >
      <Typography
        variant="h4"
        gutterBottom
      >
        Add Product
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          margin="normal"
          label="Product Name"
          name="productName"
          onChange={handleChange}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Product Price"
          name="productPrice"
          onChange={handleChange}
        />

        <input
          type="file"
          multiple
          onChange={(e) =>
            setFormData({
              ...formData,

              multipleImages:
                e.target.files,
            })
          }
          style={{
            marginTop: '20px',
            marginBottom: '20px',
          }}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
        >
          Add Product
        </Button>
      </form>
    </Container>
  );
}

export default CreateProduct;