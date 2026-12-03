import React from 'react';
import Container from "react-bootstrap/Container";
import {Card, Col, Image, Row} from "react-bootstrap";
import bigStar from '../assets/bigStar.png'
import Button from "react-bootstrap/Button";

const DevicePage = () => {
    const device = {
        id: 4,
        name: "3-Door French Door Refrigerator RF40 22 cu.ft.",
        price: 5599,
        rating: 4,
        img: "51988e31-1bdc-4048-89f4-c101d3f01fca.jpg",
        typeId: 1,
        brandId: 1
    }
    const description = [
        {id: 1, title: 'Dimensions in meters', description: '2x1x1'},
        {id: 2, title: 'Color', description: 'White Snow'},
        {id: 3, title: 'Superfrost', description: 'Yes'},
        {id: 4, title: 'Power usage', description: '50mw'},
        {id: 5, title: 'Pets-friendly', description: 'No'},
    ]

    return (
        <Container className={"mt-2"}>
            <Row>
                <Col md={4}>
                    <Image width={300} height={300} src={device.img}/>
                </Col>
                <Col md={4}>
                    <Row className={"d-flex flex-column align-items-center"}>
                        <h2>{device.name}</h2>
                        <div
                            className={"d-flex align-items-center justify-content-center"}
                            style={{
                                background: `url(${bigStar}) no-repeat center center`,
                                width: 240,
                                height: 240,
                                backgroundSize: "cover",
                                fontSize: 64
                            }}
                        >
                            {device.rating}
                        </div>
                    </Row>
                </Col>
                <Col md={4}>
                    <Card
                        className={"d-flex flex-column align-items-center justify-content-around"}
                        style={{width: 300, height: 300, fontSize: 32, border: "4px solid lightgray"}}
                    >
                        <h3>From: {device.price} ₪</h3>
                        <Button variant={"outline-dark"}>Add to Cart</Button>
                    </Card>
                </Col>
            </Row>
            <Row className={"d-flex flex-column m-3"}>
                <h1>Description</h1>
                {description.map((info, index) =>
                    <Row key={info.id} style={{background: index % 2 === 0 ? 'lightgray' : 'transparent', padding: 4}}>
                        {info.title}: {info.description}
                    </Row>
                )}
            </Row>
        </Container>
    );
};

export default DevicePage;