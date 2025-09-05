import { useState, useEffect } from "react";

import {Line} from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
} from "chart.js"
import 'chartjs-adapter-date-fns'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
)

const API_URL = import.meta.env.VITE_Coin_API;



const CoinChart = ({coinId}) => {
  const [chartData,setChartData] = useState(null)
  const [loading,setLoading]= useState(true)
  const [error,setError] = useState(null)

 useEffect(() => {
 const getChartData = async  () => {
 const res = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=7`)
   try {
   if(!res.ok) throw new Error ("Failed to find data")
   const data = await res.json()
 

   const prices = data.prices.map((price) => ({
    x:price[0],
    y:price[1]
  }))

   setChartData({
    datasets: [
      {
      label: 'Price (USD)',
      data:prices,
      fill:true,
      borderColor:'#007bff',
      backgroundColor: 'rgba(0,123,255,0.1)',
      pointRadius:0,
      tension:0.3,
      },
    ]
  })



} catch (error) {
  console.error(error)
} finally {
  setLoading(false)
}
 
}
 getChartData();
 }, [coinId]) 

 if(loading) return <p>Loading Chart ...</p>

  return ( <div style={{marginTop: '30px'}}>
   {chartData &&  <Line
      data={chartData}
      options={{
        responsive:true,
        plugins:{
        legend:{display:false},
        tooltip:{mode:'index',
        intersect: false}
        },
        scales:{
          x:{
            type:'time',
            time:{
              unit:'day'
            },
            ticks:{
              autoskip:true,
              maxTicksLimit: 7
            }
          },
          y:{
            ticks:{
              callback: value =>  `$${value.toLocaleString()}`
            }
          }
        }

      }}
    
    /> }

    

  </div> );
}
 
export default CoinChart;