import React, {useState} from 'react';
import {Alert, Button, Form, Modal} from "react-bootstrap";
import {createType} from "../../http/deviceAPI";
import {getErrorMessage} from "../../http/errors";

const CreateType = ({show, onHide}) => {
    const [value, setValue] = useState('')
    const [validated, setValidated] = useState(false)
    const [serverError, setServerError] = useState('')

    const reset = () => {
        setValue('')
        setValidated(false)
        setServerError('')
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        setValidated(true)
        setServerError('')
        if (!event.currentTarget.checkValidity()) return

        createType({name: value.trim()})
            .then(() => onHide())
            .catch(e => setServerError(getErrorMessage(e)))
    }

    return (
        <Modal show={show}
               onHide={onHide}
               onExited={reset}
               size="lg"
               aria-labelledby="contained-modal-title-vcenter"
               centered>
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Add a new type</Modal.Title>
            </Modal.Header>
            <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Modal.Body>
                    {serverError && <Alert variant={"danger"}>{serverError}</Alert>}
                    <Form.Control
                        id={"inputType"}
                        required
                        pattern=".*\S.*"
                        value={value}
                        onChange={e => setValue(e.target.value)}
                        placeholder={"Input type name"}
                    />
                    <Form.Control.Feedback type={"invalid"}>
                        Please enter a type name.
                    </Form.Control.Feedback>
                </Modal.Body>
                <Modal.Footer>
                    <Button name={"btnClose"} variant={"outline-danger"} onClick={onHide}>Close</Button>
                    <Button name={"btnSubmit"} variant={"outline-success"} type={"submit"}>Submit</Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default CreateType;