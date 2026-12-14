import React from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Skeleton from "../UI/Skeleton";
import Countdown from "../utils/Countdown";


function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div data-aos="fade-up" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out"
      className={className}
      style={{ ...style, display: "block", borderRadius: "50%", }}
      onClick={onClick}
    />
  );
}

  function SamplePrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div data-aos="fade-up" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out"
      className={className}
      style={{ ...style, display: "block", borderRadius: "50%", }}
      onClick={onClick}
    />
  );
}

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    speed: 500,
    waitforAnimate: false,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 2 },
    },
    {
      breakpoint: 640,
      settings: { slidesToShow: 1 },
    },
  ],
  };

const NewItems = ({ data, loading}) => {
  return (
    <section data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" id="section-items" className="no-bottom">
      <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="container">
        <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="row">
          <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="col-lg-12">
            <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="text-center">
              <h2>New Items</h2>
              <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="small-border bg-color-2"></div>
            </div>
          </div>
          {!loading ? (<Slider
            {...settings}
            arrows={true}
            className="hot-collections-slider"
          >

            
            {data.map((item) => (
              <div
                className="col-lg-12 flex items-center justify-center mb-4"
                key={item.id}
              >
                <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="nft__item">
                  <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="author_list_pp">
                    <Link
                      to={`/author/${item.authorId}`}
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title={item.title}
                    >
                      <img className="lazy" src={item?.authorImage} alt="" />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>
                  {item.expiryDate != null ? (
                    <Countdown time={item.expiryDate} />
                  )
                  : (null)}
                  <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="nft__item_wrap">
                    <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="nft__item_extra">
                      <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="nft__item_buttons">
                        <button>Buy Now</button>
                        <div data-aos="fade-up" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out" className="nft__item_share">
                          <h4>Share</h4>
                          <a href="" target="_blank" rel="noreferrer">
                            <i className="fa fa-facebook fa-lg"></i>
                          </a>
                          <a href="" target="_blank" rel="noreferrer">
                            <i className="fa fa-twitter fa-lg"></i>
                          </a>
                          <a href="">
                            <i className="fa fa-envelope fa-lg"></i>
                          </a>
                        </div>
                      </div>
                    </div>

                    <Link to={`/item-details/${item.nftId}`}>
                      <img
                        src={item?.nftImage}
                        className="lazy nft__item_preview"
                        alt=""
                      />
                    </Link>
                  </div>
                  <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="nft__item_info">
                    <Link to={`/item-details/${item.nftId}`}>
                      <h4>{item?.title}</h4>
                    </Link>
                    <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="nft__item_price">3.08 ETH</div>
                    <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="nft__item_like">
                      <i className="fa fa-heart"></i>
                      <span>{item.likes}</span>
                    </div>
                  </div>
                </div>
              </div> 
              
            ))}
          </Slider>) : (
            <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="container">
              <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="row">
                <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="col-lg-12 mb-4 skeleton-row">
                  <Skeleton
                    skeleton-box
                    width="350px"
                    height="300px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                  <Skeleton
                    skeleton-box
                    width="350px"
                    height="300px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                  <Skeleton
                    skeleton-box
                    width="350px"
                    height="300px"
                    borderRadius="5px"
                    backgroundColor="#333"
                  />
                </div>
                <div className="flex items-center justify-center"></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewItems;
