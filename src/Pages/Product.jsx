import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

import { getProductById } from '../services/api';

class Product extends Component {
  constructor() {
    super();
    this.state = {
      productData: {},
    };
  }

  async componentDidMount() {
    await this.getProductData();
  }

  getProductData = async () => {
    const { match: { params: { id } } } = this.props;
    const data = await getProductById(id);
    this.setState({
      productData: data,

    });
  };

  render() {
    const {
      productData,
    } = this.state;

    return (
      <>

        <h2 data-testid="product-detail-name">
          {productData.title}
        </h2>

        <img
          src={ productData.pictures?.length
            ? productData.pictures[0].url
            : '' }
          alt={ productData.title }
          data-testid="product-detail-image"
        />

        <h3 data-testid="product-detail-price">
          Preço: R$
          <span>{productData.price}</span>
        </h3>

        <Link to="/shoppingcart" data-testid="shopping-cart-button">Carrinho</Link>

      </>
    );
  }
}

Product.propTypes = {
  match: PropTypes.shape({
    params: PropTypes.shape({
      id: PropTypes.string,
    }),
  }).isRequired,
};

export default Product;
