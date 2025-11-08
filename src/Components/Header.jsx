function Header({ username }) {
  return (
    <>
      <h1 className="text-3xl font-medium">Hello {username || "Guest"}</h1>
      <p className="text-gray-600">I help you manage your activities :)</p>
    </>
  );
}
export default Header;
