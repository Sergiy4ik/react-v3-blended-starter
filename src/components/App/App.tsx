import Section from "../Section/Section";
import Container from "../Container/Container";
import Form from "../Form/Form";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";
import { getPhotos } from "../../services/photos";
import PhotosGallery from "../PhotosGallery/PhotosGallery";
import type { Photo } from "../../types/photo";
import Loader from "../Loader/Loader";
import Text from "../Text/Text";
import Modal from "../Modal/Modal";

export default function App() {

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const handleSearch = async (query: string) => {
    try {
      setIsError(false);
      setIsLoading(true);
      setPhotos([]);
  
      const fetchedPhotos = await getPhotos(query);

      if (fetchedPhotos.length === 0) {
        toast.error("No photos found for this query");
        return;
      }

      setPhotos(fetchedPhotos)
      
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false)
     }

  }

  const handleSelectPhoto = (photo: Photo) => {
    setSelectedPhoto(photo);
  }

  const handleCloseModal = () => {
    setSelectedPhoto(null);
  }

  return (
    <>
      <Section>
        <Container>{/* Компоненти застосунку */}
          <Form onSubmit={handleSearch} />
          {
            photos.length > 0 && <PhotosGallery onSelect={handleSelectPhoto} photos={photos}/>
          }
          {
            selectedPhoto &&               
              <Modal photo={selectedPhoto} onClose={handleCloseModal}><img src={ selectedPhoto.src.original } alt={ selectedPhoto.alt } /></Modal>
            
          }
          {
            isLoading && <Loader />
          }
          {
            isError && <Text>Something went wrong. Please try again later.</Text> 
          }

          <Toaster position="top-center" />
        </Container>
      </Section>
    </>
  );
}
