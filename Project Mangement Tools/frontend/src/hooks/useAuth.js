import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

//useAuth hook to access authentication context
export default function useAuth() {
  return useContext(AuthContext);
}
