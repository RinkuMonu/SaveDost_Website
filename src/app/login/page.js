import MultiStepAuthForm from "../../../components/auth/MultiStepAuthForm";

export const metadata = {
  title: "Sign In | finUnique",
  description: "Login to access your finUnique account.",
};

export default function LoginPage() {
  return <MultiStepAuthForm mode="login" />;
}
