import React, { useEffect } from "react";

// We need to take in all existing data and display it in a checklist format
// Then we need the already selected data to be pre-checked.
export default function PermissionsChecklist({
  allAvailablePermissions,
  selectedPermissions,
  setFinalPermissions,
}) {
  if (
    !allAvailablePermissions ||
    !selectedPermissions ||
    !setFinalPermissions
  ) {
    throw new Error(
      "Pill component requires allAvailablePermissions and selectedPermissions prop and setFinalPermissions function."
    );
  }

  const handleCheckboxChange = () => {
    const checkboxes = document.querySelectorAll(
      'input[type="checkbox"]:checked'
    );
    const checkedPermissions = [];

    checkboxes.forEach(async (checkbox) => {
      const permission = await allAvailablePermissions.find(
        (permission) => permission.id === Number(checkbox.id)
      );
      checkedPermissions.push(permission);
      setFinalPermissions(checkedPermissions);
    });
    if (checkboxes.length < 1) {
      setFinalPermissions([]);
    }
  };

  useEffect(() => {
    setFinalPermissions(selectedPermissions);
  }, [allAvailablePermissions, selectedPermissions, setFinalPermissions]);

  return (
    <fieldset>
      <legend className="sr-only">Notifications</legend>
      <div className="space-y-5 mt-2">
        {allAvailablePermissions.map((availablePermission) => {
          return (
            <div
              key={availablePermission.id}
              className="relative flex items-start"
            >
              <div className="flex h-6 items-center">
                <input
                  id={availablePermission.id}
                  defaultChecked={selectedPermissions.some(
                    (selectedPermissions) =>
                      selectedPermissions["id"] === availablePermission.id
                  )}
                  onChange={handleCheckboxChange}
                  aria-describedby={availablePermission.resource}
                  name={availablePermission.resource}
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-indigo-600"
                />
              </div>
              <div className="ml-3 text-sm leading-6">
                <label
                  htmlFor={availablePermission.resource}
                  className="font-medium text-blue-500"
                >
                  {availablePermission.resource}
                </label>{" "}
                <span id="comments-description" className="text-white-500">
                  <span className="sr-only">
                    {availablePermission.resource}{" "}
                  </span>
                  {availablePermission.type}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
