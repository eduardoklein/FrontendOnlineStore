import React, { Component } from 'react';
import { Link } from 'react-router-dom';

import { getCategories, listProductsByQuery, searchByCategory } from '../services/api';

import '../css/ProductList.css';

import ProductCard from '../Components/ProductCard';
import ProductCategories from '../Components/ProductCategories';

class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      categoriesFetch: [],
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
    this.setState({ categoriesFetch: data });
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
    const products = await getProductsFromCategoryAndQuery(categoryValue, savedInput);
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
    const { categoriesFetch,
      productByCategory,
      inputSearch, arrayProducts, clickedBtn,
    } = this.state;

    return (
      <div className="test">
        {/* <aside className="categories-container">
          {
            categoriesFetch.map((data, index) => (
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
        </aside> */}
        <aside className="categories-container">
          <ProductCategories
            categoriesFetch={ categoriesFetch }
            handleRadioChange={ this.handleRadioChange }
          />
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

          <div className="product-list">
            <ProductCard
              productByCategory={ productByCategory }
              arrayProducts={ arrayProducts }
              clickedBtn={ clickedBtn }
            />
          </div>

        </div>
      </div>
    );
  }
}

export default ProductList;
