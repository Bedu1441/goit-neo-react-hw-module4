import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

import { fetchImages } from "./services/unsplashApi";

import SearchBar from "./components/SearchBar/SearchBar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import ImageModal from "./components/ImageModal/ImageModal";

import styles from "./App.module.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const canLoadMore = images.length > 0 && page < totalPages;

  useEffect(() => {
    if (!query) return;

    let ignore = false;

    async function load() {
      try {
        setIsError(false);
        setIsLoading(true);

        const {
          results,
          totalPages: tp,
          total,
        } = await fetchImages(query, page);

        if (ignore) return;

        setImages((prev) => (page === 1 ? results : [...prev, ...results]));
        setTotalPages(tp);

        if (page === 1 && total === 0) {
          toast("No images found. Try another query.");
        }
      } catch (e) {
        if (!ignore) setIsError(true);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [query, page]);

  function handleSearch(newQuery) {
    setQuery(newQuery);
    setImages([]);
    setPage(1);
    setTotalPages(0);
    setIsError(false);
  }

  function handleLoadMore() {
    setPage((p) => p + 1);
  }

  function openModal(image) {
    setSelectedImage(image);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setSelectedImage(null);
  }

  return (
    <div className={styles.app}>
      <Toaster position="top-right" />
      <SearchBar onSubmit={handleSearch} />

      <div className={styles.content}>
        {isError ? (
          <ErrorMessage />
        ) : (
          <>
            {images.length > 0 && (
              <ImageGallery images={images} onImageClick={openModal} />
            )}

            {isLoading && <Loader />}

            {canLoadMore && !isLoading && (
              <LoadMoreBtn onClick={handleLoadMore} />
            )}
          </>
        )}
      </div>

      <ImageModal
        isOpen={isModalOpen}
        onClose={closeModal}
        image={selectedImage}
      />
    </div>
  );
}
