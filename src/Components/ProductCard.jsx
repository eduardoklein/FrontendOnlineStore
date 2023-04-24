import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

class ProductCard extends Component {
  render() {
    const {
      productByCategory,
      arrayProducts,
      clickedBtn,
    } = this.props;

    return (
      <>
        {
          productByCategory.length === 0
            ? <h1>Nenhum produto por categoria</h1>
            : productByCategory.results.map(({ id, title, thumbnail, price }) => (
              <div
                className="product-card"
                data-testid="product"
                key={ id }
              >
                <img src={ thumbnail } alt={ title } />

                <p>{title}</p>

                <p>{`R$ ${price}`}</p>

                <Link
                  to={ `/product/${id}` }
                  data-testid="product-detail-link"
                >
                  Detalhes
                </Link>

              </div>
            ))
        }

        {
          !clickedBtn && (
            <p data-testid="home-initial-message">
              Digite algum termo de pesquisa ou escolha uma categoria.
            </p>
          )
        }

        {
          clickedBtn && arrayProducts.length === 0
            ? <p>Nenhum produto foi encontrado</p>
            : arrayProducts.map(({ id, title, thumbnail, price }) => (
              <div
                className="product-card"
                key={ id }
                data-testid="product"
              >

                <img src={ thumbnail } alt={ title } />

                <p>{title}</p>

                <p>{`R$ ${price}`}</p>

                <Link
                  to={ `/product/${id}` }
                  data-testid="product-detail-link"
                >
                  Detalhes
                </Link>

              </div>
            ))
        }
      </>
    );
  }
}

ProductCard.propTypes = {
  arrayProducts: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string,
    thumbnail: PropTypes.string,
    title: PropTypes.string,
    price: PropTypes.number,
  })),
  productByCategory: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string,
    thumbnail: PropTypes.string,
    title: PropTypes.string,
    price: PropTypes.number,
  })),
  clickedBtn: PropTypes.bool,
}.isRequired;

export default ProductCard;
