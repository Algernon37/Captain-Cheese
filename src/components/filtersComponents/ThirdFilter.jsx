import FilteredList from '../FilteredList/FilteredList';
import ComingSoonComponent from './ComingSoonComponent/ComingSoonComponent';
import cheeseData from '../../json/cheeses.json';

// Jams are the entries in cheeses.json whose image starts with "3-"
const hasJams = cheeseData.some((item) => (item.image || '').startsWith('3-'));

const ThirdFilter = () => {
  // "Coming soon" only shows while there are no jams yet
  if (!hasJams) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <ComingSoonComponent />
      </div>
    );
  }

  return <FilteredList prefix="3-" />;
};

export default ThirdFilter;
