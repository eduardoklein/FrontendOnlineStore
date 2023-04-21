import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

class ProductCard extends Component {
  render() {
    const {
      id,
      title,
      thumbnail,
      price,
    } = this.props;

    return (
      <div data-testid="product">
        <p>{title}</p>

        <img src={ thumbnail } alt={ title } />

        <p>{price}</p>

        <Link
          to={ `/product/${id}` }
          data-testid="product-detail-link"
        >
          Detalhes
        </Link>

      </div>
    );
  }
}

ProductCard.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string,
  thumbnail: PropTypes.string,
  price: PropTypes.number,
}.isRequired;

export default ProductCard;
