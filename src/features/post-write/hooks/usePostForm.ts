import { useState } from "react";

export interface PostFormData {
  title: string;
  description: string;
  category: string;
  tags: string[];
  content: string;
}

export function usePostForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [content, setContent] = useState("");

  const formData: PostFormData = {
    title,
    description,
    category,
    tags,
    content,
  };

  const isValid = Boolean(
    title && description && category && tags.length > 0 && content
  );

  const reset = () => {
    setTitle("");
    setDescription("");
    setCategory("");
    setTags([]);
    setContent("");
  };

  return {
    formData,
    isValid,
    title,
    setTitle,
    description,
    setDescription,
    category,
    setCategory,
    tags,
    setTags,
    content,
    setContent,
    reset,
  };
}
