import { BarLoader } from "react-spinners";
const overide = {
  display:'block',
  margin: "0 auto"
}
const Spinner = ({color='blue', size = "150"}) => {
  return ( <div>
    <BarLoader
     color={color}
     size={size}
     cssOverride={overide}
     aria-label='Loading ...'
    ></BarLoader>
  </div> );
}
 
export default Spinner;