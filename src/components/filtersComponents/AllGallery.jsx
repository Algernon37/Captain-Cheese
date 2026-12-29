import Carousel from '../Carousel/Carousel';

const AllGallery = () => {
    return (
        <div>
            <Carousel direction={'left'}/>
            <Carousel direction={'right'} duplicate/>
        </div>
    )
}

export default AllGallery;