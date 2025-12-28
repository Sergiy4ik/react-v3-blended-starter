import { FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";

import style from "./Form.module.css";

interface FormProps { 
  onSubmit (searchValue:string): void;
}

export default function Form({ onSubmit }: FormProps) {
  
  const handleSubmit = (formData: FormData) => {
    const query = formData.get("search") as string;
    // console.log(query);
    
    if (query.trim() === "") {
      console.log("Please enter a search query");
      
      toast.error("Please enter a search query");
      return;
    }
    onSubmit(query.trim());

  };

  return (
    <form action={ handleSubmit } className={style.form}>
      <input
        className={style.input}
        placeholder="What do you want to write?"
        name="search"
        autoFocus
      />

      <button className={style.button} type="submit">
        <FiSearch size="16px" />
      </button>
    </form>
  );
}
