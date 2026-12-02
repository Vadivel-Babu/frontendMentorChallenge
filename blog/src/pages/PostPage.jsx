import {
  ActionIcon,
  Avatar,
  Paper,
  Image,
  Text,
  Badge,
  Button,
  CopyButton,
  Breadcrumbs,
  Box,
  Input,
  Loader,
} from "@mantine/core";
import { MdOutlineDeleteOutline, MdOutlineModeEdit } from "react-icons/md";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import CommentCard from "../components/CommentCard";
import { useContext, useState } from "react";
import { useDeletePost, useGetPostById } from "../hooks/usePosts";
import { AuthContext } from "../context/AuthContext";
import { useCreateComment } from "../hooks/useComments";
import toast from "react-hot-toast";

const items = [
  { title: "Home", href: "/" },
  { title: "Post", href: "#" },
].map((item, index) => (
  <NavLink to={item.href} key={index}>
    {item.title}
  </NavLink>
));

const PostPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useContext(AuthContext);
  const [comment, setComment] = useState("");
  const { mutate } = useCreateComment();
  const { mutate: deleteMutate } = useDeletePost();
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: post, isLoading } = useGetPostById(id);

  function handleComment() {
    const toastId = toast.loading("Commenting...");
    const data = { comment };
    mutate(
      { postId: id, data },
      {
        onSuccess: (res) => {
          toast.success(res.message || "commented successfully", {
            id: toastId,
          });
          setComment("");
          setIsOpen(false);
        },
        onError: (err) => {
          toast.error(err.response?.data?.message || "cannot commented", {
            id: toastId,
          });
        },
      },
    );
  }

  const handleDelete = () => {
    const toastId = toast.loading("Deleting post...");

    deleteMutate(id, {
      onSuccess: (res) => {
        toast.success(res.message || "Post Deleted successfully", {
          id: toastId,
        });
        navigate("/");
      },
      onError: (err) => {
        toast.error(err.response?.data?.message || "Delete failed", {
          id: toastId,
        });
      },
    });
  };

  return (
    <div className="container p-2">
      <Breadcrumbs>{items}</Breadcrumbs>
      {isLoading ? (
        <div className="flex items-center justify-center w-full min-h-125">
          <Loader color="indigo" size="xl" mt={50} />
        </div>
      ) : (
        <Box maw={900} mx={"auto"}>
          <div className="flex justify-between sticky top-0 bg-white p-2.5">
            <div className="flex items-center space-x-1">
              <Avatar color="cyan" src={post?.data?.author?.image}>
                {post?.data?.author?.name[0]}
              </Avatar>
              <h1 className="font-semibold ">{post?.data?.author?.name}</h1>
            </div>
            <div
              className={`flex items-center space-x-1 ${post?.data?.author?.id === user.id ? "visible" : "invisible"}`}
            >
              <ActionIcon
                color="red"
                variant="transparent"
                onClick={handleDelete}
              >
                <MdOutlineDeleteOutline />
              </ActionIcon>
              <ActionIcon
                onClick={() => navigate(`/edit/${post?.data?.id}`)}
                color="gray"
                variant="transparent"
              >
                <MdOutlineModeEdit />
              </ActionIcon>
            </div>
          </div>
          <h1 className="text-center font-bold text-3xl">
            {post?.data?.title}
          </h1>
          <div className="text-center font-extrabold text-gray-400">
            Category: <Badge color="cyan">{post?.data?.category?.name}</Badge>
          </div>
          <div className="my-1 p-1">
            <Image
              h={300}
              radius="md"
              src={post?.data?.image}
              fallbackSrc="https://placehold.co/600x400?text=Placeholder"
            />
            <Text>{post?.data?.content}</Text>
          </div>
          <Box mt={10}>
            <div className="flex justify-between items-center mb-1">
              <h1 className="font-bold">
                Comments: <Badge>{post?.data?.comments_count}</Badge>
              </h1>
              <Button onClick={() => setIsOpen(true)}>Add comment</Button>
            </div>
            {isOpen && (
              <div className="flex space-x-1 mb-1">
                <Input
                  placeholder="type comment"
                  onChange={(e) => setComment(e.target.value)}
                />
                <Button
                  color="red"
                  onClick={() => {
                    setIsOpen(false);
                    setComment("");
                  }}
                >
                  cancel
                </Button>
                <Button onClick={handleComment}>submit</Button>
              </div>
            )}
            {post?.data?.comments_count > 0 ? (
              <div className="flex-col space-y-1 max-h-70 overflow-y-scroll scrollbar-thin py-1">
                {post?.data?.comments?.map((comment) => (
                  <CommentCard
                    key={comment.id}
                    commentId={comment.id}
                    comment={comment.comment}
                    commentedUser={comment.user}
                    user={user}
                    postId={id}
                  />
                ))}{" "}
              </div>
            ) : (
              <p>No comments</p>
            )}
          </Box>
        </Box>
      )}
    </div>
  );
};

export default PostPage;
