import {
  Breadcrumbs,
  Anchor,
  Input,
  Button,
  Select,
  Textarea,
  FileButton,
  Image,
  Box,
} from "@mantine/core";
import { useContext, useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useCreatePost } from "../hooks/usePosts";
import toast from "react-hot-toast";

const items = [
  { title: "Home", href: "/" },
  { title: "Create Post", href: "#" },
].map((item, index) => (
  <NavLink to={item.href} key={index}>
    {item.title}
  </NavLink>
));

const CreatePostPage = () => {
  const [value, setValue] = useState("php");
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();
  const [data, setData] = useState({
    title: "",
    category: "",
    content: "",
    img: null,
  });
  const { user } = useContext(AuthContext);
  const { mutate, isPending } = useCreatePost();

  function handleCreatePost() {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("content", data.content);
    formData.append("category_id", data.category);
    formData.append("userId", user.id);

    if (data.img) {
      formData.append("image", data.img);
    }
    // console.log([...formData.entries()]);
    // return;

    mutate(formData, {
      onSuccess: (res) => {
        toast.success(res.message || "posted successfully");
        navigate(`/`);
      },
      onError: (err) => {
        toast.error(err.response?.data?.message || "cannot post failed");
      },
    });
  }
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);
  return (
    <div className="container p-2">
      <Breadcrumbs>{items}</Breadcrumbs>
      <h1 className="font-bold text-2xl text-center my-3">Create Post</h1>
      <Box maw={700} mx={"auto"}>
        <Input
          className="caret-blue-500"
          label="Title"
          name="title"
          placeholder="title"
          value={data.title}
          onChange={(e) =>
            setData({ ...data, [e.target.name]: e.target.value })
          }
        />
        <Select
          my="sm"
          label="Your favorite language"
          placeholder="Pick value"
          value={data.category ? String(data.category) : null}
          onChange={(val) => setData({ ...data, category: val })}
          data={[
            { value: "2", label: "javaScript" },
            { value: "1", label: "php" },
            { value: "3", label: "python" },
          ]}
        />
        <Textarea
          label="content"
          placeholder="enter your thoughts"
          autosize
          minRows={3}
          maxRows={6}
          name="content"
          value={data.content}
          onChange={(e) =>
            setData({ ...data, [e.target.name]: e.target.value })
          }
        />

        {preview ? (
          <>
            <Image src={preview} alt="Preview" w={200} my={5} radius="md" />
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
        ) : (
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
        <Button loading={isPending} onClick={handleCreatePost}>
          Publish
        </Button>
        <Button color="black" ml={3} onClick={() => navigate(-1)}>
          Back
        </Button>
      </Box>
    </div>
  );
};

export default CreatePostPage;
