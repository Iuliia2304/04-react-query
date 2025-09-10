import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { useQuery } from '@tanstack/react-query';

import SearchBar from '../SearchBar/SearchBar';
import MovieGrid from '../MovieGrid/MovieGrid';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import MovieModal from '../MovieModal/MovieModal';
import ReactPagination from '../ReactPaginate/ReactPaginate';
import { fetchMovies } from '../../services/movieService';
import type { Movie } from '../../types/movie';
import styles from './App.module.css';

const App = () => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['movies', query, page],
    queryFn: () => fetchMovies({ query, page }),
    enabled: !!query,
    placeholderData: (prev) => prev,
  });

  const results = data?.results ?? [];

  // useEffect(() => {
  //   console.log('API response:', data);
  // }, [data]);

  useEffect(() => {
    if (!isLoading && !isError && results.length === 0 && query) {
      toast.error('No movies found for your request.');
    }
  }, [results.length, isLoading, isError, query]);

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) {
      toast.error('Please enter your search query.');
      return;
    }
    setQuery(searchQuery);
    setPage(1);
  };

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={handleSearch} />

      {data?.total_pages && data.total_pages > 1 && (
        <ReactPagination
          totalPages={data.total_pages}
          currentPage={page}
          onPageChange={setPage}
        />
      )}

      {isLoading && <Loader />}
      {isError && <ErrorMessage />}

      {!isLoading && !isError && results.length > 0 && (
        <MovieGrid movies={results} onSelect={setSelectedMovie} />
      )}

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      <Toaster position="top-center" />
    </div>
  );
};

export default App;
