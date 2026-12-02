import {
  Breadcrumbs,
  Anchor,
  Input,
  Button,
  Select,
  Textarea,
  FileButton,
  Loader,
  Image,
  Box,
} from "@mantine/core";
import { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { useGetPostById, useUpdatePost } from "../hooks/usePosts";
import toast from "react-hot-toast";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const items = [
  { title: "Home", href: "/" },
  { title: "Edit Post", href: "#" },
].map((item, index) => (
  <NavLink to={item.href} key={index}>
    {item.title}
  </NavLink>
));

const EditPostPage = () => {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
  //const [newImg, setNewImg] = useState(null);
  const [postData, setPostData] = useState({
    title: "",
    img: null,
    content: "",
    category: "",
  });
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const { data: post, isLoading } = useGetPostById(id);
  const { mutate, isPending } = useUpdatePost();
  //console.log(post);

  useEffect(() => {
    setPostData({
      title: post?.data?.title,
      content: post?.data?.content,
      img: post?.data?.image,
      category: post?.data?.category?.id,
    });
  }, [isLoading]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleUpdate() {
    const formData = new FormData();

    formData.append("title", postData.title);
    formData.append("content", postData.content);
    formData.append("category_id", postData.category);
    formData.append("_method", "PUT");

    if (postData.img instanceof File) {
      formData.append("image", postData.img);
    }
    console.log(postData);

    console.log(formData);
    // return;

    mutate(
      { id, formData },
      {
        onSuccess: (res) => {
          // if (!res.status) {
          //   toast.error(res.message);
          //   return;
          // }

          toast.success(res.message || "Updated successfully");
          navigate(`/post/${id}`);
        },
        onError: (err) => {
          toast.error(err.response?.data?.message || "Update failed");
        },
      },
    );
  }

  return (
    <div className="container p-2">
      <Breadcrumbs>{items}</Breadcrumbs>
      {isLoading ? (
        <div className="flex items-center justify-center w-full min-h-125">
          <Loader color="indigo" size="xl" mt={50} />
        </div>
      ) : (
        <>
          <h1 className="font-bold text-2xl text-center my-3">Edit Post</h1>
          <Box maw={700} mx={"auto"}>
            <Input
              className="caret-blue-500"
              label="Title"
              placeholder="title"
              name="title"
              value={postData.title}
              onChange={(e) =>
                setPostData({ ...postData, [e.target.name]: e.target.value })
              }
            />
            <Select
              my={"sm"}
              label="Your favorite language"
              placeholder="Pick value"
              name="category"
              value={postData.category ? String(postData.category) : null}
              onChange={(e) => setPostData({ ...postData, category: e })}
              data={[
                { value: "2", label: "javaScript" },
                { value: "1", label: "php" },
                { value: "3", label: "python" },
              ]}
            />
            <Textarea
              className="caret-blue-500"
              label="content"
              placeholder="enter your thoughts"
              name="content"
              value={postData.content}
              onChange={(e) =>
                setPostData({ ...postData, [e.target.name]: e.target.value })
              }
              autosize
              minRows={3}
              maxRows={6}
            />

            {postData?.img && !preview && (
              <>
                <Image
                  src={postData?.img}
                  alt="img"
                  w={200}
                  my={5}
                  radius="md"
                />
                <Button
                  color="red"
                  mb={"xs"}
                  onClick={() => {
                    setPostData({ ...postData, img: null });
                    setPreview(null);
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
                    setPostData({ ...postData, img: null });
                    setPreview(null);
                  }}
                >
                  Delete
                </Button>
              </>
            )}
            {/* {preview && !postData?.img && (
              <>
                <Image src={preview} alt="Preview" w={200} my={5} radius="md" />
                <Button
                  color="red"
                  mb={"xs"}
                  onClick={() => {
                    setPostData({ ...postData, img: null });
                    setPreview(null);
                  }}
                >
                  Delete
                </Button>
              </>
            )} */}
            {!postData?.img && !preview && (
              <FileButton
                my={8}
                accept="image/png,image/jpeg"
                onChange={(selectedFile) => {
                  setPostData({ ...postData, img: selectedFile });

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
            <Button onClick={handleUpdate} loading={isPending}>
              Update
            </Button>
            <Button color="black" ml={3} onClick={() => navigate(-1)}>
              Back
            </Button>
          </Box>
        </>
      )}
    </div>
  );
};

export default EditPostPage;
