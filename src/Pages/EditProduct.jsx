import { useEffect, useState } from 'react';

import {
  Container,
  Typography,
  TextField,
  Button,
} from '@mui/material';

import {
  useParams,
  useNavigate,
} from 'react-router-dom';

import API from '../services/api';

function EditProduct() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      productName: '',
      productPrice: '',
      productAvailability: true,
      multipleImages: [],
    });

  // ================= FETCH PRODUCT =================

  const fetchProduct = async () => {
    try {
      const response =
        await API.get('/products');

      console.log(
        'PRODUCT RESPONSE:',
        response.data,
      );

      // response.data.data is array
      const products =
        response.data.data;

      const product = products.find(
        (p) => p._id === id,
      );

      console.log(
        'FOUND PRODUCT:',
        product,
      );

      if (product) {
        setFormData({
          productName:
            product.productName || '',

          productPrice:
            product.productPrice || '',

          productAvailability:
            product.productAvailability,

          multipleImages: [],
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // ================= UPDATE PRODUCT =================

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
        formData.productAvailability,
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

      await API.patch(
        `/products/${id}`,
        productData,
        {
          headers: {
            'Content-Type':
              'multipart/form-data',
          },
        },
      );

      alert(
        'Product Updated Successfully',
      );

      navigate('/products');
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data
          ?.message ||
          'Update Failed',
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
        Edit Product
      </Typography>

      <form onSubmit={handleSubmit}>
        {/* PRODUCT NAME */}
        <TextField
          fullWidth
          margin="normal"
          label="Product Name"
          name="productName"
          value={formData.productName}
          onChange={handleChange}
        />

        {/* PRODUCT PRICE */}
        <TextField
          fullWidth
          margin="normal"
          label="Product Price"
          name="productPrice"
          value={formData.productPrice}
          onChange={handleChange}
        />

        {/* IMAGE */}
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

        {/* UPDATE BUTTON */}
        <Button
          type="submit"
          variant="contained"
          fullWidth
        >
          UPDATE PRODUCT
        </Button>
      </form>
    </Container>
  );
}

export default EditProduct;