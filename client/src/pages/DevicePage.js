import React, {useEffect, useState} from 'react';
import {Button,Container,Card, Col, Image, Row} from "react-bootstrap";
import bigStar from '../assets/bigStar.png';
import {useParams} from "react-router-dom";
import {fetchOneDevice} from "../http/deviceAPI";
import ServerError from "../components/ServerError";
import {getErrorMessage} from "../http/errors";

const DevicePage = () => {
    const[device, setDevice] = useState({info: []})
    const [error, setError] = useState('')
    const {id} = useParams()

    useEffect(() => {
        fetchOneDevice(id)
            .then(data => {
                if (!data) {
                    setError('Device not found')
                    return
                }
                setDevice(data)
            })
            .catch(e => setError(getErrorMessage(e)))
    }, [id])

    if (error) {
        return <ServerError message={error}/>
    }

    return (
        <Container className={"mt-2"}>
            <Row>
                <Col md={4}>
                    <Image width={300} height={300} src={process.env.REACT_APP_API_URL + device.img}/>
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
                {device.info.map((info, index) =>
                    <Row key={info.id} style={{background: index % 2 === 0 ? 'lightgray' : 'transparent', padding: 4}}>
                        {info.title}: {info.description}
                    </Row>
                )}
            </Row>
        </Container>
    );
};

export default DevicePage;