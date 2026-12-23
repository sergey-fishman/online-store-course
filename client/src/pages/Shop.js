import React, {useContext, useEffect, useState} from 'react';
import Container from "react-bootstrap/Container";
import {Col, Row} from "react-bootstrap";
import TypeBar from "../components/TypeBar";
import BrandBar from "../components/BrandBar";
import DeviceList from "../components/DeviceList";
import {Context} from "../index";
import {fetchBrands, fetchDevices, fetchTypes} from "../http/deviceAPI";
import Pages from "../components/Pages";
import {observer} from "mobx-react-lite";
import ServerError from "../components/ServerError";
import {getErrorMessage} from "../http/errors";

const Shop = observer (() =>  {
    const {device} = useContext(Context)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchTypes()
            .then(data => device.setTypes(data))
            .catch(e => setError(getErrorMessage(e)))
        fetchBrands()
            .then(data => device.setBrands(data))
            .catch(e => setError(getErrorMessage(e)))
    }, [device])

    useEffect(() => {
        fetchDevices(
            device.selectedType.id,
            device.selectedBrand.id,
            device.page,
            device.limit
        ).then(data => {
            device.setDevices(data.rows)
            device.setTotalCount(data.count)
        }).catch(e => setError(getErrorMessage(e)))
    }, [device, device.page, device.limit, device.selectedType, device.selectedBrand])

    if (error) {
        return <ServerError message={error}/>
    }

    return (
        <Container>
            <Row className={"mt-2"}>
                <Col md={3}>
                    <TypeBar/>
                </Col>
                <Col md={9}>
                    <BrandBar/>
                    <DeviceList/>
                    <Pages/>
                </Col>
            </Row>
        </Container>
    );
});

export default Shop;