import React, { Component } from 'react';
import { Route, Switch } from 'react-router-dom/cjs/react-router-dom.min';

import ProductList from './Pages/ProductList';
import ShoppingCart from './Pages/ShoppingCart';

// import { getCategories, getProductsFromCategoryAndQuery } from './services/api';

class App extends Component {
  render() {
    return (
      <div>
        <Switch>
          <Route exact path="/" component={ ProductList } />
          <Route path="/shoppingcart" component={ ShoppingCart } />
        </Switch>
      </div>
    );
  }
}

export default App;
