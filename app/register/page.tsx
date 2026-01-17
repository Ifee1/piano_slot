"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

type AuthCardProps = {
  mode?: "register" | "edit";
  user?: {
    id: string;
    email: string;
    first_name: string;
    surname: string;
    role_id: number;
  };
  onDone?: () => void;
};

function RegisterPage({ mode = "register", user, onDone }: AuthCardProps) {
  const [email, setEmail] = useState(user?.email ?? "");
  const [firstName, setFirstName] = useState(user?.first_name ?? "");
  const [surname, setSurname] = useState(user?.surname ?? "");
  const [roleId, setRoleId] = useState(user?.role_id ?? 1);
  const [password, setPassword] = useState("");
  const isDialog = mode === "edit";
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // =========================
    // REGISTER MODE
    // =========================
    if (mode === "register") {
      console.log("Register payload:", {
        email,
        password,
        first_name: firstName,
        surname,
        role_id: roleId,
      });

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        toast.error(error.message);
        setLoading(false);
        return;
      }

      if (!data.user) {
        toast.error("Registration failed");
        setLoading(false);
        return;
      }

      const { error: profileError } = await supabase.from("profiles").insert([
        {
          id: data.user.id,
          first_name: firstName,
          surname: surname,
          role_id: roleId,
        },
      ]);

      if (profileError) {
        toast.error(profileError.message);
        setLoading(false);
        return;
      }

      toast.success("Account created successfully!");
      setLoading(false);
      router.push("/");
      return;
    }

    // =========================
    // EDIT MODE
    // =========================
    if (mode === "edit") {
      if (!user?.id) {
        toast.error("No user to update");
        setLoading(false);
        return;
      }

      const { error } = await supabase
        .from("profiles")
        .update({
          email,
          first_name: firstName,
          surname,
          role_id: roleId,
        })
        .eq("id", user.id);

      setLoading(false);

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success("User updated successfully!");

      if (onDone) onDone();
      return;
    }
  };

  const handleGoogleSignIn = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error("Google sign-in error:", error.message);
    }
  };

  return (
    // <section className="flex items-center justify-center min-h-screen bg-[#CEDDF3]">
    <section className={isDialog ? "" : "flex  justify-center  bg-[#CEDDF3]"}>
      <Card className="w-full max-w-sm mt-10">
        <CardHeader>
          <CardTitle>Sign up</CardTitle>
          <CardDescription>Enter your data below</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">FirstName</Label>
                <Input
                  type="firstName"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e: any) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="surname">Surname</Label>
                <Input
                  type="surName"
                  placeholder="Surname"
                  value={surname}
                  onChange={(e: any) => setSurname(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e: any) => setEmail(e.target.value)}
                  required
                />
              </div>

              {mode === "register" && (
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    {/* <a
                      href="#"
                      className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a> */}
                  </div>
                  <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e: any) => setPassword(e.target.value)}
                    required
                  />
                </div>
              )}
            </div>

            <CardFooter className="flex-col gap-2 py-4">
              <Button
                type="submit"
                className="w-full cursor-pointer"
                onClick={handleSubmit}
              >
                {mode === "register" ? "Create an Account" : "Edit User"}
              </Button>
              {mode === "register" && (
                <Button
                  variant="outline"
                  className="w-full"
                  type="button"
                  onClick={handleGoogleSignIn}
                >
                  Sign up with Google
                </Button>
              )}
            </CardFooter>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}

export default RegisterPage;
