import React, { Component } from 'react';
import { getCategories } from '../services/api';

class Home extends Component {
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
      <div data-testid="home-initial-message">
        {
          dataFetch.map((data, index) => (
            <label data-testid="category" key={ index } htmlFor="radio-index">
              {data.name}
              <input id="radio-index" name={ data.name } type="radio" />
            </label>
          ))
        }
        <h1>
          Digite algum termo de pesquisa ou escolha uma categoria.
        </h1>
      </div>
    );
  }
}

export default Home;
