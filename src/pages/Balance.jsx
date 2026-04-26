function Balance() {
  return (
    <div className="page">
      <h1>Balance Enquiry</h1>

      <div className="card">
        <input type="text" placeholder="Enter Account Number" />
        <button>Check Balance</button>

        <h2>Available Balance: ₹45,000</h2>
        <p>Account Type: Savings</p>
      </div>
    </div>
  );
}

export default Balance;