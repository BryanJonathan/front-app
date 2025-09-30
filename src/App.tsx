import { Button } from "./components/ui/button";
import { useAuthStore } from "./stores/auth.store";

function App() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="p-6 max-w-4x mx-auto">
      <h1>Hello {user?.name}</h1>
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
}

export default App;
