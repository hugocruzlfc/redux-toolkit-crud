import { useSelector, useDispatch } from "react-redux";
import { removeMovie } from "../store/movie-slice";
import type { RootState } from "../store";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

export const MovieList = () => {
  const movies = useSelector((state: RootState) => state.movies.movies);
  const dispatch = useDispatch();

  const handleRemoveMovie = (id: number) => {
    dispatch(removeMovie(id));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Movie List</CardTitle>
      </CardHeader>
      <CardContent>
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="space-x-10 flex items-center justify-between"
          >
            <p className="font-semibold text-xl">{movie.name}</p>
            <Button onClick={() => handleRemoveMovie(movie.id)}>
              {" "}
              Delete Movie
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
