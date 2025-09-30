import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/stores/auth.store";
import { useForm } from "react-hook-form";
import { ROUTES } from "@/utils/consts";

type LoginFormValues = {
  email: string;
  password: string;
};

export function LoginForm() {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const form = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
  });

  const handleLogin = async (values: LoginFormValues) => {
    if (!values.email || !values.password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      await login(values.email, values.password);
      navigate(ROUTES.HOME);
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-100">
      <Card className="w-[380px] shadow-xl border border-zinc-200/60 rounded-2xl backdrop-blur">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-semibold tracking-tight">
            Enter your account
          </CardTitle>
        </CardHeader>

        <form onSubmit={form.handleSubmit(handleLogin)}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="text"
                placeholder="Type your email"
                {...form.register("email")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Password"
                {...form.register("password")}
              />
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" className="w-full mt-4">
              Join
            </Button>
            <p className="text-sm text-zinc-500 text-center">
              Need an account?{" "}
              <Link to="/register" className="underline hover:text-zinc-700">
                Join now
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
