import { useEffect, useState } from 'react';

import {
  Card,
  Typography,
  Button,
  Grid,
  TextField,
  Box,
  MenuItem,
  Divider,
} from '@mui/material';

import FavoriteIcon from '@mui/icons-material/Favorite';

import SearchIcon from '@mui/icons-material/Search';

import { useNavigate } from 'react-router-dom';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  fetchProducts,
  deleteProduct,
} from '../redux/productSlice';

import './ProductList.css';

function ProductList() {
  // ================= STATES =================

  const [search, setSearch] =
    useState(
      sessionStorage.getItem(
        'productSearch',
      ) || '',
    );

  const [sort, setSort] =
    useState(
      sessionStorage.getItem(
        'productSort',
      ) || '',
    );

  const [page, setPage] =
    useState(1);

  // DEFAULT 10 PRODUCTS
  const [limit, setLimit] =
    useState(10);

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const role =
    localStorage.getItem('role');

  // ================= REDUX =================

  const {
    products,
    loading,
  } = useSelector(
    (state) => state.product,
  );

  // ================= FETCH PRODUCTS =================

  useEffect(() => {
    dispatch(
      fetchProducts({
        search,
        sort,
        page,
        limit,
      }),
    );
  }, [
    search,
    sort,
    page,
    limit,
    dispatch,
  ]);

  // ================= SESSION STORAGE =================

  useEffect(() => {
    sessionStorage.setItem(
      'productSearch',
      search,
    );
  }, [search]);

  useEffect(() => {
    sessionStorage.setItem(
      'productSort',
      sort,
    );
  }, [sort]);

  // ================= LOGOUT =================

  const handleLogout = () => {
    localStorage.clear();

    sessionStorage.clear();

    navigate('/');
  };

  // ================= DELETE =================

  const handleDelete = async (
    productName,
  ) => {
    try {
      await dispatch(
        deleteProduct(productName),
      ).unwrap();

      alert('Product Deleted');

      dispatch(
        fetchProducts({
          search,
          sort,
          page,
          limit,
        }),
      );
    } catch (error) {
      console.log(error);

      alert('Delete Failed');
    }
  };

  return (
    <Box className="main-container">
      {/* ================= NAVBAR ================= */}

      <Box className="top-navbar">
        <Typography className="logo-text">
          Flipkart Clone
        </Typography>

        {/* SEARCH */}
        <Box className="search-bar">
          <SearchIcon />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(
                e.target.value,
              );

              setPage(1);
            }}
          />
        </Box>

        {/* LOGOUT */}
        <Box className="navbar-right">
          <Button
            variant="contained"
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Box>

      {/* ================= BODY ================= */}

      <Grid container>
        {/* ================= FILTER ================= */}

        <Grid
          item
          xs={12}
          md={3}
          className="filter-section"
        >
          <Typography className="filter-title">
            Filters
          </Typography>

          <Divider sx={{ mb: 2 }} />

          {/* SORT */}
          <Typography className="section-title">
            Sort By
          </Typography>

          <TextField
            select
            fullWidth
            value={sort}
            onChange={(e) => {
              setSort(
                e.target.value,
              );

              setPage(1);
            }}
            size="small"
            sx={{ mb: 3 }}
          >
            <MenuItem value="">
              Default
            </MenuItem>

            <MenuItem value="lowToHigh">
              Price Low To High
            </MenuItem>

            <MenuItem value="highToLow">
              Price High To Low
            </MenuItem>
          </TextField>
        </Grid>

        {/* ================= PRODUCT SECTION ================= */}

        <Grid
          item
          xs={12}
          md={9}
          className="product-section"
        >
          {/* LOADING */}
          {loading && (
            <Typography>
              Loading Products...
            </Typography>
          )}

          {/* NO PRODUCTS */}
          {!loading &&
            products?.length ===
              0 && (
              <Typography>
                No Products Found
              </Typography>
            )}

          {/* PRODUCTS */}
          {Array.isArray(
            products,
          ) &&
            products.map(
              (product) => (
                <Card
                  key={product._id}
                  className="product-card"
                >
                  {/* IMAGE */}
                  <Box className="image-section">
                    <img
                      src={
                        product
                          .multipleImages?.[0] ||
                        'https://via.placeholder.com/250'
                      }
                      alt="product"
                      className="product-image"
                    />
                  </Box>

                  {/* DETAILS */}
                  <Box className="details-section">
                    <Typography className="product-name">
                      {
                        product.productName
                      }
                    </Typography>

                    <Typography className="rating">
                      4.3 ★
                    </Typography>

                    <ul className="product-features">
                      <li>
                        High Performance
                      </li>

                      <li>
                        Premium Design
                      </li>

                      <li>
                        Best Battery
                      </li>

                      <li>
                        Latest Technology
                      </li>
                    </ul>

                    {/* ADMIN */}
                    {role ===
                      'admin' && (
                      <Box className="admin-buttons">
                        <Button
                          variant="contained"
                          className="edit-btn"
                          onClick={() =>
                            navigate(
                              `/edit-product/${product._id}`,
                            )
                          }
                        >
                          Edit
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(
                              product.productName,
                            )
                          }
                        >
                          Delete
                        </Button>
                      </Box>
                    )}
                  </Box>

                  {/* PRICE */}
                  <Box className="price-section">
                    <FavoriteIcon className="favorite-icon" />

                    <Typography className="product-price">
                      ₹
                      {
                        product.productPrice
                      }
                    </Typography>

                    <Typography className="offer-text">
                      20% Off
                    </Typography>

                    <Typography className="delivery-text">
                      Free Delivery
                    </Typography>
                  </Box>
                </Card>
              ),
            )}

          {/* PAGINATION */}

          <Box className="pagination-section">

            {/* CUSTOM PRODUCT LIMIT */}

            <TextField
  type="number"
  label="Products"
  size="small"
  value={limit}
  onChange={(e) => {

    const value =
      Number(e.target.value);

    // ALLOW ONLY POSITIVE
    if (value > 0) {

      setLimit(value);

      setPage(1);
    }
  }}
  sx={{
    width: '130px',
  }}
  inputProps={{
    min: 1,
  }}
/>

            {/* PREVIOUS */}

            <Button
              variant="contained"
              disabled={page === 1}
              onClick={() =>
                setPage(page - 1)
              }
            >
              Previous
            </Button>

            {/* PAGE NUMBER */}

            <Typography className="page-number">
              Page {page}
            </Typography>

            {/* NEXT */}

            <Button
              variant="contained"
              onClick={() =>
                setPage(page + 1)
              }
            >
              Next
            </Button>

          </Box>
        </Grid>
      </Grid>

      {/* ADD PRODUCT */}

      {role === 'admin' && (
        <Button
          className="floating-add-btn"
          variant="contained"
          onClick={() =>
            navigate(
              '/create-product',
            )
          }
        >
          Add Product
        </Button>
      )}
    </Box>
  );
}

export default ProductList;