import React from "react";
import { Link } from "react-router-dom";

const BrowseByCategory = () => {
  return (
    <section data-aos="fade-up" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out" id="section-category" className="no-top">
      <div data-aos="fade-left" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out" className="container">
        <div data-aos="fade-left" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out" className="row">
          <div data-aos="fade-left" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out" className="col-lg-12">
            <div data-aos="fade-left" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out" className="text-center">
              <h2>Browse by category</h2>
              <div data-aos="fade-left" 
    data-aos-duration="500" 
    data-aos-easing="ease-in-out" className="small-border bg-color-2"></div>
            </div>
          </div>
          <div data-aos="fade-left" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="col-md-2 col-sm-4 col-6 mb-sm-30">
            <Link to="/explore" className="icon-box style-2 rounded">
              <i className="fa fa-image"></i>
              <span>Art</span>
            </Link>
          </div>
          <div data-aos="fade-left" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="col-md-2 col-sm-4 col-6 mb-sm-30">
            <Link to="/explore" className="icon-box style-2 rounded">
              <i className="fa fa-music"></i>
              <span>Music</span>
            </Link>
          </div>
          <div data-aos="fade-left" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="col-md-2 col-sm-4 col-6 mb-sm-30">
            <Link to="/explore" className="icon-box style-2 rounded">
              <i className="fa fa-search"></i>
              <span>Domain Names</span>
            </Link>
          </div>
          <div data-aos="fade-left" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="col-md-2 col-sm-4 col-6 mb-sm-30">
            <Link to="/explore" className="icon-box style-2 rounded">
              <i className="fa fa-globe"></i>
              <span>Virtual Worlds</span>
            </Link>
          </div>
          <div data-aos="fade-left" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="col-md-2 col-sm-4 col-6 mb-sm-30">
            <Link to="/explore" className="icon-box style-2 rounded">
              <i className="fa fa-vcard"></i>
              <span>Trading Cards</span>
            </Link>
          </div>
          <div data-aos="fade-left" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="col-md-2 col-sm-4 col-6 mb-sm-30">
            <Link to="/explore" className="icon-box style-2 rounded">
              <i className="fa fa-th"></i>
              <span>Collectibles</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrowseByCategory;
