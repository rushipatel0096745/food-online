import React from "react";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";

const RestaurantCard = ({restData}) => {
    return (
        <div>
            <Card style={{ width: "18rem" }}>
                <Card.Img variant='top' src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${restData.image}`} />
                <Card.Body>
                    <Card.Title>{restData.name}</Card.Title>
                    <Card.Text>
                       <b>ITEMS AT {restData.items_at}</b>
                    </Card.Text>
                </Card.Body>
                <ListGroup className='list-group-flush'>
                    <ListGroup.Item>{restData.avgRating} {restData.deliver}</ListGroup.Item>
                    <ListGroup.Item>
                        {
                            restData.cuisines.join(",")
                        }
                    </ListGroup.Item>
                    <ListGroup.Item>{restData.area}</ListGroup.Item>
                </ListGroup>
            </Card>
        </div>
    );
};

export default RestaurantCard;
