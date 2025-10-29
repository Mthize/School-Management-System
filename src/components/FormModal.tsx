"use client";

import { useState } from "react";
import Image from "next/image";

type FormModalProps = {
  table: string;
  type: "create" | "update" | "delete";
  data?: any;
  id?: number;
};

const FormModal = ({ table, type, data, id }: FormModalProps) => {
  const [open, setOpen] = useState(false);

  // Form handling logic would go here
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Implement form submission logic based on table and type
    console.log(`Submitting form for ${table} with type ${type}`);
    setOpen(false);
  };

  const renderInput = () => {
    switch (table) {
      case "announcement":
        switch (type) {
          case "create":
          case "update":
            return (
              <div className="flex flex-col gap-4 p-5">
                <div className="flex justify-between items-center pb-4 border-b">
                  <h2 className="text-xl font-semibold">
                    {type === "create" ? "Add New Announcement" : "Update Announcement"}
                  </h2>
                  <button 
                    className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-200"
                    onClick={() => setOpen(false)}
                  >
                    <Image src="/close.png" alt="Close" width={14} height={14} />
                  </button>
                </div>
                
                <div className="flex flex-col gap-4">
                  <label htmlFor="title">Title</label>
                  <input 
                    type="text" 
                    id="title" 
                    name="title" 
                    placeholder="Enter title" 
                    className="p-2 ring-1 ring-gray-300 rounded-md"
                    defaultValue={type === "update" && data ? data.title : ""}
                  />
                </div>
                
                <div className="flex flex-col gap-4">
                  <label htmlFor="class">Class</label>
                  <input 
                    type="text" 
                    id="class" 
                    name="class" 
                    placeholder="Enter class" 
                    className="p-2 ring-1 ring-gray-300 rounded-md"
                    defaultValue={type === "update" && data ? data.class : ""}
                  />
                </div>
                
                <div className="flex flex-col gap-4">
                  <label htmlFor="date">Date</label>
                  <input 
                    type="date" 
                    id="date" 
                    name="date" 
                    className="p-2 ring-1 ring-gray-300 rounded-md"
                    defaultValue={type === "update" && data ? data.date : ""}
                  />
                </div>
                
                <div className="flex justify-end gap-4 mt-2">
                  <button 
                    className="py-2 px-4 bg-gray-300 rounded-md"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="py-2 px-4 bg-blue-500 text-white rounded-md"
                  >
                    {type === "create" ? "Create" : "Update"}
                  </button>
                </div>
              </div>
            );
          case "delete":
            return (
              <div className="flex flex-col gap-4 p-5">
                <div className="flex justify-between items-center pb-4 border-b">
                  <h2 className="text-xl font-semibold">Delete Announcement</h2>
                  <button 
                    className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-200"
                    onClick={() => setOpen(false)}
                  >
                    <Image src="/close.png" alt="Close" width={14} height={14} />
                  </button>
                </div>
                
                <div className="flex flex-col gap-4">
                  <p>Are you sure you want to delete this announcement?</p>
                  <p className="text-sm text-gray-500">Title: {data?.title}</p>
                  <p className="text-sm text-gray-500">Class: {data?.class}</p>
                </div>
                
                <div className="flex justify-end gap-4 mt-2">
                  <button 
                    className="py-2 px-4 bg-gray-300 rounded-md"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="py-2 px-4 bg-red-500 text-white rounded-md"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          default:
            return <div>Invalid action type</div>;
        }
      default:
        return <div>Unsupported table</div>;
    }
  };

  return (
    <>
      {type === "delete" ? (
        <button 
          className="w-7 h-7 flex items-center justify-center rounded-full bg-lamaPurple"
          onClick={() => setOpen(true)}
        >
          <Image src="/delete.png" alt="" width={16} height={16} />
        </button>
      ) : (
        <button 
          className="w-7 h-7 flex items-center justify-center rounded-full bg-lamaYellow"
          onClick={() => setOpen(true)}
        >
          <Image src={type === "create" ? "/plus.png" : "/edit.png"} alt="" width={16} height={16} />
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <form onSubmit={handleSubmit}>
            {renderInput()}
          </form>
        </div>
      )}
    </>
  );
};

export default FormModal;