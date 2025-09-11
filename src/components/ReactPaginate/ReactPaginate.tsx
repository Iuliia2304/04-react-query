import type { FC } from "react";
import ReactPaginate, { type ReactPaginateProps } from "react-paginate";
import css from "./ReactPaginate.module.css";

const Pagination: FC<ReactPaginateProps> = (props) => {
  return (
    <ReactPaginate
      {...props}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
};

export default Pagination;




