"use client";
import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/outline";

export default function NotificationModal({
  isOpen,
  onClose,
  type = "success",
  title,
  message,
}) {
  const isSuccess = type === "success";

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-50" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-slate-800 border border-slate-700 p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-center mb-4">
                  <div
                    className={`flex-shrink-0 ${
                      isSuccess ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {isSuccess ? (
                      <CheckCircleIcon className="h-8 w-8" />
                    ) : (
                      <XCircleIcon className="h-8 w-8" />
                    )}
                  </div>
                  <div className="ml-3">
                    <Dialog.Title
                      as="h3"
                      className={`text-lg font-medium ${
                        isSuccess ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {title}
                    </Dialog.Title>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-sm text-slate-300">{message}</p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    className={`inline-flex items-center px-4 py-2 text-sm font-semibold text-white rounded-lg transition-all duration-200 ${
                      isSuccess
                        ? "bg-green-600 hover:bg-green-700 focus:ring-green-500"
                        : "bg-red-600 hover:bg-red-700 focus:ring-red-500"
                    } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800`}
                    onClick={onClose}
                  >
                    OK
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
