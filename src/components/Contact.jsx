function Contact() {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <form className="max-w-md mx-auto">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 w-full mb-3"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-2 w-full mb-3"
        />
        <textarea
          placeholder="Message"
          className="border p-2 w-full mb-3"
        ></textarea>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Send
        </button>
      </form>
    </div>
  );
}

export default Contact;
