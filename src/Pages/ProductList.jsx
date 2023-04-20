import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { getCategories, listProductsByQuery } from '../services/api';
import '../css/Home.css';

class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      dataFetch: [],
      inputSearch: '',
      arrayProducts: [],
    };
  }

  async componentDidMount() {
    const data = await getCategories();
    this.setState({
      dataFetch: data,
    });
  }

  searchInputBtn = async () => {
    const { inputSearch } = this.state;
    const products = await listProductsByQuery(inputSearch);
    this.setState({
      arrayProducts: products,
    });
    console.log(products);
    console.log(products.title);
    console.log(products.results);
  };

  handleChange = ({ target }) => {
    const { name, checked, value, type } = target;
    const handleValue = type === 'checkbox' ? checked : value;
    this.setState({
      [name]: handleValue,
    });
  };

  render() {
    const { dataFetch, inputSearch, arrayProducts } = this.state;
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
          <label htmlFor="inputSearch">
            <input
              className="input-search"
              data-testid="query-input"
              type="text"
              name="inputSearch"
              value={ inputSearch }
              onChange={ this.handleChange }
            />
          </label>
          <button
            data-testid="query-button"
            onClick={ this.searchInputBtn }
          >
            Pesquisar

          </button>
          <div data-testid="home-initial-message" className="">
            <h1>
              Digite algum termo de pesquisa ou escolha uma categoria.
            </h1>
            <Link to="/shoppingcart" data-testid="shopping-cart-button">Carrinho</Link>
          </div>
          { arrayProducts.length === 0
            ? <h1>Nenhum produto foi encontrado</h1>
            : arrayProducts.results.map(({ title, thumbnail, price, id }) => (
              <div
                data-testid="product"
                key={ id }
              >
                <p>{title}</p>
                <img src={ thumbnail } alt={ title } />
                <p>{price}</p>
              </div>
            ))}
        </div>
      </div>
    );
  }
}

export default ProductList;
