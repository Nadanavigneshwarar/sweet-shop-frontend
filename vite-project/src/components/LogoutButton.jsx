export default function LogoutButton() {
  const handleLogout = () => {
    // Clear all auth data
    localStorage.clear();

    // FORCE FULL APP RESET
    window.location.href = "/";
  };

  return <button onClick={handleLogout}>Logout</button>;
}
