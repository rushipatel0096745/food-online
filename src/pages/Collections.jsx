import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import RestaurantCard from "../components/RestaurantCard";

const Collections = () => {
    const { collectionId } = useParams();

    const [header, setHeader] = useState({ title: "", description: "" });

    const [loading, setLoading] = useState(true);

    const [restaurantData, setRestaurantsData] = useState([]);

    const url = `https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.02760&lng=72.58710&collection=${collectionId}&tags=&sortBy=&filters=&type=rcv2&offset=0&page_type=null`;

    async function getCollectionData() {
        try {
            setLoading(true);
            let response = await fetch(url);
            response = await response.json();

            let restaurants = response.data.cards.slice(2);
            setRestaurantsData(restaurants);

            setHeader({
                title: response.data.cards[0].card.card.title,
                description: response.data.cards[0].card.card.description,
            });
            setLoading(false);

            console.log(response);
            console.log(restaurantData);
        } catch (error) {
            console.log("error: ", error);
        }
    }

    useEffect(() => {
        getCollectionData();
    }, []);

    return (
        <div className='container'>
            {loading ? (
                <>
                    <div className='header'>
                        <h1>{header.title}</h1>
                        <p>{header.description}</p>
                    </div>
                    <div className='row g-4'>
                        {restaurantData.map((rest) => {
                            const restData = {
                                id: rest.card.card.info.id,
                                name: rest.card.card.info.name,
                                area: rest.card.card.info.areaName,
                                avgRating: rest.card.card.info.avgRating,
                                cuisines: rest.card.card.info.cuisines,
                                // items_at: rest.card.card.info.aggregatedDiscountInfoV3.header + rest.card.card.info.aggregatedDiscountInfoV3.subHeader,
                                items_at: "53",
                                deliver: rest.card.card.info.sla.slaString,
                                image: rest.card.card.info.cloudinaryImageId,
                            };
                            return (
                                <div className='col-4'>
                                    <RestaurantCard restData={restData} key={rest.card.card.info.id} />
                                </div>
                            );
                        })}
                    </div>
                </>
            ) : (
                <h1>Loading....</h1>
            )}
        </div>
    );
};

export default Collections;
