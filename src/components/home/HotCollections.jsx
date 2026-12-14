import React, { useState } from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import nftImage from "../../images/nftImage.jpg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Skeleton from "../UI/Skeleton";



const HotCollections = ({ data, setData, loading}) => {
  

  function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", borderRadius: "50%", }}
      onClick={onClick}
    />
  );
}

  function SamplePrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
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
  
  return (
    <section id="section-collections" className="no-bottom">
      <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="container">
        <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="row">
          <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="col-lg-12 flex items-center justify-center mb-4">
            <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="text-center">
              <h2>Hot Collections</h2>
              <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="small-border bg-color-2"></div>
            </div>
          </div>
          {!loading ? (
            <Slider
              {...settings}
              arrows={true}
              className="hot-collections-slider"
            >
              {data.map((item, index) => (
                <div data-aos="fade-up" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out" className="hot-collections-slide" key={item.id}>
                  <div data-aos="fade-up" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out" className="nft_coll">
                    <div data-aos="fade-up" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out" className="nft_wrap">
                      <Link to={`/item-details/${item.nftId}`}>
                        <img
                          src={item.nftImage}
                          className="lazy img-fluid"
                          alt=""
                        />
                      </Link>
                    </div>
                    <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="nft_coll_pp">
                      <Link to={`/author/${item.authorId}`}>
                        <img
                          className="lazy pp-coll"
                          src={item.authorImage}
                          alt=""
                        />
                      </Link>
                      <i className="fa fa-check"></i>
                    </div>
                    <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="nft_coll_info">
                      <Link to="/explore">
                        <h4>{item.title}</h4>
                      </Link>
                      <span>ERC-{item.code}</span>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          ) : (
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
                <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="flex items-center justify-center"></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
