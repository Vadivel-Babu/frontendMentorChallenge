import { ActionIcon, Button, Input } from "@mantine/core";
import React, { useContext, useState } from "react";
import { useLogin } from "../hooks/useUsers";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const LoginForm = () => {
  const { mutate, isPending } = useLogin();
  const [data, setData] = useState({ email: "", password: "" });
  const [mode, setMode] = useState("user");
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();
  const { login, user } = useContext(AuthContext);

  async function handleLogin() {
    mutate(data, {
      onSuccess: (res) => {
        toast.success(res.message || "Successfully logged");
        login(res.user, res.access_token);

        setData({ email: "", password: "" });
        navigate("/");
      },

      onError: (err) => {
        toast.error(err.response?.data?.message || "Something went wrong");
      },
    });
  }

  async function handleDemoLogin() {
    const demoData = { email: "demo@mail.com", password: "demo" };
    mutate(demoData, {
      onSuccess: (res) => {
        toast.success(res.message || "Successfully logged");
        login(res.user, res.access_token);

        setData({ email: "", password: "" });
        navigate("/");
      },

      onError: (err) => {
        toast.error(err.response?.data?.message || "Something went wrong");
      },
    });
  }
  return (
    <div>
      <h1 className="font-bold text-2xl text-center my-3">Login</h1>
      <Input
        placeholder="email"
        type="email"
        name="email"
        value={data.email}
        onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })}
        className="caret-blue-500"
      />
      <Input
        my={"sm"}
        placeholder="password"
        className="caret-blue-500"
        type={isVisible ? "text" : "password"}
        name="password"
        rightSectionPointerEvents="all"
        value={data.password}
        rightSection={
          <ActionIcon
            onClick={() => setIsVisible(!isVisible)}
            variant="transparent"
            color="gray"
          >
            {isVisible ? <FaEyeSlash /> : <FaEye />}
          </ActionIcon>
        }
        onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })}
      />
      <Button loading={mode == "user" && isPending} onClick={handleLogin}>
        login
      </Button>
      <Button
        mx={"sm"}
        loading={mode == "demo" && isPending}
        onClick={() => {
          setMode("demo");
          setData({ email: "demo@mail.com", password: "demo" });
          handleDemoLogin();
        }}
      >
        demo user
      </Button>
    </div>
  );
};

export default LoginForm;
