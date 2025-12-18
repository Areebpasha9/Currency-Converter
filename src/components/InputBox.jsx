import React, { useId } from "react";
import '../index.css';

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,

    className = "",
}) {

    const amountInputId = useId();
    return (
        <div className={`input-box-container ${className}`}>
            <div className="input-box-left">
                <label htmlFor={amountInputId} className="input-label">
                    {label}
                </label>
                <input
                    id={amountInputId}
                    className="input-field"
                    type="number"
                    placeholder="Amount"
                    disabled={amountDisable}
                    value={amount}
                    onChange={(e) => { onAmountChange && onAmountChange(Number(e.target.value)) }}

                />
            </div>
            <div className="input-box-right">
                <p className="currency-label">Currency Type</p>
                <select
                    className="currency-select"
                    value={selectCurrency}
                    onChange={(e) => onCurrencyChange &&
                        onCurrencyChange(e.target.value)

                    }
                    disabled={currencyDisable}
                >
                    {currencyOptions.map((currency) =>
                    (
                        <option key={currency}
                            value={currency}>
                            {currency}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}

export default InputBox;
