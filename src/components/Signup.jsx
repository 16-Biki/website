function Signup() {
  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Signup</h2>
      <form>
        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full mb-3"
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3"
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3"
        />
        <button className="bg-green-600 text-white px-4 py-2 rounded w-full">
          Signup
        </button>
      </form>
    </div>
  );
}

export default Signup;
