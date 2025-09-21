import React, { Component } from "react";
import axios from 'axios';
import './App.css';

import {List} from "./Components/List/List"


class App extends Component {
state = {
  articles: []
}

async componentDidMount() {
   const response = await axios.get("http://hn.algolia.com/api/v1/search?query=react");
   this.setState({ articles: response.data.hits });

}

render() {
  const { articles } = this.state;
  console.log()
  return (
     <div>    
      <List articles= {this.state.articles}/>
     </div>
  );
}
}

export default App;
