import Modal from "../Modal/Modal";
import PostList from "../PostList/PostList";
import SearchBox from "../SearchBox/SearchBox";
import Pagination from "../Pagination/Pagination";

import css from "./App.module.css";
import { useState } from "react";
import { Post } from "../../types/post";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../../services/postService";
import { useDebouncedCallback } from "use-debounce";
import PostForm from "../CreatePostForm/CreatePostForm";
import EditPostForm from "../EditPostForm/EditPostForm";

export default function App() {

  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreatePost, setIsCreatePost] = useState(false);
  const [isEditPost, setIsEditPost] = useState(false);
  const [editedPost, setEditedPost] = useState<Post | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [inputValue, setInputValue] = useState("");


  const debouncedSearchQuery = useDebouncedCallback((value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  }, 300);

    const handleInputChange = (value: string) => {
    setInputValue(value);             // миттєво оновлюємо input
    debouncedSearchQuery(value);   // debounce для запиту
  };


  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsCreatePost(false);
    setEditedPost(null);
    setIsEditPost(false);
  }

  const handleOpenCreatePostModal = () => {
    setIsModalOpen(true);
    setIsCreatePost(true);
  }

  const handleOpenEditPostModal = (post: Post) => {
    setIsModalOpen(true);
    setIsEditPost(true);
    setEditedPost(post);
  }

  const { data } = useQuery({
    queryKey: ["posts", searchQuery, currentPage],
    queryFn: () => fetchPosts(searchQuery, currentPage),
    placeholderData: keepPreviousData,
  });


  return (
    <div className={css.app}>
      <header className={css.toolbar}>

        <SearchBox
          searchQuery={inputValue}
          onSearchChange={handleInputChange}
        />

        {data && data.totalPages > 1 &&
          <Pagination
            totalPages={data.totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />}

        <button onClick={handleOpenCreatePostModal} className={css.button}>Create post</button>
      </header>

      {isModalOpen &&
        <Modal onClose={handleCloseModal}>
          {isCreatePost && <PostForm onClose={handleCloseModal} />}
          {isEditPost && editedPost && <EditPostForm post={editedPost} onClose={handleCloseModal} />}
        </Modal>
      }

      {
        data && data?.posts.length > 0 &&
        <PostList
          posts={data.posts}
          toggleModal={handleOpenCreatePostModal}
          toggleEditPost={handleOpenEditPostModal}
        />
      }


    </div>
  );
}
