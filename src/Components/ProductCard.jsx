import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

class ProductCard extends Component {
  render() {
    const {
      arrayProducts,
      clickedBtn,
      // history,
    } = this.props;
    return (
      <div className="product-list">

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

                {/* <a
                  data-testid="product-detail-link"
                  href={ `/product/${id}` }
                  onClick={ () => history.push(`/product/${id}`) }
                >
                  Detalhes
                </a> */}
                <Link
                  to={ `/product/${id}` }
                  data-testid="product-detail-link"
                >
                  Detalhes
                </Link>

              </div>
            ))
        }
      </div>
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
  clickedBtn: PropTypes.bool,
  // history: PropTypes.string,
}.isRequired;

export default ProductCard;
