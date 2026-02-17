import { useState, useEffect } from 'react';

import './App.css';

function App() {
  const [pcs, setpcs] = useState([]);

  useEffect(() => {
    fetch("/pc.json")
      .then((response) => response.json())
      .then((pcs) => setpcs(pcs))
      .catch((error) => console.error("il y a une erreur:", error));
  }, []);
  console.log(pcs);

  return <>
    <h1>Parking automobile</h1>
    <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Marque</th>
            <th>Stockage</th>
            <th>Prix</th>
          </tr>
        </thead>

        <tbody>
          {pcs.map((element) => (
            <tr key={element.id}>
              <td>{element.id}</td>
              <td>{element.marque}</td>
              <td>{element.stockage}</td>
              <td>{element.prix}</td>
            </tr>
          ))}
        </tbody>
      </table>
  </>;
  
}

export default App;
