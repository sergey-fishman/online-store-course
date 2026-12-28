import React, {useContext, useEffect, useState} from 'react';
import {Alert, Button, Col, Dropdown, Form, Modal, Row} from "react-bootstrap";
import {Context} from "../../index";
import {createDevice, fetchBrands, fetchTypes} from "../../http/deviceAPI";
import {observer} from "mobx-react-lite";
import {getErrorMessage} from "../../http/errors";

const CreateDevice = observer(({show, onHide}) => {
    const {device} = useContext(Context)
    const [type, setType] = useState(null)
    const [brand, setBrand] = useState(null)
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [file, setFile] = useState(null)
    const [info, setInfo] = useState([])
    const [validated, setValidated] = useState(false)
    const [serverError, setServerError] = useState('')

    useEffect(() => {
        fetchTypes()
            .then(data => device.setTypes(data))
            .catch(e => setServerError(getErrorMessage(e)))
        fetchBrands()
            .then(data => device.setBrands(data))
            .catch(e => setServerError(getErrorMessage(e)))
    }, [device])

    const reset = () => {
        setType(null)
        setBrand(null)
        setName('')
        setPrice('')
        setFile(null)
        setInfo([])
        setValidated(false)
        setServerError('')
    }

    const addInfo = () => {
        setInfo([...info, {title: '', description: '', number: Date.now()}])
    }
    const removeInfo = (number) => {
        setInfo(info.filter(i => i.number !== number))
    }
    // number - временный уникальный id строки, чтобы знать, какую менять или удалять
    const changeInfo = (key, value, number) => {
        setInfo(info.map(i => i.number === number ? {...i, [key]: value} : i))
    }

    // const selectFile = e => {
    //     setFile(e.target.files[0])
    // }

    const handleSubmit = (event) => {
        event.preventDefault()
        setValidated(true)
        setServerError('')
        if (!event.currentTarget.checkValidity() || !type || !brand) return

        const formData = new FormData()
        formData.append('name', name.trim())
        formData.append('price', price)
        formData.append('img', file)
        formData.append('brandId', brand.id)
        formData.append('typeId', type.id)
        formData.append('info', JSON.stringify(info))

        createDevice(formData)
            .then(() => onHide())
            .catch(e => setServerError(getErrorMessage(e)))
    }

    return (
        <Modal
            show={show}
            onHide={onHide}
            onExited={reset}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
        >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Add a new device
                </Modal.Title>
            </Modal.Header>
            <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Modal.Body>
                    {serverError && <Alert variant={"danger"}>{serverError}</Alert>}

                    <Dropdown className={"mt-2"}>
                        <Dropdown.Toggle id={"toggleType"} variant={validated && !type ? "outline-danger" : "primary"}>
                            {type?.name || "Select type"}
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            {device.types.map(t =>
                                <Dropdown.Item key={t.id} onClick={() => setType(t)}>
                                    {t.name}
                                </Dropdown.Item>
                            )}
                        </Dropdown.Menu>
                    </Dropdown>
                    {validated && !type &&
                        <div className={"invalid-feedback d-block"}>Please select a type.</div>}

                    <Dropdown className={"mt-2"}>
                        <Dropdown.Toggle id={"toggleBrand"} variant={validated && !brand ? "outline-danger" : "primary"}>
                            {brand?.name || "Select brand"}
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            {device.brands.map(b =>
                                <Dropdown.Item key={b.id} onClick={() => setBrand(b)}>
                                    {b.name}
                                </Dropdown.Item>
                            )}
                        </Dropdown.Menu>
                    </Dropdown>
                    {validated && !brand &&
                        <div className={"invalid-feedback d-block"}>Please select a brand.</div>}

                    <Form.Group className={"mt-2"}>
                        <Form.Control
                            id={"inputName"}
                            required
                            pattern=".*\S.*"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder={"Enter a device name"}
                        />
                        <Form.Control.Feedback type={"invalid"}>
                            Please enter a device name.
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className={"mt-2"}>
                        <Form.Control
                            id={"inputPrice"}
                            required
                            type={"number"}
                            min={1}
                            max={99999}
                            step={1}
                            value={price}
                            onChange={e => setPrice(e.target.value)}
                            placeholder={"Enter a device price"}
                        />
                        <Form.Control.Feedback type={"invalid"}>
                            Price must be a whole number from 1 to 99999.
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className={"mt-2"}>
                        <Form.Control
                            id={"uploadFile"}
                            required
                            type={"file"}
                            accept={"image/*"}
                            onChange={e => setFile(e.target.files[0])}
                        />
                        <Form.Control.Feedback type={"invalid"}>
                            Price choose an image.
                        </Form.Control.Feedback>
                    </Form.Group>

                    <hr/>
                    <Button variant={"outline-dark"} onClick={addInfo}>
                        Add a new device info
                    </Button>
                    {info.map(i =>
                        <Row className={"mt-2"} key={i.number}>
                            <Col md={4}>
                                <Form.Control
                                    name={"deviceProperty"}
                                    required
                                    pattern=".*\S.*"
                                    value={i.title}
                                    onChange={e => changeInfo('title', e.target.value, i.number)}
                                    placeholder={"Property title"}
                                />
                                <Form.Control.Feedback type={"invalid"}>
                                    Enter a title.
                                </Form.Control.Feedback>
                            </Col>
                            <Col md={4}>
                                <Form.Control
                                    name={"deviceDescription"}
                                    required
                                    pattern=".*\S.*"
                                    value={i.description}
                                    onChange={e => changeInfo('description', e.target.value, i.number)}
                                    placeholder={"Property description"}
                                />
                                <Form.Control.Feedback type={"invalid"}>
                                    Enter a description.
                                </Form.Control.Feedback>
                            </Col>
                            <Col md={4}>
                                <Button name={"btnDelete"} variant={"outline-danger"} onClick={() => removeInfo(i.number)}>
                                    Delete
                                </Button>
                            </Col>
                        </Row>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button name={"btnClose"} variant={"outline-danger"} onClick={onHide}>Close</Button>
                    <Button name={"btnSubmit"} variant={"outline-success"} type={"submit"}>Submit</Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
});

export default CreateDevice;