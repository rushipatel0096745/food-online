import axios from "axios";
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

const Menu = () => {
    const { restId } = useParams();

    const url = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=23.02760&lng=72.58710&restaurantId=37941&catalog_qa=undefined&submitAction=ENTER`;

    async function getRestMenu() {
        try {
            const res = await fetch(url, {
                headers: {
                    "User-Agent": "Mozilla/5.0",
                    Accept: "application/json",
                },
            });
            console.log(res);
        } catch (error) {
            console.log("error: ", error);
        }
    }

    useEffect(() => {
        getRestMenu();
    }, []);

    return <div>Menu {restId}</div>;
};

export default Menu;
