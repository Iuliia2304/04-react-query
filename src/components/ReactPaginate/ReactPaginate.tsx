import type { FC } from "react";
import ReactPaginate from "react-paginate"; 
import css from "./ReactPaginate.module.css";

export interface ReactPaginateProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  
}

const ReactPagination: FC<ReactPaginateProps> = ({
  
  totalPages,
  currentPage,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  return (
    <ReactPaginate
      pageCount={totalPages}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      onPageChange={({ selected }) => onPageChange(selected + 1)}
      forcePage={currentPage - 1}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
};

export default ReactPagination;



