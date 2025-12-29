import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";

import css from "./EditPostForm.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editPost } from "../../services/postService";

interface EditPostFormProps {
  onClose: () => void;
  post: {
    id: number,
    title: string,
    body: string
  }
}

export default function EditPostForm({ onClose, post }: EditPostFormProps) {

  const initialValues = {
    title: post.title,
    body: post.body
  };

  const validationSchema = Yup.object({
    title: Yup.string()
      .min(2, "Title must be at least 2 characters")
      .max(50, "Title must be at most 50 characters")
      .required("Title is required"),
    body: Yup.string()
      .max(500, "Content must be at most 500 characters")
      .required("Content is required")
  })

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: editPost,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"]
      });
      alert("Post edited successfully");
      onClose();
    }
  })

  return (
    <Formik initialValues={initialValues} onSubmit={(values) =>
      mutation.mutate({ id: post.id, ...values })
    }
      validationSchema={validationSchema} >
      <Form className={css.form}>
        <div className={css.formGroup}>
          <label htmlFor="title">Title</label>
          <Field id="title" type="text" name="title" className={css.input} />
          <ErrorMessage name="title" component="span" className={css.error} />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="body">Content</label>
          <Field id="body" as="textarea" name="body" rows={8} className={css.textarea} />
          <ErrorMessage name="body" component="span" className={css.error} />
        </div>

        <div className={css.actions}>
          <button onClick={onClose} type="button" className={css.cancelButton}>
            Cancel
          </button>
          <button type="submit" className={css.submitButton} disabled={mutation.isPending}>
            {mutation.isPending ? "Editing..." : "Edit post"}
          </button>
        </div>
      </Form>
    </Formik>
  );
}
