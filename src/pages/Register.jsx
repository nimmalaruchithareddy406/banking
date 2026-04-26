function Register() {
  return (
    <div className="page">
      <h1>Bank Registration</h1>

      <div className="card">
        <input type="text" placeholder="Full Name" />
        <input type="text" placeholder="Account Number" />
        <input type="email" placeholder="Email Address" />
        <input type="tel" placeholder="Mobile Number" />
        <input type="text" placeholder="Address" />
        <input type="text" placeholder="Account Type" />
        <input type="date" placeholder="Date of Birth" />
        <input type="password" placeholder="Password" />
        <button>Register</button>
      </div>
    </div>
  );
}

export default Register;