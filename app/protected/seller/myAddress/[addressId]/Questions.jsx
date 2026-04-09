import { useState, useRef, useTransition } from "react";
import Image from "next/image";
import { deleteImage, uploadImage } from "@/supabase/storage/client";

export default function Questions({
  session,
  address,
  mainImageUrl,
  setMainImageUrl,
}) {
  const [imageUrl, setImageUrl] = useState(address.frontImageUrl || null);
  const [deletableImage, setDeletableImage] = useState(false);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef(null);

  const updatePhoto = async () => {
    if (!imageUrl || typeof imageUrl === "string") {
      alert("Please choose a new photo first");
      return;
    }

    startTransition(async () => {
      try {
        // Upload the new image using Supabase client
        const { imageUrl: uploadedImageUrl, error: uploadError } =
          await uploadImage({
            file: imageUrl,
            bucket: "pics",
          });

        if (uploadError) {
          console.error("Error uploading image:", uploadError);
          alert("Failed to upload photo");
          return;
        }

        // Update the address with the new image URL
        const updateRes = await fetch(
          `/api/protected/addresses/addressById/${address.id}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              frontImageUrl: uploadedImageUrl,
            }),
          }
        );

        if (updateRes.ok) {
          const updateData = await updateRes.json();
          if (updateData.message_type === "success") {
            setMainImageUrl(uploadedImageUrl);
            setImageUrl(uploadedImageUrl);
            alert("Photo updated successfully!");
          } else {
            alert("Failed to update address with photo");
          }
        } else {
          alert("Failed to update address with photo");
        }
      } catch (error) {
        console.error("Error updating photo:", error);
        alert("Error updating photo");
      }
    });
  };

  const deletePhoto = async () => {
    if (!mainImageUrl) return;

    startTransition(async () => {
      try {
        // Delete from Supabase storage
        const { error: deleteError } = await deleteImage(mainImageUrl);

        if (deleteError) {
          console.error("Error deleting image:", deleteError);
          alert("Failed to delete photo from storage");
          return;
        }

        // Update address to remove the image URL
        const updateRes = await fetch(
          `/api/protected/addresses/addressById/${address.id}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              frontImageUrl: null,
            }),
          }
        );

        if (updateRes.ok) {
          const updateData = await updateRes.json();
          if (updateData.message_type === "success") {
            setMainImageUrl(null);
            setImageUrl(null);
            alert("Photo deleted successfully!");
          } else {
            alert("Failed to update address");
          }
        } else {
          alert("Failed to update address");
        }
      } catch (error) {
        console.error("Error deleting photo:", error);
        alert("Error deleting photo");
      }
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageUrl(file);
    }
  };

  const updateAddress = async (event) => {
    event.preventDefault();

    try {
      const res = await fetch(
        `/api/protected/addresses/addressById/${address.id}`,
        {
          body: JSON.stringify({
            squareFeet: event.target.squareFeet.value,
            lotSize: event.target.lotSize.value,
            propertyType: event.target.propertyType.value,
            hoa: event.target.hoa.value,
            bedrooms: event.target.bedrooms.value,
            bathrooms: event.target.bathrooms.value,
            yearBuilt: event.target.yearBuilt.value,
            preferredAskingPrice: event.target.preferredAskingPrice.value,
            timeline: event.target.timeline.value,
            extraInfoForAgent: event.target.extraInfoForAgent.value,
            virtualTour: event.target.virtualTour?.checked || false,
            videoWalkthrough: event.target.videoWalkthrough?.checked || false,
            droneFootage: event.target.droneFootage?.checked || false,
            professionalPhotos:
              event.target.professionalPhotos?.checked || false,
            staging: event.target.staging?.checked || false,
          }),
          headers: {
            "User-Agent": "*",
            "Content-Type": "application/json",
          },
          method: "PATCH",
        }
      );

      const response = await res.json();
      if (response.message_type === "success") {
        alert("Your information has been saved.");
      } else {
        console.log(response.error);
        alert("There was a problem updating your information");
      }
    } catch (error) {
      console.error("Error updating address:", error);
      alert("Error updating property information");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white mb-2">
          Property Information
        </h2>
        <p className="text-gray-400">
          Adding detailed information will help agents give you more competitive
          offers.
        </p>
      </div>

      <form onSubmit={updateAddress} className="space-y-6">
        {/* Property Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="squareFeet"
              className="block text-sm font-medium text-white mb-2"
            >
              Square feet
            </label>
            <input
              defaultValue={address.squareFeet}
              id="squareFeet"
              name="squareFeet"
              type="text"
              className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
            />
          </div>

          <div>
            <label
              htmlFor="lotSize"
              className="block text-sm font-medium text-white mb-2"
            >
              Lot size (acres)
            </label>
            <input
              defaultValue={address.lotSize}
              id="lotSize"
              name="lotSize"
              type="text"
              placeholder="0"
              className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
            />
          </div>

          <div>
            <label
              htmlFor="propertyType"
              className="block text-sm font-medium text-white mb-2"
            >
              Property type
            </label>
            <select
              defaultValue={address.propertyType}
              id="propertyType"
              name="propertyType"
              className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
            >
              <option>Single family</option>
              <option>Multi-family</option>
              <option>Commercial</option>
              <option>Land (No residence)</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="hoa"
              className="block text-sm font-medium text-white mb-2"
            >
              HOA
            </label>
            <select
              defaultValue={address.hoa}
              id="hoa"
              name="hoa"
              className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
            >
              <option>I&apos;m not sure</option>
              <option>Yes</option>
              <option>No</option>
              <option>Voluntary HOA</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="bedrooms"
              className="block text-sm font-medium text-white mb-2"
            >
              Bedrooms
            </label>
            <input
              defaultValue={address.bedrooms}
              id="bedrooms"
              name="bedrooms"
              type="text"
              className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
            />
          </div>

          <div>
            <label
              htmlFor="bathrooms"
              className="block text-sm font-medium text-white mb-2"
            >
              Bathrooms
            </label>
            <input
              defaultValue={address.bathrooms}
              id="bathrooms"
              name="bathrooms"
              type="text"
              className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="yearBuilt"
            className="block text-sm font-medium text-white mb-2"
          >
            Year built
          </label>
          <input
            defaultValue={address.yearBuilt}
            id="yearBuilt"
            name="yearBuilt"
            type="text"
            className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
          />
        </div>

        {/* Selling Information */}
        <div className="border-t border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Selling Information
          </h3>

          <div className="space-y-6">
            <div>
              <label
                htmlFor="preferredAskingPrice"
                className="block text-sm font-medium text-white mb-2"
              >
                Preferred asking price
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <span className="text-gray-500">$</span>
                </div>
                <input
                  defaultValue={address.preferredAskingPrice}
                  id="preferredAskingPrice"
                  name="preferredAskingPrice"
                  type="text"
                  placeholder="0.00"
                  className="block w-full rounded-md border-0 bg-gray-700/50 py-2 pl-8 pr-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="timeline"
                className="block text-sm font-medium text-white mb-2"
              >
                How soon are you looking to sell?
              </label>
              <select
                defaultValue={address.timeline}
                id="timeline"
                name="timeline"
                className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
              >
                <option>I&apos;m not sure</option>
                <option>Less than 3 months</option>
                <option>3-6 months</option>
                <option>6-12 months</option>
                <option>A year or more</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="extraInfoForAgent"
                className="block text-sm font-medium text-white mb-2"
              >
                Anything you want your agent to know?
              </label>
              <textarea
                id="extraInfoForAgent"
                name="extraInfoForAgent"
                rows={3}
                className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                defaultValue={address.extraInfoForAgent}
              />
              <p className="mt-2 text-sm text-gray-400">
                Use this to write any other info you think is important for a
                realtor to know.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Services */}
        <div className="border-t border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Additional Services
          </h3>

          <div className="space-y-4">
            {[
              {
                id: "virtualTour",
                label: "Virtual Tour",
                description:
                  "This lets your agent know you want a virtual tour of your home.",
              },
              {
                id: "videoWalkthrough",
                label: "Video Walkthrough",
                description:
                  "This lets your agent know you want a video walkthrough of your home.",
              },
              {
                id: "droneFootage",
                label: "Drone Footage",
                description:
                  "This lets your agent know you want professional drone footage of your home.",
              },
              {
                id: "professionalPhotos",
                label: "Professional Photos",
                description:
                  "This lets your agent know you want professional photos.",
              },
              {
                id: "staging",
                label: "Professional Staging",
                description:
                  "This lets your agent know you want professional staging.",
              },
            ].map((service) => (
              <div key={service.id} className="flex items-start gap-3">
                <div className="flex items-center h-6">
                  <input
                    defaultChecked={address[service.id]}
                    id={service.id}
                    name={service.id}
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-600 bg-gray-700/50 text-blue-600 focus:ring-blue-500 focus:ring-offset-gray-800"
                  />
                </div>
                <div className="text-sm">
                  <label
                    htmlFor={service.id}
                    className="font-medium text-white"
                  >
                    {service.label}
                  </label>
                  <p className="text-gray-400">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
          >
            Save Changes
          </button>
        </div>
      </form>

      {/* Photo Upload Section */}
      <div className="border-t border-gray-700 pt-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Property Photo
        </h3>

        <div className="space-y-4">
          {(imageUrl || mainImageUrl) && (
            <div className="relative w-fit">
              <Image
                src={
                  typeof imageUrl === "string"
                    ? imageUrl
                    : imageUrl
                    ? URL.createObjectURL(imageUrl)
                    : mainImageUrl
                }
                alt="Property Photo"
                width={300}
                height={200}
                className="rounded-lg object-cover"
              />
              {mainImageUrl && (
                <button
                  type="button"
                  onClick={deletePhoto}
                  className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-red-700 transition-colors duration-200"
                  aria-label="Delete Photo"
                  disabled={isPending}
                >
                  ×
                </button>
              )}
            </div>
          )}

          <div className="flex items-center gap-4">
            <input
              id="tempProfilePicUrl"
              name="tempProfilePicUrl"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
              disabled={isPending}
              ref={inputRef}
            />
            <button
              type="button"
              onClick={() => inputRef.current && inputRef.current.click()}
              className="rounded-md bg-gray-700 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
              disabled={isPending}
            >
              Choose Photo
            </button>

            <button
              onClick={updatePhoto}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
              disabled={isPending || !imageUrl || typeof imageUrl === "string"}
            >
              {isPending ? "Updating..." : "Save Photo"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
