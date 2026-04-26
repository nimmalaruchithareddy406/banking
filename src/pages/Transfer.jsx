function Transfer() {
  return (
    <div className="page">
      <h1>Money Transfer</h1>

      <div className="card">
        <input type="text" placeholder="Sender Account Number" />
        <input type="text" placeholder="Receiver Account Number" />
        <input type="text" placeholder="Receiver Name" />
        <input type="number" placeholder="Amount" />

        <select>
          <option>Select Transfer Type</option>
          <option>NEFT</option>
          <option>RTGS</option>
          <option>IMPS</option>
          <option>UPI</option>
        </select>

        <button>Transfer Money</button>
      </div>
    </div>
  );
}

export default Transfer;