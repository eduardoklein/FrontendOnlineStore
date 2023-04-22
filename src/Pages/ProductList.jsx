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
      savedInput: '',
      arrayProducts: [],
      clickedBtn: false,
      selectedCategory: '',
      productByCategory: [],
      categoryValue: '',
    };
  }

  async componentDidMount() {
    this.getCategoriesList();
  }

  getCategoriesList = async () => {
    const data = await getCategories();
    this.setState({ dataFetch: data });
  };

  searchInputBtn = async () => {
    const { inputSearch } = this.state;
    this.setState({ savedInput: inputSearch });
    const products = await listProductsByQuery(inputSearch);
    this.setState({
      arrayProducts: products.results,
      clickedBtn: true,
      inputSearch: '',
    });
  };

  updateArrayProducts = async () => {
    const { savedInput, categoryValue } = this.state;
    // console.log(categoryValue);
    const products = await getProductsFromCategoryAndQuery(categoryValue, savedInput);
    console.log(products);
    this.setState({
      arrayProducts: products.results,
    });
  };

  handleChange = ({ target }) => {
    const { name, checked, value, type } = target;
    const handleValue = type === 'checkbox' ? checked : value;
    this.setState({
      [name]: handleValue,
    }, () => {
      if (name === 'categoryValue') {
        this.updateArrayProducts();
      }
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
    const { dataFetch,
      productByCategory,
      inputSearch, arrayProducts, clickedBtn,
    } = this.state;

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

          <Link to="/shoppingcart" data-testid="shopping-cart-button">Carrinho</Link>

          { // O req 6 exige que seja dtID "product" :P
            productByCategory.length === 0
              ? <h1>Nenhum produto por categoria</h1>
              : productByCategory.results.map((data) => (
                <div data-testid="product" key={ data.id }>
                  <img src={ data.thumbnail } alt={ data.title } />
                  <p>{data.title}</p>
                  <p>{`R$ ${data.price}`}</p>
                  <Link
                    to={ `/product/${data.id}` }
                    data-testid="product-detail-link"
                  >
                    Detalhes
                  </Link>
                </div>
              ))
          }
          <ProductCard
            arrayProducts={ arrayProducts }
            clickedBtn={ clickedBtn }
          />
        </div>
      </div>
    );
  }
}

export default ProductList;
