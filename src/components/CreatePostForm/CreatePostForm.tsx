import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage } from "formik";

import css from "./CreatePostForm.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "../../services/postService";

interface CreatePostFormProps {
  onClose: () => void;
}

export default function PostForm({ onClose }: CreatePostFormProps) {

  const queryClient = useQueryClient();

  const validationSchema = Yup.object({
    title: Yup.string()
      .min(2, "Title must be at least 2 characters")
      .max(50, "Title must be at most 50 characters")
      .required("Title is required"),
    body: Yup.string()
      .max(500, "Content must be at most 500 characters")
      .required("Content is required")
  })

  const mutation = useMutation({
    mutationFn: createPost,
  })

  const initialValues = {
    title: "",
    body: ""
  };

  return (
    <Formik initialValues={initialValues} onSubmit={
      (values, { resetForm }) =>
        mutation.mutate(values, {
          onSuccess: () => {
            resetForm();
            queryClient.invalidateQueries({
              queryKey: ["posts"]
            });
            alert("Post created successfully");
            onClose();
          }
        })}
      validationSchema={validationSchema}>

      <Form className={css.form}>
        <div className={css.formGroup}>
          <label htmlFor="title">Title</label>
          <Field id="title" type="text" name="title" className={css.input} />
          <ErrorMessage name="title" component="span" className={css.error} />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="body">Content</label>
          <Field id="body" as="textarea" name="body" rows="8" className={css.textarea} />
          <ErrorMessage name="body" component="span" className={css.error} />
        </div>

        <div className={css.actions}>
          <button onClick={onClose} type="button" className={css.cancelButton}>
            Cancel
          </button>
          <button type="submit" className={css.submitButton} disabled={mutation.isPending}>
            {mutation.isPending ? "Creating..." : "Create post"}
          </button>
        </div>
      </Form>
    </Formik>
  );
}
