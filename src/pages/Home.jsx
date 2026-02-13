import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
    const [data, setData] = useState([]);

    const url =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.02760&lng=72.58710&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

    async function getCollection() {
        try {
            let response = await fetch(url);
            response = await response.json();
            response = response.data.cards[0].card.card.imageGridCards.info
            setData(response);
            console.log(response);

        } catch (error) {
            console.log("error: ", error);
        }
    }

    useEffect(() => {
        getCollection();
    }, []);

    return (
        <div className='container mt-5'>
            <div className='collection'>
                <div className='row g-3'>
                    {data.map((ele) => {
                        const collectionUrl = ele.action.link;
                        const collectionUrlParts = collectionUrl.split("/");
                        const collection = collectionUrlParts[collectionUrlParts.indexOf("collections") + 1];
                        const collectionId = collection.split("?")[0];
                        return (
                            <div className='col-3' key={ele.id}>
                                <Link to={`collections/${collectionId}`}>
                                    <div style={{ height: "100", width: "144" }}>
                                        <img
                                            src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/${ele.imageId}`}
                                            alt=''
                                            className="rounded"
                                            height={"360px"}
                                            width={"100%"}

                                        />
                                    </div>
                                </Link>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Home;
