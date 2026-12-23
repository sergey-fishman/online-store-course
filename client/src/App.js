import React, {useContext, useEffect, useState} from "react";
import {BrowserRouter} from "react-router-dom";
import AppRouter from "./components/AppRouter";
import NavBar from "./components/NavBar";
import {observer} from "mobx-react-lite";
import {Context} from "./index";
import {check} from "./http/userAPI";
import {Spinner} from "react-bootstrap";
import ServerError from "./components/ServerError";
import {getErrorMessage} from "./http/errors";

const App = observer(() => {
    const {user} = useContext(Context)
    const [loading, setLoading] = useState(true)
    const [serverError, setServerError] = useState('')

    useEffect(() => {
        if (!localStorage.getItem('token')) {
            setLoading(false);
            return;
        }
        setTimeout(() => {
            check()
                .then(data => {
                    user.setUser(data)
                    user.setIsAuth(true)
                }).catch(error => {
                    if (!error.response) {
                        setServerError(getErrorMessage(error)) // do not remove token if the server is not available
                    } else {
                        localStorage.removeItem('token')
                    }
            })
                .finally(() => setLoading(false))
        }, 100)
    }, [user])

    if (loading) {
        return <Spinner animation={"grow"}/>
    }

    if (serverError) {
        return <ServerError message={serverError}/>
    }

    return (
        <BrowserRouter>
            <NavBar/>
            <AppRouter/>
        </BrowserRouter>
    );
})

export default App;
