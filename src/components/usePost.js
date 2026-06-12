import { useState, useEffect, useRef } from "react";

export function usePost() {
  const [post, setPost] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadedPages = useRef(new Set());

  const loadMore = () => {
    if (hasMore && !isLoading) {
      setPage((prev) => prev + 1);
    }
  };

  const resetPosts = () => {
    setPost([]);
    setPage(1);
    setHasMore(true);
    loadedPages.current.clear();
  };

  const fetchPost = async (currentPage) => {
    if (loadedPages.current.has(currentPage)) return;

    loadedPages.current.add(currentPage);

    setIsLoading(true);

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/photos?_limit=10&_page=${currentPage}`,
      );

      const data = await response.json();

      if (data.length < 10) {
        setHasMore(false);
      }

      setPost((prev) => [...prev, ...data]);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPost(page);
  }, [page]);

  return {
    post,
    isLoading,
    page,
    loadMore,
    hasMore,
    resetPosts,
  };
}
