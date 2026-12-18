import MultiStepAuthForm from "../../../components/auth/MultiStepAuthForm";

export const metadata = {
  title: "Sign Up | finUnique",
  description: "Create your personal finUnique account.",
};

export default function SignupPage() {
  return <MultiStepAuthForm mode="signup" />;
}
