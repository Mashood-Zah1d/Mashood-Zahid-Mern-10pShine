import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'

function RTE({
  name = "content",
  label,
  control,
  defaultValue = "",
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2 text-sm font-semibold text-gray-300">
          {label}
        </label>
      )}

      <div className="rounded-xl border border-gray-700 bg-gray-800 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 transition">
        <Controller
          name={name}
          control={control}
          defaultValue={defaultValue}
          render={({ field: { onChange, value } }) => (
            <Editor
              apiKey='4czofvv454ihw55fzeazxv0yymmiq5c7p01vkcb01hobnyjv'
              value={value}
              onEditorChange={onChange}
              init={{
                height: 350,
                menubar: true,
                branding: false,
                placeholder: "Start writing your note...",
                skin: "oxide-dark", // DARK theme for editor
                content_css: "dark", // Dark content inside editor
                plugins: [
                  "advlist",
                  "autolink",
                  "lists",
                  "link",
                  "charmap",
                  "preview",
                  "anchor",
                  "searchreplace",
                  "visualblocks",
                  "code",
                  "fullscreen",
                  "insertdatetime",
                  "table",
                  "help",
                  "wordcount"
                ],
                toolbar:
                  "undo redo | formatselect | bold italic underline | " +
                  "alignleft aligncenter alignright | bullist numlist | " +
                  "link table | removeformat | code",
                content_style: `
                  body {
                    background-color: #1f2937; /* matches bg-gray-800 */
                    color: #e5e7eb; /* text-gray-200 */
                    font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
                    font-size: 15px;
                    line-height: 1.6;
                  }
                  a { color: #818cf8; }
                  h1, h2, h3, h4, h5, h6 { color: #f3f4f6; }
                `
              }}
            />
          )}
        />
      </div>
    </div>
  )
}

export default RTE
