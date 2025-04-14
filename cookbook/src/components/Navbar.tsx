import HomeIcon from '@mui/icons-material/Home';
import { Link } from 'react-router';
import logo from './images/logo.png';

const Navbar = () => {
  return (
    <div className="flex w-full h-[6rem] items-center justify-between bg-gray-200">

      <img src={logo} className='w-64 ml-5 p-1'/>
      
      <div className="flex gap-4 mr-10 text-lg">
        <div className="flex items-center gap-1">
          <HomeIcon/>
          <Link to="/">Home</Link>
        </div>
        <Link to="/recipelist">Recipe List</Link>
        <Link to="/recipebook">Recipe Book</Link>
      </div>
    </div>
  );
}
export default Navbar;