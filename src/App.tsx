import { MovieInput } from "./components/movie-input";
import { MovieList } from "./components/movie-list";

function App() {
  return (
    <div className="p-10 space-y-10">
      <MovieInput />
      <MovieList />
    </div>
  );
}

export default App;
