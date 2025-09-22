"use client";
import { Building2Icon, GlobeIcon, MapPinHouse, PhoneIcon, UserIcon } from "lucide-react";
import React from "react";
import { useSelector } from "react-redux";

const UserCardDetailed = () => {
  const { userDetails } = useSelector((state) => state.auth);
  return (
    <div className="my-2 w-120">
      <div className="bg-white rounded overflow-hidden shadow-lg">
        <div className="text-center p-6 bg-gray-800 border-b">
          <svg
            aria-hidden="true"
            role="img"
            className="h-24 w-24 text-white rounded-full mx-auto"
            width="32"
            height="32"
            preserveAspectRatio="xMidYMid meet"
            viewBox="0 0 256 256"
          >
            <path
              fill="currentColor"
              d="M172 120a44 44 0 1 1-44-44a44 44 0 0 1 44 44Zm60 8A104 104 0 1 1 128 24a104.2 104.2 0 0 1 104 104Zm-16 0a88 88 0 1 0-153.8 58.4a81.3 81.3 0 0 1 24.5-23a59.7 59.7 0 0 0 82.6 0a81.3 81.3 0 0 1 24.5 23A87.6 87.6 0 0 0 216 128Z"
            ></path>
          </svg>
          <p className="pt-2 text-lg font-semibold text-gray-50">
            {userDetails?.name}
          </p>
          <p className="text-sm text-gray-100">{userDetails?.email}</p>
        </div>

        <div className="border-b">
          <div className="px-4 py-2 hover:bg-gray-100 flex items-center">
            <div className="text-green-600">
              <UserIcon size={16} className="text-sky-600" />
            </div>
            <div className="pl-3">
              <p className="text-sm font-medium text-gray-800 leading-none">
                User Name
              </p>
              <p className="text-xs text-gray-500">{userDetails?.username}</p>
            </div>
          </div>
          <div className="px-4 py-2 hover:bg-gray-100 flex items-center">
            <div className="text-green-600">
              <Building2Icon size={16} className="text-sky-600" />
            </div>
            <div className="pl-3">
              <p className="text-sm font-medium text-gray-800 leading-none">
                Company
              </p>
              <p className="text-xs text-gray-500">
                {userDetails?.company?.name}
              </p>
              <small className="text-xs text-gray-500">
                {userDetails?.company?.catchPhrase}
              </small>
            </div>
          </div>
          <div className="px-4 py-2 hover:bg-gray-100 flex items-center">
            <div className="text-green-600">
              <PhoneIcon size={16} className="text-sky-600" />
            </div>
            <div className="pl-3">
              <p className="text-sm font-medium text-gray-800 leading-none">
                Phone
              </p>
              <p className="text-xs text-gray-500">{userDetails?.phone}</p>
            </div>
          </div>

          <div className="px-4 py-2 hover:bg-gray-100 flex">
            <div className="text-gray-800">
              <GlobeIcon size={16} className="text-sky-600" />
            </div>
            <div className="pl-3">
              <p className="text-sm font-medium text-gray-800 leading-none">
                Website
              </p>
              <p className="text-xs text-gray-500">{userDetails?.website}</p>
            </div>
          </div>
          <div className="px-4 py-2 hover:bg-gray-100 flex">
            <div className="text-gray-800">
              <MapPinHouse size={16} className="text-sky-600" />
            </div>
            <div className="pl-3">
              <p className="text-sm font-medium text-gray-800 leading-none">
                Address
              </p>
              <p className="text-xs text-gray-500">
                {userDetails?.address?.street} {" , "}
                {userDetails?.address?.suite} {" , "}
                {userDetails?.address?.city} {" , "}
                {userDetails?.address?.zipcode}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCardDetailed;
