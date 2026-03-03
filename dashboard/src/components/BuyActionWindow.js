import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";

import axios from "axios";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
    const [stockQuantity, setStockQuantity] = useState(1);
    const [stockPrice, setStockPrice] = useState(0.0);

    const generalContext = useContext(GeneralContext);

    const handleBuyClick = () => {
        axios.post("http://localhost:3002/newOrder", {
            name: uid,
            qty: stockQuantity,
            price: stockPrice,
            mode: "BUY",
        }).catch((err) => console.log(err));

        generalContext.closeBuyWindow();
    };

    const handleCancelClick = () => {
        generalContext.closeBuyWindow();
    };

    return (
        <div className="buy-window" id="buy-window" draggable="true">
            <div className="regular-order">
                <div className="inputs">
                    <fieldset>
                        <legend>Intraday     MIS</legend>
                        <div className="radio-group">
                            <label>
                                <input type="radio" name="orderType" value="MIS" defaultChecked />
                                Intraday (MIS)
                            </label>
                            <label>
                                <input type="radio" name="orderType" value="CNC" />
                                Longterm (CNC)
                            </label>
                        </div>
                    </fieldset>

                    <div className="fields">
                        <div className="field">
                            <span className="field-name">Qty</span>
                            <input
                                type="number"
                                name="qty"
                                id="qty"
                                onChange={(e) => setStockQuantity(e.target.value)}
                                value={stockQuantity}
                            />
                        </div>
                        <div className="field">
                            <span className="field-name">Price</span>
                            <input
                                type="number"
                                name="price"
                                id="price"
                                step="0.05"
                                onChange={(e) => setStockPrice(e.target.value)}
                                value={stockPrice}
                            />
                        </div>
                    </div>
                </div>

                <div className="buttons">
                    <span className="margin">Margin <span>₹ {(stockQuantity * stockPrice).toFixed(2)}</span></span>
                    <div>
                        <button className="btn btn-buy" onClick={handleBuyClick}>Buy</button>
                        <button className="btn btn-cancel" onClick={handleCancelClick}>Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BuyActionWindow;
