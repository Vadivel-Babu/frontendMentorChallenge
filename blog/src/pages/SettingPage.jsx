import {
  Breadcrumbs,
  Box,
  Input,
  Button,
  FileButton,
  Image,
} from "@mantine/core";
import { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useEffect } from "react";
import { useUserUpdate } from "../hooks/useUsers";

import toast from "react-hot-toast";

const items = [
  { title: "Home", href: "/" },
  { title: "Setting", href: "#" },
].map((item, index) => (
  <NavLink to={item.href} key={index}>
    {item.title}
  </NavLink>
));

const SettingPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [preview, setPreview] = useState(null);
  const [isVisiblePwd, setIsVisiblePwd] = useState(false);
  const [isVisibleNewPwd, setIsVisibleNewPwd] = useState(false);
  const [data, setData] = useState({
    id: "",
    name: "",
    email: "",
    img: null,
    profile_image: null,
    password: "",
    newPassword: "",
    confirmPassword: "",
  });

  const { mutate, isPending } = useUserUpdate();
  const { user, updateProfile } = useContext(AuthContext);
  console.log(user);

  useEffect(() => {
    setData({
      ...data,
      id: user?.id,
      name: user?.name,
      email: user?.email,
      img: user?.image,
      profile_image: user?.profile_image,
    });
  }, []);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleUpdateUser() {
    if (!data.name.trim()) {
      toast.error("All fields are required");
      return;
    }

    const formData = new FormData();

    formData.append("id", data.id);
    formData.append("name", data.name);
    formData.append("email", data.email);

    if (data.img instanceof File) {
      formData.append("image", data.img);
    }
    //return;
    mutate(formData, {
      onSuccess: (res) => {
        toast.success(res.message || "Updated successfully");
        updateProfile(res.user);

        //logout();
      },
      onError: (err) => {
        toast.error(err.response?.data?.message || "Update failed");
      },
    });
  }
  return (
    <div className="container p-2">
      <Breadcrumbs>{items}</Breadcrumbs>
      <h1 className="text-center font-bold text-3xl my-1">Setting</h1>
      <Box mx={"auto"} maw={500}>
        <Input
          placeholder="name"
          name="name"
          value={data?.name}
          onChange={(e) =>
            setData({ ...data, [e.target.name]: e.target.value })
          }
        />
        <Input my={8} placeholder="email" value={data?.email} readOnly />
        {data?.img ? (
          <>
            <Image src={data?.img} alt="img" w={200} my={5} radius="md" />
            <Button
              color="red"
              mb={"xs"}
              onClick={() => {
                setData({ ...data, img: null });
                //setPreview(null);
              }}
            >
              Delete
            </Button>
          </>
        ) : (
          <>
            <Image
              src={data?.profile_image}
              alt="img"
              w={200}
              my={5}
              radius="md"
            />
            <Button
              color="red"
              mb={"xs"}
              onClick={() => {
                setData({ ...data, profile_image: null });
                //setPreview(null);
              }}
            >
              Delete
            </Button>
          </>
        )}

        {preview && (
          <>
            <Image src={preview} alt="img" w={200} my={5} radius="md" />
            <Button
              color="red"
              mb={"xs"}
              onClick={() => {
                setData({ ...data, img: null });
                setPreview(null);
              }}
            >
              Delete
            </Button>
          </>
        )}
        {!data?.img && !data?.profile_image && !preview && (
          <FileButton
            my={8}
            accept="image/png,image/jpeg"
            onChange={(selectedFile) => {
              setData({ ...data, img: selectedFile });

              if (selectedFile) {
                setPreview(URL.createObjectURL(selectedFile));
              }
            }}
          >
            {(props) => (
              <Button color="black" {...props}>
                Upload image
              </Button>
            )}
          </FileButton>
        )}

        <br />
        <Button
          loading={isPending}
          onClick={handleUpdateUser}
          color="gray"
          mt={8}
        >
          update profile
        </Button>
      </Box>
    </div>
  );
};

export default SettingPage;
