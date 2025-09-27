import { useParams } from 'react-router-dom';
import SideNavigation from '../../components/SideNavigation/SideNavigation';

const MarketItems = () => {
  const { categoryId } = useParams();
  return (
    <div className="flex">
      <SideNavigation />
    </div>
  );
};

export default MarketItems;
