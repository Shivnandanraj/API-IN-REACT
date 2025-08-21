import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios.get("https://jsonplaceholder.typicode.com/posts")
     
      .then((response) => {
       console.log(response);
        setData(response.data);
        setLoading(false);
        //+-new Error("Something went wrong");
      })

      .catch((error) => {
        console.log(`Error fetching data:`, error);
        setError("Failed to fetch the data");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>API'S</h1>
      <ul>
        {data.map((post) => (
          <li key={post.id}>
            <p>{post.title}</p>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
