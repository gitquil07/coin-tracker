import { useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useSearchParams } from "react-router";
import SearchField from "../components/search-field/SearchField";
import { search } from "../service/api";
import {
  searchOnLoad,
  searchOnError,
  searchOnSuccess,
  searchCleared,
} from "../redux/searchSlice";

const getColumnNames = () => ["Name", "Symbol", "Api Symbol", "Rank"];

const TableHead = () => {
  const tableHeadData = getColumnNames().map((name) => (
    <th key={name}>{name}</th>
  ));
  return (
    <thead>
      <tr>{tableHeadData}</tr>
    </thead>
  );
};

const TableBody = ({ data }) => {
  const tableBodyData = data?.map(
    ({ market_cap_rank, api_symbol, symbol, name, id }) => (
      <tr key={id} className="border relative">
        <td className="py-2">
          <Link className="after:absolute after:inset-0" to={`/coin/${id}`}>
            {name}
          </Link>
        </td>
        <td className="py-2">{symbol}</td>
        <td className="py-2">{api_symbol}</td>
        <td className="py-2">{market_cap_rank}</td>
      </tr>
    ),
  );
  return <tbody>{tableBodyData}</tbody>;
};
const debounce = (fn, delay) => {
  let timerId;
  return [
    (...args) => {
      clearTimeout(timerId);
      timerId = setTimeout(() => {
        fn(...args);
      }, delay);
    },
    () => {
      clearTimeout(timerId);
    },
  ];
};

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const term = searchParams.get("term") ?? "";
  const searchTerm = term.trim();

  const dispatch = useDispatch();

  const { data, query, loading, error } = useSelector(
    (state) => state.searchResult,
  );
  const coins = data?.coins;
  const noResults = coins?.length === 0 && term !== "";
  const showResults = coins?.length > 0;

  const [runSearch, clear] = useMemo(
    () =>
      debounce(async (term, options = {}) => {
        dispatch(searchOnLoad({ query: term }));
        try {
          const data = await search(term, options);
          if (!options.signal?.aborted) {
            dispatch(searchOnSuccess({ data, query: term }));
          }
        } catch (error) {
          if (!options.signal?.aborted) {
            dispatch(searchOnError({ error: error.message, query: term }));
            console.error(error);
          }
        }
      }, 1000),
    [],
  );

  const termHandler = (term) => {
    const param = term.trim() ? { term } : {};
    setSearchParams(param, { replace: true });
  };

  useEffect(() => {
    const controller = new AbortController();

    if (searchTerm) {
      runSearch(searchTerm, { signal: controller.signal });
    } else {
      dispatch(searchCleared());
    }

    return () => {
      clear();
      controller.abort();
    };
  }, [searchTerm, runSearch, dispatch, clear]);

  return (
    <>
      <h1>Search</h1>
      <SearchField value={term} onChange={termHandler} />
      <div>
        {loading && `Searching...`}
        {error && `Search for '${query}' failed. ${error}`}
        {noResults && `No coins found for '${query}'`}
        {showResults && (
          <table className="border w-full mt-10">
            <TableHead />
            <TableBody data={coins} />
          </table>
        )}
      </div>
    </>
  );
};

export default Search;
