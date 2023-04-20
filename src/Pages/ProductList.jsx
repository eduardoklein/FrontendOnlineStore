import React, { Component } from 'react';
import { Link } from 'react-router-dom';

import { getCategories } from '../services/api';
import '../css/Home.css';

class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      dataFetch: [],
    };
  }

  async componentDidMount() {
    const data = await getCategories();
    this.setState({
      dataFetch: data,
    });
  }

  render() {
    const { dataFetch } = this.state;
    return (
      <div className="test">
        <aside className="categories-container">
          {
            dataFetch.map((data, index) => (
              <label data-testid="category" key={ index } htmlFor="radio-index">
                <input id="radio-index" name={ data.name } type="radio" />
                {data.name}
              </label>
            ))
          }
        </aside>
        <div className="input-field-container">
          <label htmlFor="">
            <input className="input-search" type="text" />
          </label>
          <div data-testid="home-initial-message" className="">
            <h1>
              Digite algum termo de pesquisa ou escolha uma categoria.
            </h1>
            <Link to="/shoppingcart" data-testid="shopping-cart-button">Carrinho</Link>
          </div>
        </div>
      </div>
    );
  }
}

export default ProductList;
