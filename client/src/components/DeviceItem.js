import React, {useContext} from 'react';
import {Card, Col, Image} from "react-bootstrap";
import star from '../assets/star.png'
import {useNavigate} from "react-router-dom"
import {DEVICE_ROUTE} from "../utils/consts";
import {observer} from "mobx-react-lite";
import {Context} from "../index";

const DeviceItem = observer (({device}) => {
    const navigate = useNavigate()
    const {device: deviceStore} = useContext(Context)
    const brand = deviceStore.brands.find(b => b.id === device.brandId)

    return (
        <Col md={3} className={"mt-2"} onClick={() => navigate(DEVICE_ROUTE + '/' + device.id)}>
            <Card style={{width: 150, cursor: "pointer"}} border={"light"}>
                <Image width={150} height={150} src={process.env.REACT_APP_API_URL + device.img}/>
                <div className={"text-black-50 mt-2 d-flex justify-content-between align-items-center"}>
                    <div>{brand?.name} </div>
                    <div className={"d-flex align-items-center"}>
                        <div>{device.rating}</div>
                        <Image width={16} height={16} src={star}/>
                    </div>
                </div>
                <div>{device.name}</div>
            </Card>
        </Col>
    );
});

export default DeviceItem;