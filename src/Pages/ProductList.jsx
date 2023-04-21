import React, { Component } from 'react';
import { Link } from 'react-router-dom';

import { getCategories, listProductsByQuery, searchByCategory } from '../services/api';

import '../css/ProductList.css';

import ProductCard from '../Components/ProductCard';

class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      dataFetch: [],
      inputSearch: '',
      arrayProducts: [],
      selectedCategory: '',
      productByCategory: [],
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
  };

  handleChange = ({ target }) => {
    const { name, checked, value, type } = target;
    const handleValue = type === 'checkbox' ? checked : value;
    this.setState({
      [name]: handleValue,
    });
  };

  handleRadioChange = (data) => {
    this.setState({
      selectedCategory: data.id,
    }, async () => {
      const { selectedCategory } = this.state;
      const productByCategory = await searchByCategory(selectedCategory);
      this.setState({
        productByCategory,
      });
    });
  };

  render() {
    const { dataFetch, inputSearch, arrayProducts, productByCategory } = this.state;
    return (
      <div className="test">

        <aside className="categories-container">
          {
            dataFetch.map((data, index) => (
              <label data-testid="category" key={ index } htmlFor={ `radio-${index}` }>
                <input
                  id={ `radio-${index}` }
                  name="category"
                  type="radio"
                  onChange={ () => this.handleRadioChange(data) }
                />
                {data.name}
              </label>
            ))
          }
        </aside>

        <div className="input-field-container">
          <label htmlFor="inputSearch">
            <input
              id="inputSearch"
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

          { // LIST CATEGORIES // tirei o data test id product dai
            productByCategory.length === 0
              ? <h1>Nenhum produto por categoria</h1>
              : productByCategory.results.map((data) => (
                <div key={ data.id }>
                  <p>{data.title}</p>
                </div>
              ))
          }

          { // LIST PRODUCTS
            arrayProducts.length === 0
              ? <h1>Nenhum produto foi encontrado</h1>
              : arrayProducts.results.map(({ title, thumbnail, price, id }) => (
                <div key={ id }>
                  <ProductCard
                    title={ title }
                    thumbnail={ thumbnail }
                    price={ price }
                    id={ id }
                  />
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
      </div>
    );
  }
}

export default ProductList;
