import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { toErrorMessage } from "../utils/errors";
import type { MarketCoin } from "../types/conigecko";
import { Link } from "react-router";
import { fetchMarkets } from "../service/api";
import {
  marketListOnLoad,
  marketListOnError,
  marketListOnSuccess,
} from "../redux/marketSlice";

const getColumnNames = () => [
  "Name",
  "Symbol",
  "Low 24h",
  "High 24h",
  "Market cap",
  "Current price",
];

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

interface TableBodyProps {
  data: MarketCoin[];
}

const TableBody = ({ data }: TableBodyProps) => {
  const tableBodyData = data?.map(
    ({ current_price, market_cap, high_24h, low_24h, symbol, name, id }) => (
      <tr key={id} className="border relative">
        <td className="py-2">
          <Link
            className="after:absolute after:inset-0 after:content"
            to={`/coin/${id}`}
          >
            {name}
          </Link>
        </td>
        <td className="py-2">{symbol}</td>
        <td className="py-2">{low_24h}</td>
        <td className="py-2">{high_24h}</td>
        <td className="py-2">{market_cap}</td>
        <td className="py-2">{current_price}</td>
      </tr>
    ),
  );
  return <tbody>{tableBodyData}</tbody>;
};

const MarketList = () => {
  const { data, loading, error } = useAppSelector((state) => state.marketList);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const getMarkets = async () => {
      dispatch(marketListOnLoad());
      try {
        const data = await fetchMarkets();
        dispatch(marketListOnSuccess(data));
      } catch (error) {
        dispatch(marketListOnError(toErrorMessage(error)));
        console.error(error);
      }
    };
    getMarkets();
  }, [dispatch]);

  return (
    <>
      <h1>Market list page</h1>
      <div>
        {loading && "Loading..."}
        {error}
        {data && (
          <table className="border w-full mt-10">
            <TableHead />
            <TableBody data={data} />
          </table>
        )}
      </div>
    </>
  );
};

export default MarketList;
