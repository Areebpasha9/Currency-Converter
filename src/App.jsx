
import { useState } from 'react'
import './App.css'
import InputBox from './components/InputBox'
import useCurrencyInfo from './hooks/useCurrencyInfo'

function App() {

  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(0);
  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo);
  const swap = () => {
    setFrom(to);
    setTo(from);  
    setConvertedAmount(amount);
    setAmount(convertedAmount);

  }
  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  }


  return (
    <div className="app-container">
      <div className="app-content">
        <div className="converter-card">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="input-section">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) =>
                  setFrom(currency)}
                selectCurrency={from}
                onAmountChange={(amount) =>
                  setAmount(amount)}
              />
            </div>
            <div className="swap-button-container">
              <button
                type="button"
                className="swap-button"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className="input-section bottom-input">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                selectCurrency={to}
                onCurrencyChange={(currency) =>
                  setTo(currency)}
                
                amountDisable={true}

              />
            </div>
            <button type="submit" className="convert-button">
              Convert
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App
