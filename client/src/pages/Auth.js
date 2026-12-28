import React, {useContext, useEffect, useState} from 'react';
import Container from "react-bootstrap/Container";
import {Alert, Card, Form, InputGroup} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {NavLink, useLocation, useNavigate} from "react-router-dom";
import {LOGIN_ROUTE, REGISTRATION_ROUTE, SHOP_ROUTE} from "../utils/consts";
import {login, registration} from "../http/userAPI";
import {observer} from "mobx-react-lite";
import {Context} from "../index";
import {getErrorMessage} from "../http/errors";

const LENGTHS = String.raw`(?=.{1,254}$)(?=[^@]{1,64}@)`

const ATEXT = String.raw`[A-Za-z0-9!#$%&'*+\/=?^_\x60\{\|\}~\-]`
const LOCAL_PART = String.raw`${ATEXT}+(?:\.${ATEXT}+)*`

const LABEL = String.raw`[A-Za-z0-9](?:[A-Za-z0-9\-]{0,61}[A-Za-z0-9])?`
const TLD = String.raw`(?:[A-Za-z]{2,63}|xn--[A-Za-z0-9\-]{0,57}[A-Za-z0-9])`
const DOMAIN = String.raw`(?:${LABEL}\.)+${TLD}`

const EMAIL_PATTERN = `${LENGTHS}${LOCAL_PART}@${DOMAIN}`

const PASSWORD_PATTERN = String.raw`(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[!-~]{8,15}`

const Auth = observer(() => {
    const {user} = useContext(Context)
    const location = useLocation();
    const navigate = useNavigate();
    const isLogin = location.pathname === LOGIN_ROUTE;
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [accepted, setAccepted] = useState(false)
    const [validated, setValidated] = useState(false)
    const [serverError, setServerError] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    useEffect(() => {
        setValidated(false)
        setServerError('')
        setAccepted(false)
        setShowPassword(false)
        setEmail('')
        setPassword('')
    }, [location.pathname])

    const handleSubmit = async (event) => {
        event.preventDefault()
        setValidated(true)
        setServerError('')
        if (!event.currentTarget.checkValidity()) return

        const normalizedEmail = email.trim().toLowerCase()
        try {
            const data = isLogin
                ? await login(normalizedEmail, password)
                : await registration(normalizedEmail, password, accepted)
            user.setUser(data)
            user.setIsAuth(true)
            navigate(SHOP_ROUTE)
        } catch (e) {
            setServerError(getErrorMessage(e))
        }
    }

    return (
        <Container
            className={"d-flex justify-content-center align-items-center"}
            style={{height: window.innerHeight - 54}}>
            <Card style={{width: 600}} className={"p-5"}>
                <h2 className={"m-auto"}> {isLogin ? 'Login' : 'Registration'}</h2>
                <Form noValidate validated={validated} onSubmit={handleSubmit}>
                    {serverError && <Alert variant={"danger"} className={"mt-2"}>{serverError}</Alert>}

                    <Form.Group className={"mt-2"} controlId={"inputEmail"}>
                        <Form.Control
                            required
                            type={isLogin ? 'text' : 'email'}
                            pattern={isLogin ? undefined : EMAIL_PATTERN}
                            maxLength={254}
                            placeholder={"Enter your email..."}
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                        <Form.Control.Feedback type={"invalid"}>
                            {isLogin ? 'Please enter your email.' : 'Enter an email like name@domain.com.'}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className={"mt-2"} controlId={"inputPassword"}>
                        <InputGroup hasValidation>
                            <Form.Control
                                required
                                type={showPassword ? 'text' : 'password'}
                                pattern={isLogin ? undefined : PASSWORD_PATTERN}
                                placeholder={"Enter your password..."}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                            <Button
                                variant={"outline-secondary"}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </Button>
                            <Form.Control.Feedback type={"invalid"}>
                                {isLogin ? 'Please enter your password.' : 'The password does not meet the requirements.'}
                            </Form.Control.Feedback>
                        </InputGroup>
                        {!isLogin &&
                            <Form.Text muted>
                                8-15 characters: A-Z, a-z, a digit and a special character, no spaces.
                            </Form.Text>}
                    </Form.Group>

                    {!isLogin &&
                        <Form.Check
                            required
                            id={"acceptTerms"}
                            className={"mt-3"}
                            label={"I accept all terms"}
                            checked={accepted}
                            onChange={e => setAccepted(e.target.checked)}
                            feedback={"You must accept the terms before registering."}
                            feedbackType={"invalid"}
                        />}

                    <div className={"d-flex justify-content-between align-items-center mt-3"}>
                        {isLogin ?
                            <div>Not registered yet? <NavLink to={REGISTRATION_ROUTE}>Register here!</NavLink></div>
                            :
                            <div>Already registered? <NavLink to={LOGIN_ROUTE}>Login here!</NavLink></div>
                        }
                        <Button id={"submitButton"} variant={"outline-success"} type={"submit"}>
                            {isLogin ? 'Login' : 'Register'}
                        </Button>
                    </div>
                </Form>
            </Card>
        </Container>
    );
});

export default Auth;