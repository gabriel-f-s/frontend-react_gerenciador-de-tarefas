import React from "react";
import "./header.css";

const Header = () => {
    return (
        <header className="App-header">
            <div className="container">
                <h1>Gerenciador de Tarefas</h1>
                <p>feito por <a href={"https://github.com/gabriel-f-s"} target={"_blank"} rel="noreferrer">Gabriel Fonseca</a></p>
            </div>
        </header>
    )
}

export default Header;