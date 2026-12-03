import React from 'react';
import Container from "react-bootstrap/Container";
import {Card, Form, Row} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {NavLink, useLocation} from "react-router-dom";
import {LOGIN_ROUTE, REGISTRATION_ROUTE} from "../utils/consts";

const Auth = () => {
    const location = useLocation();
    console.log(location)
    const isLogin = location.pathname === LOGIN_ROUTE;

    return (
        <Container
            className={"d-flex justify-content-center align-items-center"}
            style={{height: window.innerHeight - 54}}>
            <Card style={{width: 600}} className={"p-5"}>
                <h2 className={"m-auto"}> {isLogin ? 'Login' : 'Registration'}</h2>
                <Form className={"d-flex flex-column"}>
                    <Form.Control
                        id={"inputEmail"}
                        className={"mt-2"}
                        placeholder={"Enter your email..."}
                        />
                    <Form.Control
                        id={"inputPassword"}
                        className={"mt-2"}
                        placeholder={"Enter your password..."}
                    />
                    <Row className={"d-flex justify-content-between mt-3 pl-3 pr-3"}>
                        {
                            isLogin ?
                            <div>Not registered yet? <NavLink to={REGISTRATION_ROUTE}>Sign up now!</NavLink></div>
                            :
                            <div>Already registered? <NavLink to={LOGIN_ROUTE}>Login here!</NavLink></div>
                        }
                        <Button id={"submitButton"} variant={"outline-success"}>{isLogin ? 'Login' : 'Register'}</Button>
                    </Row>
                </Form>
            </Card>
        </Container>
    );
};

export default Auth;