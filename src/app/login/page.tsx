import AuthForm from "@/components/AuthForm";
import { emailEnabled } from "@/lib/email";

// "Forgot password" is only offered once email sending is fully set up (Resend key + EMAIL_FROM on a verified domain).
export default function Page() {
  return <AuthForm mode="login" resetEnabled={emailEnabled() && !!process.env.EMAIL_FROM} />;
}
