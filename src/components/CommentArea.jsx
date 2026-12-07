import { useEffect, useState } from "react";
import AddComment from "./AddComment";
import CommentList from "./CommentList";

const URL = "https://striveschool-api.herokuapp.com/api/comments/";
const HEADERS = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
};

const CommentArea = ({ asin }) => {
  const [comments, setComments] = useState([]);

  const fetchComments = async () => {
    try {
      const res = await fetch(URL + asin, { headers: HEADERS });
      if (res.ok) setComments(await res.json());
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [asin]);

  return (
    <>
      <AddComment asin={asin} onDone={fetchComments} />
      <CommentList comments={comments} onDone={fetchComments} />
    </>
  );
};
export default CommentArea;