import css from "./SearchBox.module.css";

interface SearchBoxProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}   

export default function SearchBox({ searchQuery, onSearchChange }: SearchBoxProps) {
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value);
  };

  return <input value={searchQuery} onChange={handleChange} className={css.input} type="text" placeholder="Search posts" />;
}
