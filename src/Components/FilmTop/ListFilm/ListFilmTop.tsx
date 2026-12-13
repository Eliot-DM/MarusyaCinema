import { CardFilm } from "../CardFilm/CardFilm";
import styles from "./ListFilmTop.module.css";
import { useQuery } from "@tanstack/react-query";
import { getMovieTop } from "../../../Api/movies";

export const ListFilmTop = () => {
  const { data: topMovies = [], isError } = useQuery({
    queryKey: ["topMovies"],
    queryFn: getMovieTop,
  });

  if (isError) {
  return <p role="alert">Не удалось загрузить топ-10 фильмов.</p>;
}

  return (
    <ul className={styles.listFilm}>
      {topMovies.map((film) => (
        <CardFilm key={film.id} movie={film} />
      ))}
    </ul>
  );
};
