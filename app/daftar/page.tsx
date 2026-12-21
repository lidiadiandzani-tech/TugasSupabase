import AuthForm from "@/components/AuthForm";
import { daftar } from "../auth-actions";

export const metadata = { title: "Daftar - DapurKu" };

export default function Daftar() {
  return <AuthForm mode="daftar" action={daftar} />;
}
