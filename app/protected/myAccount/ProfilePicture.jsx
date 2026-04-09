import { deleteImage, uploadImage } from "@/supabase/storage/client";
import { convertBlobUrlToFile } from "@/utils/convertBlobToFile";
import NotificationModal from "@/app/components/other/NotificationModal";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function ProfilePicture({ session }) {
  const [originalPhoto, setOriginalPhoto] = useState(null);
  const [newPhoto, setNewPhoto] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [imageUrl, setImageUrl] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  });
  const inputRef = useRef(null);

  const showNotification = (type, title, message) => {
    setNotification({ isOpen: true, type, title, message });
  };

  const closeNotification = () => {
    setNotification({ ...notification, isOpen: false });
  };

  const updatePhoto = async () => {
    if (!imageUrl) {
      return;
    }
    setIsLoading(true);

    try {
      const imageFile = await convertBlobUrlToFile(imageUrl);

      const { imageUrl: uploadedImageUrl, error } = await uploadImage({
        file: imageFile,
        bucket: "pics",
      });

      if (error) {
        console.error("Error uploading image:", error);
        return;
      }

      // add image url to user in db via api call
      const response = await fetch(
        `/api/protected/users/profilePicture/${session.data.user.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ tempProfilePicUrl: uploadedImageUrl }),
        }
      );

      const data = await response.json();
      if (data.error) {
        console.error(data.error);
        showNotification(
          "error",
          "Upload Failed",
          "There was an error saving your profile picture to the database."
        );
        return;
      }

      showNotification(
        "success",
        "Photo Updated",
        "Your profile picture has been updated successfully."
      );
      setIsSaved(true);
      setOriginalPhoto(uploadedImageUrl);
      setImageUrl(uploadedImageUrl);
    } catch (error) {
      console.error("Error updating profile picture:", error);
      showNotification(
        "error",
        "Upload Failed",
        "An error occurred while updating your profile picture."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const deletePhoto = async (imageUrl) => {
    setIsLoading(true);

    try {
      let deleted = await deleteImage(imageUrl);
      if (deleted.error) {
        console.error(deleted.error);
        return;
      }

      const response = await fetch(
        `/api/protected/users/profilePicture/${session.data.user.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ tempProfilePicUrl: null }),
        }
      );
      const data = await response.json();
      if (data.error) {
        console.error(data.error);
        showNotification(
          "error",
          "Delete Failed",
          "There was an error removing your profile picture from the database."
        );
        return;
      }
      showNotification(
        "success",
        "Photo Deleted",
        "Your profile picture has been deleted successfully."
      );
      setImageUrl(null);
    } catch (error) {
      console.error("Error deleting profile picture:", error);
      showNotification(
        "error",
        "Delete Failed",
        "An unexpected error occurred while deleting your profile picture."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let getPhoto = async () => {
      let response = await fetch(
        `/api/protected/users/profilePicture/${session.data.user.id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      let data = await response.json();
      if (data.error) {
        console.error(data.error);
      }
      setOriginalPhoto(data.profilePictureUrl.tempProfilePicUrl);
      setImageUrl(data.profilePictureUrl.tempProfilePicUrl);
    };
    getPhoto();
  }, [session]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const newImageUrl = URL.createObjectURL(file);
      setImageUrl(newImageUrl);
    }
  };

  return (
    <div className="space-y-6">
      <div className="relative">
        {imageUrl && (
          <div className="relative w-fit">
            <Image
              key={imageUrl}
              src={imageUrl}
              alt="Profile Picture"
              width={200}
              height={200}
              className="w-32 h-32 object-cover rounded-xl border-2 border-slate-600/50 shadow-lg"
            />
            {isSaved && (
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to delete your profile picture?"
                    )
                  ) {
                    deletePhoto(imageUrl);
                  }
                }}
                className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg hover:bg-red-700 transition-all duration-200"
                style={{ zIndex: 10 }}
                aria-label="Delete Photo"
              >
                ×
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div>
          <input
            id="tempProfilePicUrl"
            name="tempProfilePicUrl"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
            disabled={isLoading}
            ref={inputRef}
          />
          <button
            type="button"
            onClick={() => inputRef.current && inputRef.current.click()}
            className="inline-flex items-center px-4 py-2 bg-slate-600 text-white text-sm font-semibold rounded-lg hover:bg-slate-500 transition-all duration-200"
            disabled={isLoading}
          >
            Choose Photo
          </button>
        </div>

        <button
          onClick={updatePhoto}
          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isLoading || !imageUrl}
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Updating...
            </>
          ) : (
            "Save Photo"
          )}
        </button>
      </div>

      <NotificationModal
        isOpen={notification.isOpen}
        onClose={closeNotification}
        type={notification.type}
        title={notification.title}
        message={notification.message}
      />
    </div>
  );
}
