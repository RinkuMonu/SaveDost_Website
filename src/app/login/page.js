import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import MultiStepAuthForm from "../../../components/auth/MultiStepAuthForm";

export const metadata = {
  title: "Sign In | SaveDost",
  description: "Sign in to your SaveDost account.",
};

export default async function LoginPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value || cookieStore.get("finunique_session")?.value;
  if (token) redirect("/dashboard");
  return <MultiStepAuthForm mode="login" />;
}
