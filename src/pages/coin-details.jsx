import { useParams } from "react-router";
import { useState,useEffect } from "react";
import { Link } from "react-router";
import Spinner from "../components/Spinner";
import CoinChart from "../components/CoinChart";

const CoinsDetailsPage = () => {
  const {id} = useParams()
  const [coin,setCoin] = useState(null);
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)
  const API_URL = import.meta.env.VITE_API_DESCRIPTION
  
useEffect(() => {
    const fetchCoin = async () => {
      try{
        const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`)
        if (!res.ok) throw new Error("Failed to find data")
        const data = await res.json()
        setCoin(data)
      } catch(err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCoin()

  },[id])
  return ( 
    <div className="coin-details-container">
      <Link to="/">Back To Home</Link>
      <h1 className="coin-details-title">
        { coin ? `${coin.name} (${coin.symbol})` : `Coin Details`}
      </h1>
      {loading && <Spinner />}
      {error && <div className="error">{error}</div>}
      {!loading && !error && (
        <>
        <img src={coin.image.large} alt={coin.name} className="coin-details-image" />
        <p>{coin.description.en.split(". ")[0] + '.'}</p>
        <div className="coin-details-info">
          <h3>Rank: #{coin.market_cap_rank}</h3>
          <h3>Current Price: £{coin.market_data.current_price.gbp.toLocaleString()}</h3>
          <h4>Market Cap: £{coin.market_data.market_cap.gbp.toLocaleString()}</h4>
        </div>
        <CoinChart coinId={coin.id}/>
        </>
      )}
    </div>
   );
}
 
export default CoinsDetailsPage;