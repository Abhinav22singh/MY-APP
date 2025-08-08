import React, { useState } from "react";

export default function Textbox(props) {
    const [text, setText] = useState("");
    const [history, setHistory] = useState([]);

    const handleUpClick = () => {
        saveHistory();
        setText(text.toUpperCase());
        props.showAlert("Converted to upper case", "info");
    };

    const handleLowClick = () => {
        saveHistory();
        setText(text.toLowerCase());
        props.showAlert("Converted to lower case", "info");
    };

    const handleClearClick = () => {
        saveHistory();
        setText("");
    };

    const handleUndoClick = () => {
        if (history.length > 0) {
            const lastState = history[history.length - 1];
            setHistory(history.slice(0, -1));
            setText(lastState);
        }
    };

    const handleRemoveSpacesClick = () => {
        saveHistory();
        const newText = text.split(/\s+/).join(" ").trim();
        setText(newText);
    };

    const handleOnChange = (event) => {
        saveHistory();
        setText(event.target.value);
    };

    const saveHistory = () => {
        setHistory([...history, text]);
    };

    return (
        <>
            <div>
                <div className="mb-3">
                    <h1>{props.heading}</h1>
                    <textarea
                        className="form-control"
                        value={text}
                        placeholder="Enter text here..."
                        onChange={handleOnChange}
                        id="mytxt"
                        rows="7"
                        style={{
                            backgroundColor: props.mode === 'dark' ? 'grey' : 'white',
                            color: props.mode === 'dark' ? 'white' : 'black',
                            transition: 'all 0.3s ease-in-out'
                        }}
                    />
                </div>
                <button className="btn btn-primary mx-2" onClick={handleUpClick}>
                    Convert to UPPER CASE
                </button>
                <button className="btn btn-primary mx-2" onClick={handleLowClick}>
                    Convert to lower case
                </button>
                <button className="btn btn-primary mx-2" onClick={handleClearClick}>
                    Clear Text
                </button>
                <button
                    className="btn btn-warning mx-2 my-2"
                    onClick={handleUndoClick}
                    disabled={history.length === 0}>
                    Undo
                </button>
                <button
                    className="btn btn-secondary mx-2 my-2"
                    onClick={handleRemoveSpacesClick}
                >
                    Remove Extra Spaces
                </button>

                <div 
                    className="container mt-2"
                    style={{
                        color: props.mode === 'dark' ? 'white' : 'black',
                        transition: 'all 0.3s ease-in-out'
                    }}
                >
                    <p>{text.trim().split(/\s+/).filter((word) => word.length !== 0).length} words and {text.length} characters</p>
                    <h2>Preview</h2>
                    <p
                        className="preview-text"
                        style={{ 
                            color: props.mode === 'dark' ? 'white' : 'black',
                            transition: 'all 0.3s ease-in-out'
                        }}
                    >
                        {text.trim().length > 0 ? text : "Here's how your text looks"}
                    </p>
                </div>
            </div>
        </>
    );
}
