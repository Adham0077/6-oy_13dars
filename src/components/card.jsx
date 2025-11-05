import React from "react";
import { AppContextWrapper } from "../context/app-context/app-context";

export const Card = ({ username, id }) => {
  const { dispatch } = React.useContext(AppContextWrapper);
  const [isEdit, setIsEdit] = React.useState(false);
  const [editValue, setEditValue] = React.useState(username);

  const deleteItem = () => {
    dispatch({ type: "DELETE_USER", id });
  };

  const saveUpdate = () => {
    dispatch({ type: "UPDATE_USER", value: { id, username: editValue } });
    setIsEdit(false);
  };

  return (
    <div className="border my-3 border-blue-400 p-5">
      {isEdit ? (
        <input
          className="border p-3"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          type="text"
        />
      ) : (
        <h2 className="text-4xl">{username}</h2>
      )}

      <div className="flex gap-4 mt-3">
        <button onClick={deleteItem} className="p-3 bg-red-300 rounded-lg cursor-pointer">
          delete
        </button>

        {isEdit ? (
          <button onClick={saveUpdate} className="p-3 bg-green-300 rounded-lg cursor-pointer">
            save
          </button>
        ) : (
          <button
            onClick={() => setIsEdit(true)}
            className="p-3 bg-yellow-300 rounded-lg cursor-pointer"
          >
            update
          </button>
        )}
      </div>
    </div>
  );
};
