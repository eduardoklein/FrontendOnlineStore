import React, { Component } from 'react';
import PropTypes from 'prop-types';

class ProductCategories extends Component {
  render() {
    const { categoriesFetch, handleRadioChange } = this.props;
    return (
      <>
        {
          categoriesFetch.map((data, index) => (
            <label
              htmlFor={ `radio-${index}` }
              data-testid="category"
              key={ index }
            >
              <input
                id={ `radio-${index}` }
                name="category"
                type="radio"
                onChange={ () => handleRadioChange(data) }
              />
              { data.name }
            </label>
          ))
        }
      </>
    );
  }
}

ProductCategories.propTypes = {
  categoriesFetch: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
  })),
  handleRadioChange: PropTypes.func,
}.isRequired;

export default ProductCategories;
