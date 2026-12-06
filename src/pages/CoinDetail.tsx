import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { fetchCoinInfo } from "../service/api";
import { toErrorMessage } from "../utils/errors";
import type { CoinInfo } from "../types/conigecko";

const CoinDetail = () => {
  const [data, setData] = useState<CoinInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const params = useParams();
  const { id: coin } = params;

  useEffect(() => {
    if (!coin) return;

    let ignore = false;
    const getCoinInfo = async () => {
      setLoading(true);
      setError(null);
      setData(null);
      try {
        const data = await fetchCoinInfo(encodeURIComponent(coin));
        if (!ignore) setData(data);
      } catch (error) {
        if (!ignore) setError(toErrorMessage(error));
        console.error(error);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    getCoinInfo();

    return () => {
      ignore = true;
    };
  }, [coin]);

  if (loading) {
    return <p className="text-start">Loading...</p>;
  }

  if (error) {
    return <p className="text-start">{error}</p>;
  }

  if (!data) {
    return null;
  }

  return (
    <div className="flex-col text-start">
      <h1>{data.name}</h1>
      <p>{data.description.en}</p>
      <ul>
        {data.categories.map((category) => (
          <li key={category}>
            <b>{category}</b>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CoinDetail;
