import React, { useEffect, useState } from "react";
import SubHeader from "../images/subheader.jpg";
import ExploreItems from "../components/explore/ExploreItems";
import axios from "axios";

const Explore = () => {
  const [data, setData] = useState([]);
  const [priceHighToLow, setPriceHighToLow] = useState([])
  const [priceLowToHigh, setPriceLowToHigh] = useState([])
  const [loading, setLoading] = useState(true)
  const [likedItems, setLikedItems] = useState([])
  const [likesLoading, setLikesLoading] = useState(true);

    useEffect(() => {
  window.scrollTo(0, 0);
  const controller = new AbortController();
  const { signal } = controller;
  const exploreUrl =
    "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore";

  const exploreFetch = async () => {
    try {
      const response = await axios.get(exploreUrl, { signal });
      if (!signal.aborted) setData(response.data);
    } catch (error) {
      if (!signal.aborted) console.error("Error fetching Explore items:", error);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  };

  const likedFetch = async () => {
    try {
      const response = await axios.get(exploreUrl, {
        signal,
        params: { filter: "likes_high_to_low" },
      });
      if (!signal.aborted) setLikedItems(response.data);
    } catch (error) {
      if (!signal.aborted) console.error("Error fetching most-liked items:", error);
    } finally {
      if (!signal.aborted) setLikesLoading(false);
    }
  };

  const priceHTL = async () => {
    try {
      const response = await axios.get(exploreUrl, {
        signal,
        params: { filter: "price_high_to_low" },
      });
      if (!signal.aborted) setPriceHighToLow(response.data);
    } catch (error) {
      if (!signal.aborted) console.error("Error fetching high-to-low items:", error);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  };
  const priceLTH = async () => {
    try {
      const response = await axios.get(exploreUrl, {
        signal,
        params: { filter: "price_low_to_high" },
      });
      if (!signal.aborted) setPriceLowToHigh(response.data);
    } catch (error) {
      if (!signal.aborted) console.error("Error fetching low-to-high items:", error);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  };

  exploreFetch();
  likedFetch();
  priceHTL()
  priceLTH()

  return () => controller.abort();
}, []);


  return (
    <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" id="wrapper">
      <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="no-bottom no-top" id="content">
        <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" id="top"></div>

        <section
          id="subheader"
          className="text-light"
          style={{ background: `url("${SubHeader}") top` }}
        >
          <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="center-y relative text-center">
            <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="container">
              <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="row">
                <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="col-md-12 text-center">
                  <h1>Explore</h1>
                </div>
                <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="clearfix"></div>
              </div>
            </div>
          </div>
        </section>

        <section data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" aria-label="section">
          <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="container">
            <div data-aos="fade-up" 
    data-aos-duration="1500" 
    data-aos-easing="ease-in-out" className="row">
              <ExploreItems
                data={data}
                likedItems={likedItems}
                loading={loading}
                likesLoading={likesLoading}
                priceHighToLow={priceHighToLow}
                priceLowToHigh={priceLowToHigh}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Explore;
