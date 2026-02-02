import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { RTE, Input, Button, Select } from "../index";
import { createNote, editNote } from "../../Service/Note.Service.js";
import { useNavigate } from "react-router-dom";

function NoteForm({ note }) {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const { register, handleSubmit, control, getValues } = useForm({
    defaultValues: {
      title: note?.data?.title || "",
      content: note?.data?.content || "",
      tags: note?.data?.tags ? note.data.tags.join(",") : "",
      isPublic: note?.data?.isPublic ? "true" : "false",
    },
  });

  const submit = async (data) => {
    setErrorMessage("");
    const tagsArray = data.tags
      ? data.tags.split(",").map((tag) => tag.trim())
      : [];

    try {
      let response;
      if (note) {
        response = await editNote(
          note.data._id,
          data.title,
          data.content,
          tagsArray,
          data.isPublic === "true"
        );
      } else {
        response = await createNote(
          data.title,
          data.content,
          tagsArray,
          data.isPublic === "true"
        );
      }

      if (response?.success) {
        navigate("/");
      } else {
        setErrorMessage(response?.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-gray-900 via-gray-950 to-black">
      <div className="w-full max-w-3xl bg-gray-900/80 backdrop-blur-2xl rounded-3xl shadow-2xl border border-gray-800 p-10">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-white drop-shadow-lg">
            {note?._id ? "Edit Note ✏️" : "Create New Note 📝"}
          </h1>
          <p className="text-gray-400 mt-2">Express your ideas beautifully and securely</p>
        </div>

        <form onSubmit={handleSubmit(submit)} className="space-y-6">
          <Input
            label="Title"
            placeholder="Give your note a title"
            className="bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500"
            {...register("title", { required: "Title is required" })}
          />
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">Content</label>
            <div className="rounded-xl overflow-hidden border border-gray-700 focus-within:ring-2 focus-within:ring-indigo-500 bg-gray-800">
              <RTE name="content" control={control} defaultValue={getValues("content")} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Tags"
              placeholder="work, ideas, personal"
              className="bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500"
              {...register("tags")}
            />
            <Select
              label="Visibility"
              {...register("isPublic")}
              options={[
                { value: "false", label: "Private" },
                { value: "true", label: "Public" }
              ]}
              className="bg-gray-800 text-white border border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {errorMessage && (
            <p className="text-red-500 text-center font-medium">{errorMessage}</p>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-gray-700 gap-4">
            <Button
              type="button"
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white transition-all duration-300 shadow-md"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-transform duration-300"
            >
              {note?.data?._id ? "Update Note" : "Create Note"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NoteForm;
