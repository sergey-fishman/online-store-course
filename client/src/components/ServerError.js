import React from 'react';
import {Alert} from "react-bootstrap";
import Button from "react-bootstrap/Button";

const ServerError = ({message}) => {
    return (
        <Alert variant={"danger"} className={"m-3 text-center"}>
            <p>{message}</p>
            <Button variant={"outline-danger"} onClick={() => window.location.reload()}>
                Try again
            </Button>
        </Alert>
    );
};

export default ServerError;