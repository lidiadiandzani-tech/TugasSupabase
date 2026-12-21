import AuthForm from "@/components/AuthForm";
import { masuk } from "../auth-actions";

export const metadata = { title: "Masuk - DapurKu" };

export default function Login() {
  return <AuthForm mode="masuk" action={masuk} />;
}
