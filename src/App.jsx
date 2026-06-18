import React, { useState } from 'react';

function App() {
  // State Management
  const [amountDue, setAmountDue] = useState('');
  const [amountReceived, setAmountReceived] = useState('');
  
  const [changeResult, setChangeResult] = useState({
    calculated: false,
    hasError: false,
    totalChange: '0.00',
    twenties: 0, tens: 0, fives: 0, ones: 0,
    quarters: 0, dimes: 0, nickels: 0, pennies: 0,
  });

  // Calculation Logic
  const handleCalculate = (e) => {
    e.preventDefault();

    const due = parseFloat(amountDue);
    const received = parseFloat(amountReceived);

    if (isNaN(due) || isNaN(received)) {
      alert("Please enter valid numeric values.");
      return;
    }

    if (received < due) {
      const shortage = (due - received).toFixed(2);
      setChangeResult({
        calculated: true,
        hasError: true,
        totalChange: shortage,
        twenties: 0, tens: 0, fives: 0, ones: 0,
        quarters: 0, dimes: 0, nickels: 0, pennies: 0
      });
      return;
    }

    let changeInCents = Math.round((received - due) * 100);
    const totalChangeDisplay = (changeInCents / 100).toFixed(2);

    const twenties = Math.floor(changeInCents / 2000); changeInCents %= 2000;
    const tens = Math.floor(changeInCents / 1000);     changeInCents %= 1000;
    const fives = Math.floor(changeInCents / 500);       changeInCents %= 500;
    const ones = Math.floor(changeInCents / 100);        changeInCents %= 100;
    const quarters = Math.floor(changeInCents / 25);     changeInCents %= 25;
    const dimes = Math.floor(changeInCents / 10);        changeInCents %= 10;
    const nickels = Math.floor(changeInCents / 5);       changeInCents %= 5;
    const pennies = changeInCents;

    setChangeResult({
      calculated: true,
      hasError: false,
      totalChange: totalChangeDisplay,
      twenties, tens, fives, ones, quarters, dimes, nickels, pennies,
    });
  };

  // Webpage Background //
return (
  <div className="d-flex justify-content-center align-items-center min-vh-100 py-4" 
       style={{ backgroundColor: '#0d1117' }}>
    
  {/*Calculator Chassis */}
<div className="p-4 text-white" style={{ 
  width: '100%', 
  maxWidth: '460px', 
  backgroundColor: '#1c1c1e', 
  borderRadius: '32px',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  boxShadow: 'inset 0 0 12px rgba(255, 255, 255, 0.05), 0 4px 20px rgba(0, 0, 0, 0.4)'
}}>
        
  {/* Header */}
<div className="d-flex justify-content-between align-items-center mb-3 px-2 text-muted text-uppercase small tracking-wider" style={{ letterSpacing: '1px' }}>
  <h1 className="font-weight-bold mb-0" style={{ color: '#aeaeaf', fontSize: '12px' }}>
    Change Calculator
  </h1>
  <span style={{ fontSize: '9px', color: '#8e8e93' }}></span>
</div>

  {/* "LCD" Output Display */}
<div className="p-3 mb-4 d-flex flex-column justify-content-end align-items-end" style={{ 
  backgroundColor: '#000000', 
  borderRadius: '16px', 
  minHeight: '90px',
  border: '1px solid #2c2c2e'
}}>
  {changeResult.calculated ? (
    <>
      {changeResult.hasError ? (
        <h2 className="h5 mb-0 font-weight-bold" style={{ color: '#ff453a', fontFamily: 'monospace', textAlign: 'right' }}>
          Additional money owed is ${changeResult.totalChange}
        </h2>
      ) : (
        <h2 className="h5 mb-0 font-weight-bold" style={{ color: '#30d158', fontFamily: 'monospace', textAlign: 'right' }}>
          The total change due is ${changeResult.totalChange}
        </h2>
      )}
    </>
  ) : (
    <>
      <span className="small text-uppercase text-muted mb-1" style={{ fontSize: '11px' }}>Ready</span>
      <h2 className="display-6 mb-0 font-weight-bold text-muted" style={{ fontFamily: 'monospace' }}>$0.00</h2>
    </>
  )}
</div>

        {/* User Input Fields */}
        <form onSubmit={handleCalculate}>
          <div className="row g-2 mb-3">
            <div className="col-6">
              <div className="p-2 rounded" style={{ backgroundColor: '#2c2c2e' }}>
                <label htmlFor="amountDue" className="form-label small text-uppercase mb-1" style={{ fontSize: '10px', color: '#c7bb9aff', fontWeight: 'bold' }}>Amt Due</label>
                <input
                  id="amountDue"
                  data-testid="amountDue"
                  type="number"
                  step="0.01"
                  className="form-control border-0 text-white p-1"
                  style={{ backgroundColor: 'transparent', fontSize: '20px', fontWeight: '600', textAlign: 'right' }}
                  placeholder="0.00"
                  value={amountDue}
                  onChange={(e) => setAmountDue(e.target.value)}
                />
              </div>
            </div>
            <div className="col-6">
              <div className="p-2 rounded" style={{ backgroundColor: '#2c2c2e' }}>
                 <label htmlFor="amountDue" className="form-label small text-uppercase mb-1" style={{ fontSize: '10px', color: '#c7bb9aff', fontWeight: 'bold' }}>Received</label>
                <input
                  id="amountReceived"
                  data-testid="amountReceived"
                  type="number"
                  step="0.01"
                  className="form-control border-0 text-white p-1"
                  style={{ backgroundColor: 'transparent', fontSize: '20px', fontWeight: '600', textAlign: 'right' }}
                  placeholder="0.00"
                  value={amountReceived}
                  onChange={(e) => setAmountReceived(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Calculate Button */}
          <button
            type="submit"
            data-testid="calculate"
            className="btn w-100 mb-4 border-0 text-white font-weight-bold py-3"
            style={{ 
              backgroundColor: '#6B2737', 
              borderRadius: '16px', 
              fontSize: '18px',
              transition: 'background-color 0.1s ease',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#39161eff'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#6B2737'}
          >
            Calculate Change
          </button>
        </form>

        {/* Change/Output Breakdown */}
        <div className="row row-cols-4 g-2 text-center">
          <CalculatorKey title="$20" count={changeResult.twenties} testid="twenties" isBill />
          <CalculatorKey title="$10" count={changeResult.tens} testid="tens" isBill />
          <CalculatorKey title="$5" count={changeResult.fives} testid="fives" isBill />
          <CalculatorKey title="$1" count={changeResult.ones} testid="ones" isBill />
          <CalculatorKey title="25¢" count={changeResult.quarters} testid="quarters" />
          <CalculatorKey title="10¢" count={changeResult.dimes} testid="dimes" />
          <CalculatorKey title="5¢" count={changeResult.nickels} testid="nickels" />
          <CalculatorKey title="1¢" count={changeResult.pennies} testid="pennies" />
        </div>

      </div>
    </div>
  );
}

// Output Breakdown "Buttons"
function CalculatorKey({ title, count, testid, isBill }) {
  return (
    <div className="col">
      <div className="p-2 d-flex flex-column justify-content-between align-items-center h-100" style={{ 
        backgroundColor: isBill ? '#3a3a3c' : '#636366', 
        borderRadius: '14px',
        minHeight: '75px',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1), 0 2px 4px rgba(0,0,0,0.2)'
      }}>
        <span className="font-weight-bold" style={{ fontSize: '11px', color: '#c7bb9aff' }}>{title}</span>
        <span 
          className="h4 font-weight-bold mb-0 text-white" 
          data-testid={testid}
          style={{ fontFamily: 'monospace' }}
        >
          {count}
        </span>
      </div>
    </div>
  );
}

export default App;