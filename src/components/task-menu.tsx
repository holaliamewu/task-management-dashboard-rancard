import React from "react";

type TaskMenuProps = {
 onEdit: () => void;
 onDelete: () => void;
 open: boolean;
 onClose: () => void;
 anchorRef: React.RefObject<HTMLButtonElement>;
};

function TaskMenu({
 onEdit,
 onDelete,
 open,
 onClose,
}: TaskMenuProps) {
 if (!open) return null;

 // Positioning: simple absolute below anchor
 return (
  <div
   className="absolute z-50 bg-white border rounded shadow-md py-1 right-2 top-8 min-w-[100px]"
   style={{
    minWidth: 100,
   }}
  >
   <button
    className="block w-full text-left px-4 py-2 text-sm hover:bg-stone-100"
    onClick={() => {
     onEdit();
     onClose();
    }}
   >
    Edit
   </button>
   <button
    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-stone-100"
    onClick={() => {
     onDelete();
     onClose();
    }}
   >
    Delete
   </button>
  </div>
 );
}

export default TaskMenu;