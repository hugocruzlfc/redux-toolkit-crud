import { useState } from "react";
import { useDispatch } from "react-redux";
import { addMovie } from "../store/movie-slice";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export const MovieInput = () => {
  const [newMovie, setNewMovie] = useState("");

  const dispatch = useDispatch();

  const handleAddMovie = () => {
    if (newMovie) {
      dispatch(addMovie(newMovie));
      setNewMovie("");
    }
  };

  return (
    <div className="flex gap-2">
      <Input
        onChange={(e) => setNewMovie(e.target.value)}
        value={newMovie}
      />
      <Button onClick={handleAddMovie}> Add Movie</Button>
    </div>
  );
};
