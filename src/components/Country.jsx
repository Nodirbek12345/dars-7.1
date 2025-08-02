import React, { Component } from "react";
export default class Country extends Component {
  constructor() {
    super();
    this.state = {
      name: "",
      capital: "",
      population: "",
      area: "",
      data: [],
      editingItemId: null,
    };
  }
  handleSubmit = (e) => {
    e.preventDefault();
    const {
      editingItemId: id,
      name,
      capital,
      population,
      area,
      data,
    } = this.state;
    if (id) {
      const updateData = data.map((country) =>
        country.id === id ? { id, name, capital, population, area } : country
      );
      this.setState({
        data: updateData,
        name: "",
        population: "",
        capital: "",
        area: "",
        editingItemId: null,
      });
    } else {
      const country = {
        id: Date.now(),
        name: this.state.name,
        capital: this.state.capital,
        population: this.state.population,
        area: this.state.area,
      };
      this.setState({
        data: [...this.state.data, country],
        name: "",
        capital: "",
        population: "",
        area: "",
      });
    }
  };
  handleDelete = (id) => {
    this.setState({
      data: this.state.data.filter((country) => country.id !== id),
    });
  };
  handleUpdate = (country) => {
    this.setState({
      name: country.name,
      capital: country.capital,
      population: country.population,
      area: country.area,
      editingItemId: country.id,
    });
  };
  render() {
    const { data, name, capital, population, area } = this.state;
    return (
      <div>
        <h2 className="text-center bg-gray-300 text-[40px] text-white">
          Add Country
        </h2>
        <form
          className="shadow-2xl bg-gray-300 h-[100px] w-full flex p-5 gap-5"
          onSubmit={this.handleSubmit}
          action=""
        >
          <input
            className="p-2 bg-white rounded-2xl "
            placeholder="Name"
            required
            value={name}
            onChange={(e) => this.setState({ name: e.target.value })}
            type="text"
          />
          <input
            className="p-2 bg-white rounded-2xl "
            placeholder="Capital"
            required
            value={capital}
            onChange={(e) => this.setState({ capital: e.target.value })}
            type="text"
          />
          <input
            className="p-2 bg-white rounded-2xl "
            placeholder="Population"
            required
            value={population}
            onChange={(e) => this.setState({ population: e.target.value })}
            type="number"
          />
          <input
            className="p-2 bg-white rounded-2xl "
            placeholder="Area"
            required
            value={area}
            onChange={(e) => this.setState({ area: e.target.value })}
            type="number"
          />
          <button className="py-2 bg-orange-400 rounded-2xl px-6 text-white">
            submit
          </button>
        </form>
        <div>
          <h2 className="text-center  text-[40px] text-gray-400">Countries</h2>
          <div className="grid grid-cols-4 p-15 ">
            {data?.map((country) => (
              <div
                className="bg-gray-400 w-[300px] flex flex-col gap-4 items-center rounded-2xl p-5 text-white "
                key={country.id}
              >
                <h3>Country : {country.name}</h3>
                <h3>Capital : {country.capital}</h3>
                <h3>Population : {country.population} million</h3>
                <h3>Area : {country.area} km*2</h3>
                <button
                  className="bg-orange-400 px-6 py-2 w-[100px] rounded-2xl"
                  onClick={() => this.handleUpdate(country)}
                >
                  update
                </button>
                <button
                  className="bg-red-400 px-6 py-2 w-[100px] rounded-2xl"
                  onClick={() => this.handleDelete(country.id)}
                >
                  delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
}
