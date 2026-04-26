function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Welcome to Online Banking System</h1>
        <p>
          A secure banking website for registration, login, balance enquiry,
          money transfers, profile management and customer support.
        </p>
        <button>Get Started</button>
      </section>

      <h2>Banking Services</h2>

      <div className="cards">
        <div className="card">
          <h3>Balance Enquiry</h3>
          <p>Check your available account balance instantly.</p>
        </div>

        <div className="card">
          <h3>Money Transfers</h3>
          <p>Transfer money securely to another account.</p>
        </div>

        <div className="card">
          <h3>Profile Management</h3>
          <p>View and manage account holder details.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;