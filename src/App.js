import React, { Component } from 'react';
import { Route, Switch } from 'react-router-dom/cjs/react-router-dom.min';
import Home from './pages/Home';

// import { getCategories, getProductsFromCategoryAndQuery } from './services/api';

class App extends Component {
  render() {
    return (
      <div>
        <h1>Online Store</h1>
        <Switch>
          <Route exact path="/" component={ Home } />
        </Switch>
      </div>
    );
  }
}

export default App;
