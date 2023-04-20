import React, { Component } from 'react';

class ShoppingCart extends Component {
  state = {
    savedCart: [],
  };

  render() {
    const { savedCart } = this.state;
    return (
      <div>
        {
          savedCart.length === 0
            && (
              <p data-testid="shopping-cart-empty-message">Seu carrinho está vazio</p>
            )
        }
      </div>

    );
  }
}

export default ShoppingCart;
